(function () {
  'use strict';
  const AriaApp = window.AriaApp;
  const AriaState = window.AriaState;
  const I18N = window.AriaI18N;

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
    'lessons.placeholder_title': 'درس‌ها بعداً اضافه می‌شوند',
    'lessons.placeholder_text': 'این بخش در حال طراحی است و قالب درس‌ها هنوز مشخص نیست.',
    'games.placeholder_title': 'بازی‌ها بعداً اضافه می‌شوند',
    'games.placeholder_text': 'مکانیک بازی‌ها به‌صورت بخش جداگانه طراحی خواهد شد.',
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
    busy: false, resetSent: false, resetUid: '', resetToken: '', uiLangExplicit: false,
  };
  const COURSE_LOADING = {};
  const DATA_LOADS = {
    words: { loaded: false, promise: null, error: null },
    threads: { loaded: false, promise: null, error: null },
    social: { loaded: false, promise: null, error: null },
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
  window.AriaAdapter = {
    A, S, UI_LANGS, h, ARABIC_RE, AT, at, BOOT, COURSE_LOADING, DATA_LOADS,
    WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY,
    api, say, warn,
  };
})();
