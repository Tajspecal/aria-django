-- =====================================================================
-- Aria: миграция 001 — пользовательский вклад, модерация, подтверждения
-- Запускать в Supabase SQL Editor поверх существующих 8 таблиц.
-- Существующие данные (62 языка, слова и т.д.) не удаляются и не меняются:
-- только добавляются колонки (с значениями по умолчанию) и новые таблицы.
--
-- ПЕРЕД ЗАПУСКОМ проверь типы id (должны быть integer/bigint, не uuid):
--   select table_name, column_name, data_type
--   from information_schema.columns
--   where table_schema = 'public' and column_name = 'id'
--     and table_name in ('languages','concepts','dictionary');
-- =====================================================================

begin;

-- ---------------------------------------------------------------------
-- 0. Расширения и общие функции
-- ---------------------------------------------------------------------

-- Триграммный поиск (поиск понятий и слов с опечатками / по части слова)
create extension if not exists pg_trgm with schema extensions;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 1. profiles — профиль пользователя (1:1 с auth.users)
-- ---------------------------------------------------------------------

create table if not exists public.profiles (
  id                  uuid primary key references auth.users(id) on delete cascade,
  display_name        text not null check (length(btrim(display_name)) between 1 and 60),
  bio                 text,
  native_language_id  bigint references public.languages(id) on delete set null,
  is_admin            boolean not null default false,
  license_accepted_at timestamptz,          -- согласие с CC BY-SA 4.0 при регистрации
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Автосоздание профиля при регистрации.
-- Фронтенд передаёт в signUp options.data: { display_name, license_accepted: true }
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, license_accepted_at)
  values (
    new.id,
    left(
      coalesce(
        nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''),
        nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
        'user'
      ),
      60
    ),
    case when (new.raw_user_meta_data ->> 'license_accepted') = 'true' then now() end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Профили для пользователей, зарегистрированных до миграции
insert into public.profiles (id, display_name)
select u.id,
       left(coalesce(nullif(btrim(u.raw_user_meta_data ->> 'display_name'), ''),
                     nullif(split_part(coalesce(u.email, ''), '@', 1), ''),
                     'user'), 60)
from auth.users u
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- 2. user_language_roles — модераторы и носители по языкам
-- ---------------------------------------------------------------------

create table if not exists public.user_language_roles (
  id          bigint generated always as identity primary key,
  user_id     uuid   not null references public.profiles(id) on delete cascade,
  language_id bigint not null references public.languages(id) on delete cascade,
  role        text   not null check (role in ('moderator', 'native_speaker')),
  granted_by  uuid references public.profiles(id) on delete set null,
  created_at  timestamptz not null default now(),
  unique (user_id, language_id, role)
);

create index if not exists user_language_roles_user_idx on public.user_language_roles (user_id);
create index if not exists user_language_roles_lang_idx on public.user_language_roles (language_id);

-- ---------------------------------------------------------------------
-- 3. Функции проверки прав (используются в RLS и RPC)
-- ---------------------------------------------------------------------

create or replace function public.app_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.is_admin
  );
$$;

create or replace function public.app_is_moderator_for(p_language_id bigint)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.app_is_admin()
      or exists (
        select 1 from public.user_language_roles r
        where r.user_id = auth.uid()
          and r.language_id = p_language_id
          and r.role = 'moderator'
      );
$$;

-- ---------------------------------------------------------------------
-- 4. Новые колонки в dictionary
--    Для уже загруженных слов: dialect/script_type/created_by = NULL
--    (создано импортом), is_verified = false.
-- ---------------------------------------------------------------------

alter table public.dictionary
  add column if not exists dialect             text,
  add column if not exists script_type         text check (script_type in ('cyrillic', 'latin', 'arabic')),
  add column if not exists created_by          uuid references public.profiles(id) on delete set null,
  add column if not exists audio_author_id     uuid references public.profiles(id) on delete set null,
  add column if not exists is_verified         boolean not null default false,  -- подтверждено сообществом (>= 3 носителей)
  add column if not exists confirmations_count integer not null default 0,
  add column if not exists source_submission_id bigint,
  add column if not exists created_at          timestamptz not null default now(),
  add column if not exists updated_at          timestamptz not null default now();

drop trigger if exists dictionary_set_updated_at on public.dictionary;
create trigger dictionary_set_updated_at
  before update on public.dictionary
  for each row execute function public.set_updated_at();

create index if not exists dictionary_lang_concept_idx on public.dictionary (language_id, concept_id);
create index if not exists dictionary_created_by_idx   on public.dictionary (created_by);

-- Триграммные индексы для поиска
create index if not exists dictionary_word_trgm_idx
  on public.dictionary using gin (word_native extensions.gin_trgm_ops);

-- ---------------------------------------------------------------------
-- 5. submissions — очередь предложений
-- ---------------------------------------------------------------------

create table if not exists public.submissions (
  id                     bigint generated always as identity primary key,
  type                   text   not null check (type in ('new_word', 'new_concept')),
  status                 text   not null default 'pending'
                                check (status in ('pending', 'approved', 'rejected', 'withdrawn')),
  author_id              uuid   not null references public.profiles(id) on delete cascade,

  language_id            bigint not null references public.languages(id),
  concept_id             bigint references public.concepts(id),   -- для new_word

  word_native            text   not null check (length(btrim(word_native)) > 0),
  transcription          text,
  dialect                text,
  script_type            text   not null check (script_type in ('cyrillic', 'latin', 'arabic')),

  -- Примеры: [{"text": "...", "translations": {"ru": "...", "en": "..."}}]
  examples               jsonb  not null default '[]'::jsonb
                                check (jsonb_typeof(examples) = 'array'),

  -- Для new_concept:
  -- {"meaning_en": "...", "category_code": "...", "part_of_speech": "...", "difficulty_level": 1}
  proposed_concept       jsonb,

  comment                text,            -- пояснение автора модератору
  license_accepted       boolean not null check (license_accepted),  -- CC BY-SA 4.0

  reviewed_by            uuid references public.profiles(id) on delete set null,
  reviewed_at            timestamptz,
  review_note            text,
  resulting_dictionary_id bigint references public.dictionary(id) on delete set null,
  resulting_concept_id   bigint references public.concepts(id) on delete set null,

  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now(),

  constraint submissions_shape check (
       (type = 'new_word'    and concept_id is not null)
    or (type = 'new_concept' and concept_id is null and proposed_concept is not null)
  )
);

create index if not exists submissions_queue_idx  on public.submissions (status, language_id, created_at);
create index if not exists submissions_author_idx on public.submissions (author_id, created_at desc);

drop trigger if exists submissions_set_updated_at on public.submissions;
create trigger submissions_set_updated_at
  before update on public.submissions
  for each row execute function public.set_updated_at();

-- Связь слова с исходным предложением (создаётся после submissions)
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'dictionary_source_submission_fk'
  ) then
    alter table public.dictionary
      add constraint dictionary_source_submission_fk
      foreign key (source_submission_id) references public.submissions(id) on delete set null;
  end if;
end $$;

-- Лимит: не более 30 предложений в сутки на пользователя (админы без лимита)
create or replace function public.submissions_rate_limit()
returns trigger
language plpgsql
as $$
begin
  if not public.app_is_admin() then
    if (select count(*) from public.submissions s
        where s.author_id = new.author_id
          and s.created_at > now() - interval '1 day') >= 30 then
      raise exception 'Daily submission limit reached' using errcode = 'P0001';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists submissions_rate_limit_trg on public.submissions;
create trigger submissions_rate_limit_trg
  before insert on public.submissions
  for each row execute function public.submissions_rate_limit();

-- ---------------------------------------------------------------------
-- 6. word_confirmations — «Я тоже так говорю»
-- ---------------------------------------------------------------------

create table if not exists public.word_confirmations (
  id            bigint generated always as identity primary key,
  dictionary_id bigint not null references public.dictionary(id) on delete cascade,
  user_id       uuid   not null references public.profiles(id) on delete cascade,
  kind          text   not null check (kind in ('spelling', 'pronunciation')),
  created_at    timestamptz not null default now(),
  unique (dictionary_id, user_id, kind)
);

create index if not exists word_confirmations_dict_idx on public.word_confirmations (dictionary_id);

-- Пересчёт счётчика; порог «подтверждено сообществом» = 3 разных носителя
create or replace function public.refresh_word_confirmations()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  d bigint := coalesce(new.dictionary_id, old.dictionary_id);
  n integer;
begin
  select count(distinct user_id) into n
  from public.word_confirmations where dictionary_id = d;

  update public.dictionary
     set confirmations_count = n,
         is_verified = (n >= 3)
   where id = d;
  return null;
end;
$$;

drop trigger if exists word_confirmations_refresh on public.word_confirmations;
create trigger word_confirmations_refresh
  after insert or delete on public.word_confirmations
  for each row execute function public.refresh_word_confirmations();

-- ---------------------------------------------------------------------
-- 7. RPC: проверка дублей перед отправкой формы
--    Возвращает слова для пары (язык, понятие): уже в словаре и в очереди.
--    Автора чужих предложений не раскрывает.
-- ---------------------------------------------------------------------

create or replace function public.check_duplicate_word(
  p_language_id bigint,
  p_concept_id  bigint,
  p_word        text
)
returns table (
  source         text,     -- 'dictionary' | 'submission'
  ref_id         bigint,
  word_native    text,
  script_type    text,
  dialect        text,
  status         text,     -- 'approved' для словаря, 'pending' для очереди
  is_exact_match boolean
)
language sql
stable
security definer
set search_path = public
as $$
  select 'dictionary'::text, d.id, d.word_native, d.script_type, d.dialect,
         'approved'::text,
         lower(btrim(d.word_native)) = lower(btrim(p_word))
  from public.dictionary d
  where d.language_id = p_language_id and d.concept_id = p_concept_id
  union all
  select 'submission'::text, s.id, s.word_native, s.script_type, s.dialect,
         s.status,
         lower(btrim(s.word_native)) = lower(btrim(p_word))
  from public.submissions s
  where s.language_id = p_language_id
    and s.concept_id = p_concept_id
    and s.status = 'pending'
    and s.type = 'new_word';
$$;

-- ---------------------------------------------------------------------
-- 8. RPC: одобрение и отклонение (атомарно, с проверкой прав)
-- ---------------------------------------------------------------------

create or replace function public.approve_submission(
  p_submission_id bigint,
  p_note          text default null
)
returns bigint   -- id созданного слова в dictionary
language plpgsql
security definer
set search_path = public
as $$
declare
  s            public.submissions%rowtype;
  pc           jsonb;
  ex           jsonb;
  v_concept_id bigint;
  v_dict_id    bigint;
begin
  select * into s from public.submissions where id = p_submission_id for update;
  if not found then
    raise exception 'Submission not found' using errcode = 'P0002';
  end if;
  if not public.app_is_moderator_for(s.language_id) then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  if s.status <> 'pending' then
    raise exception 'Submission already processed' using errcode = 'P0001';
  end if;

  v_concept_id := s.concept_id;

  -- Новое понятие создаётся вместе со словом
  if s.type = 'new_concept' then
    pc := s.proposed_concept;
    insert into public.concepts (meaning_en, category_code, part_of_speech, difficulty_level)
    values (
      pc ->> 'meaning_en',
      pc ->> 'category_code',
      pc ->> 'part_of_speech',
      nullif(pc ->> 'difficulty_level', '')::int
    )
    returning id into v_concept_id;

  end if;

  insert into public.dictionary (
    language_id, concept_id, word_native, transcription,
    dialect, script_type, created_by, source_submission_id
  )
  values (
    s.language_id, v_concept_id, s.word_native, s.transcription,
    s.dialect, s.script_type, s.author_id, s.id
  )
  returning id into v_dict_id;

  for ex in select * from jsonb_array_elements(s.examples) loop
    if nullif(btrim(ex ->> 'text'), '') is not null then
      insert into public.word_examples (dictionary_id, example_text, translations)
      values (v_dict_id, ex ->> 'text', coalesce(ex -> 'translations', '{}'::jsonb));
    end if;
  end loop;

  update public.submissions
     set status = 'approved',
         reviewed_by = auth.uid(),
         reviewed_at = now(),
         review_note = p_note,
         resulting_dictionary_id = v_dict_id,
         resulting_concept_id = case when s.type = 'new_concept' then v_concept_id end
   where id = s.id;

  return v_dict_id;
end;
$$;

create or replace function public.reject_submission(
  p_submission_id bigint,
  p_note          text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  s public.submissions%rowtype;
begin
  if nullif(btrim(coalesce(p_note, '')), '') is null then
    raise exception 'Rejection note is required' using errcode = 'P0001';
  end if;

  select * into s from public.submissions where id = p_submission_id for update;
  if not found then
    raise exception 'Submission not found' using errcode = 'P0002';
  end if;
  if not public.app_is_moderator_for(s.language_id) then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  if s.status <> 'pending' then
    raise exception 'Submission already processed' using errcode = 'P0001';
  end if;

  update public.submissions
     set status = 'rejected',
         reviewed_by = auth.uid(),
         reviewed_at = now(),
         review_note = p_note
   where id = s.id;
end;
$$;

-- Права на выполнение: только вошедшие пользователи
revoke all on function public.check_duplicate_word(bigint, bigint, text) from public, anon;
revoke all on function public.approve_submission(bigint, text)           from public, anon;
revoke all on function public.reject_submission(bigint, text)            from public, anon;
grant execute on function public.check_duplicate_word(bigint, bigint, text) to authenticated;
grant execute on function public.approve_submission(bigint, text)           to authenticated;
grant execute on function public.reject_submission(bigint, text)            to authenticated;

-- ---------------------------------------------------------------------
-- 9. RLS
-- ---------------------------------------------------------------------

-- 9.1 Публичное чтение для 8 существующих таблиц (RLS включается, запись закрывается)
do $$
declare t text;
begin
  foreach t in array array[
    'language_families','branches','language_groups','languages',
    'concepts','dictionary','word_examples','word_links'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
  end loop;
end $$;

-- 9.2 Запись в справочные таблицы: только админ
do $$
declare t text;
begin
  foreach t in array array['concepts','word_links'] loop
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format(
      'create policy "admin write" on public.%I for all to authenticated
         using (public.app_is_admin()) with check (public.app_is_admin())', t);
  end loop;
end $$;

-- 9.3 dictionary: прямая запись — модераторы языка и админ
drop policy if exists "moderators insert" on public.dictionary;
drop policy if exists "moderators update" on public.dictionary;
drop policy if exists "moderators delete" on public.dictionary;
create policy "moderators insert" on public.dictionary for insert to authenticated
  with check (public.app_is_moderator_for(language_id));
create policy "moderators update" on public.dictionary for update to authenticated
  using (public.app_is_moderator_for(language_id))
  with check (public.app_is_moderator_for(language_id));
create policy "moderators delete" on public.dictionary for delete to authenticated
  using (public.app_is_moderator_for(language_id));

-- 9.4 word_examples: запись — модераторы языка соответствующего слова
drop policy if exists "moderators write" on public.word_examples;
create policy "moderators write" on public.word_examples for all to authenticated
  using (exists (select 1 from public.dictionary d
                 where d.id = dictionary_id and public.app_is_moderator_for(d.language_id)))
  with check (exists (select 1 from public.dictionary d
                      where d.id = dictionary_id and public.app_is_moderator_for(d.language_id)));

-- 9.5 profiles: читать могут все (на карточках слов нужен display_name),
--     менять — только свой, и только безопасные поля (is_admin защищён)
alter table public.profiles enable row level security;

drop policy if exists "profiles public read" on public.profiles;
drop policy if exists "profiles update own"  on public.profiles;
create policy "profiles public read" on public.profiles for select
  to anon, authenticated using (true);
create policy "profiles update own" on public.profiles for update
  to authenticated using (id = auth.uid()) with check (id = auth.uid());

revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (display_name, bio, native_language_id) on public.profiles to authenticated;

-- 9.6 user_language_roles: видит свои роли / админ; назначает только админ
alter table public.user_language_roles enable row level security;

drop policy if exists "roles read own or admin" on public.user_language_roles;
drop policy if exists "roles admin write"       on public.user_language_roles;
create policy "roles read own or admin" on public.user_language_roles for select
  to authenticated using (user_id = auth.uid() or public.app_is_admin());
create policy "roles admin write" on public.user_language_roles for all
  to authenticated using (public.app_is_admin()) with check (public.app_is_admin());

-- 9.7 submissions
alter table public.submissions enable row level security;

drop policy if exists "submissions read own"        on public.submissions;
drop policy if exists "submissions read moderators" on public.submissions;
drop policy if exists "submissions insert own"      on public.submissions;
drop policy if exists "submissions update own"      on public.submissions;

create policy "submissions read own" on public.submissions for select
  to authenticated using (author_id = auth.uid());
create policy "submissions read moderators" on public.submissions for select
  to authenticated using (public.app_is_moderator_for(language_id));
create policy "submissions insert own" on public.submissions for insert
  to authenticated with check (author_id = auth.uid() and status = 'pending');
-- Автор может править свою заявку, пока она pending, или отозвать её
create policy "submissions update own" on public.submissions for update
  to authenticated
  using (author_id = auth.uid() and status = 'pending')
  with check (author_id = auth.uid() and status in ('pending', 'withdrawn'));

-- Колонки модерации (reviewed_*, resulting_*, review_note) автор менять не может;
-- одобрение/отклонение идёт только через approve_submission / reject_submission.
revoke insert, update, delete on public.submissions from anon, authenticated;
grant insert (type, language_id, concept_id, word_native, transcription, dialect,
              script_type, examples, proposed_concept, comment, author_id, license_accepted)
  on public.submissions to authenticated;
grant update (word_native, transcription, dialect, script_type, examples,
              proposed_concept, comment, status)
  on public.submissions to authenticated;

-- 9.8 word_confirmations: подтверждать может носитель этого языка
--     (родной язык в профиле или роль в user_language_roles), но не автор слова
alter table public.word_confirmations enable row level security;

drop policy if exists "confirmations read own"   on public.word_confirmations;
drop policy if exists "confirmations insert"     on public.word_confirmations;
drop policy if exists "confirmations delete own" on public.word_confirmations;

create policy "confirmations read own" on public.word_confirmations for select
  to authenticated using (user_id = auth.uid() or public.app_is_admin());

create policy "confirmations insert" on public.word_confirmations for insert
  to authenticated with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.dictionary d
      where d.id = dictionary_id
        and d.created_by is distinct from auth.uid()
        and (
          exists (select 1 from public.profiles p
                  where p.id = auth.uid() and p.native_language_id = d.language_id)
          or exists (select 1 from public.user_language_roles r
                     where r.user_id = auth.uid() and r.language_id = d.language_id)
        )
    )
  );

create policy "confirmations delete own" on public.word_confirmations for delete
  to authenticated using (user_id = auth.uid());

revoke update on public.word_confirmations from anon, authenticated;

commit;

-- =====================================================================
-- ПОСЛЕ МИГРАЦИИ
-- =====================================================================
-- 1) Зарегистрируйся в приложении (или создай пользователя в Auth), затем
--    сделай себя админом (подставь свой email):
--
--   update public.profiles
--      set is_admin = true
--    where id = (select id from auth.users where email = 'YOUR_EMAIL@example.com');
--
-- 2) Назначение модератора языка (подставь email и код языка):
--
--   insert into public.user_language_roles (user_id, language_id, role, granted_by)
--   select u.id, l.id, 'moderator', (select id from public.profiles where is_admin limit 1)
--   from auth.users u, public.languages l
--   where u.email = 'MODERATOR@example.com' and l.code = 'sgh';
--
-- 3) В Supabase Dashboard → Authentication → Providers → Email включи
--    «Confirm email», чтобы регистрация требовала подтверждения почты.
--
-- 4) Скрипты массового импорта слов должны работать с service_role key
--    (он обходит RLS); anon-ключ теперь только читает.
-- =====================================================================
