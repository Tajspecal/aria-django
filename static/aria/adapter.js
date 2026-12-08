/* =========================================================================
   Aria · adapter.js
   Подключает прототип интерфейса (index.html) к Django API.

   Принцип: index.html остаётся вашим дизайном и разметкой. Этот файл
   (грузится после основного скрипта) подменяет данные на серверные и
   переопределяет методы AriaApp, которые раньше работали на демо-данных:
   вход/регистрация, словарь и голосование, форма «пара слов», уроки,
   игры, чаты, профиль, рейтинг. Всё остальное отрисовывает исходный код.

   Новая игра = новая функция start…/render… + карточка в renderGamesHub
   + (на сервере) строитель упражнений в apps/learning/exercises.py.
   ========================================================================= */
(function () {
  'use strict';

  const A = AriaApp;
  const S = AriaState;
  const UI_LANGS = ['ru', 'tgk', 'en', 'fa'];
  const h = (v) => A.esc(v);
  const ARABIC_RE = /[؀-ۿ]/;

  /* ----------------------------------------------------------------------
     Тексты адаптера (ru / en / tgk / fa)
     ---------------------------------------------------------------------- */
  const AT = {
    ru: {
      'ui.loading': 'Загрузка…', 'ui.retry': 'Повторить',
      'auth.tagline': 'Иранские языки — шаг за шагом',
      'auth.login_tab': 'Вход', 'auth.register_tab': 'Регистрация',
      'auth.login_field': 'Email или ник', 'auth.password': 'Пароль', 'auth.email': 'Email',
      'auth.username': 'Ник (латиница, цифры, _)', 'auth.name': 'Как вас называть',
      'auth.native': 'Родной язык', 'auth.native_none': '— не выбран —',
      'auth.ui_lang': 'Язык интерфейса',
      'auth.license': 'Согласен(на) публиковать свой вклад в словарь под лицензией CC BY-SA 4.0',
      'auth.login_btn': 'Войти', 'auth.register_btn': 'Создать аккаунт',
      'auth.signup_prompt': 'Нет аккаунта?', 'auth.forgot_link': 'Забыли пароль?',
      'auth.forgot_title': 'Восстановить пароль', 'auth.forgot_help': 'Введите email, указанный при регистрации. Мы отправим ссылку для смены пароля.',
      'auth.send_reset': 'Отправить ссылку', 'auth.reset_sent': 'Если аккаунт с таким email существует, на него отправлена ссылка для смены пароля.',
      'auth.reset_title': 'Задайте новый пароль', 'auth.password_confirm': 'Повторите пароль',
      'auth.save_password': 'Сохранить пароль', 'auth.reset_success': 'Пароль изменён. Теперь войдите.',
      'auth.back_login': 'Вернуться ко входу',
      'auth.step_profile': 'Данные аккаунта', 'auth.step_learning': 'Выбор языков',
      'auth.step_profile_title': 'Создайте аккаунт', 'auth.step_learning_title': 'Выберите языки',
      'auth.learning_language': 'Язык для изучения', 'auth.learning_choose': '— выберите язык —',
      'auth.study_hint': 'Сначала будет загружаться словарь только выбранного языка.',
      'auth.next_step': 'Далее', 'auth.back_step': 'Назад',
      'auth.load_error': 'Не удалось загрузить приложение', 'auth.no_languages': 'В базе пока нет языков',
      'err.network': 'Нет связи с сервером', 'err.generic': 'Что-то пошло не так',
      'les.empty_title': 'Для этого языка пока нет уроков',
      'les.empty_text': 'Курс для этого языка ещё не подготовлен. Когда уроки будут добавлены, они появятся здесь. Пока можно открыть словарь или выбрать другой язык.',
      'les.open_dict': 'Открыть словарь', 'les.change_course': 'Сменить курс',
      'les.locked': 'Сначала пройдите предыдущие уроки', 'les.loading': 'Готовим урок…',
      'les.no_exercises': 'В этом уроке пока мало слов для упражнений',
      'les.q_translate': 'Что означает это слово?', 'les.q_word': 'Как это сказать?',
      'les.q_match': 'Соедините пары', 'les.q_cognates': 'Найдите родственные слова',
      'les.check': 'Проверить', 'les.next': 'Дальше', 'les.correct': 'Верно!', 'les.wrong': 'Неверно',
      'les.right_answer': 'Правильно:', 'les.done_title': 'Урок пройден!', 'les.xp_gained': 'XP',
      'les.accuracy': 'Точность', 'les.finish': 'Готово', 'les.again': 'Ещё раз',
      'game.no_words': 'Для этого языка пока мало слов для игры',
      'game.no_words_hint': 'Добавьте слова в словарь или выберите другой язык.',
      'game.done': 'Раунд завершён!', 'game.match_with': 'Сравнить с:', 'game.match_values': 'Слово ↔ значение',
      'game.match_few': 'Между этими языками пока мало общих слов', 'game.streak': 'Серия',
      'sub.title': 'Добавить пару слов',
      'sub.help': 'Напишите слово на своём языке и его перевод на изучаемый язык. Модератор проверит и добавит слово в словарь.',
      'sub.ui_lang': 'Язык вашего слова', 'sub.source': 'Ваше слово *', 'sub.source_ph': 'напр.: вода',
      'sub.target_lang': 'Язык перевода *', 'sub.word': 'Слово на этом языке *', 'sub.dialect': 'Диалект',
      'sub.ipa': 'Транскрипция', 'sub.note': 'Пояснение (необязательно)',
      'sub.send': 'Отправить на проверку', 'sub.sent': 'Спасибо! «{w}» отправлено на проверку',
      'sub.dup_title': 'Похожие слова уже есть:', 'sub.exact': 'точное совпадение', 'sub.pending_tag': 'на проверке',
      'cat.pending': 'На проверке',
      'vote.thanks': 'Голос принят', 'vote.confirmed': '✓ «{w}» подтверждено сообществом', 'vote.same': 'Вы уже так проголосовали',
      'prof.account': 'Аккаунт', 'prof.name': 'Имя', 'prof.bio': 'О себе', 'prof.native': 'Родной язык',
      'prof.save': 'Сохранить', 'prof.saved': 'Профиль сохранён', 'prof.logout': 'Выйти', 'prof.admin': 'Панель модератора',
      'chat.channel': 'Канал', 'chat.group': 'Группа', 'chat.direct': 'Личный чат', 'chat.you': 'Вы',
      'chat.members': 'Участники (@ники через запятую)', 'chat.group_made': 'Группа создана',
      'chat.sub_on': 'Вы подписались на «{t}»', 'chat.sub_off': 'Вы отписались от «{t}»',
      'st.course': 'Активный курс: {l}', 'dict.load_more': 'Прокрутите вниз, чтобы загрузить ещё',
    },
    en: {
      'ui.loading': 'Loading…', 'ui.retry': 'Retry',
      'auth.tagline': 'Iranian languages, step by step',
      'auth.login_tab': 'Sign in', 'auth.register_tab': 'Sign up',
      'auth.login_field': 'Email or username', 'auth.password': 'Password', 'auth.email': 'Email',
      'auth.username': 'Username (latin, digits, _)', 'auth.name': 'Display name',
      'auth.native': 'Native language', 'auth.native_none': '— not set —',
      'auth.ui_lang': 'Interface language',
      'auth.license': 'I agree to publish my dictionary contributions under CC BY-SA 4.0',
      'auth.login_btn': 'Sign in', 'auth.register_btn': 'Create account',
      'auth.signup_prompt': "Don't have an account?", 'auth.forgot_link': 'Forgot password?',
      'auth.forgot_title': 'Reset your password', 'auth.forgot_help': 'Enter the email address used for your account. We will send you a password reset link.',
      'auth.send_reset': 'Send reset link', 'auth.reset_sent': 'If an account exists for that email, a password reset link has been sent.',
      'auth.reset_title': 'Choose a new password', 'auth.password_confirm': 'Confirm password',
      'auth.save_password': 'Save password', 'auth.reset_success': 'Your password has been changed. Sign in now.',
      'auth.back_login': 'Back to sign in',
      'auth.step_profile': 'Account details', 'auth.step_learning': 'Choose languages',
      'auth.step_profile_title': 'Create your account', 'auth.step_learning_title': 'Choose your languages',
      'auth.learning_language': 'Language to learn', 'auth.learning_choose': '— choose a language —',
      'auth.study_hint': 'At first, only the dictionary for your selected language will load.',
      'auth.next_step': 'Next', 'auth.back_step': 'Back',
      'auth.load_error': 'Could not load the app', 'auth.no_languages': 'There are no languages in the database yet',
      'err.network': "Can't reach the server", 'err.generic': 'Something went wrong',
      'les.empty_title': 'No lessons for this language yet',
      'les.empty_text': 'A course for this language has not been prepared yet. Lessons will appear here when they are added. For now, browse the dictionary or choose another language.',
      'les.open_dict': 'Open dictionary', 'les.change_course': 'Change course',
      'les.locked': 'Finish the previous lessons first', 'les.loading': 'Preparing the lesson…',
      'les.no_exercises': 'Not enough words for exercises in this lesson yet',
      'les.q_translate': 'What does this word mean?', 'les.q_word': 'How do you say it?',
      'les.q_match': 'Match the pairs', 'les.q_cognates': 'Match the cognates',
      'les.check': 'Check', 'les.next': 'Continue', 'les.correct': 'Correct!', 'les.wrong': 'Not quite',
      'les.right_answer': 'Correct answer:', 'les.done_title': 'Lesson complete!', 'les.xp_gained': 'XP',
      'les.accuracy': 'Accuracy', 'les.finish': 'Done', 'les.again': 'Again',
      'game.no_words': 'Not enough words in this language to play',
      'game.no_words_hint': 'Add words to the dictionary or pick another language.',
      'game.done': 'Round complete!', 'game.match_with': 'Compare with:', 'game.match_values': 'Word ↔ meaning',
      'game.match_few': 'Few shared words between these languages yet', 'game.streak': 'Streak',
      'sub.title': 'Add a word pair',
      'sub.help': 'Write a word in your language and its translation in the language you are adding. A moderator will review it before it goes into the dictionary.',
      'sub.ui_lang': 'Language of your word', 'sub.source': 'Your word *', 'sub.source_ph': 'e.g. water',
      'sub.target_lang': 'Translation language *', 'sub.word': 'The word in that language *', 'sub.dialect': 'Dialect',
      'sub.ipa': 'Transcription', 'sub.note': 'Note (optional)',
      'sub.send': 'Send for review', 'sub.sent': 'Thanks! "{w}" was sent for review',
      'sub.dup_title': 'Similar words already exist:', 'sub.exact': 'exact match', 'sub.pending_tag': 'pending',
      'cat.pending': 'Pending',
      'vote.thanks': 'Vote saved', 'vote.confirmed': '✓ "{w}" confirmed by the community', 'vote.same': 'You already voted this way',
      'prof.account': 'Account', 'prof.name': 'Name', 'prof.bio': 'About me', 'prof.native': 'Native language',
      'prof.save': 'Save', 'prof.saved': 'Profile saved', 'prof.logout': 'Sign out', 'prof.admin': 'Moderator panel',
      'chat.channel': 'Channel', 'chat.group': 'Group', 'chat.direct': 'Direct chat', 'chat.you': 'You',
      'chat.members': 'Members (@usernames, comma-separated)', 'chat.group_made': 'Group created',
      'chat.sub_on': 'You subscribed to "{t}"', 'chat.sub_off': 'You unsubscribed from "{t}"',
      'st.course': 'Active course: {l}', 'dict.load_more': 'Scroll down to load more',
    },
    tgk: {
      'ui.loading': 'Бор шуда истодааст…', 'ui.retry': 'Бори дигар',
      'auth.tagline': 'Забонҳои эронӣ — қадам ба қадам',
      'auth.login_tab': 'Даромадан', 'auth.register_tab': 'Бақайдгирӣ',
      'auth.login_field': 'Email ё ном', 'auth.password': 'Рамз', 'auth.email': 'Email',
      'auth.username': 'Ном (лотинӣ, рақам, _)', 'auth.name': 'Номи намоишӣ',
      'auth.native': 'Забони модарӣ', 'auth.native_none': '— интихоб нашудааст —',
      'auth.ui_lang': 'Забони интерфейс',
      'auth.license': 'Розӣ ҳастам, ки ҳиссаи ман дар луғат бо литсензияи CC BY-SA 4.0 нашр шавад',
      'auth.login_btn': 'Ворид шудан', 'auth.register_btn': 'Сохтани ҳисоб',
      'auth.signup_prompt': 'Ҳисоб надоред?', 'auth.forgot_link': 'Рамзро фаромӯш кардед?',
      'auth.forgot_title': 'Барқарор кардани рамз', 'auth.forgot_help': 'Email-и ҳисоби худро ворид кунед. Мо пайванди иваз кардани рамзро мефиристем.',
      'auth.send_reset': 'Фиристодани пайванд', 'auth.reset_sent': 'Агар бо ин email ҳисоб мавҷуд бошад, пайванди иваз кардани рамз фиристода шуд.',
      'auth.reset_title': 'Рамзи нав гузоред', 'auth.password_confirm': 'Рамзро такрор кунед',
      'auth.save_password': 'Захира кардани рамз', 'auth.reset_success': 'Рамз иваз шуд. Акнун ворид шавед.',
      'auth.back_login': 'Бозгашт ба даромадан',
      'auth.step_profile': 'Маълумоти ҳисоб', 'auth.step_learning': 'Интихоби забонҳо',
      'auth.step_profile_title': 'Ҳисоб созед', 'auth.step_learning_title': 'Забонҳоро интихоб кунед',
      'auth.learning_language': 'Забони омӯхташаванда', 'auth.learning_choose': '— забонро интихоб кунед —',
      'auth.study_hint': 'Дар оғоз танҳо луғати забони интихобшуда бор мешавад.',
      'auth.next_step': 'Давом', 'auth.back_step': 'Бозгашт',
      'auth.load_error': 'Барнома бор нашуд', 'auth.no_languages': 'Дар пойгоҳи додаҳо ҳоло забон нест',
      'err.network': 'Бо сервер алоқа нест', 'err.generic': 'Хатогӣ рух дод',
      'les.empty_title': 'Барои ин забон ҳоло дарс нест',
      'les.empty_text': 'Курс барои ин забон ҳоло омода нашудааст. Дарсҳо баъди илова шудан дар ин ҷо пайдо мешаванд. То он вақт, луғатро бинед ё забони дигареро интихоб кунед.',
      'les.open_dict': 'Кушодани луғат', 'les.change_course': 'Иваз кардани курс',
      'les.locked': 'Аввал дарсҳои пешинро гузаред', 'les.loading': 'Дарс омода мешавад…',
      'les.no_exercises': 'Барои машқҳои ин дарс ҳоло калима кам аст',
      'les.q_translate': 'Ин калима чӣ маъно дорад?', 'les.q_word': 'Инро чӣ тавр мегӯянд?',
      'les.q_match': 'Ҷуфтҳоро пайваст кунед', 'les.q_cognates': 'Калимаҳои хешро ёбед',
      'les.check': 'Санҷидан', 'les.next': 'Давом', 'les.correct': 'Дуруст!', 'les.wrong': 'Нодуруст',
      'les.right_answer': 'Ҷавоби дуруст:', 'les.done_title': 'Дарс гузашт!', 'les.xp_gained': 'XP',
      'les.accuracy': 'Дурустӣ', 'les.finish': 'Тайёр', 'les.again': 'Боз',
      'game.no_words': 'Барои бозӣ дар ин забон калима кам аст',
      'game.no_words_hint': 'Ба луғат калима илова кунед ё забони дигар интихоб намоед.',
      'game.done': 'Давра тамом шуд!', 'game.match_with': 'Муқоиса бо:', 'game.match_values': 'Калима ↔ маъно',
      'game.match_few': 'Байни ин забонҳо калимаи умумӣ ҳоло кам аст', 'game.streak': 'Силсила',
      'sub.title': 'Илова кардани ҷуфти калима',
      'sub.help': 'Калимаро бо забони худ ва тарҷумаи онро ба забони омӯхташаванда нависед. Мудир онро месанҷад ва ба луғат илова мекунад.',
      'sub.ui_lang': 'Забони калимаи шумо', 'sub.source': 'Калимаи шумо *', 'sub.source_ph': 'масалан: об',
      'sub.target_lang': 'Забони тарҷума *', 'sub.word': 'Калима бо ин забон *', 'sub.dialect': 'Лаҳҷа',
      'sub.ipa': 'Транскрипсия', 'sub.note': 'Эзоҳ (ихтиёрӣ)',
      'sub.send': 'Барои санҷиш фиристодан', 'sub.sent': 'Ташаккур! «{w}» барои санҷиш фиристода шуд',
      'sub.dup_title': 'Калимаҳои монанд аллакай ҳастанд:', 'sub.exact': 'мувофиқати дақиқ', 'sub.pending_tag': 'дар санҷиш',
      'cat.pending': 'Дар санҷиш',
      'vote.thanks': 'Овоз қабул шуд', 'vote.confirmed': '✓ «{w}» аз ҷониби ҷомеа тасдиқ шуд', 'vote.same': 'Шумо аллакай ҳамин тавр овоз додаед',
      'prof.account': 'Ҳисоб', 'prof.name': 'Ном', 'prof.bio': 'Дар бораи худ', 'prof.native': 'Забони модарӣ',
      'prof.save': 'Захира', 'prof.saved': 'Профил захира шуд', 'prof.logout': 'Баромадан', 'prof.admin': 'Панели мудир',
      'chat.channel': 'Канал', 'chat.group': 'Гурӯҳ', 'chat.direct': 'Чати шахсӣ', 'chat.you': 'Шумо',
      'chat.members': 'Аъзоён (@номҳо бо вергул)', 'chat.group_made': 'Гурӯҳ сохта шуд',
      'chat.sub_on': 'Шумо ба «{t}» обуна шудед', 'chat.sub_off': 'Шумо аз «{t}» обуна бекор кардед',
      'st.course': 'Курси фаъол: {l}', 'dict.load_more': 'Барои бор кардани калимаҳои дигар поён ҳаракат кунед',
    },
    fa: {
      'ui.loading': 'در حال بارگذاری…', 'ui.retry': 'تلاش دوباره',
      'auth.tagline': 'زبان‌های ایرانی، گام‌به‌گام',
      'auth.login_tab': 'ورود', 'auth.register_tab': 'ثبت‌نام',
      'auth.login_field': 'ایمیل یا نام کاربری', 'auth.password': 'گذرواژه', 'auth.email': 'ایمیل',
      'auth.username': 'نام کاربری (لاتین، عدد، _)', 'auth.name': 'نام نمایشی',
      'auth.native': 'زبان مادری', 'auth.native_none': '— انتخاب نشده —',
      'auth.ui_lang': 'زبان رابط',
      'auth.license': 'موافقم که مشارکت‌هایم در واژه‌نامه با پروانهٔ CC BY-SA 4.0 منتشر شود',
      'auth.login_btn': 'ورود', 'auth.register_btn': 'ساخت حساب',
      'auth.signup_prompt': 'حساب ندارید؟', 'auth.forgot_link': 'گذرواژه را فراموش کرده‌اید؟',
      'auth.forgot_title': 'بازیابی گذرواژه', 'auth.forgot_help': 'ایمیل حساب خود را وارد کنید. پیوند تغییر گذرواژه برایتان فرستاده می‌شود.',
      'auth.send_reset': 'ارسال پیوند', 'auth.reset_sent': 'اگر حسابی با این ایمیل وجود داشته باشد، پیوند تغییر گذرواژه ارسال شده است.',
      'auth.reset_title': 'گذرواژهٔ تازه انتخاب کنید', 'auth.password_confirm': 'تکرار گذرواژه',
      'auth.save_password': 'ذخیرهٔ گذرواژه', 'auth.reset_success': 'گذرواژه تغییر کرد. اکنون وارد شوید.',
      'auth.back_login': 'بازگشت به ورود',
      'auth.step_profile': 'اطلاعات حساب', 'auth.step_learning': 'انتخاب زبان‌ها',
      'auth.step_profile_title': 'حساب خود را بسازید', 'auth.step_learning_title': 'زبان‌ها را انتخاب کنید',
      'auth.learning_language': 'زبان مورد یادگیری', 'auth.learning_choose': '— یک زبان انتخاب کنید —',
      'auth.study_hint': 'در ابتدا فقط واژه‌نامهٔ زبان انتخاب‌شده بارگذاری می‌شود.',
      'auth.next_step': 'ادامه', 'auth.back_step': 'بازگشت',
      'auth.load_error': 'بارگذاری برنامه ممکن نشد', 'auth.no_languages': 'هنوز زبانی در پایگاه داده نیست',
      'err.network': 'ارتباط با سرور برقرار نشد', 'err.generic': 'مشکلی پیش آمد',
      'les.empty_title': 'برای این زبان هنوز درسی نیست',
      'les.empty_text': 'هنوز دوره‌ای برای این زبان آماده نشده است. درس‌ها پس از افزوده‌شدن در اینجا نمایش داده می‌شوند. فعلاً واژه‌نامه را ببینید یا زبان دیگری انتخاب کنید.',
      'les.open_dict': 'باز کردن واژه‌نامه', 'les.change_course': 'تغییر دوره',
      'les.locked': 'ابتدا درس‌های قبلی را بگذرانید', 'les.loading': 'در حال آماده‌سازی درس…',
      'les.no_exercises': 'برای تمرین‌های این درس هنوز واژهٔ کافی نیست',
      'les.q_translate': 'این واژه چه معنایی دارد؟', 'les.q_word': 'این را چگونه می‌گویند؟',
      'les.q_match': 'جفت‌ها را وصل کنید', 'les.q_cognates': 'واژه‌های هم‌ریشه را وصل کنید',
      'les.check': 'بررسی', 'les.next': 'ادامه', 'les.correct': 'درست!', 'les.wrong': 'نادرست',
      'les.right_answer': 'پاسخ درست:', 'les.done_title': 'درس تمام شد!', 'les.xp_gained': 'XP',
      'les.accuracy': 'دقت', 'les.finish': 'تمام', 'les.again': 'دوباره',
      'game.no_words': 'برای بازی در این زبان واژهٔ کافی نیست',
      'game.no_words_hint': 'به واژه‌نامه واژه اضافه کنید یا زبان دیگری انتخاب کنید.',
      'game.done': 'دور تمام شد!', 'game.match_with': 'مقایسه با:', 'game.match_values': 'واژه ↔ معنی',
      'game.match_few': 'میان این زبان‌ها هنوز واژهٔ مشترک کم است', 'game.streak': 'پیاپی',
      'sub.title': 'افزودن جفت واژه',
      'sub.help': 'واژه را به زبان خودتان و ترجمه‌اش را به زبان مورد یادگیری بنویسید. ناظر آن را بررسی و به واژه‌نامه اضافه می‌کند.',
      'sub.ui_lang': 'زبان واژهٔ شما', 'sub.source': 'واژهٔ شما *', 'sub.source_ph': 'مثلاً: آب',
      'sub.target_lang': 'زبان ترجمه *', 'sub.word': 'واژه به این زبان *', 'sub.dialect': 'گویش',
      'sub.ipa': 'آوانگاری', 'sub.note': 'توضیح (اختیاری)',
      'sub.send': 'ارسال برای بررسی', 'sub.sent': 'سپاس! «{w}» برای بررسی ارسال شد',
      'sub.dup_title': 'واژه‌های مشابه از پیش وجود دارند:', 'sub.exact': 'مطابقت کامل', 'sub.pending_tag': 'در انتظار بررسی',
      'cat.pending': 'در انتظار بررسی',
      'vote.thanks': 'رأی ثبت شد', 'vote.confirmed': '✓ «{w}» توسط جامعه تأیید شد', 'vote.same': 'شما قبلاً همین رأی را داده‌اید',
      'prof.account': 'حساب', 'prof.name': 'نام', 'prof.bio': 'دربارهٔ من', 'prof.native': 'زبان مادری',
      'prof.save': 'ذخیره', 'prof.saved': 'نمایه ذخیره شد', 'prof.logout': 'خروج', 'prof.admin': 'پنل ناظر',
      'chat.channel': 'کانال', 'chat.group': 'گروه', 'chat.direct': 'گفت‌وگوی خصوصی', 'chat.you': 'شما',
      'chat.members': 'اعضا (نام‌های کاربری با ویرگول)', 'chat.group_made': 'گروه ساخته شد',
      'chat.sub_on': 'عضو «{t}» شدید', 'chat.sub_off': 'عضویت در «{t}» لغو شد',
      'st.course': 'دورهٔ فعال: {l}', 'dict.load_more': 'برای بارگذاری واژه‌های بیشتر به پایین بروید',
    },
  };

  function at(key, vars) {
    let s = (AT[S.uiLang] && AT[S.uiLang][key]) || AT.en[key] || AT.ru[key] || key;
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }

  /* ----------------------------------------------------------------------
     Персидский интерфейс: добавляем в I18N
     ---------------------------------------------------------------------- */
  I18N.fa = {
    'nav.lessons': 'درس‌ها', 'nav.games': 'بازی‌ها', 'nav.dictionary': 'واژه‌نامه', 'nav.chats': 'گفت‌وگوها', 'nav.profile': 'نمایه',
    'common.back': 'بازگشت', 'common.listen': 'گوش دادن', 'common.new': 'جدید',
    'lessons.module_tag': 'مرحله ۱، بخش ۱', 'lessons.grammar_btn': 'راهنما', 'lessons.start': 'شروع',
    'lessons.switch_course': 'دوره‌های من و فهرست ۶۲ زبان', 'lessons.level_progress': 'پیشرفت سطح',
    'lessons.add_course_title': 'انتخاب دوره از میان ۶۲ زبان ایرانی', 'lessons.enrolled': 'فعال', 'lessons.select_course': 'یادگیری',
    'lessons.check_answer': 'بررسی پاسخ', 'lessons.next_step': 'پایان درس',
    'games.title': 'بازی‌های زبانی', 'games.play_btn': '← بازی',
    'games.fc_title': 'کارت‌های واژه', 'games.fc_desc': 'کارت‌های چرخان با آوانگاری، گویش و نمونه جمله.',
    'games.match_title': 'واژه‌های هم‌ریشه', 'games.match_desc': 'واژه‌های هم‌ریشه را در زبان‌های ایرانی وصل کنید.',
    'games.quiz_title': 'آزمون سریع', 'games.quiz_desc': 'آزمون سریع واژگان با امتیاز پیاپی.',
    'games.know': 'می‌دانم', 'games.repeat': 'تکرار', 'games.flip_hint': 'برای چرخاندن کارت بزنید',
    'dict.title': 'واژه‌نامه و واژه‌های هم‌ریشه', 'dict.add_word_short': '+ واژه', 'dict.all_langs': 'همهٔ زبان‌ها', 'dict.all_cats': 'همهٔ دسته‌ها',
    'dict.no_words': 'هنوز واژه‌ای برای این زبان در واژه‌نامه نیست. مطالب به‌تدریج افزوده می‌شوند.',
    'dict.no_matches': 'واژه‌ای با این جست‌وجو یا فیلتر پیدا نشد.',
    'dict.cognates_title': 'مقایسهٔ واژه‌های هم‌ریشه', 'dict.unverified_badge': 'تأییدنشده',
    'dict.unverified_note': 'ممکن است ترجمه تا زمان تأیید دقیق نباشد',
    'dict.vote_yes': 'درست', 'dict.vote_no': 'نادرست', 'dict.vote_unsure': 'نمی‌دانم',
    'submit.title': 'افزودن واژه به واژه‌نامه', 'submit.lang': 'زبان *', 'submit.dialect': 'گویش', 'submit.concept': 'مفهوم *',
    'submit.new_concept_toggle': 'پیشنهاد مفهوم جدید', 'submit.word': 'واژه *', 'submit.ipa': 'آوانگاری',
    'submit.example': 'جملهٔ نمونه', 'submit.example_tr': 'ترجمهٔ نمونه', 'submit.dup_warn': 'واژهٔ مشابه از پیش وجود دارد:',
    'submit.license': 'موافقم که این مشارکت با پروانهٔ باز CC BY-SA 4.0 منتشر شود.', 'submit.send_btn': 'افزودن به واژه‌نامه',
    'chats.title': 'گفت‌وگوها و کانال‌ها',
    'chats.search_ph': 'جستجوی کاربر یا کانال…', 'chats.new_group_btn': '+ گروه', 'chats.subscribe': 'عضویت', 'chats.subscribed': 'عضو هستید',
    'chats.channel_readonly': 'فقط مدیران کانال می‌توانند پیام منتشر کنند.', 'chats.input_ph': 'پیام بنویسید…', 'chats.send': 'ارسال',
    'profile.following': 'دنبال‌شونده', 'profile.followers': 'دنبال‌کننده', 'profile.channels_count': 'کانال‌ها',
    'profile.known_langs_title': 'زبان‌هایی که می‌دانم', 'profile.add_known_btn': '+ افزودن', 'profile.studying_langs_title': 'زبان‌های در حال یادگیری',
    'profile.achievements_title': 'دستاوردها', 'profile.app_lang_title': 'زبان برنامه',
    'profile.app_lang_desc': 'منوها، دکمه‌ها و درس‌ها در کل برنامه تغییر می‌کنند',
    'profile.theme_title': 'ظاهر برنامه', 'profile.theme_light': 'روشن', 'profile.theme_dark': 'تیره',
    'profile.rankings_btn': 'رتبه‌بندی', 'profile.settings_btn': 'تنظیمات', 'profile.level_label': 'سطح', 'profile.next_level_xp': 'تا سطح بعد',
    'profile.subscribed_to_title': 'اشتراک‌ها و دنبال‌شوندگان', 'profile.followed_users_tab': 'افراد', 'profile.followed_channels_tab': 'کانال‌ها',
    'settings.title': 'تنظیمات برنامه', 'settings.display_title': 'نمایش و تلفظ', 'settings.ipa_toggle': 'نمایش آوانگاری',
    'settings.audio_toggle': 'پخش خودکار تلفظ', 'settings.privacy_title': 'اعلان‌ها و جامعه', 'settings.notif_toggle': 'اعلان رأی‌ها و پیام‌ها',
    'rankings.title': 'رتبهٔ یادگیرندگان', 'rankings.all_langs': 'رتبهٔ کلی', 'rankings.you_badge': 'شما',
  };

  /* ----------------------------------------------------------------------
     Состояние адаптера
     ---------------------------------------------------------------------- */
  const BOOT = {
    phase: 'loading', error: '', mode: 'login', authError: '', authInfo: '',
    busy: false, resetSent: false, resetUid: '', resetToken: '',
  };
  let REG_STEP = 1;
  let REG_DRAFT = {
    name: '', username: '', email: '', password: '', license: false,
    nativeLanguage: '', studyLanguage: '',
  };
  let CATS = {};
  let BASE_CONCEPTS = [];
  let PENDING_CONCEPTS = [];
  const COURSE_LOADING = {};
  const DATA_LOADS = {
    words: { loaded: false, promise: null, error: null },
    threads: { loaded: false, promise: null, error: null },
    social: { loaded: false, promise: null, error: null },
    achievements: { loaded: false, promise: null, error: null },
  };
  const WORD_PAGE_SIZE = 100;
  const WORD_PAGER = {
    language: '',
    offset: 0,
    total: 0,
    hasMore: false,
    loading: false,
    error: null,
    generation: 0,
  };
  const COMPARISON_CACHE = new Map();
  let wordObserver = null;

  const EMBLEM = `<svg viewBox="0 0 100 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="ariaAuthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8"/><stop offset="50%" stop-color="#4353D8"/><stop offset="100%" stop-color="#7C3AED"/>
    </linearGradient></defs>
    <rect width="100" height="100" rx="22" fill="url(#ariaAuthGrad)"/>
    <g fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linejoin="round">
      <polygon points="50,14 86,50 50,86 14,50"/><rect x="30" y="30" width="40" height="40"/>
      <polygon points="50,30 70,50 50,70 30,50"/><rect x="40" y="40" width="20" height="20"/>
    </g>
    <text x="50" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Noto Sans, sans-serif" font-weight="800" font-size="15">A</text>
  </svg>`;

  const INPUT_CLS = 'w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs';
  const CARD_CLS = 'bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl';
  const BTN_PRIMARY = 'w-full py-3 rounded-xl bg-cobaltBrand hover:bg-cobaltHover disabled:opacity-40 text-white text-xs font-bold transition';

  /* ----------------------------------------------------------------------
     HTTP
     ---------------------------------------------------------------------- */
  function csrfToken() {
    const m = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  async function api(path, opts) {
    opts = opts || {};
    const init = {
      method: opts.method || (opts.body !== undefined ? 'POST' : 'GET'),
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    };
    if (opts.body !== undefined) {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opts.body);
    }
    if (init.method !== 'GET') init.headers['X-CSRFToken'] = csrfToken();
    let res;
    try {
      res = await fetch(path, init);
    } catch (e) {
      const err = new Error(at('err.network'));
      err.code = 'network';
      throw err;
    }
    let data = null;
    try { data = await res.json(); } catch (e) { /* не JSON */ }
    if (!res.ok) {
      const err = new Error((data && data.message) || at('err.generic'));
      err.code = (data && data.error) || 'error';
      err.status = res.status;
      if (res.status === 401 && !opts.quiet401) sessionLost();
      throw err;
    }
    return data;
  }

  function sessionLost() {
    if (BOOT.phase !== 'ready') return;
    S.me = null;
    BOOT.phase = 'auth';
    BOOT.mode = 'login';
    history.replaceState(null, '', '/login');
    A.render();
  }

  function say(msg) { A.showStatus(msg); }
  function warn(e) { A.showStatus('⚠ ' + (e && e.message ? e.message : at('err.generic'))); }

  /* ----------------------------------------------------------------------
     Данные
     ---------------------------------------------------------------------- */
  function fillTitle(t) {
    t = t || {};
    const any = t.en || t.ru || t.tgk || t.fa || Object.values(t)[0] || '';
    const out = {};
    UI_LANGS.forEach((l) => { out[l] = t[l] || any; });
    return out;
  }

  function catName(code) {
    if (code === 'pending') return at('cat.pending');
    const c = CATS[code];
    return (c && (c[S.uiLang] || c.en)) || code;
  }

  function localizeConcepts() {
    S.concepts.forEach((c) => {
      if (c.code === undefined) c.code = c.category;
      c.category = catName(c.code);
    });
  }

  function rebuildConcepts() {
    S.concepts = BASE_CONCEPTS.concat(PENDING_CONCEPTS);
    localizeConcepts();
  }

  function applyMe(me) {
    S.me = me;
    S.userXP = me.xp;
    S.userStreak = me.streak;
    S.settings = Object.assign({ showIPA: true, autoAudio: true, notifications: true }, me.settings || {});
    S.knownLanguages = (me.knownLanguages || []).filter((k) => k.iso)
      .map((k) => ({ iso: k.iso, level: k.levelLabel, levelCode: k.level }));
    S.enrolledCourses = (me.enrolled || []).map((e) => e.iso).filter(Boolean);
    S.courseLevels = {};
    (me.enrolled || []).forEach((e) => { S.courseLevels[e.iso] = e.level; });
  }

  async function loadWords() {
    const language = S.activeCourseIso;
    const generation = ++WORD_PAGER.generation;
    Object.assign(WORD_PAGER, {
      language, offset: 0, total: 0, hasMore: false, loading: false, error: null,
    });
    S.words = [];
    S.concepts = [];
    S.comparisonWords = [];
    PENDING_CONCEPTS = [];
    COMPARISON_CACHE.clear();
    const d = await api('/api/words?ui=' + encodeURIComponent(S.uiLang) +
      '&lang=' + encodeURIComponent(language) + '&limit=' + WORD_PAGE_SIZE +
      '&offset=0&include=concepts');
    if (generation !== WORD_PAGER.generation || language !== S.activeCourseIso) return;
    S.words = d.words;
    PENDING_CONCEPTS = d.concepts;
    BASE_CONCEPTS = d.catalogConcepts || [];
    CATS = d.categories || {};
    WORD_PAGER.offset = d.words.length;
    WORD_PAGER.total = d.total;
    WORD_PAGER.hasMore = d.words.length > 0 && WORD_PAGER.offset < WORD_PAGER.total;
    rebuildConcepts();
    loadComparisonsForWords(S.words).catch(warn);
  }

  function resetDictionaryForCourse(language) {
    WORD_PAGER.generation += 1;
    Object.assign(WORD_PAGER, {
      language, offset: 0, total: 0, hasMore: false, loading: false, error: null,
    });
    if (wordObserver) {
      wordObserver.disconnect();
      wordObserver = null;
    }
    S.words = [];
    S.concepts = [];
    S.comparisonWords = [];
    S.dictLangFilter = language;
    S.dictPrimaryTarget = language;
    S.dictTargetLangs = [language];
    S.dictCatFilter = 'all';
    PENDING_CONCEPTS = [];
    BASE_CONCEPTS = [];
    CATS = {};
    COMPARISON_CACHE.clear();
    DATA_LOADS.words.loaded = false;
    DATA_LOADS.words.promise = null;
    DATA_LOADS.words.error = null;
  }

  async function loadMoreWords() {
    if (WORD_PAGER.loading || !WORD_PAGER.hasMore ||
        WORD_PAGER.language !== S.activeCourseIso) return;
    const language = WORD_PAGER.language;
    const generation = WORD_PAGER.generation;
    const offset = WORD_PAGER.offset;
    WORD_PAGER.loading = true;
    WORD_PAGER.error = null;
    if (S.activeTab === 'dictionary') A.render();

    try {
      const d = await api('/api/words?ui=' + encodeURIComponent(S.uiLang) +
        '&lang=' + encodeURIComponent(language) + '&limit=' + WORD_PAGE_SIZE +
        '&offset=' + offset);
      if (generation !== WORD_PAGER.generation || language !== S.activeCourseIso) return;
      const existing = new Set(S.words.map((word) => word.id));
      const newWords = d.words.filter((word) => !existing.has(word.id));
      S.words.push(...newWords);
      const existingPending = new Set(PENDING_CONCEPTS.map((concept) => concept.id));
      PENDING_CONCEPTS.push(...d.concepts.filter((concept) => !existingPending.has(concept.id)));
      WORD_PAGER.offset = offset + d.words.length;
      WORD_PAGER.total = d.total;
      WORD_PAGER.hasMore = d.words.length > 0 && WORD_PAGER.offset < WORD_PAGER.total;
      WORD_PAGER.loading = false;
      rebuildConcepts();
      if (S.activeTab === 'dictionary') A.render();
      loadComparisonsForWords(newWords).catch(warn);
    } catch (error) {
      if (generation !== WORD_PAGER.generation || language !== S.activeCourseIso) return;
      WORD_PAGER.loading = false;
      WORD_PAGER.error = error;
      if (S.activeTab === 'dictionary') A.render();
    }
  }

  function comparisonCache(language) {
    if (!COMPARISON_CACHE.has(language)) {
      COMPARISON_CACHE.set(language, { loaded: new Set(), inFlight: new Set() });
    }
    return COMPARISON_CACHE.get(language);
  }

  async function loadComparisonWords(language, conceptIds) {
    const generation = WORD_PAGER.generation;
    const cache = comparisonCache(language);
    const missing = conceptIds.filter((id) => !cache.loaded.has(id) && !cache.inFlight.has(id));
    if (!missing.length) return;
    missing.forEach((id) => cache.inFlight.add(id));
    try {
      const query = '/api/words?ui=' + encodeURIComponent(S.uiLang) +
        '&lang=' + encodeURIComponent(language) + '&concept_ids=' +
        encodeURIComponent(missing.join(',')) + '&limit=500&offset=0';
      const d = await api(query);
      if (generation !== WORD_PAGER.generation) return;
      const existing = new Set(S.comparisonWords.map((word) => word.id));
      S.comparisonWords.push(...d.words.filter((word) => !existing.has(word.id)));
      missing.forEach((id) => cache.loaded.add(id));
      if (S.activeTab === 'dictionary') A.render();
    } catch (error) {
      if (generation === WORD_PAGER.generation) warn(error);
    } finally {
      missing.forEach((id) => cache.inFlight.delete(id));
    }
  }

  async function loadComparisonsForWords(words) {
    const conceptIds = [...new Set(words
      .map((word) => word.conceptId)
      .filter((id) => /^c\d+$/.test(id))
      .map((id) => id.slice(1)))];
    const languages = S.dictTargetLangs.filter((iso) => iso !== WORD_PAGER.language);
    for (let i = 0; i < conceptIds.length; i += 100) {
      const batch = conceptIds.slice(i, i + 100);
      await Promise.all(languages.map((iso) => loadComparisonWords(iso, batch)));
    }
  }

  function attachWordPagination(container) {
    if (wordObserver) {
      wordObserver.disconnect();
      wordObserver = null;
    }
    const list = container.querySelector('#dict-word-list');
    if (!list || (!WORD_PAGER.hasMore && !WORD_PAGER.loading && !WORD_PAGER.error)) return;
    const sentinel = document.createElement('div');
    sentinel.id = 'dict-load-more';
    sentinel.className = 'text-center text-xs text-inkMuted py-4';
    sentinel.setAttribute('aria-live', 'polite');
    if (WORD_PAGER.error) {
      sentinel.innerHTML = `${h(WORD_PAGER.error.message || at('err.generic'))}<button type="button" onclick="AriaApp.loadMoreDictionaryWords()" class="${BTN_PRIMARY}">${h(at('ui.retry'))}</button>`;
    } else if (WORD_PAGER.loading) {
      sentinel.textContent = at('ui.loading');
    } else {
      sentinel.textContent = at('dict.load_more');
    }
    list.appendChild(sentinel);
    if (!WORD_PAGER.hasMore || WORD_PAGER.loading || WORD_PAGER.error) return;

    if (typeof IntersectionObserver === 'undefined') {
      sentinel.innerHTML = `<button type="button" onclick="AriaApp.loadMoreDictionaryWords()" class="${BTN_PRIMARY}">${h(at('dict.load_more'))}</button>`;
      return;
    }
    wordObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        wordObserver.disconnect();
        wordObserver = null;
        loadMoreWords();
      }
    }, { rootMargin: '100px' });
    wordObserver.observe(sentinel);
  }

  A.loadMoreDictionaryWords = function () {
    loadMoreWords();
  }

  async function loadCourse(iso) {
    const d = await api('/api/courses/' + encodeURIComponent(iso) + '/path');
    S.courseLessons[iso] = d.lessons.map((l) => ({
      id: l.id, title: fillTitle(l.title), status: l.status, xp: l.xp, unitId: l.unitId,
    }));
  }

  async function loadAchievements() {
    const d = await api('/api/me');
    if (d.achievements) S.achievements = d.achievements;
    if (d.me) applyMe(d.me);
  }

  function mergeUsers(list) {
    list.forEach((u) => {
      const card = { id: u.id, name: u.name, handle: u.handle, bio: u.bio || '', isFollowing: !!u.isFollowing, followsYou: !!u.followsYou };
      const ex = S.socialUsers.find((x) => x.id === u.id);
      if (ex) Object.assign(ex, card); else S.socialUsers.push(card);
    });
  }

  async function loadSocial() {
    const d = await api('/api/social');
    mergeUsers(d.following.concat(d.followers));
  }

  function initials(text) {
    return String(text || '?').trim().slice(0, 2).toUpperCase();
  }

  function fmtTime(iso) {
    try { return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
  }

  function msgView(m) {
    return {
      id: m.id,
      sender: m.mine ? at('chat.you') : (m.sender && m.sender.name) || '',
      text: m.text,
      time: fmtTime(m.time),
      mine: !!m.mine,
      rtl: ARABIC_RE.test(m.text),
    };
  }

  const blankMsg = () => ({ id: 0, sender: '', text: '', time: '', mine: false, rtl: false, blank: true });

  function mapThread(t, prev) {
    const isChannel = t.type === 'channel';
    const lang = isChannel && t.langIso ? S.languages.find((l) => l.iso === t.langIso) : null;
    const ui = S.uiLang;
    let messages = prev && prev.messages && prev.messages.some((m) => !m.blank) ? prev.messages : null;
    if (!messages) {
      messages = t.last
        ? [{ id: 0, sender: t.last.sender, text: t.last.text, time: fmtTime(t.last.time), mine: false, rtl: ARABIC_RE.test(t.last.text) }]
        : [blankMsg()];
    }
    return {
      id: isChannel ? 'ch_' + t.langIso : 't' + t.id,
      serverId: t.id,
      type: t.type,
      langIso: t.langIso || '',
      title: isChannel && lang ? `${lang.name[ui]} (${lang.iso}) — ${at('chat.channel')}` : t.title,
      badge: isChannel
        ? `${at('chat.channel')} · ${lang ? lang.subgroup : ''}`
        : (t.type === 'direct' ? at('chat.direct') : at('chat.group')),
      avatar: isChannel && lang ? lang.glyph : initials(t.title),
      rtl: lang ? !!lang.rtl : false,
      subscribers: t.subscribers,
      subscribed: t.subscribed,
      unread: t.unread,
      canPost: t.canPost,
      messages,
    };
  }

  async function loadThreads() {
    const d = await api('/api/threads');
    const prev = new Map(S.threads.map((t) => [t.id, t]));
    S.threads = d.threads.map((t) => {
      const key = t.type === 'channel' ? 'ch_' + t.langIso : 't' + t.id;
      return mapThread(t, prev.get(key));
    });
    updateChatDot();
  }

  const DATA_LOADERS = {
    words: loadWords,
    threads: loadThreads,
    social: loadSocial,
    achievements: loadAchievements,
  };

  function ensureData(key) {
    const state = DATA_LOADS[key];
    const loader = DATA_LOADERS[key];
    if (!state || !loader) throw new Error('Unknown lazy data: ' + key);
    if (state.loaded) return Promise.resolve();
    if (state.promise) return state.promise;

    state.error = null;
    const promise = loader().then(() => {
      if (state.promise === promise) state.loaded = true;
    }).catch((error) => {
      if (state.promise === promise) state.error = error;
      throw error;
    }).finally(() => {
      if (state.promise === promise) state.promise = null;
    });
    state.promise = promise;
    return promise;
  }

  function renderLazyData(container, key) {
    const state = DATA_LOADS[key];
    if (state.loaded) return false;
    const tab = S.activeTab;
    const screen = S.subScreen;
    if (!state.promise && !state.error) {
      ensureData(key).then(() => {
        if (S.activeTab === tab && S.subScreen === screen) A.render();
      }).catch(() => {
        if (S.activeTab === tab && S.subScreen === screen) A.render();
      });
    }

    const status = state.error
      ? `${h(state.error.message || at('err.generic'))}<button type="button" onclick="AriaApp.retryLazyData('${key}')" class="${BTN_PRIMARY}">${h(at('ui.retry'))}</button>`
      : h(at('ui.loading'));
    container.innerHTML = `<div class="text-center text-xs text-inkMuted py-10 space-y-3">${status}</div>`;
    return true;
  }

  function updateChatDot() {
    const any = S.threads.some((t) => t.subscribed && t.unread > 0);
    const dot = document.getElementById('chat-unread-dot');
    if (dot) dot.classList.toggle('hidden', !any);
  }

  function fixDictDefaults() {
    const have = new Set(S.languages.map((l) => l.iso));
    if (!have.has(S.activeCourseIso)) S.activeCourseIso = S.languages[0].iso;
    S.dictTargetLangs = [S.activeCourseIso];
    S.dictPrimaryTarget = S.activeCourseIso;
    S.dictLangFilter = S.activeCourseIso;
    S.dictCatFilter = 'all';
  }

  /* ----------------------------------------------------------------------
     Запуск
     ---------------------------------------------------------------------- */
  function resetDemoState() {
    S.words = []; S.concepts = []; S.comparisonWords = []; S.threads = []; S.courseLessons = {}; S.socialUsers = [];
    S.leaderboardEntries = []; S.achievements = []; S.knownLanguages = []; S.enrolledCourses = [];
    S.courseLevels = {}; S.userXP = 0; S.userStreak = 0; S.me = null;
    S.selectedConceptId = null; S.activeLessonId = null;
    WORD_PAGER.generation += 1;
    Object.assign(WORD_PAGER, {
      language: '', offset: 0, total: 0, hasMore: false, loading: false, error: null,
    });
    if (wordObserver) {
      wordObserver.disconnect();
      wordObserver = null;
    }
    COMPARISON_CACHE.clear();
    Object.keys(DATA_LOADS).forEach((key) => {
      DATA_LOADS[key].loaded = false;
      DATA_LOADS[key].promise = null;
      DATA_LOADS[key].error = null;
    });
  }

  function savedUi() {
    try {
      const v = localStorage.getItem('aria.ui');
      if (UI_LANGS.includes(v)) return v;
    } catch (e) { /* нет доступа к хранилищу */ }
    const nav = (navigator.language || 'ru').slice(0, 2).toLowerCase();
    if (nav === 'tg') return 'tgk';
    return UI_LANGS.includes(nav) ? nav : 'ru';
  }

  async function boot() {
    BOOT.phase = 'loading';
    A.render();
    try {
      const d = await api('/api/bootstrap?ui=' + encodeURIComponent(S.uiLang), { quiet401: true });
      if (!d.languages.length) throw new Error(at('auth.no_languages'));
      S.languages = d.languages;
      CATS = {};
      BASE_CONCEPTS = [];
      PENDING_CONCEPTS = [];
      fixDictDefaults();
      rebuildConcepts();
      if (d.me) {
        await startSession(d.me);
      } else {
        BOOT.phase = 'auth';
        if (location.pathname === '/') history.replaceState(null, '', '/login');
        A.render();
      }
    } catch (e) {
      BOOT.phase = 'error';
      BOOT.error = e.message;
      A.render();
    }
  }

  async function startSession(me) {
    applyMe(me);
    history.replaceState(null, '', '/');
    if (me.uiLang && me.uiLang !== S.uiLang) A.setUILang(me.uiLang);
    const enrolledActive = (me.enrolled || []).find((e) => e.active) || (me.enrolled || [])[0];
    if (enrolledActive && S.languages.some((l) => l.iso === enrolledActive.iso)) S.activeCourseIso = enrolledActive.iso;
    fixDictDefaults();
    BOOT.phase = 'ready';
    S.activeTab = 'lessons';
    S.subScreen = null;
    A.updateBottomNavUI();
    A.render();
    startPolling();
  }

  A.retryLazyData = function (key) {
    ensureData(key).then(() => A.render()).catch(() => A.render());
  };

  A.init = function () {
    resetDemoState();
    const route = authRouteFromLocation();
    BOOT.mode = route.mode;
    BOOT.resetUid = route.uid || '';
    BOOT.resetToken = route.token || '';
    try {
      if (localStorage.getItem('aria.dark') === '1') document.documentElement.classList.add('dark');
    } catch (e) { /* ignore */ }
    A.setUILang(savedUi());
    A.updateBottomNavUI();
    boot();
  };

  A.bootRetry = function () { boot(); };

  /* ----------------------------------------------------------------------
     render: экраны загрузки/входа, сохранение ввода и фокуса
     ---------------------------------------------------------------------- */
  const origRender = A.render;
  let lastScreenKey = '';

  function authRouteFromLocation() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const resetMatch = path.match(/^\/reset-password\/([^/]+)\/([^/]+)$/);
    if (resetMatch) {
      return {
        mode: 'reset',
        uid: decodeURIComponent(resetMatch[1]),
        token: decodeURIComponent(resetMatch[2]),
      };
    }
    if (path === '/sign_up') return { mode: 'register' };
    if (path === '/forgot-password') return { mode: 'forgot' };
    return { mode: 'login' };
  }

  window.addEventListener('popstate', function () {
    if (BOOT.phase !== 'auth') return;
    const route = authRouteFromLocation();
    BOOT.mode = route.mode;
    BOOT.resetUid = route.uid || '';
    BOOT.resetToken = route.token || '';
    BOOT.authError = '';
    BOOT.authInfo = '';
    BOOT.resetSent = false;
    REG_STEP = 1;
    A.render();
  });

  function screenKey() {
    return [BOOT.phase, BOOT.mode, REG_STEP, S.activeTab, S.subScreen].join('|');
  }

  function snapshotFields(main) {
    const fields = Array.from(main.querySelectorAll('input, textarea'));
    const active = document.activeElement;
    return {
      values: fields.map((f) => ({ type: f.type, value: f.value })),
      focusIndex: fields.indexOf(active),
      selStart: active && active.selectionStart,
      selEnd: active && active.selectionEnd,
    };
  }

  function restoreFields(main, snap) {
    const fields = Array.from(main.querySelectorAll('input, textarea'));
    if (fields.length !== snap.values.length) return;
    const textual = ['text', 'search', 'password', 'email', 'textarea', 'tel', 'url'];
    fields.forEach((f, i) => {
      const old = snap.values[i];
      if (old.type !== f.type || !textual.includes(f.type)) return;
      if (f.value !== old.value) f.value = old.value;
    });
    if (snap.focusIndex >= 0 && fields[snap.focusIndex]) {
      const f = fields[snap.focusIndex];
      f.focus();
      try { f.setSelectionRange(snap.selStart, snap.selEnd); } catch (e) { /* не текстовое поле */ }
    }
  }

  function chrome(visible) {
    const nav = document.querySelector('nav[aria-label="Bottom Navigation"]');
    if (nav) nav.classList.toggle('hidden', !visible);
    if (!visible) {
      const header = document.getElementById('top-app-header');
      if (header) header.classList.add('hidden');
    }
  }

  A.render = function () {
    const main = document.getElementById('main-view');
    if (!main) return;
    const key = screenKey();
    const snap = key === lastScreenKey ? snapshotFields(main) : null;

    if (BOOT.phase !== 'ready') {
      chrome(false);
      renderBoot(main);
    } else {
      chrome(true);
      origRender.call(this);
    }
    if (snap) restoreFields(main, snap);
    lastScreenKey = key;
  };

  function langSwitcher() {
    const labels = { ru: 'RU', tgk: 'TGK', en: 'EN', fa: 'FA' };
    return `<div class="flex justify-center gap-1.5">${UI_LANGS.map((l) => `
      <button type="button" onclick="AriaApp.setUILang('${l}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
        S.uiLang === l ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-inkMuted'
      }">${labels[l]}</button>`).join('')}</div>`;
  }

  function brandHeader() {
    return `
      <div class="flex flex-col items-center gap-2 pt-6">
        <div class="w-16 h-16 rounded-2xl overflow-hidden shadow-sm">${EMBLEM}</div>
        <h1 class="text-2xl font-extrabold text-inkPrimary dark:text-white tracking-tight">Aria</h1>
        <p class="text-xs text-inkMuted dark:text-slate-400 text-center">${h(at('auth.tagline'))}</p>
      </div>`;
  }

  function renderBoot(main) {
    if (BOOT.phase === 'loading') {
      main.innerHTML = `${brandHeader()}<div class="text-center text-xs text-inkMuted py-8">${h(at('ui.loading'))}</div>`;
      return;
    }
    if (BOOT.phase === 'error') {
      main.innerHTML = `${brandHeader()}
        <div class="${CARD_CLS} p-5 space-y-3 text-center">
          <div class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.load_error'))}</div>
          <div class="text-xs text-inkMuted">${h(BOOT.error)}</div>
          <button type="button" onclick="AriaApp.bootRetry()" class="${BTN_PRIMARY}">${h(at('ui.retry'))}</button>
        </div>`;
      return;
    }
    renderAuth(main);
  }

  function renderAuth(main) {
    const reg = BOOT.mode === 'register';
    const forgot = BOOT.mode === 'forgot';
    const reset = BOOT.mode === 'reset';
    const nativeOptions = S.languages.map((l) =>
      `<option value="${h(l.iso)}" ${REG_DRAFT.nativeLanguage === l.iso ? 'selected' : ''}>${h(l.name[S.uiLang] || l.name.en)} (${h(l.iso)})</option>`
    ).join('');
    const studyOptions = S.languages.filter((l) => l.isStudyLanguage !== false).map((l) =>
      `<option value="${h(l.iso)}" ${REG_DRAFT.studyLanguage === l.iso ? 'selected' : ''}>${h(l.name[S.uiLang] || l.name.en)} (${h(l.iso)})</option>`
    ).join('');
    const profileStep = reg && REG_STEP === 1;
    let fields;
    let submitLabel;
    if (reg) {
      fields = profileStep ? `
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.step_profile_title'))}</h2>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.name'))}</label>
          <input id="au-name" type="text" required maxlength="60" value="${h(REG_DRAFT.name)}" oninput="AriaApp.authDraft('name', this.value)" autocomplete="name" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.username'))}</label>
          <input id="au-username" type="text" required minlength="3" maxlength="30" pattern="[A-Za-z0-9_@]{3,31}" value="${h(REG_DRAFT.username)}" oninput="AriaApp.authDraft('username', this.value)" autocomplete="username" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.email'))}</label>
          <input id="au-email" type="email" required maxlength="254" value="${h(REG_DRAFT.email)}" oninput="AriaApp.authDraft('email', this.value)" autocomplete="email" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password'))}</label>
          <input id="au-pass" type="password" required minlength="8" value="${h(REG_DRAFT.password)}" oninput="AriaApp.authDraft('password', this.value)" autocomplete="new-password" class="${INPUT_CLS}" /></div>
        <label class="flex items-start gap-2 text-[11.5px] text-inkMuted dark:text-slate-300 cursor-pointer">
          <input id="au-license" type="checkbox" required ${REG_DRAFT.license ? 'checked' : ''} onchange="AriaApp.authDraft('license', this.checked)" class="mt-0.5 rounded text-cobaltBrand" />
          <span>${h(at('auth.license'))}</span>
        </label>` : `
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.step_learning_title'))}</h2>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.native'))}</label>
          <select id="au-native" onchange="AriaApp.authDraft('nativeLanguage', this.value)" class="${INPUT_CLS}">
            <option value="" ${REG_DRAFT.nativeLanguage ? '' : 'selected'}>${h(at('auth.native_none'))}</option>${nativeOptions}
          </select></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.learning_language'))}</label>
          <select id="au-study" required onchange="AriaApp.authDraft('studyLanguage', this.value)" class="${INPUT_CLS}">
            <option value="" disabled ${REG_DRAFT.studyLanguage ? '' : 'selected'}>${h(at('auth.learning_choose'))}</option>${studyOptions}
          </select>
          <p class="mt-1 text-[11px] text-inkMuted dark:text-slate-400">${h(at('auth.study_hint'))}</p>
        </div>
        <button type="button" onclick="AriaApp.authBackToProfile()" class="w-full py-2 rounded-xl border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('auth.back_step'))}</button>`;
      submitLabel = at(profileStep ? 'auth.next_step' : 'auth.register_btn');
    } else if (forgot) {
      fields = `<h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.forgot_title'))}</h2>
        <p class="text-xs text-inkMuted dark:text-slate-400">${h(at('auth.forgot_help'))}</p>
        ${BOOT.resetSent
          ? `<p class="rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">${h(at('auth.reset_sent'))}</p>`
          : `<div><label class="block text-[11px] font-bold mb-1">${h(at('auth.email'))}</label>
              <input id="au-reset-email" type="email" required maxlength="254" autocomplete="email" class="${INPUT_CLS}" /></div>`}`;
      submitLabel = at('auth.send_reset');
    } else if (reset) {
      fields = `<h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.reset_title'))}</h2>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password'))}</label>
          <input id="au-pass" type="password" required minlength="8" autocomplete="new-password" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password_confirm'))}</label>
          <input id="au-pass-confirm" type="password" required minlength="8" autocomplete="new-password" class="${INPUT_CLS}" /></div>`;
      submitLabel = at('auth.save_password');
    } else {
      fields = `<div><label class="block text-[11px] font-bold mb-1">${h(at('auth.login_field'))}</label>
          <input id="au-login" type="text" required autocomplete="username" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password'))}</label>
          <input id="au-pass" type="password" required autocomplete="current-password" class="${INPUT_CLS}" /></div>`;
      submitLabel = at('auth.login_btn');
    }

    const authLinks = reg
      ? `<a href="/login" onclick="AriaApp.authNavigate('login', event)" class="text-xs font-semibold text-cobaltBrand">${h(at('auth.back_login'))}</a>`
      : (forgot || reset)
        ? `<a href="/login" onclick="AriaApp.authNavigate('login', event)" class="text-xs font-semibold text-cobaltBrand">${h(at('auth.back_login'))}</a>`
        : `<div class="pt-1 text-center text-xs">
            <p class="text-inkMuted">${h(at('auth.signup_prompt'))}
              <a href="/sign_up" onclick="AriaApp.authNavigate('register', event)" class="font-bold text-cobaltBrand">${h(at('auth.register_tab'))}</a>
            </p>
            <a href="/forgot-password" onclick="AriaApp.authNavigate('forgot', event)" class="mt-2 inline-block font-semibold text-cobaltBrand">${h(at('auth.forgot_link'))}</a>
          </div>`;
    main.innerHTML = `
      ${brandHeader()}
      ${langSwitcher()}
      ${reg ? `
          <div class="grid grid-cols-2 gap-2 text-center text-[10.5px] font-bold">
            <div class="rounded-xl border px-2 py-2 ${profileStep ? 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand' : 'border-paperBorder dark:border-slateBorder text-inkMuted'}">
              1. ${h(at('auth.step_profile'))}
            </div>
            <div class="rounded-xl border px-2 py-2 ${!profileStep ? 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand' : 'border-paperBorder dark:border-slateBorder text-inkMuted'}">
              2. ${h(at('auth.step_learning'))}
            </div>
          </div>
      ` : ''}
      <form onsubmit="AriaApp.authSubmit(event)" class="${CARD_CLS} p-4 space-y-3 shadow-2xs">
        ${BOOT.authInfo ? `<div class="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11.5px] text-emerald-700 dark:text-emerald-300 font-medium">${h(BOOT.authInfo)}</div>` : ''}
        ${BOOT.authError ? `<div class="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-[11.5px] text-red-600 dark:text-red-400 font-medium">${h(BOOT.authError)}</div>` : ''}
        ${fields}
        ${!(forgot && BOOT.resetSent) ? `<button type="submit" ${BOOT.busy ? 'disabled' : ''} class="${BTN_PRIMARY}">${h(submitLabel)}</button>` : ''}
        <div class="text-center">${authLinks}</div>
      </form>`;
  }

  A.authDraft = function (field, value) {
    if (Object.prototype.hasOwnProperty.call(REG_DRAFT, field)) REG_DRAFT[field] = value;
  };

  A.authBackToProfile = function () {
    REG_STEP = 1;
    BOOT.authError = '';
    A.render();
  };

  A.authNavigate = function (mode, event) {
    if (event) event.preventDefault();
    const routes = { login: '/login', register: '/sign_up', forgot: '/forgot-password' };
    if (!routes[mode]) return;
    history.pushState(null, '', routes[mode]);
    BOOT.mode = mode;
    BOOT.authError = '';
    BOOT.authInfo = '';
    BOOT.resetSent = false;
    BOOT.resetUid = '';
    BOOT.resetToken = '';
    REG_STEP = 1;
    REG_DRAFT = {
      name: '', username: '', email: '', password: '', license: false,
      nativeLanguage: '', studyLanguage: '',
    };
    A.render();
  };

  A.authMode = function (mode) { A.authNavigate(mode); };

  A.authSubmit = async function (event) {
    event.preventDefault();
    const val = (id) => (document.getElementById(id) || {}).value || '';
    const reg = BOOT.mode === 'register';
    if (BOOT.mode === 'forgot') {
      BOOT.busy = true;
      BOOT.authError = '';
      A.render();
      try {
        await api('/api/auth/password-reset', { body: { email: val('au-reset-email').trim() } });
        BOOT.resetSent = true;
      } catch (e) {
        BOOT.authError = e.message;
      }
      BOOT.busy = false;
      A.render();
      return;
    }
    if (BOOT.mode === 'reset') {
      BOOT.busy = true;
      BOOT.authError = '';
      A.render();
      try {
        await api('/api/auth/password-reset/confirm', {
          body: {
            uid: BOOT.resetUid, token: BOOT.resetToken,
            password: val('au-pass'), passwordConfirmation: val('au-pass-confirm'),
          },
        });
        history.replaceState(null, '', '/login');
        BOOT.mode = 'login';
        BOOT.authInfo = at('auth.reset_success');
        BOOT.resetUid = '';
        BOOT.resetToken = '';
      } catch (e) {
        BOOT.authError = e.message;
      }
      BOOT.busy = false;
      A.render();
      return;
    }
    if (reg && REG_STEP === 1) {
      REG_DRAFT.name = val('au-name').trim();
      REG_DRAFT.username = val('au-username').trim();
      REG_DRAFT.email = val('au-email').trim();
      REG_DRAFT.password = val('au-pass');
      REG_DRAFT.license = !!(document.getElementById('au-license') || {}).checked;
      REG_STEP = 2;
      BOOT.authError = '';
      A.render();
      return;
    }
    if (reg) {
      REG_DRAFT.nativeLanguage = val('au-native');
      REG_DRAFT.studyLanguage = val('au-study');
      if (!REG_DRAFT.studyLanguage) {
          BOOT.authError = at('auth.learning_choose');
          A.render();
          return;
      }
    }
    BOOT.busy = true;
    BOOT.authError = '';
    try {
      let d;
      if (reg) {
        d = await api('/api/auth/register', {
          quiet401: true,
          body: {
            email: REG_DRAFT.email, username: REG_DRAFT.username, name: REG_DRAFT.name,
            password: REG_DRAFT.password, nativeLanguage: REG_DRAFT.nativeLanguage,
            studyLanguage: REG_DRAFT.studyLanguage, uiLang: S.uiLang, license: REG_DRAFT.license,
          },
        });
      } else {
        d = await api('/api/auth/login', { quiet401: true, body: { login: val('au-login').trim(), password: val('au-pass') } });
      }
      BOOT.busy = false;
      REG_STEP = 1;
      REG_DRAFT = {
        name: '', username: '', email: '', password: '', license: false,
        nativeLanguage: '', studyLanguage: '',
      };
      BOOT.phase = 'loading';
      A.render();
      await startSession(d.me);
    } catch (e) {
      BOOT.busy = false;
      BOOT.phase = 'auth';
      BOOT.authError = e.message;
      A.render();
    }
  };

  A.logout = async function () {
    try { await api('/api/auth/logout', { body: {} }); } catch (e) { /* всё равно выходим */ }
    location.reload();
  };

  /* ----------------------------------------------------------------------
     Язык интерфейса, тема
     ---------------------------------------------------------------------- */
  const origSetUi = A.setUILang;
  A.setUILang = function (code) {
    if (!I18N[code]) code = 'ru';
    const changed = S.uiLang !== code;
    S.uiLang = code;
    localizeConcepts();
    if (changed) S.dictCatFilter = 'all';
    document.documentElement.dir = code === 'fa' ? 'rtl' : 'ltr';
    try { localStorage.setItem('aria.ui', code); } catch (e) { /* ignore */ }
    origSetUi.call(this, code);
    if (changed && S.me && BOOT.phase === 'ready') {
      S.me.uiLang = code;
      api('/api/me/update', { body: { uiLang: code } }).catch(() => {});
      const refreshes = [];
      if (DATA_LOADS.words.loaded) refreshes.push(loadWords());
      if (DATA_LOADS.threads.loaded) refreshes.push(loadThreads());
      Promise.all(refreshes).then(() => A.render()).catch(warn);
    }
  };

  const origTheme = A.toggleTheme;
  A.toggleTheme = function (forceDark) {
    origTheme.call(this, forceDark);
    try { localStorage.setItem('aria.dark', document.documentElement.classList.contains('dark') ? '1' : '0'); } catch (e) { /* ignore */ }
  };

  /* ----------------------------------------------------------------------
     Словарь: категории, голосование, форма «пара слов»
     ---------------------------------------------------------------------- */
  const origDictionary = A.renderDictionary;
  A.renderDictionary = function (container) {
    if (renderLazyData(container, 'words')) return;
    origDictionary.call(this, container);
    const names = [];
    S.concepts.forEach((c) => { if (c.category && !names.includes(c.category)) names.push(c.category); });
    names.sort((a, b) => a.localeCompare(b));
    container.querySelectorAll('select').forEach((sel) => {
      if (!(sel.getAttribute('onchange') || '').includes('dictCatFilter')) return;
      sel.innerHTML = `<option value="all" ${S.dictCatFilter === 'all' ? 'selected' : ''}>${h(A.t('dict.all_cats'))}</option>` +
        names.map((n) => `<option value="${h(n)}" ${S.dictCatFilter === n ? 'selected' : ''}>${h(n)}</option>`).join('');
    });
    // подпись направления для интерфейса на фарси
    if (S.uiLang === 'fa') {
      const input = container.querySelector('input[oninput*="dictSearch"]');
      if (input && /undefined/.test(input.placeholder)) input.placeholder = 'فارسی…';
      container.querySelectorAll('span.font-mono').forEach((s) => { if (s.textContent.trim() === 'undefined') s.textContent = 'FA'; });
    }
    attachWordPagination(container);
  };

  const origToggleTargetLang = A.toggleTargetLang;
  A.toggleTargetLang = function (iso) {
    origToggleTargetLang.call(this, iso);
    if (S.dictTargetLangs.includes(iso) && iso !== WORD_PAGER.language) {
      loadComparisonsForWords(S.words).catch(warn);
    }
  };

  A.voteWordEntry = async function (wordId, choice) {
    const w = S.words.find((x) => x.id === wordId);
    if (!w) return;
    if (w.userVote === choice) { say(at('vote.same')); return; }
    try {
      const r = await api('/api/votes', { body: { kind: w.kind, id: w.rawId, value: choice } });
      w.votes = r.votes;
      w.userVote = r.userVote;
      w.status = r.status;
      if (!w.pending && r.status === 'confirmed') {
        w.unverified = false;
        w.isNew = false;
        say(at('vote.confirmed', { w: w.word }));
      } else {
        say('✓ ' + at('vote.thanks'));
      }
    } catch (e) { warn(e); }
    A.render();
  };

  const origOpen = A.openSubScreen;
  let leaderboardKey = null;
  A.openSubScreen = function (name) {
    if (name === 'game_flashcards') startFlashcards();
    else if (name === 'game_quiz') startBlitz();
    else if (name === 'game_match') startMatch();
    else if (name === 'rankings') leaderboardKey = null;
    else if (name === 'word_submit') S.subDraft = null;
    else if (name === 'cognate_detail') api('/api/events', { body: { type: 'cognate_compare' } }).catch(() => {});
    return origOpen.call(this, name);
  };

  function draft() {
    if (!S.subDraft) {
      S.subDraft = {
        uiLang: S.uiLang, sourceWord: '', lang: S.activeCourseIso, dialect: '', word: '',
        ipa: '', note: '', example: '', exampleTr: '', license: false,
      };
    }
    return S.subDraft;
  }

  A.subSet = function (key, value) {
    draft()[key] = value;
    if (key === 'word' || key === 'lang') A.checkDupInline();
  };

  A.renderWordSubmit = function (container) {
    const ui = S.uiLang;
    const d = draft();
    const isRTL = S.subScript === 'arabic';
    const diacritics = ['ғ', 'ӣ', 'қ', 'ӯ', 'ҳ', 'ҷ', 'х̌', 'č', 'ɣ', 'θ', 'ā', 'ū'];
    const langOpts = S.languages.map((l) => `<option value="${h(l.iso)}" ${l.iso === d.lang ? 'selected' : ''}>${h(l.name[ui] || l.name.en)} (${h(l.iso)})</option>`).join('');
    const uiOpts = [['ru', 'Русский'], ['tgk', 'Тоҷикӣ'], ['en', 'English'], ['fa', 'فارسی']]
      .map(([c, n]) => `<option value="${c}" ${c === d.uiLang ? 'selected' : ''}>${n}</option>`).join('');
    const scriptName = { cyrillic: 'Кириллица', latin: 'Latin', arabic: 'العربية (RTL)' };

    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span><span>${h(A.t('common.back'))}</span>
      </button>

      <form onsubmit="AriaApp.handleWordSubmit(event)" class="${CARD_CLS} p-4 space-y-4 shadow-2xs">
        <div>
          <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at('sub.title'))}</h2>
          <p class="text-[11.5px] text-inkMuted dark:text-slate-400 mt-1">${h(at('sub.help'))}</p>
        </div>

        <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl p-3 space-y-2.5">
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="block text-[11px] font-bold mb-1">${h(at('sub.ui_lang'))}</label>
              <select onchange="AriaApp.subSet('uiLang', this.value)" class="${INPUT_CLS}">${uiOpts}</select>
            </div>
            <div>
              <label class="block text-[11px] font-bold mb-1">${h(at('sub.source'))}</label>
              <input type="text" required maxlength="200" value="${h(d.sourceWord)}" oninput="AriaApp.subSet('sourceWord', this.value)" placeholder="${h(at('sub.source_ph'))}" class="${INPUT_CLS}" />
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-bold mb-1">${h(at('sub.target_lang'))}</label>
            <select id="f-sub-lang" onchange="AriaApp.subSet('lang', this.value)" class="${INPUT_CLS}">${langOpts}</select>
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1">${h(at('sub.dialect'))}</label>
            <input type="text" maxlength="80" value="${h(d.dialect)}" oninput="AriaApp.subSet('dialect', this.value)" class="${INPUT_CLS}" />
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <label class="text-[11px] font-bold">${h(at('sub.word'))}</label>
            <div class="inline-flex bg-paperSubtle dark:bg-slateSubtle p-0.5 rounded-lg text-[10.5px] font-bold">
              ${['cyrillic', 'latin', 'arabic'].map((sc) => `
                <button type="button" onclick="AriaState.subScript = '${sc}'; AriaApp.render();" class="px-2 py-1 rounded-md transition ${
                  S.subScript === sc ? 'bg-paperCard dark:bg-slateCard text-cobaltBrand dark:text-indigo-300 shadow-2xs' : 'text-inkMuted'
                }">${scriptName[sc]}</button>`).join('')}
            </div>
          </div>

          <div class="flex flex-wrap gap-1">
            ${diacritics.map((ch) => `
              <button type="button" onclick="AriaApp.insertDiacritic('${ch}')" class="px-2 py-0.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded text-xs font-semibold hover:border-cobaltBrand">${ch}</button>`).join('')}
          </div>

          <div class="grid grid-cols-2 gap-2">
            <input id="f-sub-word" type="text" required maxlength="200" dir="${isRTL ? 'rtl' : 'ltr'}" value="${h(d.word)}"
              oninput="AriaApp.subSet('word', this.value)"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-sm font-bold ${isRTL ? 'font-arabic text-base' : ''}" />
            <input type="text" maxlength="200" value="${h(d.ipa)}" oninput="AriaApp.subSet('ipa', this.value)" placeholder="${h(at('sub.ipa'))} /xits/"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs font-mono" />
          </div>

          <div id="dup-warn-box" class="hidden bg-amberBrand/12 border border-amberBrand/40 rounded-xl p-2.5 text-xs text-amber-900 dark:text-amber-300 space-y-1">
            <div class="font-bold">⚠ ${h(at('sub.dup_title'))}</div>
            <div id="dup-warn-list" class="text-[11px]"></div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <input type="text" maxlength="400" dir="${isRTL ? 'rtl' : 'ltr'}" value="${h(d.example)}" oninput="AriaApp.subSet('example', this.value)" placeholder="${h(A.t('submit.example'))}" class="${INPUT_CLS} ${isRTL ? 'font-arabic' : ''}" />
          <input type="text" maxlength="400" value="${h(d.exampleTr)}" oninput="AriaApp.subSet('exampleTr', this.value)" placeholder="${h(A.t('submit.example_tr'))}" class="${INPUT_CLS}" />
        </div>
        <input type="text" maxlength="300" value="${h(d.note)}" oninput="AriaApp.subSet('note', this.value)" placeholder="${h(at('sub.note'))}" class="${INPUT_CLS}" />

        <label class="flex items-start gap-2 text-[11.5px] text-inkMuted dark:text-slate-300 cursor-pointer">
          <input type="checkbox" required ${d.license ? 'checked' : ''} onchange="AriaApp.subSet('license', this.checked)" class="mt-0.5 rounded text-cobaltBrand" />
          <span>${h(A.t('submit.license'))}</span>
        </label>

        <button type="submit" class="${BTN_PRIMARY}">${h(at('sub.send'))}</button>
      </form>`;
  };

  A.insertDiacritic = function (ch) {
    const inp = document.getElementById('f-sub-word');
    if (!inp) return;
    inp.value += ch;
    draft().word = inp.value;
    inp.focus();
    A.checkDupInline();
  };

  let dupTimer = null;
  A.checkDupInline = function () {
    clearTimeout(dupTimer);
    dupTimer = setTimeout(async () => {
      const d = draft();
      const box = document.getElementById('dup-warn-box');
      const list = document.getElementById('dup-warn-list');
      if (!box || !list) return;
      if (!d.word || d.word.trim().length < 2) { box.classList.add('hidden'); return; }
      try {
        const r = await api('/api/submissions/check?lang=' + encodeURIComponent(d.lang) + '&word=' + encodeURIComponent(d.word.trim()));
        if (!r.matches.length) { box.classList.add('hidden'); return; }
        list.innerHTML = r.matches.map((m) =>
          `• <strong>${h(m.word)}</strong> ${m.dialect ? '[' + h(m.dialect) + ']' : ''} ` +
          `${m.exact ? '— ' + h(at('sub.exact')) : ''} ${m.kind === 'submission' ? '(' + h(at('sub.pending_tag')) + ')' : ''}`
        ).join('<br/>');
        box.classList.remove('hidden');
      } catch (e) { box.classList.add('hidden'); }
    }, 350);
  };

  A.handleWordSubmit = async function (event) {
    event.preventDefault();
    const d = draft();
    try {
      const r = await api('/api/submissions', {
        body: {
          uiLang: d.uiLang, sourceWord: d.sourceWord, lang: d.lang, targetWord: d.word,
          transcription: d.ipa, dialect: d.dialect, script: S.subScript, note: d.note,
          example: d.example, exampleTranslation: d.exampleTr, license: !!d.license,
        },
      });
      S.words.unshift(r.word);
      PENDING_CONCEPTS.unshift(r.concept);
      rebuildConcepts();
      S.subDraft = null;
      A.openSubScreen(null);
      say('✓ ' + at('sub.sent', { w: r.word.word }));
    } catch (e) { warn(e); }
  };

  /* ----------------------------------------------------------------------
     Звук
     ---------------------------------------------------------------------- */
  const origPlay = A.playAudio;
  A.playAudio = function (word) {
    const hit = S.words.find((w) => w.word === word && w.audioUrl);
    if (hit) {
      try {
        new Audio(hit.audioUrl).play();
        say('🔊 ' + word);
        return;
      } catch (e) { /* падаем на синтезатор речи */ }
    }
    return origPlay.call(this, word);
  };

  A.playUrl = function (url, word) {
    if (url) {
      try { new Audio(url).play(); say('🔊 ' + word); return; } catch (e) { /* дальше */ }
    }
    origPlay.call(A, word);
  };

  /* ----------------------------------------------------------------------
     Курсы и уроки
     ---------------------------------------------------------------------- */
  const origHub = A.renderLessonsHub;
  A.renderLessonsHub = function (container) {
    const iso = S.activeCourseIso;
    const lessons = S.courseLessons[iso];
    if (lessons === undefined) {
      container.innerHTML = `<div class="text-center text-xs text-inkMuted py-10">${h(at('ui.loading'))}</div>`;
      if (!COURSE_LOADING[iso]) {
        COURSE_LOADING[iso] = true;
        loadCourse(iso).catch(() => { S.courseLessons[iso] = []; }).then(() => { COURSE_LOADING[iso] = false; A.render(); });
      }
      return;
    }
    if (!lessons.length) {
      const lang = A.getLangObj(iso);
      container.innerHTML = `
        <div class="${CARD_CLS} p-6 text-center space-y-3 shadow-2xs">
          <div class="text-3xl">🌱</div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">${h(lang.name[S.uiLang])} (${h(lang.iso)})</div>
          <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at('les.empty_title'))}</h2>
          <p class="text-xs text-inkMuted dark:text-slate-400 leading-relaxed">${h(at('les.empty_text'))}</p>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="AriaApp.openSubScreen('course_picker')" class="py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('les.change_course'))}</button>
            <button type="button" onclick="AriaApp.switchTab('dictionary')" class="py-2.5 rounded-xl bg-cobaltBrand text-white text-xs font-bold">${h(at('les.open_dict'))}</button>
          </div>
        </div>`;
      return;
    }
    return origHub.call(this, container);
  };

  A.selectActiveCourse = async function (iso) {
    try {
      const d = await api('/api/courses/enroll', { body: { iso } });
      applyMe(d.me);
      S.activeCourseIso = iso;
      resetDictionaryForCourse(iso);
      try { await loadCourse(iso); } catch (e) { S.courseLessons[iso] = []; }
      A.openSubScreen(null);
      say('✓ ' + at('st.course', { l: `${A.getLangObj(iso).name[S.uiLang]} (${iso})` }));
    } catch (e) { warn(e); }
  };

  /* ----------------------------------------------------------------------
     Раннер упражнений (уроки и «Блиц»)
     ---------------------------------------------------------------------- */
  function newRun(kind, extra) {
    S.run = Object.assign({
      kind, i: 0, correct: 0, total: 0, picked: null, checked: false, isCorrect: null,
      pm: null, streak: 0, loading: false, error: '', summary: null, exercises: [],
    }, extra);
    return S.run;
  }

  function initExercise(run) {
    run.picked = null;
    run.checked = false;
    run.isCorrect = null;
    const ex = run.exercises[run.i];
    run.pm = ex && (ex.type === 'match_pairs' || ex.type === 'cognate_pairs') ? { left: null, solved: [], mistakes: 0 } : null;
  }

  function rtlAttrs(script, extra) {
    const rtl = script === 'arabic';
    return { dir: rtl ? 'rtl' : 'ltr', cls: rtl ? 'font-arabic ' + (extra || '') : '' };
  }

  function pairsHtml(ex, pm, leftFn, rightFn) {
    const right = ex.rightOrder || ex.pairs.map((_, i) => i);
    const leftCol = ex.pairs.map((p, k) => {
      const solved = pm.solved.includes(k);
      const sel = pm.left === k;
      const r = rtlAttrs(p.script);
      return `<button type="button" ${solved ? 'disabled' : ''} onclick="${leftFn}(${k})" dir="${r.dir}"
        class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${r.cls} ${
          solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' :
          sel ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
        }">${h(p.word)}</button>`;
    }).join('');
    const rightCol = right.map((k) => {
      const p = ex.pairs[k];
      const solved = pm.solved.includes(k);
      const r = rtlAttrs(p.rightScript);
      return `<button type="button" ${solved ? 'disabled' : ''} onclick="${rightFn}(${k})" dir="${r.dir}"
        class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${r.cls} ${
          solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder hover:border-cobaltBrand'
        }">${h(p.meaning)}</button>`;
    }).join('');
    return `<div class="grid grid-cols-2 gap-2.5"><div class="space-y-2">${leftCol}</div><div class="space-y-2">${rightCol}</div></div>`;
  }

  function backBtn(action) {
    return `<button type="button" onclick="${action}" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300"><span>←</span><span>${h(A.t('common.back'))}</span></button>`;
  }

  function messageCard(title, text, backAction) {
    return `${backBtn(backAction)}
      <div class="${CARD_CLS} p-6 text-center space-y-2">
        <div class="text-2xl">🌱</div>
        <div class="text-sm font-bold text-inkPrimary dark:text-white">${h(title)}</div>
        ${text ? `<p class="text-xs text-inkMuted">${h(text)}</p>` : ''}
      </div>`;
  }

  function renderRunner(container, backAction) {
    const run = S.run;
    if (!run) { container.innerHTML = ''; return; }
    if (run.loading) {
      container.innerHTML = `${backBtn(backAction)}<div class="text-center text-xs text-inkMuted py-10">${h(run.kind === 'lesson' ? at('les.loading') : at('ui.loading'))}</div>`;
      return;
    }
    if (run.error) {
      container.innerHTML = messageCard(run.error, run.kind === 'blitz' ? at('game.no_words_hint') : '', backAction);
      return;
    }
    if (run.summary) {
      const s = run.summary;
      const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
      container.innerHTML = `
        <div class="${CARD_CLS} p-6 text-center space-y-4 shadow-2xs">
          <div class="text-4xl">${pct >= 80 ? '🎉' : '👏'}</div>
          <h2 class="text-lg font-extrabold text-inkPrimary dark:text-white">${h(run.kind === 'lesson' ? at('les.done_title') : at('game.done'))}</h2>
          <div class="grid grid-cols-2 gap-2">
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-cobaltBrand dark:text-indigo-300">+${s.xp}</div><div class="text-[10.5px] text-inkMuted font-semibold">${h(at('les.xp_gained'))}</div></div>
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-inkPrimary dark:text-white">${pct}%</div><div class="text-[10.5px] text-inkMuted font-semibold">${h(at('les.accuracy'))} · ${s.correct}/${s.total}</div></div>
          </div>
          <div class="grid ${run.kind === 'blitz' ? 'grid-cols-2' : 'grid-cols-1'} gap-2">
            ${run.kind === 'blitz' ? `<button type="button" onclick="AriaApp.openSubScreen('game_quiz')" class="py-3 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('les.again'))}</button>` : ''}
            <button type="button" onclick="AriaApp.openSubScreen(null)" class="${BTN_PRIMARY}">${h(at('les.finish'))}</button>
          </div>
        </div>`;
      return;
    }

    const ex = run.exercises[run.i];
    const pct = Math.round((run.i / run.exercises.length) * 100);
    const title = run.kind === 'lesson' ? (run.title[S.uiLang] || '') : A.t('games.quiz_title');
    const head = `
      <div class="flex items-center gap-3">
        ${backBtn(backAction)}
        <div class="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden"><div class="h-full aria-gradient rounded-full transition-all" style="width:${pct}%"></div></div>
        <span class="text-xs font-bold ${run.kind === 'blitz' ? 'text-amberBrand' : 'text-cobaltBrand dark:text-indigo-300'}">${
          run.kind === 'blitz' ? `${h(at('game.streak'))} ×${run.streak}` : `+${run.xp} XP`}</span>
      </div>`;

    let body;
    if (ex.type === 'match_pairs' || ex.type === 'cognate_pairs') {
      body = `
        <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">${h(title)}</div>
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at(ex.type === 'cognate_pairs' ? 'les.q_cognates' : 'les.q_match'))}</h2>
        ${pairsHtml(ex, run.pm, 'AriaApp.runMatchLeft', 'AriaApp.runMatchRight')}`;
    } else {
      const asksMeaning = ex.type === 'choose_translation' || ex.type === 'listen_choose';
      let prompt;
      if (asksMeaning) {
        const r = rtlAttrs(ex.prompt.script, 'text-4xl');
        prompt = `
          <div class="bg-paperSubtle dark:bg-slateSubtle rounded-2xl p-4 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div dir="${r.dir}" class="text-3xl font-extrabold text-inkPrimary dark:text-white ${r.cls}">${h(ex.prompt.text)}</div>
              ${ex.prompt.ipa ? `<div class="text-sm font-mono text-inkMuted mt-1">${h(ex.prompt.ipa)}</div>` : ''}
            </div>
            <button type="button" onclick="AriaApp.runPlay()" class="shrink-0 px-3.5 py-2 rounded-xl bg-cobaltBrand text-white text-xs font-bold flex items-center gap-1.5"><span>🔊</span><span>${h(A.t('common.listen'))}</span></button>
          </div>`;
      } else {
        prompt = `<div class="bg-paperSubtle dark:bg-slateSubtle rounded-2xl p-4 text-2xl font-extrabold text-center text-inkPrimary dark:text-white">${h(ex.prompt.text)}</div>`;
      }
      const options = ex.options.map((o, idx) => {
        const r = rtlAttrs(o.script);
        let cls = 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder text-inkPrimary dark:text-white';
        if (run.checked) {
          if (idx === ex.correct) cls = 'bg-cobaltBrand text-white border-cobaltBrand';
          else if (idx === run.picked) cls = 'bg-red-600 text-white border-red-600';
        } else if (idx === run.picked) {
          cls = 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand dark:text-indigo-300';
        }
        return `<button type="button" onclick="AriaApp.runPick(${idx})" dir="${r.dir}"
          class="w-full ${r.dir === 'rtl' ? 'text-right' : 'text-left'} px-4 py-3 rounded-xl border text-sm font-bold transition ${r.cls} ${cls}">${h(o.text)}</button>`;
      }).join('');
      body = `
        <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">${h(title)}</div>
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at(asksMeaning ? 'les.q_translate' : 'les.q_word'))}</h2>
        ${prompt}
        <div class="space-y-2.5">${options}</div>`;
    }

    let footer = '';
    const isMatch = !!run.pm;
    if (run.checked) {
      const good = run.isCorrect;
      const answer = !isMatch && !good ? `<div class="text-xs mt-0.5">${h(at('les.right_answer'))} <strong>${h(ex.options[ex.correct].text)}</strong></div>` : '';
      footer = `
        <div class="px-4 py-3 rounded-xl border ${good ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300' : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'}">
          <div class="text-sm font-bold">${good ? '✓ ' + h(at('les.correct')) : '✕ ' + h(at('les.wrong'))}</div>${answer}
        </div>
        <button type="button" onclick="AriaApp.runNext()" class="w-full py-3 rounded-xl aria-gradient text-white text-xs font-bold">${h(at('les.next'))}</button>`;
    } else if (!isMatch && run.kind === 'lesson') {
      footer = `<button type="button" onclick="AriaApp.runCheck()" ${run.picked === null ? 'disabled' : ''} class="${BTN_PRIMARY}">${h(at('les.check'))}</button>`;
    }

    container.innerHTML = `${head}<div class="${CARD_CLS} p-5 space-y-4 shadow-2xs">${body}${footer}</div>`;
  }

  A.renderLessonPlayer = function (container) { renderRunner(container, 'AriaApp.openSubScreen(null)'); };
  A.renderGameQuiz = function (container) { renderRunner(container, 'AriaApp.openSubScreen(null)'); };

  A.runPlay = function () {
    const run = S.run;
    const ex = run && run.exercises[run.i];
    if (ex && ex.prompt) A.playUrl(ex.prompt.audioUrl, ex.prompt.text);
  };

  A.runPick = function (idx) {
    const run = S.run;
    if (!run || run.checked) return;
    run.picked = idx;
    if (run.kind === 'blitz') A.runCheck(); else A.render();
  };

  A.runCheck = function () {
    const run = S.run;
    const ex = run && run.exercises[run.i];
    if (!ex || run.checked || run.picked === null) return;
    run.checked = true;
    run.isCorrect = run.picked === ex.correct;
    run.total += 1;
    if (run.isCorrect) { run.correct += 1; run.streak += 1; } else { run.streak = 0; }
    A.render();
  };

  A.runMatchLeft = function (k) {
    const run = S.run;
    if (!run || !run.pm || run.checked) return;
    run.pm.left = k;
    A.render();
  };

  A.runMatchRight = function (k) {
    const run = S.run;
    if (!run || !run.pm || run.checked || run.pm.left === null) return;
    if (run.pm.left === k) {
      run.pm.solved.push(k);
      run.pm.left = null;
      const ex = run.exercises[run.i];
      if (run.pm.solved.length === ex.pairs.length) {
        run.checked = true;
        run.isCorrect = run.pm.mistakes === 0;
        run.total += 1;
        if (run.isCorrect) run.correct += 1;
      }
    } else {
      run.pm.mistakes += 1;
      run.pm.left = null;
      say('✕ ' + at('les.wrong'));
    }
    A.render();
  };

  A.runNext = function () {
    const run = S.run;
    if (!run || !run.checked) return;
    run.i += 1;
    if (run.i >= run.exercises.length) { runFinish(run); return; }
    initExercise(run);
    A.render();
    window.scrollTo({ top: 0 });
  };

  async function runFinish(run) {
    run.loading = true;
    A.render();
    try {
      let r;
      if (run.kind === 'lesson') {
        r = await api(`/api/lessons/${run.lessonId}/complete`, { body: { correct: run.correct, total: run.total } });
      } else {
        r = await api('/api/games/complete', { body: { game: 'blitz', correct: run.correct, lang: run.iso } });
      }
      applyMe(r.me);
      if (r.achievements) S.achievements = r.achievements;
      run.summary = { xp: r.xpGained, correct: run.correct, total: run.total };
      if (run.kind === 'lesson') { try { await loadCourse(run.iso); } catch (e) { /* список обновится позже */ } }
    } catch (e) {
      run.error = e.message;
    }
    run.loading = false;
    if (S.run === run) A.render();
  }

  A.startLesson = async function (lessonId) {
    const id = Number(lessonId);
    const iso = S.activeCourseIso;
    const les = (S.courseLessons[iso] || []).find((l) => l.id === id);
    if (les && les.status === 'locked') { say('🔒 ' + at('les.locked')); return; }
    S.activeLessonId = id;
    const run = newRun('lesson', { loading: true, iso, lessonId: id, title: les ? les.title : fillTitle({}), xp: les ? les.xp : 50 });
    A.openSubScreen('lesson_player');
    try {
      const d = await api(`/api/lessons/${id}?ui=${encodeURIComponent(S.uiLang)}`);
      run.exercises = d.exercises;
      if (!d.exercises.length) run.error = at('les.no_exercises'); else initExercise(run);
    } catch (e) { run.error = e.message; }
    run.loading = false;
    if (S.run === run) A.render();
  };

  /* ----------------------------------------------------------------------
     Игры
     ---------------------------------------------------------------------- */
  async function startBlitz() {
    const iso = S.activeCourseIso;
    const run = newRun('blitz', { loading: true, iso });
    try {
      const d = await api(`/api/games/blitz?lang=${encodeURIComponent(iso)}&ui=${encodeURIComponent(S.uiLang)}`);
      run.exercises = d.exercises;
      if (!d.exercises.length) run.error = at('game.no_words'); else initExercise(run);
    } catch (e) { run.error = e.message; }
    run.loading = false;
    if (S.run === run) A.render();
  }

  // --- карточки ---
  async function startFlashcards() {
    const iso = S.activeCourseIso;
    const fc = S.fc = { loading: true, cards: [], i: 0, flipped: false, known: 0, summary: null, error: '', iso };
    try {
      const d = await api(`/api/games/flashcards?lang=${encodeURIComponent(iso)}&ui=${encodeURIComponent(S.uiLang)}&n=15`);
      fc.cards = d.cards;
      if (!d.cards.length) fc.error = at('game.no_words');
    } catch (e) { fc.error = e.message; }
    fc.loading = false;
    if (S.fc === fc) A.render();
  }

  A.renderGameFlashcards = function (container) {
    const fc = S.fc;
    const back = 'AriaApp.openSubScreen(null)';
    if (!fc || fc.loading) { container.innerHTML = `${backBtn(back)}<div class="text-center text-xs text-inkMuted py-10">${h(at('ui.loading'))}</div>`; return; }
    if (fc.error) { container.innerHTML = messageCard(fc.error, at('game.no_words_hint'), back); return; }
    if (fc.summary) {
      container.innerHTML = `
        <div class="${CARD_CLS} p-6 text-center space-y-4 shadow-2xs">
          <div class="text-4xl">🎉</div>
          <h2 class="text-lg font-extrabold text-inkPrimary dark:text-white">${h(at('game.done'))}</h2>
          <div class="grid grid-cols-2 gap-2">
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-cobaltBrand dark:text-indigo-300">+${fc.summary.xp}</div><div class="text-[10.5px] text-inkMuted font-semibold">XP</div></div>
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-inkPrimary dark:text-white">${fc.known}/${fc.cards.length}</div><div class="text-[10.5px] text-inkMuted font-semibold">${h(A.t('games.know'))}</div></div>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="AriaApp.openSubScreen('game_flashcards')" class="py-3 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('les.again'))}</button>
            <button type="button" onclick="AriaApp.openSubScreen(null)" class="${BTN_PRIMARY}">${h(at('les.finish'))}</button>
          </div>
        </div>`;
      return;
    }
    const ui = S.uiLang;
    const card = fc.cards[fc.i];
    const lang = A.getLangObj(fc.iso);
    const r = rtlAttrs(card.script, 'text-5xl');
    container.innerHTML = `
      <div class="flex items-center justify-between">
        ${backBtn(back)}
        <span class="text-xs font-mono text-inkMuted">${fc.i + 1} / ${fc.cards.length}</span>
      </div>
      <div class="perspective-1000 h-64 cursor-pointer" onclick="AriaApp.fcFlip()">
        <div class="flashcard-inner ${fc.flipped ? 'is-flipped' : ''}">
          <div class="flashcard-face bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-xs font-bold">${h(lang.name[ui])} (${h(lang.iso)})</span>
              <span class="text-[11px] text-inkMuted">${h(card.dialect)}</span>
            </div>
            <div class="text-center space-y-1.5">
              <div dir="${r.dir}" class="text-4xl font-bold text-inkPrimary dark:text-white ${r.cls}">${h(card.word)}</div>
              <div class="text-sm font-mono text-inkMuted dark:text-slate-400">${h(card.ipa)}</div>
            </div>
            <div class="text-center text-[11px] text-inkMuted">${h(A.t('games.flip_hint'))}</div>
          </div>
          <div class="flashcard-face flashcard-back aria-gradient rounded-2xl p-6 flex flex-col justify-center text-white shadow-sm">
            <div class="text-center space-y-2">
              <div class="text-2xl font-extrabold">${h(card.meaning)}</div>
              ${card.example ? `<p dir="${r.dir}" class="text-sm opacity-95 ${r.cls}">«${h(card.example)}»</p>` : ''}
              ${card.exampleTr ? `<p class="text-xs opacity-85">${h(card.exampleTr)}</p>` : ''}
            </div>
          </div>
        </div>
      </div>
      <button type="button" onclick="AriaApp.playUrl(${JSON.stringify(card.audioUrl || '').replace(/"/g, '&quot;')}, ${JSON.stringify(card.word).replace(/"/g, '&quot;')})" class="w-full py-2.5 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-bold text-cobaltBrand dark:text-indigo-300">🔊 ${h(A.t('common.listen'))}</button>
      <div class="grid grid-cols-2 gap-3">
        <button type="button" onclick="AriaApp.fcAnswer(false)" class="py-3 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-bold">↻ ${h(A.t('games.repeat'))}</button>
        <button type="button" onclick="AriaApp.fcAnswer(true)" class="py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">✓ ${h(A.t('games.know'))}</button>
      </div>`;
  };

  A.fcFlip = function () { if (S.fc) { S.fc.flipped = !S.fc.flipped; A.render(); } };

  A.fcAnswer = async function (known) {
    const fc = S.fc;
    if (!fc || fc.summary) return;
    const card = fc.cards[fc.i];
    api('/api/games/flashcards/result', { body: { entryId: card.entryId, known } }).catch(() => {});
    if (known) fc.known += 1;
    fc.i += 1;
    fc.flipped = false;
    if (fc.i < fc.cards.length) { A.render(); return; }
    try {
      const r = await api('/api/games/complete', { body: { game: 'flashcards', correct: fc.known, lang: fc.iso } });
      applyMe(r.me);
      if (r.achievements) S.achievements = r.achievements;
      fc.summary = { xp: r.xpGained };
    } catch (e) { fc.summary = { xp: 0 }; }
    if (S.fc === fc) A.render();
  };

  // --- когнаты / слово ↔ значение ---
  async function startMatch(withIso) {
    const iso = S.activeCourseIso;
    const prev = S.gm;
    if (withIso === undefined) {
      const known = S.knownLanguages.find((k) => k.iso !== iso);
      withIso = prev && prev.iso === iso ? prev.withIso : (known ? known.iso : '');
    }
    const gm = S.gm = { loading: true, iso, withIso, ex: null, pm: { left: null, solved: [], mistakes: 0 }, done: null, error: '' };
    try {
      const url = `/api/games/match?lang=${encodeURIComponent(iso)}&ui=${encodeURIComponent(S.uiLang)}` + (withIso ? `&with=${encodeURIComponent(withIso)}` : '');
      const d = await api(url);
      gm.ex = d.exercise;
    } catch (e) { gm.error = e.message; }
    gm.loading = false;
    if (S.gm === gm) A.render();
  }

  A.gmSetWith = function (iso) { startMatch(iso); A.render(); };

  A.renderGameMatch = function (container) {
    const gm = S.gm;
    const back = 'AriaApp.openSubScreen(null)';
    if (!gm) { container.innerHTML = ''; return; }
    const ui = S.uiLang;
    const selectHtml = `
      <div class="flex items-center gap-2">
        <span class="text-[11px] font-bold text-inkMuted shrink-0">${h(at('game.match_with'))}</span>
        <select onchange="AriaApp.gmSetWith(this.value)" class="flex-1 min-w-0 px-2.5 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
          <option value="" ${gm.withIso === '' ? 'selected' : ''}>${h(at('game.match_values'))}</option>
          ${S.languages.filter((l) => l.iso !== gm.iso).map((l) => `<option value="${h(l.iso)}" ${gm.withIso === l.iso ? 'selected' : ''}>${h(l.name[ui] || l.name.en)} (${h(l.iso)})</option>`).join('')}
        </select>
      </div>`;

    let inner;
    if (gm.loading) {
      inner = `<div class="text-center text-xs text-inkMuted py-8">${h(at('ui.loading'))}</div>`;
    } else if (gm.error) {
      inner = `<div class="text-center text-xs text-red-600 py-6">${h(gm.error)}</div>`;
    } else if (!gm.ex) {
      inner = `<div class="text-center space-y-1 py-6"><div class="text-2xl">🌱</div><div class="text-xs font-bold text-inkPrimary dark:text-white">${h(gm.withIso ? at('game.match_few') : at('game.no_words'))}</div></div>`;
    } else if (gm.done) {
      inner = `
        <div class="text-center space-y-3 py-3">
          <div class="text-3xl">🎉</div>
          <div class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('game.done'))} +${gm.done.xp} XP</div>
          <button type="button" onclick="AriaApp.gmSetWith('${h(gm.withIso)}')" class="${BTN_PRIMARY}">${h(at('les.again'))}</button>
        </div>`;
    } else {
      inner = pairsHtml(gm.ex, gm.pm, 'AriaApp.gmLeft', 'AriaApp.gmRight');
    }

    container.innerHTML = `
      <div class="flex items-center justify-between">
        ${backBtn(back)}
        <span class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">${gm.ex ? gm.pm.solved.length + ' / ' + gm.ex.pairs.length : ''}</span>
      </div>
      <div class="${CARD_CLS} p-4 space-y-3">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(A.t('games.match_title'))}</h2>
        ${selectHtml}
        ${inner}
      </div>`;
  };

  A.gmLeft = function (k) {
    const gm = S.gm;
    if (!gm || !gm.ex || gm.done) return;
    gm.pm.left = k;
    A.render();
  };

  A.gmRight = async function (k) {
    const gm = S.gm;
    if (!gm || !gm.ex || gm.done || gm.pm.left === null) return;
    if (gm.pm.left !== k) {
      gm.pm.mistakes += 1;
      gm.pm.left = null;
      say('✕ ' + at('les.wrong'));
      A.render();
      return;
    }
    gm.pm.solved.push(k);
    gm.pm.left = null;
    if (gm.pm.solved.length < gm.ex.pairs.length) { A.render(); return; }
    gm.done = { xp: 0 };
    A.render();
    try {
      const correct = Math.max(gm.ex.pairs.length - gm.pm.mistakes, 0);
      const r = await api('/api/games/complete', { body: { game: 'match', correct, lang: gm.iso } });
      applyMe(r.me);
      if (r.achievements) S.achievements = r.achievements;
      gm.done = { xp: r.xpGained };
    } catch (e) { /* без начисления */ }
    if (S.gm === gm) A.render();
  };

  /* ----------------------------------------------------------------------
     Чаты
     ---------------------------------------------------------------------- */
  function normalizeBlank() {
    S.threads.forEach((t) => { if (!t.messages.length) t.messages = [blankMsg()]; });
  }

  let userQuery = '';
  let userTimer = null;
  const origChats = A.renderChatsHub;
  A.renderChatsHub = function (container) {
    if (renderLazyData(container, 'threads')) return;
    normalizeBlank();
    const q = S.chatSearch.trim();
    if (q.length >= 2 && q !== userQuery) {
      clearTimeout(userTimer);
      userTimer = setTimeout(async () => {
        userQuery = q;
        try {
          const d = await api('/api/users/search?q=' + encodeURIComponent(q));
          mergeUsers(d.users);
          if (S.chatSearch.trim() === q && S.activeTab === 'chats' && !S.subScreen) A.render();
        } catch (e) { /* ничего */ }
      }, 300);
    }
    return origChats.call(this, container);
  };

  const origThread = A.renderChatThread;
  A.renderChatThread = function (container) {
    const th = S.threads.find((t) => t.id === S.activeChatId);
    if (!th) { S.subScreen = null; return A.render(); }
    th.messages = th.messages.filter((m) => !m.blank);
    origThread.call(this, container);
    if (th.type === 'channel' && th.canPost) {
      container.insertAdjacentHTML('beforeend', `
        <form onsubmit="AriaApp.sendThreadMessage(event)" class="flex items-center gap-2 pt-2">
          <input id="thread-msg-input" type="text" required placeholder="${h(A.t('chats.input_ph'))}" class="flex-1 px-3.5 py-2.5 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
          <button type="submit" class="px-4 py-2.5 rounded-xl bg-cobaltBrand text-white text-xs font-bold">${h(A.t('chats.send'))}</button>
        </form>`);
    }
  };

  async function loadMessages(th, scroll) {
    const d = await api(`/api/threads/${th.serverId}/messages`);
    th.messages = d.messages.map(msgView);
    th.canPost = d.canPost;
    th.unread = 0;
    updateChatDot();
    if (S.activeChatId === th.id && S.subScreen === 'chat_thread') {
      A.render();
      if (scroll) window.scrollTo({ top: document.body.scrollHeight });
    }
  }

  A.openChatThread = function (threadId) {
    if (!DATA_LOADS.threads.loaded) {
      ensureData('threads').then(() => A.openChatThread(threadId)).catch(warn);
      return;
    }
    const th = S.threads.find((t) => t.id === threadId);
    S.activeChatId = threadId;
    if (th) { th.unread = 0; updateChatDot(); }
    A.openSubScreen('chat_thread');
    if (th) loadMessages(th, true).catch(warn);
  };

  A.startDirectChatWithUser = async function (userId) {
    try {
      const d = await api('/api/threads/direct', { body: { username: userId } });
      await loadThreads();
      S.chatSearch = ''; S.chatSearchOpen = false; S.chatComposeOpen = false;
      A.openChatThread('t' + d.threadId);
    } catch (e) { warn(e); }
  };

  A.toggleChannelSub = async function (channelId) {
    const th = S.threads.find((t) => t.id === channelId);
    if (!th) return;
    try {
      const d = await api(`/api/channels/${encodeURIComponent(th.langIso)}/subscribe`, { body: {} });
      th.subscribed = d.subscribed;
      th.serverId = d.threadId;
      th.subscribers += d.subscribed ? 1 : -1;
      A.render();
      say((d.subscribed ? '✓ ' + at('chat.sub_on', { t: th.title }) : at('chat.sub_off', { t: th.title })));
    } catch (e) { warn(e); }
  };

  A.sendThreadMessage = async function (event) {
    event.preventDefault();
    const inp = document.getElementById('thread-msg-input');
    const th = S.threads.find((t) => t.id === S.activeChatId);
    if (!inp || !th) return;
    const text = inp.value.trim();
    if (!text) return;
    inp.value = '';
    try {
      const d = await api(`/api/threads/${th.serverId}/send`, { body: { text } });
      th.messages = th.messages.filter((m) => !m.blank);
      th.messages.push(msgView(d.message));
      A.render();
      window.scrollTo({ top: document.body.scrollHeight });
    } catch (e) { inp.value = text; warn(e); }
  };

  const origMarkRead = A.markAllChatsRead;
  A.markAllChatsRead = function () {
    const unread = S.threads.filter((t) => t.subscribed && t.unread > 0).slice(0, 15);
    origMarkRead.call(this);
    unread.forEach((t) => api(`/api/threads/${t.serverId}/messages`).catch(() => {}));
  };

  const origCreateGroup = A.renderCreateGroup;
  A.renderCreateGroup = function (container) {
    origCreateGroup.call(this, container);
    const sel = container.querySelector('#new-grp-lang');
    if (sel && sel.parentElement) {
      sel.parentElement.innerHTML = `<label class="block text-[11px] font-bold mb-1">${h(at('chat.members'))}</label>
        <input id="new-grp-members" type="text" placeholder="@nigora, @kambiz" class="${INPUT_CLS}" />`;
    }
  };

  A.handleCreateGroup = async function (event) {
    event.preventDefault();
    const title = document.getElementById('new-grp-title').value.trim();
    const raw = (document.getElementById('new-grp-members') || {}).value || '';
    const usernames = raw.split(/[\s,;]+/).map((s) => s.replace(/^@/, '')).filter(Boolean);
    try {
      const d = await api('/api/threads/group', { body: { title, usernames } });
      await loadThreads();
      A.openChatThread('t' + d.threadId);
      say('✓ ' + at('chat.group_made'));
    } catch (e) { warn(e); }
  };

  A.toggleUserFollow = async function (userId) {
    const u = S.socialUsers.find((x) => x.id === userId);
    if (!u) return;
    try {
      const d = await api('/api/users/follow', { body: { username: userId } });
      u.isFollowing = d.isFollowing;
      A.render();
    } catch (e) { warn(e); }
  };

  /* ----------------------------------------------------------------------
     Профиль, настройки, рейтинг
     ---------------------------------------------------------------------- */
  const origProfile = A.renderProfile;
  A.renderProfile = function (container) {
    origProfile.call(this, container);
    const me = S.me;
    if (!me) return;
    ['social', 'threads', 'achievements'].forEach((key) => {
      const state = DATA_LOADS[key];
      if (!state.loaded) {
        ensureData(key).then(() => {
          if (S.activeTab === 'profile') A.render();
        }).catch(warn);
      }
    });
    const nameEl = Array.from(container.querySelectorAll('h2')).find((e) => e.textContent.includes('MIRZOBOQI'));
    if (nameEl) {
      nameEl.textContent = me.name;
      if (nameEl.nextElementSibling) nameEl.nextElementSibling.textContent = me.handle + (me.bio ? ' · ' + me.bio : '');
    }
    const langOpts = S.languages.map((l) => `<option value="${h(l.iso)}" ${l.iso === me.nativeLanguage ? 'selected' : ''}>${h(l.name[S.uiLang] || l.name.en)} (${h(l.iso)})</option>`).join('');
    container.insertAdjacentHTML('beforeend', `
      <article class="${CARD_CLS} p-4 space-y-3 shadow-2xs">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">👤 ${h(at('prof.account'))}</h2>
        <div class="text-[11px] text-inkMuted">${h(me.email)}</div>
        <form onsubmit="AriaApp.saveProfile(event)" class="space-y-2.5">
          <div><label class="block text-[11px] font-bold mb-1">${h(at('prof.name'))}</label>
            <input id="pf-name" type="text" required maxlength="60" value="${h(me.name)}" class="${INPUT_CLS}" /></div>
          <div><label class="block text-[11px] font-bold mb-1">${h(at('prof.bio'))}</label>
            <input id="pf-bio" type="text" maxlength="300" value="${h(me.bio)}" class="${INPUT_CLS}" /></div>
          <div><label class="block text-[11px] font-bold mb-1">${h(at('prof.native'))}</label>
            <select id="pf-native" class="${INPUT_CLS}"><option value="">${h(at('auth.native_none'))}</option>${langOpts}</select></div>
          <button type="submit" class="${BTN_PRIMARY}">${h(at('prof.save'))}</button>
        </form>
        <div class="grid ${me.isStaff ? 'grid-cols-2' : 'grid-cols-1'} gap-2 pt-1">
          ${me.isStaff ? `<a href="/admin/" class="py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold text-center text-cobaltBrand dark:text-indigo-300">${h(at('prof.admin'))}</a>` : ''}
          <button type="button" onclick="AriaApp.logout()" class="py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold text-red-600">${h(at('prof.logout'))}</button>
        </div>
      </article>`);
  };

  A.saveProfile = async function (event) {
    event.preventDefault();
    try {
      const d = await api('/api/me/update', {
        body: {
          name: document.getElementById('pf-name').value.trim(),
          bio: document.getElementById('pf-bio').value.trim(),
          nativeLanguage: document.getElementById('pf-native').value,
        },
      });
      applyMe(d.me);
      A.render();
      say('✓ ' + at('prof.saved'));
    } catch (e) { warn(e); }
  };

  const LEVEL_CODES = [['Родной', 'native'], ['C2', 'c1'], ['C1', 'c1'], ['B2', 'b2'], ['B1', 'b1'], ['A2', 'a2'], ['A1', 'a1']];
  A.handleAddKnownLang = async function (event) {
    event.preventDefault();
    const iso = document.getElementById('known-lang-iso').value;
    const label = document.getElementById('known-lang-lvl').value;
    const level = (LEVEL_CODES.find(([p]) => label.startsWith(p)) || [0, 'b1'])[1];
    try {
      const d = await api('/api/me/known-languages', { body: { iso, level } });
      applyMe(d.me);
      A.openSubScreen(null);
      say('✓ ' + A.t('profile.known_langs_title'));
    } catch (e) { warn(e); }
  };

  let settingsTimer = null;
  const origSettings = A.renderSettingsView;
  A.renderSettingsView = function (container) {
    origSettings.call(this, container);
    const keys = ['showIPA', 'autoAudio', 'notifications'];
    container.querySelectorAll('input[type="checkbox"]').forEach((box, idx) => {
      box.addEventListener('change', () => {
        clearTimeout(settingsTimer);
        settingsTimer = setTimeout(() => {
          api('/api/me/update', { body: { settings: { [keys[idx]]: box.checked } } }).catch(() => {});
        }, 150);
      });
    });
    // кнопка языка فارسی рядом с тремя исходными
    const buttons = container.querySelectorAll('button[onclick*="setUILang"]');
    const last = buttons[buttons.length - 1];
    if (last && !container.querySelector('button[onclick*="\'fa\'"]')) {
      const selected = S.uiLang === 'fa';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('onclick', "AriaApp.setUILang('fa'); AriaApp.openSubScreen('settings'); AriaApp.showStatus('✓ فارسی');");
      btn.className = last.className.replace(/bg-cobaltBrand\/10 border-cobaltBrand dark:border-indigo-400|bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder/, selected
        ? 'bg-cobaltBrand/10 border-cobaltBrand dark:border-indigo-400'
        : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder');
      btn.innerHTML = `<div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${selected ? 'bg-cobaltBrand text-white' : 'bg-paperCard dark:bg-slateCard text-inkMuted'}">FA</span>
          <div><div class="text-xs font-bold text-inkPrimary dark:text-white">فارسی</div><div class="text-[11px] text-inkMuted dark:text-slate-400">رابط به زبان فارسی</div></div>
        </div><span class="text-xs font-bold ${selected ? 'text-cobaltBrand dark:text-indigo-300' : 'text-transparent'}">✓</span>`;
      last.insertAdjacentElement('afterend', btn);
    }
  };

  const origRankings = A.renderRankingsView;
  A.renderRankingsView = function (container) {
    const key = S.rankingLangFilter;
    if (leaderboardKey !== key) {
      leaderboardKey = key;
      api('/api/leaderboard?lang=' + encodeURIComponent(key)).then((d) => {
        S.leaderboardEntries = d.entries;
        if (S.activeTab === 'profile' && S.subScreen === 'rankings') A.render();
      }).catch(() => {});
    }
    return origRankings.call(this, container);
  };

  /* ----------------------------------------------------------------------
     Опрос сервера: новые сообщения и счётчик непрочитанного
     ---------------------------------------------------------------------- */
  let pollStarted = false;
  function startPolling() {
    if (pollStarted) return;
    pollStarted = true;
    let tick = 0;
    setInterval(async () => {
      if (BOOT.phase !== 'ready' || document.visibilityState !== 'visible' ||
          S.activeTab !== 'chats' || !DATA_LOADS.threads.loaded) return;
      tick += 1;
      try {
        const th = S.threads.find((t) => t.id === S.activeChatId);
        if (S.activeTab === 'chats' && S.subScreen === 'chat_thread' && th) {
          const real = th.messages.filter((m) => !m.blank && m.id);
          const lastId = real.length ? real[real.length - 1].id : 0;
          const d = await api(`/api/threads/${th.serverId}/messages?after=${lastId}`);
          if (d.messages.length) {
            th.messages = th.messages.filter((m) => !m.blank).concat(d.messages.map(msgView));
            A.render();
            window.scrollTo({ top: document.body.scrollHeight });
          }
        } else if (tick % 3 === 0) {
          await loadThreads();
          if (S.activeTab === 'chats' && !S.subScreen) A.render();
        }
      } catch (e) { /* следующий опрос повторит */ }
    }, 6000);
  }
})();
