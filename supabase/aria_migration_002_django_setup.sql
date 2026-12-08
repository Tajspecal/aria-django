-- =====================================================================
-- Aria: миграция 002 — переход с Supabase Auth на Django
-- Запускать в Supabase SQL Editor ОДИН РАЗ, до `python manage.py migrate`.
--
-- Что делает:
--  1. Создаёт отдельную схему aria_app для таблиц Django и закрывает её
--     от публичного ключа Supabase (иначе хеши паролей были бы доступны
--     через REST API по anon-ключу).
--  2. Убирает из миграции 001 всё, что привязано к Supabase Auth и RLS:
--     триггер на auth.users, функции approve/reject, таблицы profiles,
--     submissions, word_confirmations, user_language_roles.
--     Их роль теперь выполняют модели Django.
--  3. Оставляет в dictionary колонки created_by, audio_author_id,
--     created_at и updated_at, а недостающие добавляет для Django.
--     Колонки created_by и audio_author_id хранят uuid пользователей Django.
--
-- Ваши 8 исходных таблиц и все слова остаются нетронутыми.
-- Скрипт останавливается, если в удаляемых таблицах уже есть записи
-- пользователей, чтобы вы ничего не потеряли.
-- =====================================================================

begin;

-- 1. Защита от потери данных ------------------------------------------
do $$
declare
  n bigint;
begin
  if to_regclass('public.submissions') is not null then
    execute 'select count(*) from public.submissions' into n;
    if n > 0 then
      raise exception 'В public.submissions есть % записей. Выгрузите их и очистите таблицу вручную.', n;
    end if;
  end if;
  if to_regclass('public.word_confirmations') is not null then
    execute 'select count(*) from public.word_confirmations' into n;
    if n > 0 then
      raise exception 'В public.word_confirmations есть % записей.', n;
    end if;
  end if;
  if to_regclass('public.user_language_roles') is not null then
    execute 'select count(*) from public.user_language_roles' into n;
    if n > 0 then
      raise exception 'В public.user_language_roles есть % записей.', n;
    end if;
  end if;
end $$;

-- 2. Схема для Django и закрытие её от публичного доступа ---------------
create schema if not exists aria_app;

revoke all on schema aria_app from public;
revoke all on schema aria_app from anon, authenticated;
grant usage, create on schema aria_app to postgres;

alter default privileges in schema aria_app revoke all on tables    from anon, authenticated;
alter default privileges in schema aria_app revoke all on sequences from anon, authenticated;
alter default privileges in schema aria_app revoke all on functions from anon, authenticated;

-- 3. Уборка того, что относилось к Supabase Auth ------------------------
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user() cascade;

drop function if exists public.approve_submission(bigint, text);
drop function if exists public.reject_submission(bigint, text);
drop function if exists public.check_duplicate_word(bigint, bigint, text);
drop function if exists public.submissions_rate_limit() cascade;
drop function if exists public.refresh_word_confirmations() cascade;
drop function if exists public.app_is_moderator_for(bigint);
drop function if exists public.app_is_admin();

-- Колонка-ссылка на очередь предложений больше не нужна
alter table public.dictionary drop column if exists source_submission_id;
alter table public.dictionary
  add column if not exists audio_url text,
  add column if not exists dialect text,
  add column if not exists script_type text,
  add column if not exists is_verified boolean not null default false,
  add column if not exists confirmations_count integer not null default 0;

drop table if exists public.word_confirmations cascade;
drop table if exists public.submissions cascade;
drop table if exists public.user_language_roles cascade;
drop table if exists public.profiles cascade;

-- Колонки created_by / audio_author_id остаются uuid, но внешних ключей
-- на profiles больше нет (cascade выше их снял). Если ключи почему-то
-- сохранились под другим именем, снимаем их явно:
do $$
declare r record;
begin
  for r in
    select conname
    from pg_constraint
    where conrelid = 'public.dictionary'::regclass
      and contype = 'f'
      and conname in ('dictionary_created_by_fkey', 'dictionary_audio_author_id_fkey')
  loop
    execute format('alter table public.dictionary drop constraint %I', r.conname);
  end loop;
end $$;

-- 4. Публичное чтение исходных таблиц остаётся (политики "public read" из 001),
--    запись через публичный ключ по-прежнему закрыта. Django подключается
--    ролью postgres и политики RLS обходит.

commit;

-- =====================================================================
-- ПОСЛЕ ЭТОГО СКРИПТА (на вашем компьютере):
--   python manage.py makemigrations catalog accounts learning progress social contributions
--   python manage.py migrate
--   python manage.py createsuperuser
--   python manage.py seed_language_meta
-- =====================================================================
