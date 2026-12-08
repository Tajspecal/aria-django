/**
 * 1. INTERFACE LOCALIZATION (RU / TGK / EN)
 */
const I18N = {
  ru: {
    'nav.lessons': 'Уроки',
    'nav.games': 'Игры',
    'nav.dictionary': 'Словарь',
    'nav.chats': 'Чаты',
    'nav.profile': 'Профиль',
    'common.back': 'Назад',
    'common.listen': 'Слушать',
    'common.new': 'New',
    'lessons.module_tag': 'МОДУЛЬ 1, РАЗДЕЛ 1',
    'lessons.grammar_btn': 'Справочник',
    'lessons.start': 'НАЧАТЬ',
    'lessons.switch_course': 'Мои курсы и каталог (62 языка)',
    'lessons.level_progress': 'Прогресс уровня',
    'lessons.add_course_title': 'Выбрать курс из 62 иранских языков',
    'lessons.enrolled': 'Активный',
    'lessons.select_course': 'Изучать',
    'lessons.check_answer': 'Проверить ответ',
    'lessons.next_step': 'Завершить урок (+50 XP)',
    'games.title': 'Языковые игры',
    'games.play_btn': 'Играть →',
    'games.fc_title': 'Карточки (Flashcards)',
    'games.fc_desc': '3D-переворот карточек с транскрипцией, диалектом и примерами.',
    'games.match_title': 'Пары когнатов',
    'games.match_desc': 'Соедините родственные слова из разных иранских языков.',
    'games.quiz_title': 'Блиц-перевод',
    'games.quiz_desc': 'Быстрый тест на знание слов и звучания с множителем серии.',
    'games.know': 'Знаю',
    'games.repeat': 'Повторить',
    'games.flip_hint': 'Нажмите на карточку, чтобы перевернуть',
    'dict.title': 'Словарь и когнаты',
    'dict.add_word_short': '+ Слово',
    'dict.all_langs': 'Все языки',
    'dict.all_cats': 'Все категории',
    'dict.no_words': 'В словаре пока нет слов для этого языка. Материалы будут добавляться постепенно.',
    'dict.no_matches': 'По вашему запросу ничего не найдено.',
    'dict.cognates_title': 'Сравнение когнатов по языкам',
    'dict.unverified_badge': 'На проверке',
    'dict.unverified_note': 'Новое слово — перевод может быть некорректным до подтверждения',
    'dict.vote_yes': 'Правильно',
    'dict.vote_no': 'Неправильно',
    'dict.vote_unsure': 'Не знаю',
    'submit.title': 'Добавить слово в словарь',
    'submit.lang': 'Язык *',
    'submit.dialect': 'Диалект / Говор',
    'submit.concept': 'Понятие (Концепт) *',
    'submit.new_concept_toggle': 'Предложить новое понятие',
    'submit.word': 'Слово (лексема) *',
    'submit.ipa': 'Транскрипция IPA',
    'submit.example': 'Пример предложения',
    'submit.example_tr': 'Перевод примера',
    'submit.dup_warn': 'В базе уже есть похожее слово или синоним:',
    'submit.license': 'Я согласен опубликовать этот вклад под открытой лицензией CC BY-SA 4.0.',
    'submit.send_btn': 'Добавить в словарь',
    'chats.title': 'Чаты и каналы',
    'chats.search_ph': 'Поиск по имени пользователя или названию канала...',
    'chats.new_group_btn': '+ Группа',
    'chats.subscribe': 'Подписаться',
    'chats.subscribed': 'Вы подписаны',
    'chats.channel_readonly': 'Публиковать посты в канале могут только администраторы.',
    'chats.input_ph': 'Напишите сообщение...',
    'chats.send': 'Отправить',
    'profile.following': 'Подписки',
    'profile.followers': 'Подписчики',
    'profile.channels_count': 'Каналы',
    'profile.known_langs_title': 'Языки, которые я уже знаю',
    'profile.add_known_btn': '+ Добавить',
    'profile.studying_langs_title': 'Изучаемые языки (курсы)',
    'profile.achievements_title': 'Достижения',
    'profile.app_lang_title': 'Язык программы',
    'profile.app_lang_desc': 'Меняет язык кнопок, меню, уроков и подсказок во всём приложении',
    'profile.theme_title': 'Тема оформления',
    'profile.theme_light': 'Светлая',
    'profile.theme_dark': 'Тёмная',
    'profile.rankings_btn': 'Рейтинги',
    'profile.settings_btn': 'Настройки',
    'profile.level_label': 'Уровень',
    'profile.next_level_xp': 'до следующего уровня',
    'profile.subscribed_to_title': 'На кого подписан и подписки',
    'profile.followed_users_tab': 'Люди',
    'profile.followed_channels_tab': 'Каналы (62)',
    'settings.title': 'Настройки программы',
    'settings.display_title': 'Отображение и произношение',
    'settings.ipa_toggle': 'Показывать транскрипцию IPA',
    'settings.audio_toggle': 'Авто-озвучивание при нажатии',
    'settings.privacy_title': 'Уведомления и сообщество',
    'settings.notif_toggle': 'Уведомления о голосованиях и чатах',
    'rankings.title': 'Рейтинги участников',
    'rankings.all_langs': 'Общий рейтинг',
    'rankings.you_badge': 'Вы'
  },
  tgk: {
    'nav.lessons': 'Дарсҳо',
    'nav.games': 'Бозиҳо',
    'nav.dictionary': 'Луғат',
    'nav.chats': 'Чатҳо',
    'nav.profile': 'Профил',
    'common.back': 'Бозгашт',
    'common.listen': 'Шунидан',
    'common.new': 'New',
    'lessons.module_tag': 'МОДУЛИ 1, БАХШИ 1',
    'lessons.grammar_btn': 'Роҳнамо',
    'lessons.start': 'ОҒОЗ',
    'lessons.switch_course': 'Курсҳои ман ва феҳрист (62 забон)',
    'lessons.level_progress': 'Пешрафти сатҳ',
    'lessons.add_course_title': 'Интихоби курс аз 62 забони эронӣ',
    'lessons.enrolled': 'Фаъол',
    'lessons.select_course': 'Омӯхтан',
    'lessons.check_answer': 'Санҷиши ҷавоб',
    'lessons.next_step': 'Анҷоми дарс (+50 XP)',
    'games.title': 'Бозиҳои забонӣ',
    'games.play_btn': 'Бозӣ →',
    'games.fc_title': 'Кортҳо (Flashcards)',
    'games.fc_desc': 'Гардонидани 3D-кортҳо бо транскрипсия, лаҳҷа ва намунаҳо.',
    'games.match_title': 'Ҷуфти когнатҳо',
    'games.match_desc': 'Вожаҳои ҳамрешаро аз забонҳои гуногуни эронӣ пайваст кунед.',
    'games.quiz_title': 'Блитс-тарҷума',
    'games.quiz_desc': 'Санҷиши зуди донистани вожаҳо бо зарбкунандаи силсила.',
    'games.know': 'Медонам',
    'games.repeat': 'Такрор',
    'games.flip_hint': 'Барои гардонидан ба корт пахш кунед',
    'dict.title': 'Луғат ва когнатҳо',
    'dict.add_word_short': '+ Вожа',
    'dict.all_langs': 'Ҳамаи забонҳо',
    'dict.all_cats': 'Ҳамаи бахшҳо',
    'dict.no_words': 'Дар луғат ҳоло барои ин забон калима нест. Мавод тадриҷан илова мешавад.',
    'dict.no_matches': 'Бо ин ҷустуҷӯ ё филтр чизе ёфт нашуд.',
    'dict.cognates_title': 'Муқоисаи когнатҳо дар забонҳо',
    'dict.unverified_badge': 'Дар санҷиш',
    'dict.unverified_note': 'Вожаи нав — тарҷума метавонад то тасдиқ нодуруст бошад',
    'dict.vote_yes': 'Дуруст',
    'dict.vote_no': 'Нодуруст',
    'dict.vote_unsure': 'Намедонам',
    'submit.title': 'Иловаи вожа ба луғат',
    'submit.lang': 'Забон *',
    'submit.dialect': 'Лаҳҷа / Гӯиш',
    'submit.concept': 'Мафҳум (Консепт) *',
    'submit.new_concept_toggle': 'Пешниҳоди мафҳуми нав',
    'submit.word': 'Вожа (лексема) *',
    'submit.ipa': 'Транскрипсияи IPA',
    'submit.example': 'Намунаи ҷумла',
    'submit.example_tr': 'Тарҷумаи намуна',
    'submit.dup_warn': 'Дар пойгоҳ вожаи монанд аллакай мавҷуд аст:',
    'submit.license': 'Ман ба нашри ин саҳм таҳти иҷозатномаи кушоди CC BY-SA 4.0 розиам.',
    'submit.send_btn': 'Илова ба луғат',
    'chats.title': 'Чатҳо ва каналҳо',
    'chats.search_ph': 'Ҷустуҷӯи корбар ё номи канал...',
    'chats.new_group_btn': '+ Гурӯҳ',
    'chats.subscribe': 'Обуна шудан',
    'chats.subscribed': 'Шумо обунаед',
    'chats.channel_readonly': 'Дар канал танҳо маъмурон метавонанд паём нашр кунанд.',
    'chats.input_ph': 'Паём нависед...',
    'chats.send': 'Фиристодан',
    'profile.following': 'Обунаҳо',
    'profile.followers': 'Обуначиён',
    'profile.channels_count': 'Каналҳо',
    'profile.known_langs_title': 'Забонҳое, ки аллакай медонам',
    'profile.add_known_btn': '+ Илова',
    'profile.studying_langs_title': 'Забонҳои омӯхташаванда',
    'profile.achievements_title': 'Дастовардҳо',
    'profile.app_lang_title': 'Забони барнома',
    'profile.app_lang_desc': 'Забони тугмаҳо, меню, дарсҳо ва интерфейс-ро тағйир медиҳад',
    'profile.theme_title': 'Мавзӯи намоиш',
    'profile.theme_light': 'Равшан',
    'profile.theme_dark': 'Торик',
    'profile.rankings_btn': 'Рейтингҳо',
    'profile.settings_btn': 'Танзимот',
    'profile.level_label': 'Сатҳ',
    'profile.next_level_xp': 'то сатҳи навбатӣ',
    'profile.subscribed_to_title': 'Обунаҳо ба одамон ва каналҳо',
    'profile.followed_users_tab': 'Одамон',
    'profile.followed_channels_tab': 'Каналҳо (62)',
    'settings.title': 'Танзимоти барнома',
    'settings.display_title': 'Намоиш ва талаффуз',
    'settings.ipa_toggle': 'Нишон додани транскрипсияи IPA',
    'settings.audio_toggle': 'Овоздиҳӣ ҳангоми пахш',
    'settings.privacy_title': 'Огоҳиномаҳо ва ҷомеа',
    'settings.notif_toggle': 'Огоҳиномаи овоздиҳӣ ва чатҳо',
    'rankings.title': 'Рейтинги иштирокчиён',
    'rankings.all_langs': 'Рейтинги умумӣ',
    'rankings.you_badge': 'Шумо'
  },
  en: {
    'nav.lessons': 'Lessons',
    'nav.games': 'Games',
    'nav.dictionary': 'Dictionary',
    'nav.chats': 'Chats',
    'nav.profile': 'Profile',
    'common.back': 'Back',
    'common.listen': 'Listen',
    'common.new': 'New',
    'lessons.module_tag': 'MODULE 1, UNIT 1',
    'lessons.grammar_btn': 'Guidebook',
    'lessons.start': 'START',
    'lessons.switch_course': 'My Courses & 62-Language Catalog',
    'lessons.level_progress': 'Level Progress',
    'lessons.add_course_title': 'Choose Course from 62 Iranian Languages',
    'lessons.enrolled': 'Active',
    'lessons.select_course': 'Study',
    'lessons.check_answer': 'Check Answer',
    'lessons.next_step': 'Complete Lesson (+50 XP)',
    'games.title': 'Language Games',
    'games.play_btn': 'Play →',
    'games.fc_title': 'Flashcards',
    'games.fc_desc': '3D flip cards with IPA transcription, dialect tags, and examples.',
    'games.match_title': 'Cognate Pairs',
    'games.match_desc': 'Match related cognate words across Iranian languages.',
    'games.quiz_title': 'Blitz Translation',
    'games.quiz_desc': 'Fast vocabulary quiz with streak multiplier.',
    'games.know': 'Know',
    'games.repeat': 'Repeat',
    'games.flip_hint': 'Tap card to flip',
    'dict.title': 'Dictionary & Cognates',
    'dict.add_word_short': '+ Word',
    'dict.all_langs': 'All Languages',
    'dict.all_cats': 'All Categories',
    'dict.no_words': 'This language does not have dictionary entries yet. Content will be added over time.',
    'dict.no_matches': 'No words match your search or filters.',
    'dict.cognates_title': 'Cross-Language Cognate Comparison',
    'dict.unverified_badge': 'Unverified',
    'dict.unverified_note': 'New entry — translation may be inaccurate until confirmed',
    'dict.vote_yes': 'Correct',
    'dict.vote_no': 'Incorrect',
    'dict.vote_unsure': 'Not sure',
    'submit.title': 'Add Word to Dictionary',
    'submit.lang': 'Language *',
    'submit.dialect': 'Dialect / Sub-dialect',
    'submit.concept': 'Concept *',
    'submit.new_concept_toggle': 'Propose new concept',
    'submit.word': 'Word (Lexeme) *',
    'submit.ipa': 'IPA Transcription',
    'submit.example': 'Example sentence',
    'submit.example_tr': 'Example translation',
    'submit.dup_warn': 'Similar word or synonym already exists in database:',
    'submit.license': 'I agree to publish this contribution under the CC BY-SA 4.0 open license.',
    'submit.send_btn': 'Add to Dictionary',
    'chats.title': 'Chats & Channels',
    'chats.search_ph': 'Search by username or channel name...',
    'chats.new_group_btn': '+ Group',
    'chats.subscribe': 'Subscribe',
    'chats.subscribed': 'Subscribed',
    'chats.channel_readonly': 'Only channel admins can publish new posts here.',
    'chats.input_ph': 'Write a message...',
    'chats.send': 'Send',
    'profile.following': 'Following',
    'profile.followers': 'Followers',
    'profile.channels_count': 'Channels',
    'profile.known_langs_title': 'Languages I Already Know',
    'profile.add_known_btn': '+ Add',
    'profile.studying_langs_title': 'Currently Studying',
    'profile.achievements_title': 'Achievements',
    'profile.app_lang_title': 'App Interface Language',
    'profile.app_lang_desc': 'Changes menus, buttons, lessons, and labels across the entire app',
    'profile.theme_title': 'Appearance Theme',
    'profile.theme_light': 'Light',
    'profile.theme_dark': 'Dark',
    'profile.rankings_btn': 'Rankings',
    'profile.settings_btn': 'Settings',
    'profile.level_label': 'Level',
    'profile.next_level_xp': 'to next level',
    'profile.subscribed_to_title': 'Subscriptions & Following',
    'profile.followed_users_tab': 'People',
    'profile.followed_channels_tab': 'Channels (62)',
    'settings.title': 'App Settings',
    'settings.display_title': 'Display & Pronunciation',
    'settings.ipa_toggle': 'Show IPA transcriptions',
    'settings.audio_toggle': 'Auto-pronounce on tap',
    'settings.privacy_title': 'Notifications & Community',
    'settings.notif_toggle': 'Vote & chat notifications',
    'rankings.title': 'Learner Rankings',
    'rankings.all_langs': 'Overall Leaderboard',
    'rankings.you_badge': 'You'
  }
};

/**
 * 2. COMPLETE DEMONSTRATION DATA & STATE (62 Iranian Languages + Lexical Corpus)
 */
const IRANIAN_62_SEED = [
  { iso: 'sgh', glyph: 'Х̌уғ', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Шугнанский', tgk: 'Шуғнонӣ', en: 'Shughni' }, native: 'Хуғнӯн зив' },
  { iso: 'tgk', glyph: 'Тоҷ', rtl: false, branch: 'western', subgroup: 'Юго-западные', scripts: ['cyrillic', 'arabic', 'latin'], name: { ru: 'Таджикский', tgk: 'Тоҷикӣ', en: 'Tajik' }, native: 'Тоҷикӣ' },
  { iso: 'yai', glyph: 'Яғн', rtl: false, branch: 'eastern', subgroup: 'Северо-восточные', scripts: ['cyrillic', 'latin'], name: { ru: 'Ягнобский', tgk: 'Яғнобӣ', en: 'Yaghnobi' }, native: 'Яғнобӣ зивок' },
  { iso: 'bal', glyph: 'بلو', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic', 'latin', 'cyrillic'], name: { ru: 'Белуджский', tgk: 'Балучӣ', en: 'Balochi' }, native: 'بلوچی' },
  { iso: 'fas', glyph: 'فا', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic', 'latin'], name: { ru: 'Персидский', tgk: 'Форсӣ', en: 'Persian' }, native: 'فارسی' },
  { iso: 'wbl', glyph: 'Х̌ик', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Ваханский', tgk: 'Вахонӣ', en: 'Wakhi' }, native: 'Х̌иквор' },
  { iso: 'srh', glyph: 'Сар', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Сарыкольский', tgk: 'Сарикӯлӣ', en: 'Sarikoli' }, native: 'Сариқули' },
  { iso: 'yah', glyph: 'Йӯз', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Язгулямский', tgk: 'Язгуломӣ', en: 'Yazghulami' }, native: 'Йӯздомй' },
  { iso: 'isk', glyph: 'Шко', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Ишкашимский', tgk: 'Ишкошимӣ', en: 'Ishkashimi' }, native: 'Шкошми' },
  { iso: 'mnj', glyph: 'منج', rtl: true, branch: 'eastern', subgroup: 'Памирские', scripts: ['arabic', 'latin'], name: { ru: 'Мунджанский', tgk: 'Мунҷонӣ', en: 'Munji' }, native: 'منجانی' },
  { iso: 'pus', glyph: 'پښت', rtl: true, branch: 'eastern', subgroup: 'Юго-восточные', scripts: ['arabic', 'latin'], name: { ru: 'Пушту', tgk: 'Пашту', en: 'Pashto' }, native: 'پښتو' },
  { iso: 'oss', glyph: 'Иро', rtl: false, branch: 'eastern', subgroup: 'Северо-восточные', scripts: ['cyrillic'], name: { ru: 'Осетинский', tgk: 'Осетинӣ', en: 'Ossetian' }, native: 'Ирон æвзаг' },
  { iso: 'kmr', glyph: 'Kur', rtl: false, branch: 'western', subgroup: 'Северо-западные', scripts: ['latin', 'arabic'], name: { ru: 'Курдский (Курманджи)', tgk: 'Курдӣ', en: 'Kurdish (Kurmanji)' }, native: 'Kurmancî' },
  { iso: 'ckb', glyph: 'سور', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic', 'latin'], name: { ru: 'Курдский (Сорани)', tgk: 'Соранӣ', en: 'Kurdish (Sorani)' }, native: 'سۆرانی' },
  { iso: 'tly', glyph: 'Tol', rtl: false, branch: 'western', subgroup: 'Северо-западные', scripts: ['latin', 'cyrillic'], name: { ru: 'Талышский', tgk: 'Толишӣ', en: 'Talysh' }, native: 'Tolışi' },
  { iso: 'glk', glyph: 'گیل', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Гилянский', tgk: 'Гилакӣ', en: 'Gilaki' }, native: 'گیلکی' },
  { iso: 'mzn', glyph: 'ماز', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Мазандеранский', tgk: 'Мозандаронӣ', en: 'Mazanderani' }, native: 'مازرونی' },
  { iso: 'zza', glyph: 'Zaz', rtl: false, branch: 'western', subgroup: 'Северо-западные', scripts: ['latin'], name: { ru: 'Зазаки', tgk: 'Зазакӣ', en: 'Zazaki' }, native: 'Zazaki' },
  { iso: 'prs', glyph: 'دری', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Дари', tgk: 'Дарӣ', en: 'Dari' }, native: 'دری' },
  { iso: 'ydg', glyph: 'یید', rtl: true, branch: 'eastern', subgroup: 'Памирские', scripts: ['arabic', 'latin'], name: { ru: 'Йидга', tgk: 'Йидға', en: 'Yidgha' }, native: 'ییدغا' },
  { iso: 'oru', glyph: 'اور', rtl: true, branch: 'eastern', subgroup: 'Юго-восточные', scripts: ['arabic'], name: { ru: 'Ормури', tgk: 'Ормурӣ', en: 'Ormuri' }, native: 'اورمڑی' },
  { iso: 'prc', glyph: 'پرا', rtl: true, branch: 'eastern', subgroup: 'Юго-восточные', scripts: ['arabic'], name: { ru: 'Парачи', tgk: 'Парачӣ', en: 'Parachi' }, native: 'پراچی' },
  { iso: 'rut', glyph: 'Руш', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Рушанский', tgk: 'Рӯшонӣ', en: 'Rushani' }, native: 'Рих̌ӯн зив' },
  { iso: 'brt', glyph: 'Бар', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Бартангский', tgk: 'Бартангӣ', en: 'Bartangi' }, native: 'Бартанги' },
  { iso: 'khf', glyph: 'Хуф', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Хуфский', tgk: 'Хуфӣ', en: 'Khufi' }, native: 'Хуфи' },
  { iso: 'oro', glyph: 'Оро', rtl: false, branch: 'eastern', subgroup: 'Памирские', scripts: ['cyrillic', 'latin'], name: { ru: 'Орошорский', tgk: 'Орошорӣ', en: 'Oroshori' }, native: 'Рошорви' },
  { iso: 'sgl', glyph: 'Сан', rtl: true, branch: 'eastern', subgroup: 'Памирские', scripts: ['arabic', 'latin'], name: { ru: 'Сангличский', tgk: 'Сангличӣ', en: 'Sanglechi' }, native: 'سنگلیچی' },
  { iso: 'zeb', glyph: 'Зеб', rtl: true, branch: 'eastern', subgroup: 'Памирские', scripts: ['arabic', 'latin'], name: { ru: 'Зебакский', tgk: 'Зебокӣ', en: 'Zebaki' }, native: 'زیباکی' },
  { iso: 'bgn', glyph: 'بلو', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic', 'latin'], name: { ru: 'Западнобелуджский', tgk: 'Балучии ғарбӣ', en: 'Western Balochi' }, native: 'بلوچی رخشانی' },
  { iso: 'bcc', glyph: 'مکر', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic', 'latin'], name: { ru: 'Южнобелуджский', tgk: 'Балучии ҷанубӣ', en: 'Southern Balochi' }, native: 'بلوچی مکرانی' },
  { iso: 'bgp', glyph: 'سل', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic', 'latin'], name: { ru: 'Восточнобелуджский', tgk: 'Балучии шарқӣ', en: 'Eastern Balochi' }, native: 'بلوچی سلیمانی' },
  { iso: 'bsh', glyph: 'بشا', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Башкарди', tgk: 'Башкардӣ', en: 'Bashkardi' }, native: 'بشکردی' },
  { iso: 'kdz', glyph: 'کوم', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Кумзари', tgk: 'Кумзарӣ', en: 'Kumzari' }, native: 'کومزاری' },
  { iso: 'lri', glyph: 'لری', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Севернолурский', tgk: 'Лурии шимолӣ', en: 'Northern Luri' }, native: 'لری' },
  { iso: 'bqi', glyph: 'بخت', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Бахтиарский', tgk: 'Бахтиёрӣ', en: 'Bakhtiari' }, native: 'بختیاری' },
  { iso: 'luz', glyph: 'لر', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Южнолурский', tgk: 'Лурии ҷанубӣ', en: 'Southern Luri' }, native: 'لری جنوبی' },
  { iso: 'sdh', glyph: 'کله', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Южнокурдский', tgk: 'Курдии ҷанубӣ', en: 'Southern Kurdish' }, native: 'کوردی خوارگ' },
  { iso: 'hac', glyph: 'هور', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic', 'latin'], name: { ru: 'Горани (Хаврами)', tgk: 'Ҳаврамӣ', en: 'Gorani (Hawrami)' }, native: 'هەورامی' },
  { iso: 'lki', glyph: 'لکی', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic', 'latin'], name: { ru: 'Лаки', tgk: 'Лакӣ', en: 'Laki' }, native: 'لەکی' },
  { iso: 'smy', glyph: 'سمن', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Семнанский', tgk: 'Семнонӣ', en: 'Semnani' }, native: 'سمنانی' },
  { iso: 'sgr', glyph: 'سنگ', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Сангсарский', tgk: 'Сангсарӣ', en: 'Sangisari' }, native: 'سنگسری' },
  { iso: 'lsa', glyph: 'لاس', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Ласгерди', tgk: 'Лосгирдӣ', en: 'Lasgerdi' }, native: 'لاسگردی' },
  { iso: 'soj', glyph: 'سوه', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Сои', tgk: 'Соӣ', en: 'Soi' }, native: 'سوهی' },
  { iso: 'ntj', glyph: 'نطن', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Натанзи', tgk: 'Натанзӣ', en: 'Natanzi' }, native: 'نطنزی' },
  { iso: 'nyq', glyph: 'نای', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Найини', tgk: 'Ноинӣ', en: 'Nayini' }, native: 'نایینی' },
  { iso: 'kfm', glyph: 'خون', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Хунсари', tgk: 'Хонсорӣ', en: 'Khunsari' }, native: 'خوانساری' },
  { iso: 'gzi', glyph: 'گزی', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Гази', tgk: 'Газӣ', en: 'Gazi' }, native: 'گزی' },
  { iso: 'vaf', glyph: 'وفس', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Вафси', tgk: 'Вафсӣ', en: 'Vafsi' }, native: 'وفسی' },
  { iso: 'ats', glyph: 'آشت', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Аштиани', tgk: 'Оштиёнӣ', en: 'Ashtiani' }, native: 'آشتیانی' },
  { iso: 'tks', glyph: 'تاک', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Такестани', tgk: 'Токистонӣ', en: 'Takestani' }, native: 'تاکستانی' },
  { iso: 'rdb', glyph: 'رود', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Рудбари', tgk: 'Рӯдборӣ', en: 'Rudbari' }, native: 'رودباری' },
  { iso: 'goz', glyph: 'گوز', rtl: true, branch: 'western', subgroup: 'Северо-западные', scripts: ['arabic'], name: { ru: 'Гозархани', tgk: 'Гузархонӣ', en: 'Gozarkhani' }, native: 'گوزرخانی' },
  { iso: 'ttt', glyph: 'Tat', rtl: false, branch: 'western', subgroup: 'Юго-западные', scripts: ['cyrillic', 'latin'], name: { ru: 'Татский', tgk: 'Тотӣ', en: 'Tat' }, native: 'Zuhun Tati' },
  { iso: 'jpr', glyph: 'بخا', rtl: false, branch: 'western', subgroup: 'Юго-западные', scripts: ['cyrillic', 'latin'], name: { ru: 'Еврейско-таджикский (бухори)', tgk: 'Бухорӣ', en: 'Bukhori' }, native: 'Бухорӣ' },
  { iso: 'haz', glyph: 'هزا', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Хазараги', tgk: 'Ҳазорагӣ', en: 'Hazaragi' }, native: 'هزارگی' },
  { iso: 'aiq', glyph: 'ایم', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Аймакский', tgk: 'Аймоқӣ', en: 'Aimaq' }, native: 'ایماقی' },
  { iso: 'phv', glyph: 'پهل', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Пехлеванийский', tgk: 'Паҳлавонӣ', en: 'Pahlavani' }, native: 'پهلوانی' },
  { iso: 'deh', glyph: 'دهو', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Дехвари', tgk: 'Деҳворӣ', en: 'Dehwari' }, native: 'دهواری' },
  { iso: 'lrl', glyph: 'اچم', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Ачоми (Ларестани)', tgk: 'Лористонӣ', en: 'Achomi (Larestani)' }, native: 'اچمی' },
  { iso: 'fay', glyph: 'فار', rtl: true, branch: 'western', subgroup: 'Юго-западные', scripts: ['arabic'], name: { ru: 'Юго-западный фарс', tgk: 'Форсии ҷанубӣ', en: 'Southwestern Fars' }, native: 'فارسی محلی' },
  { iso: 'pbt', glyph: 'پښت', rtl: true, branch: 'eastern', subgroup: 'Юго-восточные', scripts: ['arabic'], name: { ru: 'Южный пушту', tgk: 'Паштуи ҷанубӣ', en: 'Southern Pashto' }, native: 'کندهاری پښتو' },
  { iso: 'wne', glyph: 'وني', rtl: true, branch: 'eastern', subgroup: 'Юго-восточные', scripts: ['arabic'], name: { ru: 'Ванеци', tgk: 'Ванетсӣ', en: 'Waneci' }, native: 'ونيڅي' }
];

const AriaState = {
  uiLang: 'ru',
  activeTab: 'dictionary',
  subScreen: null,

  // Single Active Study Course
  activeCourseIso: 'sgh',
  enrolledCourses: ['sgh', 'yai', 'bal', 'fas'],
  courseLevels: { sgh: 1.4, tgk: 5.0, yai: 1.1, fas: 2.8, bal: 1.0 },

  // Known Languages
  knownLanguages: [
    { iso: 'tgk', level: 'Родной / Native' },
    { iso: 'fas', level: 'C1 · Свободно' },
    { iso: 'wbl', level: 'B2 · Разговорный' }
  ],

  // User Progress & Achievements
  userXP: 1240,
  userStreak: 12,
  settings: {
    showIPA: true,
    autoAudio: true,
    notifications: true
  },
  profileSubTab: 'users',
  rankingLangFilter: 'all',
  leaderboardEntries: [
    { id: 'lb_1', name: 'Нигора С.', handle: '@nigora_yaghnob', langIso: 'yai', xp: 1890, streak: 21, isCurrentUser: false },
    { id: 'lb_2', name: 'Kambiz B.', handle: '@kambiz_baloch', langIso: 'bal', xp: 1520, streak: 16, isCurrentUser: false },
    { id: 'lb_me', name: 'MIRZOBOQI RAHIMZODA (Имрон)', handle: '@faridun_pamir', langIso: 'sgh', xp: 1240, streak: 12, isCurrentUser: true },
    { id: 'lb_3', name: 'Рустам М.', handle: '@rustam_khorog', langIso: 'sgh', xp: 980, streak: 9, isCurrentUser: false },
    { id: 'lb_4', name: 'Мадина Т.', handle: '@madina_iranist', langIso: 'fas', xp: 760, streak: 7, isCurrentUser: false }
  ],
  achievements: [
    { id: 'ach_1', icon: '🏔️', title: { ru: 'Исследователь Памира', tgk: 'Муҳаққиқи Помир', en: 'Pamir Explorer' }, desc: { ru: 'Изучено 25+ шугнанских лексем', tgk: '25+ вожаи шуғнонӣ омӯхта шуд', en: '25+ Shughni lexemes learned' }, progress: 100 },
    { id: 'ach_2', icon: '🔗', title: { ru: 'Хранитель когнатов', tgk: 'Нигаҳбони когнатҳо', en: 'Cognate Keeper' }, desc: { ru: '15 сравнений когнатов', tgk: '15 муқоисаи когнатҳо', en: '15 cognate comparisons' }, progress: 80 },
    { id: 'ach_3', icon: '🔥', title: { ru: 'Ударная серия', tgk: 'Силсилаи рӯзҳо', en: 'Streak Master' }, desc: { ru: '12 дней непрерывных занятий', tgk: '12 рӯзи омӯзиши пайдарпай', en: '12 consecutive study days' }, progress: 100 },
    { id: 'ach_4', icon: '✍️', title: { ru: 'Мастер диакритики', tgk: 'Устоди ҳарфҳои махсус', en: 'Diacritic Expert' }, desc: { ru: 'Добавлено 5 слов с IPA', tgk: '5 вожа бо IPA илова шуд', en: 'Added 5 words with IPA' }, progress: 60 }
  ],

  // Social Graph
  socialUsers: [
    { id: 'u_1', name: 'Нигора С.', handle: '@nigora_yaghnob', bio: 'Носитель ягнобского языка · Долина Ягноб', isFollowing: true, followsYou: true },
    { id: 'u_2', name: 'Kambiz B.', handle: '@kambiz_baloch', bio: 'Исследователь белуджского и персидского (bal, fas)', isFollowing: true, followsYou: true },
    { id: 'u_3', name: 'Рустам М.', handle: '@rustam_khorog', bio: 'Хорог · Шугнанский и ваханский корпус', isFollowing: true, followsYou: false },
    { id: 'u_4', name: 'Мадина Т.', handle: '@madina_iranist', bio: 'Компаративист · Иранские языки', isFollowing: false, followsYou: true }
  ],
  socialListMode: 'following',

  // Chats & 62 Official Read-Only Language Channels
  activeChatId: null,
  threads: [],
  chatSearch: '',
  chatSearchOpen: false,
  chatComposeOpen: false,

  // Active Lesson & Dictionary Context
  activeLessonId: null,
  lessonQuizChoice: null,
  lessonQuizAnswered: false,
  selectedConceptId: 'c_water',

  // Dictionary Search, Compact ISO Direction Switcher & Multi-Language Checkboxes
  dictSearch: '',
  dictLangFilter: 'all',
  dictCatFilter: 'all',
  dictDirectionMode: 'ui_to_target',
  dictPrimaryTarget: 'fas',
  dictTargetLangs: ['tgk', 'sgh', 'fas'],
  dictTargetMenuOpen: false,
  catalogBranchFilter: 'all',
  catalogSearch: '',

  // Word Submission Inline Form
  subScript: 'cyrillic',
  subNewConcept: false,

  // Games Inline State
  fcIndex: 0,
  fcFlipped: false,
  matchSelectedLeft: null,
  matchSolved: [],
  quizIndex: 0,
  quizScore: 0,
  quizStreak: 0,
  quizAnswered: null,

  // 62 Iranian Languages Registry
  languages: IRANIAN_62_SEED,

  // Course Lesson Paths per Language
  courseLessons: {
    sgh: [
      { id: 'sgh_1', title: { ru: 'Основы и приветствия', tgk: 'Асосҳо ва салом', en: 'Basics & Greetings' }, status: 'completed', xp: 40, prompt: 'Как сказать «Вода» по-шугнански?', targetWord: 'хиц', ipa: '/xits/', options: ['хиц', 'мод', 'хӯр', 'йӣв'], correct: 0 },
      { id: 'sgh_2', title: { ru: 'Семья и родство', tgk: 'Оила ва хешутабор', en: 'Family & Kinship' }, status: 'completed', xp: 45, prompt: 'Выберите перевод слова «Мать» (sgh):', targetWord: 'мод', ipa: '/moːd/', options: ['хиц', 'мод', 'хӯр', 'башанд'], correct: 1 },
      { id: 'sgh_3', title: { ru: 'Природа Памира', tgk: 'Табиати Помир', en: 'Pamir Nature' }, status: 'active', xp: 50, prompt: 'Какое слово означает «Солнце» в шугнанском?', targetWord: 'хӯр', ipa: '/xuːr/', options: ['йӣв', 'об', 'хӯр', 'модар'], correct: 2 },
      { id: 'sgh_4', title: { ru: 'Числительные 1–10', tgk: 'Шумораҳо 1–10', en: 'Numbers 1–10' }, status: 'locked', xp: 55, prompt: 'Как будет «Один» по-шугнански?', targetWord: 'йӣв', ipa: '/jiːw/', options: ['йӣв', 'як', 'ив', 'якк'], correct: 0 }
    ],
    tgk: [
      { id: 'tgk_1', title: { ru: 'Приветствия и этикет', tgk: 'Салом ва одоб', en: 'Greetings & Etiquette' }, status: 'completed', xp: 40, prompt: 'Переведите «Салом, ҷаҳон!»: ', targetWord: 'Салом, ҷаҳон!', ipa: '/saˈlɔm dʒaˈhɔn/', options: ['Привет, мир!', 'Чистая вода', 'Яркое солнце', 'Моя мать'], correct: 0 },
      { id: 'tgk_2', title: { ru: 'Природа и стихии', tgk: 'Табиат ва унсурҳо', en: 'Nature & Elements' }, status: 'active', xp: 50, prompt: 'Как будет «Солнце» на таджикском?', targetWord: 'офтоб / хуршед', ipa: '/ɔfˈtɔb/', options: ['об', 'модар', 'офтоб / хуршед', 'як'], correct: 2 }
    ],
    yai: [
      { id: 'yai_1', title: { ru: 'Наследие Согдианы', tgk: 'Мероси Суғд', en: 'Sogdian Heritage' }, status: 'active', xp: 50, prompt: 'Как будет «Вода» по-ягнобски?', targetWord: 'хац', ipa: '/xats/', options: ['хац', 'об', 'хиц', 'آپ'], correct: 0 }
    ],
    bal: [
      { id: 'bal_1', title: { ru: 'Введение в белуджский', tgk: 'Муқаддимаи балучӣ', en: 'Intro to Balochi' }, status: 'active', xp: 50, prompt: 'Как пишется «Вода» по-белуджски?', targetWord: 'آپ', ipa: '/aːp/', options: ['آپ', 'مات', 'روچ', 'یک'], correct: 0 }
    ],
    fas: [
      { id: 'fas_1', title: { ru: 'Персидская лексика', tgk: 'Луғати форсӣ', en: 'Persian Lexicon' }, status: 'active', xp: 50, prompt: 'Выберите значение слова «خورشید»:', targetWord: 'خورشید', ipa: '/xoɾˈʃiːd/', options: ['Солнце', 'Вода', 'Мать', 'Один'], correct: 0 }
    ]
  },

  // Concepts
  concepts: [
    { id: 'c_water', category: 'Природа', labels: { ru: 'Вода', tgk: 'Об', en: 'Water' } },
    { id: 'c_mother', category: 'Семья', labels: { ru: 'Мать', tgk: 'Модар', en: 'Mother' } },
    { id: 'c_sun', category: 'Природа', labels: { ru: 'Солнце', tgk: 'Офтоб', en: 'Sun' } },
    { id: 'c_one', category: 'Числа', labels: { ru: 'Один', tgk: 'Як', en: 'One' } },
    { id: 'c_hello', category: 'Приветствия', labels: { ru: 'Привет / Мир', tgk: 'Салом / Ҷаҳон', en: 'Hello / World' } }
  ],

  // Dictionary Corpus
  comparisonWords: [],
  words: [
    { id: 'w_01', conceptId: 'c_water', lang: 'tgk', word: 'об', script: 'cyrillic', ipa: '/ɔb/', dialect: 'литературный', isNew: false, unverified: false, votes: { yes: 12, no: 0, unsure: 0 }, userVote: null, example: 'Оби тоза ҳаёт аст.', exampleTr: 'Чистая вода — это жизнь.' },
    { id: 'w_02', conceptId: 'c_water', lang: 'sgh', word: 'хиц', script: 'cyrillic', ipa: '/xits/', dialect: 'хорогский', isNew: true, unverified: true, votes: { yes: 2, no: 0, unsure: 1 }, userVote: null, example: 'Хиц бисёр сард аст.', exampleTr: 'Вода очень холодная.' },
    { id: 'w_03', conceptId: 'c_water', lang: 'yai', word: 'хац', script: 'cyrillic', ipa: '/xats/', dialect: 'верхнеягнобский', isNew: false, unverified: false, votes: { yes: 9, no: 0, unsure: 0 }, userVote: null, example: 'Хац сард аст.', exampleTr: 'Вода холодная.' },
    { id: 'w_04', conceptId: 'c_water', lang: 'bal', word: 'آپ', script: 'arabic', ipa: '/aːp/', dialect: 'макрани', isNew: false, unverified: false, votes: { yes: 8, no: 0, unsure: 0 }, userVote: null, example: 'آپ زندگ انت.', exampleTr: 'Вода — это жизнь.' },
    { id: 'w_05', conceptId: 'c_water', lang: 'fas', word: 'آب', script: 'arabic', ipa: '/ɒːb/', dialect: 'тегеранский', isNew: false, unverified: false, votes: { yes: 15, no: 0, unsure: 0 }, userVote: null, example: 'آب زلال است.', exampleTr: 'Вода прозрачная.' },
    { id: 'w_06', conceptId: 'c_mother', lang: 'tgk', word: 'модар', script: 'cyrillic', ipa: '/mɔˈdar/', dialect: 'литературный', isNew: false, unverified: false, votes: { yes: 14, no: 0, unsure: 0 }, userVote: null, example: 'Модар чароғи хона аст.', exampleTr: 'Мать — светоч дома.' },
    { id: 'w_07', conceptId: 'c_mother', lang: 'sgh', word: 'мод', script: 'cyrillic', ipa: '/moːd/', dialect: 'хорогский', isNew: false, unverified: false, votes: { yes: 11, no: 0, unsure: 0 }, userVote: null, example: 'Мунд мод башанд.', exampleTr: 'Моя мама добрая.' },
    { id: 'w_08', conceptId: 'c_mother', lang: 'bal', word: 'مات', script: 'arabic', ipa: '/maːt/', dialect: 'рахшани', isNew: false, unverified: false, votes: { yes: 9, no: 0, unsure: 0 }, userVote: null, example: 'مات منی دل انت.', exampleTr: 'Мать — моё сердце.' },
    { id: 'w_09', conceptId: 'c_sun', lang: 'sgh', word: 'хӯр', script: 'cyrillic', ipa: '/xuːr/', dialect: 'хорогский', isNew: false, unverified: false, votes: { yes: 10, no: 0, unsure: 0 }, userVote: null, example: 'Хӯр баланд шуд.', exampleTr: 'Солнце взошло высоко.' },
    { id: 'w_10', conceptId: 'c_sun', lang: 'fas', word: 'خورشید', script: 'arabic', ipa: '/xoɾˈʃiːd/', dialect: 'тегеранский', isNew: false, unverified: false, votes: { yes: 16, no: 0, unsure: 0 }, userVote: null, example: 'خورشید می‌درخشد.', exampleTr: 'Солнце сияет.' },
    { id: 'w_11', conceptId: 'c_sun', lang: 'bal', word: 'روچ', script: 'arabic', ipa: '/roːtʃ/', dialect: 'макрани', isNew: false, unverified: false, votes: { yes: 7, no: 0, unsure: 0 }, userVote: null, example: 'روچ گرم انت.', exampleTr: 'Солнце жаркое.' },
    { id: 'w_12', conceptId: 'c_one', lang: 'sgh', word: 'йӣв', script: 'cyrillic', ipa: '/jiːw/', dialect: 'хорогский', isNew: false, unverified: false, votes: { yes: 8, no: 0, unsure: 0 }, userVote: null, example: 'Йӣв китоб.', exampleTr: 'Одна книга.' },
    { id: 'w_13', conceptId: 'c_one', lang: 'tgk', word: 'як', script: 'cyrillic', ipa: '/jak/', dialect: 'литературный', isNew: false, unverified: false, votes: { yes: 14, no: 0, unsure: 0 }, userVote: null, example: 'Як рӯзи нав.', exampleTr: 'Один новый день.' },
    { id: 'w_14', conceptId: 'c_hello', lang: 'tgk', word: 'Салом, ҷаҳон!', script: 'cyrillic', ipa: '/saˈlɔm dʒaˈhɔn/', dialect: 'литературный', isNew: false, unverified: false, votes: { yes: 15, no: 0, unsure: 0 }, userVote: null, example: 'Салом, ҷаҳон! Хуш омадед.', exampleTr: 'Привет, мир! Добро пожаловать.' },
    { id: 'w_15', conceptId: 'c_hello', lang: 'fas', word: 'سلام دنیا', script: 'arabic', ipa: '/sæˈlɒːm donˈjɒː/', dialect: 'тегеранский', isNew: false, unverified: false, votes: { yes: 15, no: 0, unsure: 0 }, userVote: null, example: 'سلام دنیا، خوش آمدید!', exampleTr: 'Привет, мир, добро пожаловать!' }
  ]
};

/**
 * 3. CORE APPLICATION CONTROLLER
 */
const AriaApp = {
  init() {
    this.initLanguageChannels();
    this.setUILang(AriaState.uiLang);
    this.updateBottomNavUI();
    this.render();
  },

  initLanguageChannels() {
    if (AriaState.threads.length > 0) return;
    AriaState.threads = AriaState.languages.map((lang, idx) => {
      const isPrimaryCourse = lang.iso === AriaState.activeCourseIso;
      return {
        id: `ch_${lang.iso}`,
        type: 'channel',
        langIso: lang.iso,
        title: `${lang.name.ru} (${lang.iso}) — Канал`,
        badge: `Канал · ${lang.subgroup}`,
        avatar: lang.glyph,
        rtl: lang.rtl,
        subscribers: 140 + ((idx * 37) % 860),
        subscribed: isPrimaryCourse,
        unread: isPrimaryCourse ? 1 : 0,
        messages: [
          {
            sender: `Администратор Aria (${lang.iso})`,
            text: `Добро пожаловать в официальный канал языка «${lang.name.ru}» (${lang.native}). Здесь публикуются новые лексемы, аудиозаписи носителей и грамматические заметки.`,
            time: 'Сегодня',
            mine: false,
            rtl: false
          }
        ]
      };
    });
  },

  t(key) {
    return (I18N[AriaState.uiLang] && I18N[AriaState.uiLang][key]) || I18N.ru[key] || key;
  },

  esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  getLangObj(iso) {
    return AriaState.languages.find(l => l.iso === iso) || AriaState.languages[0];
  },

  getConceptObj(id) {
    return AriaState.concepts.find(c => c.id === id) || AriaState.concepts[0];
  },

  setUILang(code) {
    AriaState.uiLang = code;
    document.documentElement.lang = code === 'tgk' ? 'tg' : code;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    this.render();
  },

  toggleTheme(forceDark) {
    const html = document.documentElement;
    const willBeDark = typeof forceDark === 'boolean' ? forceDark : !html.classList.contains('dark');
    html.classList.toggle('dark', willBeDark);
    this.render();
  },

  showStatus(msg) {
    const bar = document.getElementById('inline-status-bar');
    const txt = document.getElementById('inline-status-text');
    if (!bar || !txt) return;
    txt.textContent = msg;
    bar.classList.remove('hidden');
    clearTimeout(this._statusTimer);
    this._statusTimer = setTimeout(() => this.hideStatus(), 3500);
  },

  hideStatus() {
    document.getElementById('inline-status-bar')?.classList.add('hidden');
  },

  switchTab(tabName) {
    AriaState.activeTab = tabName;
    AriaState.subScreen = null;
    this.updateBottomNavUI();
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openSubScreen(subName) {
    AriaState.subScreen = subName;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  updateBottomNavUI() {
    document.querySelectorAll('.bnav-item').forEach(btn => {
      const isCurrent = btn.getAttribute('data-tab') === AriaState.activeTab;
      const pill = btn.querySelector('.bnav-pill');
      const label = btn.querySelector('span:last-child');
      if (isCurrent) {
        pill.classList.add('bg-cobaltBrand', 'text-white', 'shadow-sm');
        pill.classList.remove('text-inkMuted', 'dark:text-slate-400');
        label.classList.add('text-cobaltBrand', 'dark:text-indigo-300', 'font-bold');
        label.classList.remove('text-inkMuted', 'dark:text-slate-400');
      } else {
        pill.classList.remove('bg-cobaltBrand', 'text-white', 'shadow-sm');
        pill.classList.add('text-inkMuted', 'dark:text-slate-400');
        label.classList.remove('text-cobaltBrand', 'dark:text-indigo-300', 'font-bold');
        label.classList.add('text-inkMuted', 'dark:text-slate-400');
      }
    });
  },

  renderTopBar() {
    const headerEl = document.getElementById('top-app-header');
    const leftSlot = document.getElementById('top-header-left');
    if (!headerEl || !leftSlot) return;

    if (AriaState.activeTab === 'lessons') {
      headerEl.classList.remove('hidden');
      const lang = this.getLangObj(AriaState.activeCourseIso);
      const lvl = (AriaState.courseLevels[lang.iso] || 1.0).toFixed(1);
      leftSlot.innerHTML = `
        <button
          type="button"
          onclick="AriaApp.openSubScreen('course_picker')"
          title="${this.t('lessons.switch_course')}"
          class="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-paperSubtle dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand transition"
        >
          <span class="px-1.5 py-0.5 rounded-md aria-gradient-cobalt text-white text-[11px] font-bold tracking-wide">
            ${this.esc(lang.glyph)}
          </span>
          <span class="text-xs font-extrabold text-inkPrimary dark:text-white">${lvl}</span>
          <svg class="w-3.5 h-3.5 text-inkMuted" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div class="flex items-center gap-3 text-xs font-bold">
          <span class="inline-flex items-center gap-1 text-amberBrand" title="Streak">
            <span>🔥</span>
            <span>${AriaState.userStreak}</span>
          </span>
          <span class="inline-flex items-center gap-1 text-cobaltBrand dark:text-indigo-300" title="XP">
            <span>⚡</span>
            <span>${AriaState.userXP}</span>
          </span>
        </div>
      `;
    } else {
      headerEl.classList.add('hidden');
      leftSlot.innerHTML = '';
    }
  },

  render() {
    this.renderTopBar();
    const main = document.getElementById('main-view');
    if (!main) return;
    main.classList.remove('screen-enter');
    void main.offsetWidth;
    main.classList.add('screen-enter');

    const tab = AriaState.activeTab;
    const sub = AriaState.subScreen;

    if (tab === 'lessons') {
      if (sub === 'course_picker') return this.renderCoursePicker(main);
      if (sub === 'lesson_player') return this.renderLessonPlayer(main);
      if (sub === 'grammar_guide') return this.renderGrammarGuide(main);
      return this.renderLessonsHub(main);
    }

    if (tab === 'games') {
      if (sub === 'game_flashcards') return this.renderGameFlashcards(main);
      if (sub === 'game_match') return this.renderGameMatch(main);
      if (sub === 'game_quiz') return this.renderGameQuiz(main);
      return this.renderGamesHub(main);
    }

    if (tab === 'dictionary') {
      if (sub === 'word_submit') return this.renderWordSubmit(main);
      if (sub === 'cognate_detail') return this.renderCognateDetail(main);
      return this.renderDictionary(main);
    }

    if (tab === 'chats') {
      if (sub === 'chat_thread') return this.renderChatThread(main);
      if (sub === 'create_group') return this.renderCreateGroup(main);
      return this.renderChatsHub(main);
    }

    if (tab === 'profile') {
      if (sub === 'social_list') return this.renderSocialList(main);
      if (sub === 'add_known_lang') return this.renderAddKnownLang(main);
      if (sub === 'rankings') return this.renderRankingsView(main);
      if (sub === 'settings') return this.renderSettingsView(main);
      return this.renderProfile(main);
    }
  },

  /* =====================================================================
     TAB 1: УРОКИ
     ===================================================================== */
  renderLessonsHub(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const lessons = AriaState.courseLessons[lang.iso] || AriaState.courseLessons.sgh;
    const completedCount = lessons.filter(l => l.status === 'completed').length;
    const pct = Math.round((completedCount / lessons.length) * 100);
    const activeLesson = lessons.find(l => l.status === 'active') || lessons[0];

    const offsets = ['translate-x-0', '-translate-x-9', 'translate-x-9', 'translate-x-0'];

    container.innerHTML = `
      <!-- Frosted Sky-Violet Hero Module Card -->
      <div class="aria-hero-banner border border-sky-200/80 dark:border-indigo-500/30 rounded-2xl p-4 text-inkPrimary dark:text-white shadow-sm space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-[10.5px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-sky-300">
              ${this.t('lessons.module_tag')} · ${this.esc(lang.name[ui])} (${lang.iso})
            </div>
            <h1 class="text-lg font-extrabold leading-snug mt-0.5 text-inkPrimary dark:text-white">
              ${this.esc(activeLesson.title[ui])}
            </h1>
          </div>

          <button
            type="button"
            onclick="AriaApp.openSubScreen('grammar_guide')"
            class="shrink-0 bg-inkPrimary dark:bg-white/15 hover:opacity-90 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-2xs"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span>${this.t('lessons.grammar_btn')}</span>
          </button>
        </div>

        <!-- Frosted Sub-cards -->
        <div class="grid grid-cols-2 gap-2">
          <div class="bg-white/80 dark:bg-slateBg/60 backdrop-blur rounded-xl px-3 py-2 border border-white/60 dark:border-white/10">
            <div class="text-[10px] font-semibold text-inkMuted dark:text-slate-300">${this.t('lessons.level_progress')}</div>
            <div class="text-sm font-extrabold text-inkPrimary dark:text-white mt-0.5">${pct}% · ${completedCount}/${lessons.length}</div>
          </div>
          <div class="bg-white/80 dark:bg-slateBg/60 backdrop-blur rounded-xl px-3 py-2 border border-white/60 dark:border-white/10">
            <div class="text-[10px] font-semibold text-inkMuted dark:text-slate-300">${this.esc(lang.subgroup)}</div>
            <div class="text-sm font-extrabold text-cobaltBrand dark:text-sky-300 mt-0.5">${this.esc(lang.native)}</div>
          </div>
        </div>
      </div>

      <!-- Winding 3D Lesson Path -->
      <div class="py-5 flex flex-col items-center space-y-6 relative">
        ${lessons.map((les, idx) => {
          const offset = offsets[idx % offsets.length];
          const isCompleted = les.status === 'completed';
          const isActive = les.status === 'active';

          let circleStyle = 'bg-slate-200 dark:bg-slateSubtle text-slate-400 dark:text-slate-500';
          let iconHtml = '🔒';
          if (isCompleted) {
            circleStyle = 'bg-amberBrand text-white';
            iconHtml = '✓';
          } else if (isActive) {
            circleStyle = 'aria-gradient text-white ring-4 ring-skyAccent/30';
            iconHtml = '★';
          }

          return `
            <div class="flex flex-col items-center ${offset}">
              ${isActive ? `
                <div class="mb-2 px-3 py-1 rounded-xl bg-paperCard dark:bg-slateCard border border-cobaltBrand text-cobaltBrand dark:text-sky-300 text-[11px] font-extrabold tracking-wide shadow-sm">
                  ${this.t('lessons.start')}
                </div>
              ` : ''}

              <button
                type="button"
                onclick="AriaApp.startLesson('${les.id}')"
                class="w-16 h-16 rounded-full lesson-node-3d flex items-center justify-center text-2xl font-bold ${circleStyle}"
              >
                ${iconHtml}
              </button>

              <span class="mt-2 text-xs font-semibold text-center max-w-[165px] text-inkPrimary dark:text-slate-200">
                ${this.esc(les.title[ui])}
              </span>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Inline Course Switcher Card -->
      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">
            ${this.esc(lang.name[ui])} · ${this.esc(lang.native)}
          </div>
          <div class="text-[11px] text-inkMuted dark:text-slate-400">
            ${this.t('lessons.switch_course')}
          </div>
        </div>
        <button
          type="button"
          onclick="AriaApp.openSubScreen('course_picker')"
          class="shrink-0 px-3 py-2 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold text-cobaltBrand dark:text-indigo-300 hover:border-cobaltBrand transition"
        >
          62 языка →
        </button>
      </div>
    `;
  },

  renderCoursePicker(container) {
    const ui = AriaState.uiLang;
    const q = AriaState.catalogSearch.trim().toLowerCase();
    const list = AriaState.languages.filter(l => l.isStudyLanguage !== false).filter(l => {
      if (AriaState.catalogBranchFilter !== 'all' && l.branch !== AriaState.catalogBranchFilter) return false;
      if (!q) return true;
      return (
        l.name[ui].toLowerCase().includes(q) ||
        l.name.ru.toLowerCase().includes(q) ||
        l.name.en.toLowerCase().includes(q) ||
        l.iso.includes(q) ||
        l.native.toLowerCase().includes(q)
      );
    });

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-inkMuted">62 языка</span>
      </div>

      <div>
        <h1 class="text-lg font-bold text-inkPrimary dark:text-white">${this.t('lessons.add_course_title')}</h1>
      </div>

      <input
        type="text"
        value="${this.esc(AriaState.catalogSearch)}"
        oninput="AriaState.catalogSearch = this.value; AriaApp.render();"
        placeholder="Поиск по названию или ISO (sgh, yai, bal, fas, oss...)"
        class="w-full px-3.5 py-2.5 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl text-xs"
      />

      <div class="flex gap-1.5">
        ${[
          { id: 'all', label: 'Все (62)' },
          { id: 'eastern', label: 'Восточноиранские' },
          { id: 'western', label: 'Западноиранские' }
        ].map(f => `
          <button
            type="button"
            onclick="AriaState.catalogBranchFilter = '${f.id}'; AriaApp.render();"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              AriaState.catalogBranchFilter === f.id
                ? 'bg-cobaltBrand text-white border-cobaltBrand'
                : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-inkMuted'
            }"
          >
            ${f.label}
          </button>
        `).join('')}
      </div>

      <div class="space-y-2">
        ${list.map(lang => {
          const isCurrent = AriaState.activeCourseIso === lang.iso;
          const lvl = (AriaState.courseLevels[lang.iso] || 1.0).toFixed(1);
          return `
            <div class="bg-paperCard dark:bg-slateCard border ${isCurrent ? 'border-cobaltBrand' : 'border-paperBorder dark:border-slateBorder'} rounded-2xl p-3 flex items-center justify-between gap-2.5">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-10 h-10 rounded-xl aria-gradient-cobalt text-white font-bold text-xs flex items-center justify-center shrink-0">
                  ${this.esc(lang.glyph)}
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">
                    ${this.esc(lang.name[ui])} <span class="text-inkMuted font-mono">(${lang.iso})</span>
                  </div>
                  <div class="text-[11px] text-inkMuted dark:text-slate-400 truncate">
                    ${this.esc(lang.native)} · ${this.esc(lang.subgroup)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onclick="AriaApp.selectActiveCourse('${lang.iso}')"
                class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  isCurrent
                    ? 'bg-cobaltBrand/15 text-cobaltBrand dark:text-indigo-300'
                    : 'bg-cobaltBrand text-white hover:bg-cobaltHover'
                }"
              >
                ${isCurrent ? `✓ ${this.t('lessons.enrolled')} (${lvl})` : this.t('lessons.select_course')}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  selectActiveCourse(iso) {
    AriaState.activeCourseIso = iso;
    if (!AriaState.enrolledCourses.includes(iso)) {
      AriaState.enrolledCourses.push(iso);
    }
    if (!AriaState.courseLevels[iso]) {
      AriaState.courseLevels[iso] = 1.0;
    }
    if (!AriaState.courseLessons[iso]) {
      const lang = this.getLangObj(iso);
      AriaState.courseLessons[iso] = [
        {
          id: `${iso}_1`,
          title: { ru: `Введение: ${lang.name.ru}`, tgk: `Муқаддима: ${lang.name.tgk}`, en: `Intro: ${lang.name.en}` },
          status: 'active',
          xp: 50,
          prompt: `Самоназвание языка (${lang.iso}):`,
          targetWord: lang.native,
          ipa: `/${lang.iso}/`,
          options: [lang.native, 'Тоҷикӣ', 'فارسی', 'Хуғнӯн зив'],
          correct: 0
        }
      ];
    }
    const lang = this.getLangObj(iso);
    this.openSubScreen(null);
    this.showStatus(`✓ Активный курс: ${lang.name[AriaState.uiLang]} (${iso})`);
  },

  startLesson(lessonId) {
    AriaState.activeLessonId = lessonId;
    AriaState.lessonQuizChoice = null;
    AriaState.lessonQuizAnswered = false;
    this.openSubScreen('lesson_player');
  },

  renderLessonPlayer(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const lessons = AriaState.courseLessons[lang.iso] || AriaState.courseLessons.sgh;
    const lesson = lessons.find(l => l.id === AriaState.activeLessonId) || lessons[0];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">+${lesson.xp} XP</span>
      </div>

      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-5 space-y-5 shadow-2xs">
        <div class="space-y-1">
          <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">
            ${this.esc(lang.name[ui])} (${lang.iso}) · ${this.esc(lesson.title[ui])}
          </div>
          <h2 class="text-base font-bold text-inkPrimary dark:text-white">${this.esc(lesson.prompt)}</h2>
        </div>

        <div class="bg-paperSubtle dark:bg-slateSubtle rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div class="text-xs text-inkMuted">Целевая форма</div>
            <div class="text-lg font-mono font-bold text-inkPrimary dark:text-white">${this.esc(lesson.ipa)}</div>
          </div>
          <button
            type="button"
            onclick="AriaApp.playAudio('${this.esc(lesson.targetWord)}')"
            class="px-3.5 py-2 rounded-xl bg-cobaltBrand text-white text-xs font-bold flex items-center gap-1.5"
          >
            <span>🔊</span>
            <span>${this.t('common.listen')}</span>
          </button>
        </div>

        <div class="space-y-2.5">
          ${lesson.options.map((opt, idx) => {
            const isSelected = AriaState.lessonQuizChoice === idx;
            let btnClass = 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder text-inkPrimary dark:text-white';
            if (AriaState.lessonQuizAnswered) {
              if (idx === lesson.correct) btnClass = 'bg-cobaltBrand text-white border-cobaltBrand';
              else if (isSelected) btnClass = 'bg-red-600 text-white border-red-600';
            } else if (isSelected) {
              btnClass = 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand dark:text-indigo-300';
            }
            return `
              <button
                type="button"
                onclick="if (!AriaState.lessonQuizAnswered) { AriaState.lessonQuizChoice = ${idx}; AriaApp.render(); }"
                class="w-full text-left px-4 py-3 rounded-xl border text-sm font-bold transition ${btnClass}"
              >
                ${this.esc(opt)}
              </button>
            `;
          }).join('')}
        </div>

        ${!AriaState.lessonQuizAnswered ? `
          <button
            type="button"
            onclick="AriaApp.checkLessonQuiz()"
            ${AriaState.lessonQuizChoice === null ? 'disabled' : ''}
            class="w-full py-3 rounded-xl bg-cobaltBrand disabled:opacity-40 text-white text-xs font-bold transition"
          >
            ${this.t('lessons.check_answer')}
          </button>
        ` : `
          <button
            type="button"
            onclick="AriaApp.completeActiveLesson()"
            class="w-full py-3 rounded-xl aria-gradient text-white text-xs font-bold transition"
          >
            ${this.t('lessons.next_step')}
          </button>
        `}
      </div>
    `;
  },

  checkLessonQuiz() {
    if (AriaState.lessonQuizChoice === null) return;
    AriaState.lessonQuizAnswered = true;
    this.render();
  },

  completeActiveLesson() {
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const lessons = AriaState.courseLessons[lang.iso] || AriaState.courseLessons.sgh;
    const idx = lessons.findIndex(l => l.id === AriaState.activeLessonId);
    if (idx >= 0) {
      lessons[idx].status = 'completed';
      if (lessons[idx + 1] && lessons[idx + 1].status === 'locked') {
        lessons[idx + 1].status = 'active';
      }
    }
    AriaState.userXP += 50;
    AriaState.courseLevels[lang.iso] = +((AriaState.courseLevels[lang.iso] || 1.0) + 0.1).toFixed(1);
    this.openSubScreen(null);
    this.showStatus('🎉 Урок пройден! +50 XP');
  },

  renderGrammarGuide(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">
          ${this.t('lessons.grammar_btn')}: ${this.esc(lang.name[ui])} (${lang.iso})
        </h2>
        <p class="text-xs text-inkMuted dark:text-slate-300 leading-relaxed">
          Язык <strong>${this.esc(lang.name[ui])}</strong> (${this.esc(lang.native)}) относится к группе «${this.esc(lang.subgroup)}». Ниже приведены базовые соответствия когнатов с таджикским и персидским языками:
        </p>
        <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl p-3 space-y-2 text-xs">
          <div class="flex justify-between"><span>Вода:</span><strong>об (tgk) ↔ хиц (sgh) ↔ хац (yai) ↔ آپ (bal)</strong></div>
          <div class="flex justify-between"><span>Мать:</span><strong>модар (tgk) ↔ мод (sgh) ↔ مات (bal)</strong></div>
          <div class="flex justify-between"><span>Солнце:</span><strong>офтоб (tgk) ↔ хӯр (sgh) ↔ روچ (bal)</strong></div>
        </div>
      </article>
    `;
  },

  /* =====================================================================
     TAB 2: ИГРЫ
     ===================================================================== */
  renderGamesHub(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const cards = [
      {
        sub: 'game_flashcards',
        badge: '3D',
        title: this.t('games.fc_title'),
        desc: this.t('games.fc_desc'),
        accent: 'aria-gradient'
      },
      {
        sub: 'game_match',
        badge: '62',
        title: this.t('games.match_title'),
        desc: this.t('games.match_desc'),
        accent: 'aria-gradient-cobalt'
      },
      {
        sub: 'game_quiz',
        badge: 'XP',
        title: this.t('games.quiz_title'),
        desc: this.t('games.quiz_desc'),
        accent: 'bg-magentaBrand'
      }
    ];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-inkPrimary dark:text-white">${this.t('games.title')}</h1>
        <span class="px-2.5 py-1 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-[11px] font-bold">
          ${this.esc(lang.name[ui])} (${lang.iso})
        </span>
      </div>

      <div class="space-y-3">
        ${cards.map(c => `
          <article
            onclick="AriaApp.openSubScreen('${c.sub}')"
            class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand/50 rounded-2xl p-4 flex items-center justify-between gap-3.5 shadow-2xs cursor-pointer transition"
          >
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-12 h-12 rounded-2xl ${c.accent} text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                ${c.badge}
              </div>
              <div class="min-w-0">
                <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${c.title}</h2>
                <p class="text-xs text-inkMuted dark:text-slate-400 line-clamp-2 mt-0.5">${c.desc}</p>
              </div>
            </div>
            <span class="shrink-0 text-xs font-bold text-cobaltBrand dark:text-indigo-300">${this.t('games.play_btn')}</span>
          </article>
        `).join('')}
      </div>
    `;
  },

  renderGameFlashcards(container) {
    const ui = AriaState.uiLang;
    const deck = AriaState.words.filter(w => w.lang === AriaState.activeCourseIso);
    const activeDeck = deck.length ? deck : AriaState.words;
    const card = activeDeck[AriaState.fcIndex % activeDeck.length];
    const lang = this.getLangObj(card.lang);
    const concept = this.getConceptObj(card.conceptId);
    const isRTL = card.script === 'arabic';

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-mono text-inkMuted">${(AriaState.fcIndex % activeDeck.length) + 1} / ${activeDeck.length}</span>
      </div>

      <div class="perspective-1000 h-64 cursor-pointer" onclick="AriaState.fcFlipped = !AriaState.fcFlipped; AriaApp.render();">
        <div class="flashcard-inner ${AriaState.fcFlipped ? 'is-flipped' : ''}">
          <div class="flashcard-face bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-xs font-bold">
                ${this.esc(lang.name[ui])} (${lang.iso})
              </span>
              <span class="text-[11px] text-inkMuted">${this.esc(card.dialect)}</span>
            </div>

            <div class="text-center space-y-1.5">
              <div dir="${isRTL ? 'rtl' : 'ltr'}" class="text-4xl font-bold text-inkPrimary dark:text-white ${isRTL ? 'font-arabic text-5xl' : ''}">
                ${this.esc(card.word)}
              </div>
              <div class="text-sm font-mono text-inkMuted dark:text-slate-400">${this.esc(card.ipa)}</div>
            </div>

            <div class="text-center text-[11px] text-inkMuted">${this.t('games.flip_hint')}</div>
          </div>

          <div class="flashcard-face flashcard-back aria-gradient rounded-2xl p-6 flex flex-col justify-between text-white shadow-sm">
            <div class="text-xs font-bold uppercase tracking-wider opacity-85">${this.esc(concept.category)}</div>
            <div class="text-center space-y-2">
              <div class="text-2xl font-extrabold">${this.esc(concept.labels[ui])}</div>
              <p dir="${isRTL ? 'rtl' : 'ltr'}" class="text-sm opacity-95 ${isRTL ? 'font-arabic text-base' : ''}">«${this.esc(card.example)}»</p>
              <p class="text-xs opacity-85">${this.esc(card.exampleTr)}</p>
            </div>
            <div class="text-center text-[11px] opacity-85">RU: ${this.esc(concept.labels.ru)} · TGK: ${this.esc(concept.labels.tgk)}</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button type="button" onclick="AriaState.fcIndex++; AriaState.fcFlipped=false; AriaApp.render();" class="py-3 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-bold">
          ↻ ${this.t('games.repeat')}
        </button>
        <button type="button" onclick="AriaState.fcIndex++; AriaState.fcFlipped=false; AriaState.userXP+=10; AriaApp.render(); AriaApp.showStatus('+10 XP');" class="py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
          ✓ ${this.t('games.know')} (+10 XP)
        </button>
      </div>
    `;
  },

  renderGameMatch(container) {
    const pairs = [
      { id: 'm1', left: 'хиц (sgh)', right: 'Вода · об (tgk)' },
      { id: 'm2', left: 'мод (sgh)', right: 'Мать · модар (tgk)' },
      { id: 'm3', left: 'хӯр (sgh)', right: 'Солнце · خورشید (fas)' },
      { id: 'm4', left: 'آپ (bal)', right: 'Вода · хац (yai)' }
    ];
    const shuffledRight = [pairs[2], pairs[0], pairs[3], pairs[1]];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">${AriaState.matchSolved.length} / ${pairs.length}</span>
      </div>

      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${this.t('games.match_title')}</h2>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="space-y-2">
            ${pairs.map(p => {
              const solved = AriaState.matchSolved.includes(p.id);
              const sel = AriaState.matchSelectedLeft === p.id;
              return `
                <button
                  type="button"
                  ${solved ? 'disabled' : ''}
                  onclick="AriaState.matchSelectedLeft = '${p.id}'; AriaApp.render();"
                  class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${
                    solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' :
                    sel ? 'bg-cobaltBrand text-white border-cobaltBrand' :
                    'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
                  }"
                >
                  ${this.esc(p.left)}
                </button>
              `;
            }).join('')}
          </div>

          <div class="space-y-2">
            ${shuffledRight.map(p => {
              const solved = AriaState.matchSolved.includes(p.id);
              return `
                <button
                  type="button"
                  ${solved ? 'disabled' : ''}
                  onclick="AriaApp.handleMatchRight('${p.id}')"
                  class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${
                    solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' :
                    'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder hover:border-cobaltBrand'
                  }"
                >
                  ${this.esc(p.right)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  },

  handleMatchRight(rightId) {
    if (!AriaState.matchSelectedLeft) return;
    if (AriaState.matchSelectedLeft === rightId) {
      AriaState.matchSolved.push(rightId);
      AriaState.matchSelectedLeft = null;
      AriaState.userXP += 15;
      if (AriaState.matchSolved.length === 4) {
        this.showStatus('🎉 Все когнаты соединены! +60 XP');
        AriaState.matchSolved = [];
      }
    } else {
      AriaState.matchSelectedLeft = null;
      this.showStatus('Попробуйте другую пару');
    }
    this.render();
  },

  renderGameQuiz(container) {
    const ui = AriaState.uiLang;
    const w = AriaState.words[AriaState.quizIndex % AriaState.words.length];
    const lang = this.getLangObj(w.lang);
    const correctConcept = this.getConceptObj(w.conceptId);
    const choices = AriaState.concepts.slice(0, 4);
    if (!choices.some(c => c.id === correctConcept.id)) choices[0] = correctConcept;

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-amberBrand">Серия ×${AriaState.quizStreak}</span>
      </div>

      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-5 space-y-4">
        <div class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">${this.esc(lang.name[ui])} (${lang.iso}) · ${this.esc(w.ipa)}</div>
        <div dir="${w.script === 'arabic' ? 'rtl' : 'ltr'}" class="text-3xl font-extrabold text-center py-3 text-inkPrimary dark:text-white ${w.script === 'arabic' ? 'font-arabic text-4xl' : ''}">
          ${this.esc(w.word)}
        </div>

        <div class="grid grid-cols-2 gap-2">
          ${choices.map(ch => `
            <button
              type="button"
              onclick="AriaApp.answerBlitz('${ch.id}', '${correctConcept.id}')"
              class="py-3 px-3 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand text-xs font-bold transition"
            >
              ${this.esc(ch.labels[ui])}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  },

  answerBlitz(pickedId, correctId) {
    if (pickedId === correctId) {
      AriaState.quizStreak++;
      AriaState.userXP += 15;
      this.showStatus(`✓ Верно! +15 XP`);
    } else {
      AriaState.quizStreak = 0;
      this.showStatus('Неверно — серия сброшена');
    }
    AriaState.quizIndex++;
    this.render();
  },

  /* =====================================================================
     TAB 3: СЛОВАРЬ
     - Always-visible filter bar ('Все языки', 'Все категории', 'Перевод (N)')
     - Compact ISO code direction switcher (e.g. RU ⇄ TJ / FAS)
     - Inline community validation for newly added words ('На проверке' + voting)
     ===================================================================== */
  toggleTargetLang(iso) {
    const idx = AriaState.dictTargetLangs.indexOf(iso);
    if (idx >= 0) {
      if (AriaState.dictTargetLangs.length > 1) {
        AriaState.dictTargetLangs.splice(idx, 1);
      }
    } else {
      AriaState.dictTargetLangs.push(iso);
    }
    this.render();
  },

  swapDictDirection() {
    AriaState.dictDirectionMode = AriaState.dictDirectionMode === 'ui_to_target' ? 'target_to_ui' : 'ui_to_target';
    this.render();
  },

  voteWordEntry(wordId, choice) {
    const entry = AriaState.words.find(w => w.id === wordId);
    if (!entry || !entry.unverified) return;

    if (entry.userVote && entry.votes[entry.userVote] > 0) {
      entry.votes[entry.userVote] -= 1;
    }

    if (entry.userVote === choice) {
      entry.userVote = null;
    } else {
      entry.userVote = choice;
      entry.votes[choice] = (entry.votes[choice] || 0) + 1;
    }

    if (entry.votes.yes >= 3) {
      entry.unverified = false;
      entry.isNew = false;
      this.showStatus(`✓ Слово «${entry.word}» подтверждено сообществом!`);
    } else if (entry.votes.no >= 3) {
      AriaState.words = AriaState.words.filter(w => w.id !== wordId);
      this.showStatus(`✕ Запись «${entry.word}» отклонена голосованием сообщества`);
    }

    this.render();
  },

  renderDictionary(container) {
    const ui = AriaState.uiLang;
    const q = AriaState.dictSearch.trim().toLowerCase();
    const uiCodeMap = { ru: 'RU', tgk: 'TJ', en: 'EN', fa: 'FA' };
    const uiLangNames = { ru: 'Русский', tgk: 'Тоҷикӣ', en: 'English', fa: 'فارسی' };
    const primaryTargetObj = this.getLangObj(AriaState.activeCourseIso);
    const courseWords = AriaState.words.filter(w => w.lang === AriaState.activeCourseIso);
    const primaryTargetCode = primaryTargetObj.iso === 'tgk' ? 'TJ' : primaryTargetObj.iso.toUpperCase();
    const isReverse = AriaState.dictDirectionMode === 'target_to_ui';
    const comparisonLangs = [
      primaryTargetObj,
      ...AriaState.languages.filter(l => l.iso !== primaryTargetObj.iso).slice(0, 11)
    ];

    const leftDirCode = isReverse ? primaryTargetCode : uiCodeMap[ui];

    const filtered = AriaState.words.filter(w => {
      const c = this.getConceptObj(w.conceptId);
      if (AriaState.dictLangFilter !== 'all' && w.lang !== AriaState.dictLangFilter) return false;
      if (AriaState.dictCatFilter !== 'all' && c.category !== AriaState.dictCatFilter) return false;

      if (!q) return true;
      const allLabels = `${c.labels.ru} ${c.labels.tgk} ${c.labels.en}`.toLowerCase();
      const inLexeme = w.word.toLowerCase().includes(q) || w.ipa.toLowerCase().includes(q) || w.exampleTr.toLowerCase().includes(q);
      const inConcept = allLabels.includes(q);

      if (isReverse) {
        return (w.lang === AriaState.dictPrimaryTarget && inLexeme) || inConcept;
      }
      return inLexeme || inConcept;
    });

    container.innerHTML = `
      <!-- Compact Header -->
      <div class="flex items-center justify-between gap-2">
        <h1 class="text-lg font-bold text-inkPrimary dark:text-white truncate">${this.t('dict.title')}</h1>
        <button
          type="button"
          onclick="AriaApp.openSubScreen('word_submit')"
          class="shrink-0 px-3 py-1.5 rounded-xl bg-cobaltBrand hover:bg-cobaltHover text-white text-[11px] font-bold transition shadow-2xs"
        >
          ${this.t('dict.add_word_short')}
        </button>
      </div>

      <!-- Search Box + Compact ISO Code Direction Switcher (e.g. RU ⇄ TJ / FAS) -->
      <div class="space-y-2">
        <div class="flex items-center gap-1.5">
          <div class="relative flex-1 min-w-0">
            <input
              type="text"
              value="${this.esc(AriaState.dictSearch)}"
              oninput="AriaState.dictSearch = this.value; AriaApp.render();"
              dir="${isReverse && primaryTargetObj.rtl ? 'rtl' : 'ltr'}"
              placeholder="${isReverse ? `${primaryTargetObj.name[ui]}...` : `${uiLangNames[ui]}...`}"
              class="w-full pl-8 pr-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder focus:border-cobaltBrand rounded-xl text-xs ${isReverse && primaryTargetObj.rtl ? 'font-arabic text-sm' : ''}"
            />
            <svg class="w-3.5 h-3.5 text-inkMuted absolute left-2.5 top-2.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="M21 21l-4.35-4.35"></path>
            </svg>
          </div>

          <!-- Compact Code Direction Switcher (e.g. RU ⇄ TJ) -->
          <div class="shrink-0 inline-flex items-center bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl p-0.5 gap-0.5">
            <span class="px-1.5 text-[11px] font-extrabold font-mono text-inkPrimary dark:text-white">
              ${this.esc(leftDirCode)}
            </span>
            <button
              type="button"
              onclick="AriaApp.swapDictDirection()"
              title="Поменять направление"
              class="w-6 h-6 rounded-lg bg-cobaltBrand/12 hover:bg-cobaltBrand hover:text-white text-cobaltBrand dark:text-indigo-300 flex items-center justify-center font-bold text-xs transition"
            >
              ⇄
            </button>
            <span class="px-1 text-[11px] font-extrabold font-mono text-cobaltBrand dark:text-indigo-300">${this.esc(primaryTargetCode)}</span>
          </div>
        </div>

        <!-- Always-Visible Language, Category & Parallel Translation Filter Bar -->
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-2 space-y-2 shadow-2xs">
          <div class="grid grid-cols-2 gap-1.5 text-[11px]">
            <select onchange="AriaState.dictCatFilter = this.value; AriaApp.render();" class="px-2 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl">
              <option value="all" ${AriaState.dictCatFilter === 'all' ? 'selected' : ''}>${this.t('dict.all_cats')}</option>
              <option value="Природа" ${AriaState.dictCatFilter === 'Природа' ? 'selected' : ''}>Природа</option>
              <option value="Семья" ${AriaState.dictCatFilter === 'Семья' ? 'selected' : ''}>Семья</option>
              <option value="Числа" ${AriaState.dictCatFilter === 'Числа' ? 'selected' : ''}>Числа</option>
              <option value="Приветствия" ${AriaState.dictCatFilter === 'Приветствия' ? 'selected' : ''}>Приветствия</option>
            </select>

            <button
              type="button"
              onclick="AriaState.dictTargetMenuOpen = !AriaState.dictTargetMenuOpen; AriaApp.render();"
              class="px-2 py-2 rounded-xl border font-bold inline-flex items-center justify-between gap-1 transition ${
                AriaState.dictTargetMenuOpen
                  ? 'bg-cobaltBrand text-white border-cobaltBrand'
                  : 'bg-paperSubtle dark:bg-slateSubtle text-inkPrimary dark:text-white border-paperBorder dark:border-slateBorder'
              }"
            >
              <span class="truncate">Перевод (${AriaState.dictTargetLangs.length})</span>
              <svg class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          ${AriaState.dictTargetMenuOpen ? `
            <div class="pt-1 border-t border-paperBorder dark:border-slateBorder space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-[10.5px] font-bold text-cobaltBrand dark:text-indigo-300">
                  Показывать перевод в карточках на:
                </span>
                <button type="button" onclick="AriaState.dictTargetMenuOpen = false; AriaApp.render();" class="text-xs font-bold text-inkMuted px-1">✕</button>
              </div>
              <div class="grid grid-cols-2 gap-1.5 max-h-40 overflow-y-auto">
                ${comparisonLangs.map(l => {
                  const checked = AriaState.dictTargetLangs.includes(l.iso);
                  return `
                    <label
                      onclick="event.preventDefault(); AriaApp.toggleTargetLang('${l.iso}');"
                      class="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs cursor-pointer transition select-none ${
                        checked
                          ? 'bg-cobaltBrand/10 border-cobaltBrand text-inkPrimary dark:text-white font-bold'
                          : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder text-inkMuted'
                      }"
                    >
                      <input type="checkbox" ${checked ? 'checked' : ''} class="rounded text-cobaltBrand pointer-events-none" />
                      <span class="truncate">${this.esc(l.name[ui])} (${l.iso})</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Instant List of All Available Words with Live Parallel Translations & Inline Community Verification -->
      <div id="dict-word-list" class="space-y-3">
        ${filtered.length ? filtered.map(w => {
          const lang = this.getLangObj(w.lang);
          const concept = this.getConceptObj(w.conceptId);
          const isRTL = w.script === 'arabic';
          const isUnverified = Boolean(w.unverified);

          const selectedTranslations = AriaState.dictTargetLangs.map(targetIso => {
            const targetLang = this.getLangObj(targetIso);
            const source = targetIso === AriaState.activeCourseIso ? AriaState.words : AriaState.comparisonWords;
            const matches = source.filter(item => item.conceptId === w.conceptId && item.lang === targetIso);
            return { targetLang, matches };
          });

          return `
            <article
              onclick="AriaState.selectedConceptId = '${w.conceptId}'; AriaApp.openSubScreen('cognate_detail');"
              class="bg-paperCard dark:bg-slateCard border ${isUnverified ? 'border-amberBrand/50' : 'border-paperBorder dark:border-slateBorder'} rounded-2xl p-4 space-y-2.5 shadow-2xs cursor-pointer hover:border-cobaltBrand/50 transition"
            >
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="px-2 py-0.5 rounded-md bg-paperSubtle dark:bg-slateSubtle text-[11px] font-bold">
                    ${this.esc(lang.name[ui])} (${lang.iso})
                  </span>
                  <span class="text-[11px] text-inkMuted">· ${this.esc(w.dialect)}</span>
                  ${w.isNew ? `<span class="px-2 py-0.5 rounded-full bg-magentaBrand/15 text-magentaBrand text-[10px] font-bold">${this.t('common.new')}</span>` : ''}
                  ${isUnverified ? `<span class="px-2 py-0.5 rounded-full bg-amberBrand/15 text-amberBrand text-[10px] font-bold">⚠ ${this.t('dict.unverified_badge')}</span>` : ''}
                </div>
                <span class="text-[11px] font-bold text-cobaltBrand dark:text-indigo-300">
                  ${this.esc(concept.labels[ui])} ›
                </span>
              </div>

              ${isUnverified ? `
                <div class="px-2.5 py-1.5 rounded-xl bg-amberBrand/10 border border-amberBrand/30 text-[11px] text-amber-800 dark:text-amber-300 font-medium">
                  ⚠ ${this.t('dict.unverified_note')}
                </div>
              ` : ''}

              <div class="flex items-center justify-between">
                <div class="flex items-baseline gap-2.5">
                  <span dir="${isRTL ? 'rtl' : 'ltr'}" class="text-2xl font-bold text-inkPrimary dark:text-white ${isRTL ? 'font-arabic text-3xl' : ''}">
                    ${this.esc(w.word)}
                  </span>
                  <span class="text-xs font-mono text-inkMuted dark:text-slate-400">${this.esc(w.ipa)}</span>
                </div>
                <button
                  type="button"
                  onclick="event.stopPropagation(); AriaApp.playAudio('${this.esc(w.word)}')"
                  class="w-8 h-8 rounded-full bg-paperSubtle dark:bg-slateSubtle text-cobaltBrand dark:text-indigo-300 flex items-center justify-center text-xs"
                >
                  🔊
                </button>
              </div>

              <p class="text-xs text-inkMuted dark:text-slate-400">
                <span dir="${isRTL ? 'rtl' : 'ltr'}" class="font-medium text-inkPrimary dark:text-slate-200 ${isRTL ? 'font-arabic text-sm' : ''}">«${this.esc(w.example)}»</span> — ${this.esc(w.exampleTr)}
              </p>

              <!-- Checked Target Languages Parallel Translation Block -->
              <div class="pt-2.5 border-t border-paperBorder dark:border-slateBorder space-y-1.5">
                ${selectedTranslations.map(({ targetLang, matches }) => {
                  const translationText = matches.length
                    ? matches.map(m => m.word).join(' / ')
                    : (targetLang.iso === 'tgk' ? concept.labels.tgk : '—');
                  const hasArabicMatch = matches.some(m => m.script === 'arabic');

                  return `
                    <div class="flex items-center justify-between text-xs bg-paperSubtle/80 dark:bg-slateSubtle/80 px-2.5 py-1.5 rounded-lg">
                      <span class="text-[11px] font-semibold text-inkMuted dark:text-slate-400">
                        ${this.esc(targetLang.name[ui])} (${targetLang.iso})
                      </span>
                      <span dir="${hasArabicMatch ? 'rtl' : 'ltr'}" class="font-bold text-inkPrimary dark:text-white ${hasArabicMatch ? 'font-arabic text-sm' : ''}">
                        ${this.esc(translationText)}
                      </span>
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Inline Community Validation Bar (Shown for newly added unverified words until 3 votes) -->
              ${isUnverified ? `
                <div onclick="event.stopPropagation()" class="pt-2.5 border-t border-paperBorder dark:border-slateBorder grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onclick="AriaApp.voteWordEntry('${w.id}', 'yes')"
                    class="py-1.5 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                      w.userVote === 'yes'
                        ? 'bg-cobaltBrand text-white border-cobaltBrand'
                        : 'bg-cobaltBrand/8 text-cobaltBrand dark:text-indigo-300 border-cobaltBrand/25 hover:bg-cobaltBrand/15'
                    }"
                  >
                    <span>✓</span>
                    <span>${this.t('dict.vote_yes')}</span>
                    <span class="opacity-80">(${w.votes.yes})</span>
                  </button>

                  <button
                    type="button"
                    onclick="AriaApp.voteWordEntry('${w.id}', 'no')"
                    class="py-1.5 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                      w.userVote === 'no'
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-red-500/8 text-red-600 dark:text-red-400 border-red-500/25 hover:bg-red-500/15'
                    }"
                  >
                    <span>✕</span>
                    <span>${this.t('dict.vote_no')}</span>
                    <span class="opacity-80">(${w.votes.no})</span>
                  </button>

                  <button
                    type="button"
                    onclick="AriaApp.voteWordEntry('${w.id}', 'unsure')"
                    class="py-1.5 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                      w.userVote === 'unsure'
                        ? 'bg-slate-600 text-white border-slate-600'
                        : 'bg-paperSubtle dark:bg-slateSubtle text-inkMuted dark:text-slate-300 border-paperBorder dark:border-slateBorder'
                    }"
                  >
                    <span>?</span>
                    <span>${this.t('dict.vote_unsure')}</span>
                    <span class="opacity-80">(${w.votes.unsure})</span>
                  </button>
                </div>
              ` : ''}
            </article>
          `;
        }).join('') : `
          <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-5 text-center text-xs text-inkMuted dark:text-slate-400">
            ${this.t(courseWords.length ? 'dict.no_matches' : 'dict.no_words')}
          </div>
        `}
      </div>
    `;
  },

  renderCognateDetail(container) {
    const ui = AriaState.uiLang;
    const concept = this.getConceptObj(AriaState.selectedConceptId);
    const selectedLanguages = new Set(AriaState.dictTargetLangs);
    const cognates = [...AriaState.words, ...AriaState.comparisonWords]
      .filter(w => w.conceptId === concept.id &&
        (w.lang === AriaState.activeCourseIso || selectedLanguages.has(w.lang)));

    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <div class="border-b border-paperBorder dark:border-slateBorder pb-3">
          <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">
            ${this.t('dict.cognates_title')} · ${this.esc(concept.category)}
          </div>
          <h2 class="text-xl font-bold text-inkPrimary dark:text-white mt-0.5">
            ${this.esc(concept.labels.ru)} · ${this.esc(concept.labels.tgk)} · ${this.esc(concept.labels.en)}
          </h2>
        </div>

        <div class="space-y-2.5">
          ${cognates.map(cog => {
            const lang = this.getLangObj(cog.lang);
            const isRTL = cog.script === 'arabic';

            return `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl p-3.5 space-y-2">
                <div class="flex items-center justify-between">
                  <div>
                    <span class="text-xs font-bold text-inkPrimary dark:text-white">${this.esc(lang.name[ui])} (${lang.iso})</span>
                    <span class="text-[11px] text-inkMuted ml-1.5">[${this.esc(cog.dialect)}]</span>
                  </div>
                  ${cog.unverified ? `<span class="px-2 py-0.5 rounded-full bg-amberBrand/15 text-amberBrand text-[10px] font-bold">⚠ ${this.t('dict.unverified_badge')}</span>` : ''}
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-baseline gap-2">
                    <span dir="${isRTL ? 'rtl' : 'ltr'}" class="text-2xl font-bold text-inkPrimary dark:text-white ${isRTL ? 'font-arabic text-3xl' : ''}">${this.esc(cog.word)}</span>
                    <span class="text-xs font-mono text-inkMuted">${this.esc(cog.ipa)}</span>
                  </div>
                  <button type="button" onclick="AriaApp.playAudio('${this.esc(cog.word)}')" class="px-2.5 py-1 rounded-lg bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-semibold text-cobaltBrand dark:text-indigo-300">
                    🔊
                  </button>
                </div>

                <div class="text-xs text-inkMuted dark:text-slate-300">
                  <span dir="${isRTL ? 'rtl' : 'ltr'}" class="${isRTL ? 'font-arabic text-sm' : ''}">${this.esc(cog.example)}</span> — ${this.esc(cog.exampleTr)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </article>
    `;
  },

  renderWordSubmit(container) {
    const ui = AriaState.uiLang;
    const isRTL = AriaState.subScript === 'arabic';
    const diacritics = ['ғ', 'ӣ', 'қ', 'ӯ', 'ҳ', 'ҷ', 'х̌', 'č', 'ɣ', 'θ', 'ā', 'ū'];

    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <form onsubmit="AriaApp.handleWordSubmit(event)" class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${this.t('submit.title')}</h2>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-bold mb-1">${this.t('submit.lang')}</label>
            <select id="f-sub-lang" onchange="AriaApp.checkDupInline()" class="w-full px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
              ${AriaState.languages.map(l => `<option value="${l.iso}" ${l.iso === AriaState.activeCourseIso ? 'selected' : ''}>${l.name[ui]} (${l.iso})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1">${this.t('submit.dialect')}</label>
            <input id="f-sub-dialect" type="text" placeholder="хорогский, бартангский..." class="w-full px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
          </div>
        </div>

        <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl p-3 space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[11px] font-bold">${this.t('submit.concept')}</label>
            <label class="inline-flex items-center gap-1.5 text-[11px] font-bold text-cobaltBrand dark:text-indigo-300 cursor-pointer">
              <input type="checkbox" ${AriaState.subNewConcept ? 'checked' : ''} onchange="AriaState.subNewConcept = this.checked; AriaApp.render();" class="rounded text-cobaltBrand" />
              <span>${this.t('submit.new_concept_toggle')}</span>
            </label>
          </div>

          ${!AriaState.subNewConcept ? `
            <select id="f-sub-concept" class="w-full px-3 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
              ${AriaState.concepts.map(c => `<option value="${c.id}">${c.labels[ui]} (${c.labels.ru} / ${c.labels.en})</option>`).join('')}
            </select>
          ` : `
            <div class="grid grid-cols-3 gap-1.5">
              <input id="f-new-ru" type="text" required placeholder="RU (Гора)" class="px-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-lg text-xs" />
              <input id="f-new-tgk" type="text" required placeholder="TGK (Кӯҳ)" class="px-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-lg text-xs" />
              <input id="f-new-en" type="text" required placeholder="EN (Mountain)" class="px-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-lg text-xs" />
            </div>
          `}
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <label class="text-[11px] font-bold">${this.t('submit.word')}</label>
            <div class="inline-flex bg-paperSubtle dark:bg-slateSubtle p-0.5 rounded-lg text-[10.5px] font-bold">
              ${['cyrillic', 'latin', 'arabic'].map(sc => `
                <button
                  type="button"
                  onclick="AriaState.subScript = '${sc}'; AriaApp.render();"
                  class="px-2 py-1 rounded-md transition ${AriaState.subScript === sc ? 'bg-paperCard dark:bg-slateCard text-cobaltBrand dark:text-indigo-300 shadow-2xs' : 'text-inkMuted'}"
                >
                  ${sc === 'cyrillic' ? 'Кириллица' : (sc === 'latin' ? 'Латиница' : 'Арабица (RTL)')}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="flex flex-wrap gap-1">
            ${diacritics.map(ch => `
              <button type="button" onclick="AriaApp.insertDiacritic('${ch}')" class="px-2 py-0.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded text-xs font-semibold hover:border-cobaltBrand">
                ${ch}
              </button>
            `).join('')}
          </div>

          <div class="grid grid-cols-2 gap-2">
            <input
              id="f-sub-word"
              type="text"
              required
              dir="${isRTL ? 'rtl' : 'ltr'}"
              oninput="AriaApp.checkDupInline()"
              placeholder="${isRTL ? 'کلمه را بنویسید...' : 'Слово (напр.: хиц)...'}"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-sm font-bold ${isRTL ? 'font-arabic text-base' : ''}"
            />
            <input
              id="f-sub-ipa"
              type="text"
              placeholder="${this.t('submit.ipa')} (/xits/)"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs font-mono"
            />
          </div>

          <div id="dup-warn-box" class="hidden bg-amberBrand/12 border border-amberBrand/40 rounded-xl p-2.5 text-xs text-amber-900 dark:text-amber-300 space-y-1">
            <div class="font-bold">⚠ ${this.t('submit.dup_warn')}</div>
            <div id="dup-warn-list" class="text-[11px]"></div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <input id="f-sub-ex" type="text" dir="${isRTL ? 'rtl' : 'ltr'}" placeholder="${this.t('submit.example')}" class="px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs ${isRTL ? 'font-arabic' : ''}" />
          <input id="f-sub-extr" type="text" placeholder="${this.t('submit.example_tr')}" class="px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
        </div>

        <label class="flex items-start gap-2 text-[11.5px] text-inkMuted dark:text-slate-300 cursor-pointer">
          <input type="checkbox" required class="mt-0.5 rounded text-cobaltBrand" />
          <span>${this.t('submit.license')}</span>
        </label>

        <button type="submit" class="w-full py-3 rounded-xl bg-cobaltBrand hover:bg-cobaltHover text-white text-xs font-bold transition">
          ${this.t('submit.send_btn')}
        </button>
      </form>
    `;
  },

  insertDiacritic(ch) {
    const inp = document.getElementById('f-sub-word');
    if (!inp) return;
    inp.value += ch;
    inp.focus();
    this.checkDupInline();
  },

  checkDupInline() {
    const lang = document.getElementById('f-sub-lang')?.value;
    const val = document.getElementById('f-sub-word')?.value.trim().toLowerCase();
    const box = document.getElementById('dup-warn-box');
    const list = document.getElementById('dup-warn-list');
    if (!box || !list || !val) {
      if (box) box.classList.add('hidden');
      return;
    }
    const matches = AriaState.words.filter(w => w.lang === lang && (w.word.toLowerCase().includes(val) || val.includes(w.word.toLowerCase())));
    if (!matches.length) {
      box.classList.add('hidden');
      return;
    }
    list.innerHTML = matches.map(m => `• <strong>${this.esc(m.word)}</strong> ${this.esc(m.ipa)} [${this.esc(m.dialect)}]`).join('<br/>');
    box.classList.remove('hidden');
  },

  handleWordSubmit(event) {
    event.preventDefault();
    const lang = document.getElementById('f-sub-lang').value;
    const dialect = document.getElementById('f-sub-dialect').value.trim() || 'стандартный';
    const word = document.getElementById('f-sub-word').value.trim();
    const ipa = document.getElementById('f-sub-ipa').value.trim() || '/—/';
    const example = document.getElementById('f-sub-ex').value.trim() || word;
    const exampleTr = document.getElementById('f-sub-extr').value.trim() || 'Пользовательский пример';

    let conceptId = document.getElementById('f-sub-concept')?.value || 'c_water';
    if (AriaState.subNewConcept) {
      conceptId = 'c_' + Date.now();
      AriaState.concepts.push({
        id: conceptId,
        category: 'Природа',
        labels: {
          ru: document.getElementById('f-new-ru').value.trim(),
          tgk: document.getElementById('f-new-tgk').value.trim(),
          en: document.getElementById('f-new-en').value.trim()
        }
      });
    }

    AriaState.words.unshift({
      id: 'w_' + Date.now(),
      conceptId,
      lang,
      word,
      script: AriaState.subScript,
      ipa,
      dialect,
      isNew: true,
      unverified: true,
      votes: { yes: 0, no: 0, unsure: 0 },
      userVote: null,
      example,
      exampleTr
    });
    AriaState.userXP += 25;
    this.openSubScreen(null);
    this.showStatus(`✓ Слово «${word}» добавлено в словарь (+25 XP)`);
  },

  /* =====================================================================
     TAB 4: ЧАТЫ
     - Top Search button searches both users & all 62 channels/groups
     - Top Pencil button opens chat operations & Create Group action
     ===================================================================== */
  markAllChatsRead() {
    AriaState.threads.forEach(t => { t.unread = 0; });
    document.getElementById('chat-unread-dot')?.classList.add('hidden');
    AriaState.chatComposeOpen = false;
    this.render();
    this.showStatus('✓ Все сообщения отмечены как прочитанные');
  },

  startDirectChatWithUser(userId) {
    const user = AriaState.socialUsers.find(u => u.id === userId);
    if (!user) return;
    const threadId = `dm_${user.id}`;
    let existing = AriaState.threads.find(t => t.id === threadId);
    if (!existing) {
      existing = {
        id: threadId,
        type: 'direct',
        title: user.name,
        badge: `Личный чат · ${user.handle}`,
        avatar: user.name.slice(0, 2).toUpperCase(),
        rtl: false,
        subscribers: 0,
        subscribed: true,
        unread: 0,
        messages: [
          {
            sender: user.name,
            text: `Салом! ${user.bio}. Готов(а) пообщаться и обсудить лексику!`,
            time: 'Сейчас',
            mine: false,
            rtl: false
          }
        ]
      };
      AriaState.threads.unshift(existing);
    }
    AriaState.chatSearch = '';
    AriaState.chatSearchOpen = false;
    AriaState.chatComposeOpen = false;
    this.openChatThread(threadId);
  },

  renderChatsHub(container) {
    const q = AriaState.chatSearch.trim().toLowerCase();

    const visibleThreads = AriaState.threads.filter(th => th.type !== 'channel' || th.subscribed);

    const matchedUsers = q
      ? AriaState.socialUsers.filter(u =>
          u.name.toLowerCase().includes(q) ||
          u.handle.toLowerCase().includes(q) ||
          u.bio.toLowerCase().includes(q)
        )
      : [];

    const matchedChannelsAndGroups = q
      ? AriaState.threads.filter(th =>
          th.title.toLowerCase().includes(q) ||
          (th.langIso && th.langIso.toLowerCase().includes(q))
        )
      : [];

    container.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h1 class="text-xl font-bold text-inkPrimary dark:text-white">${this.t('chats.title')}</h1>
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            onclick="AriaState.chatSearchOpen = !AriaState.chatSearchOpen; if (AriaState.chatSearchOpen) AriaState.chatComposeOpen = false; if (!AriaState.chatSearchOpen) AriaState.chatSearch = ''; AriaApp.render();"
            class="px-3 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1.5 transition ${
              AriaState.chatSearchOpen
                ? 'aria-gradient text-white border-transparent shadow-2xs'
                : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-cobaltBrand dark:text-indigo-300'
            }"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="M21 21l-4.35-4.35"></path>
            </svg>
            <span>Поиск</span>
          </button>

          <!-- Pencil Action Button for Chat Operations & Creating a Group -->
          <button
            type="button"
            onclick="AriaState.chatComposeOpen = !AriaState.chatComposeOpen; if (AriaState.chatComposeOpen) { AriaState.chatSearchOpen = false; AriaState.chatSearch = ''; } AriaApp.render();"
            title="Действия с чатами и создание группы"
            class="w-8 h-8 rounded-xl border flex items-center justify-center transition ${
              AriaState.chatComposeOpen
                ? 'aria-gradient text-white border-transparent shadow-2xs'
                : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-cobaltBrand dark:text-indigo-300 hover:border-cobaltBrand'
            }"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 3.487a2.121 2.121 0 113 3L7.5 18.85 3 20l1.15-4.5L16.862 3.487z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Pencil Operations Menu (Create Group, Write to User, Mark All Read) -->
      ${AriaState.chatComposeOpen ? `
        <div class="bg-paperCard dark:bg-slateCard border border-cobaltBrand/40 rounded-2xl p-3 space-y-2 shadow-xs">
          <div class="flex items-center justify-between px-1">
            <span class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">Операции с чатами</span>
            <button type="button" onclick="AriaState.chatComposeOpen = false; AriaApp.render();" class="text-xs font-bold text-inkMuted px-1">✕</button>
          </div>

          <div class="grid grid-cols-1 gap-1.5 text-xs">
            <button
              type="button"
              onclick="AriaState.chatComposeOpen = false; AriaApp.openSubScreen('create_group');"
              class="w-full px-3 py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle hover:bg-cobaltBrand/10 border border-paperBorder dark:border-slateBorder flex items-center justify-between text-left transition"
            >
              <span class="font-bold text-inkPrimary dark:text-white">👥 Создать группу сообщества</span>
              <span class="text-cobaltBrand dark:text-indigo-300 font-bold">›</span>
            </button>

            <button
              type="button"
              onclick="AriaState.chatComposeOpen = false; AriaState.chatSearchOpen = true; AriaApp.render();"
              class="w-full px-3 py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle hover:bg-cobaltBrand/10 border border-paperBorder dark:border-slateBorder flex items-center justify-between text-left transition"
            >
              <span class="font-bold text-inkPrimary dark:text-white">✉️ Написать пользователю</span>
              <span class="text-cobaltBrand dark:text-indigo-300 font-bold">›</span>
            </button>

            <button
              type="button"
              onclick="AriaApp.markAllChatsRead()"
              class="w-full px-3 py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle hover:bg-cobaltBrand/10 border border-paperBorder dark:border-slateBorder flex items-center justify-between text-left transition"
            >
              <span class="font-bold text-inkPrimary dark:text-white">✓ Прочитать все чаты</span>
              <span class="text-inkMuted text-[11px]">Сбросить счётчик</span>
            </button>
          </div>
        </div>
      ` : ''}

      <!-- Top Search Bar for Users & 62 Language Channels -->
      ${AriaState.chatSearchOpen ? `
        <div class="relative">
          <input
            type="text"
            autofocus
            value="${this.esc(AriaState.chatSearch)}"
            oninput="AriaState.chatSearch = this.value; AriaApp.render();"
            placeholder="${this.t('chats.search_ph')}"
            class="w-full pl-9 pr-8 py-2.5 bg-paperCard dark:bg-slateCard border border-cobaltBrand rounded-2xl text-xs shadow-2xs focus:outline-none"
          />
          <svg class="w-4 h-4 text-cobaltBrand absolute left-3 top-2.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="M21 21l-4.35-4.35"></path>
          </svg>
          ${AriaState.chatSearch ? `
            <button type="button" onclick="AriaState.chatSearch = ''; AriaApp.render();" class="absolute right-2.5 top-2 text-xs font-bold text-inkMuted px-1">✕</button>
          ` : ''}
        </div>
      ` : ''}

      ${q ? `
        <!-- Live Search Results: Users + All 62 Channels & Groups -->
        <div class="space-y-3">
          ${matchedUsers.length ? `
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-inkMuted px-1">Пользователи (${matchedUsers.length})</div>
              ${matchedUsers.map(u => `
                <div
                  onclick="AriaApp.startDirectChatWithUser('${u.id}')"
                  class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand/50 rounded-2xl p-3 flex items-center justify-between gap-2.5 cursor-pointer transition"
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-10 h-10 rounded-xl aria-gradient text-white font-bold text-xs flex items-center justify-center shrink-0">
                      ${this.esc(u.name.slice(0, 2).toUpperCase())}
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(u.name)} <span class="font-normal text-inkMuted">${this.esc(u.handle)}</span></div>
                      <div class="text-[10.5px] text-inkMuted truncate">${this.esc(u.bio)}</div>
                    </div>
                  </div>
                  <span class="shrink-0 px-2.5 py-1 rounded-xl bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-[11px] font-bold">
                    Написать
                  </span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${matchedChannelsAndGroups.length ? `
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-inkMuted px-1">Каналы и группы (${matchedChannelsAndGroups.length})</div>
              ${matchedChannelsAndGroups.map(ch => `
                <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3 flex items-center justify-between gap-2.5">
                  <div onclick="AriaApp.openChatThread('${ch.id}')" class="flex items-center gap-2.5 min-w-0 cursor-pointer flex-1">
                    <div class="w-10 h-10 rounded-xl aria-gradient-cobalt text-white font-bold text-xs flex items-center justify-center shrink-0 ${ch.rtl ? 'font-arabic text-base' : ''}">
                      ${this.esc(ch.avatar)}
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(ch.title)}</div>
                      <div class="text-[10.5px] text-inkMuted">${this.esc(ch.badge)} · ${ch.subscribers} подп.</div>
                    </div>
                  </div>
                  ${ch.type === 'channel' ? `
                    <button
                      type="button"
                      onclick="AriaApp.toggleChannelSub('${ch.id}')"
                      class="shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                        ch.subscribed
                          ? 'bg-paperSubtle dark:bg-slateSubtle text-inkPrimary dark:text-white border border-paperBorder dark:border-slateBorder'
                          : 'bg-cobaltBrand text-white hover:bg-cobaltHover'
                      }"
                    >
                      ${ch.subscribed ? 'Отписаться' : this.t('chats.subscribe')}
                    </button>
                  ` : `
                    <button
                      type="button"
                      onclick="AriaApp.openChatThread('${ch.id}')"
                      class="shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-cobaltBrand text-white"
                    >
                      Открыть
                    </button>
                  `}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${!matchedUsers.length && !matchedChannelsAndGroups.length ? `
            <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 text-center text-xs text-inkMuted">
              Ничего не найдено по запросу «${this.esc(AriaState.chatSearch)}»
            </div>
          ` : ''}
        </div>
      ` : `
        <!-- Subscribed Channels & Active Chats List -->
        <div class="space-y-2.5">
          ${!visibleThreads.length ? `
            <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-8 text-center space-y-2">
              <div class="text-2xl">💬</div>
              <div class="text-xs font-bold text-inkPrimary dark:text-white">Здесь пока пусто</div>
              <p class="text-[11px] text-inkMuted">Нажмите «Поиск» сверху, чтобы найти пользователя или подписаться на канал любого из 62 языков.</p>
            </div>
          ` : visibleThreads.map(th => {
            const lastMsg = th.messages[th.messages.length - 1];
            const isChannel = th.type === 'channel';

            return `
              <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 shadow-2xs space-y-2.5">
                <div
                  onclick="AriaApp.openChatThread('${th.id}')"
                  class="flex items-center gap-3 cursor-pointer"
                >
                  <div class="w-12 h-12 rounded-2xl aria-gradient-cobalt text-white font-bold text-sm flex items-center justify-center shrink-0 ${th.rtl ? 'font-arabic text-base' : ''}">
                    ${this.esc(th.avatar)}
                  </div>

                  <div class="flex-1 min-w-0 space-y-0.5">
                    <div class="flex items-center justify-between gap-2">
                      <h2 class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(th.title)}</h2>
                      ${th.unread ? `<span class="px-1.5 py-0.2 rounded-full bg-magentaBrand text-white text-[10px] font-bold">${th.unread}</span>` : ''}
                    </div>

                    <div class="flex items-center gap-1.5 text-[10.5px]">
                      <span class="px-1.5 py-0.2 rounded bg-paperSubtle dark:bg-slateSubtle font-semibold ${isChannel ? 'text-cobaltBrand dark:text-indigo-300' : 'text-magentaBrand'}">
                        ${this.esc(th.badge)}
                      </span>
                      ${isChannel ? `<span class="text-inkMuted">· ${th.subscribers} подп.</span>` : ''}
                    </div>

                    <p dir="${lastMsg.rtl ? 'rtl' : 'ltr'}" class="text-xs text-inkMuted dark:text-slate-400 truncate ${lastMsg.rtl ? 'font-arabic' : ''}">
                      ${this.esc(lastMsg.text)}
                    </p>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;
  },

  toggleChannelSub(channelId) {
    const ch = AriaState.threads.find(t => t.id === channelId);
    if (!ch) return;
    ch.subscribed = !ch.subscribed;
    ch.subscribers += ch.subscribed ? 1 : -1;
    this.render();
    this.showStatus(ch.subscribed ? `✓ Вы подписались на «${ch.title}»` : `Вы отписались от «${ch.title}»`);
  },

  openChatThread(threadId) {
    AriaState.activeChatId = threadId;
    const th = AriaState.threads.find(t => t.id === threadId);
    if (th) th.unread = 0;
    const hasUnread = AriaState.threads.some(t => t.subscribed && t.unread > 0);
    document.getElementById('chat-unread-dot')?.classList.toggle('hidden', !hasUnread);
    this.openSubScreen('chat_thread');
  },

  renderChatThread(container) {
    const th = AriaState.threads.find(t => t.id === AriaState.activeChatId) || AriaState.threads[0];
    const isChannel = th.type === 'channel';

    container.innerHTML = `
      <div class="flex items-center justify-between border-b border-paperBorder dark:border-slateBorder pb-2.5 gap-2">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300 shrink-0">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <div class="text-right min-w-0">
          <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(th.title)}</div>
          <div class="text-[10px] text-inkMuted">${this.esc(th.badge)} ${isChannel ? `· ${th.subscribers} подписчиков` : ''}</div>
        </div>
      </div>

      <div class="space-y-2.5 min-h-[48vh]">
        ${th.messages.map(m => `
          <div class="flex flex-col ${m.mine ? 'items-end' : 'items-start'}">
            <span class="text-[10px] text-inkMuted mb-0.5 px-1">${this.esc(m.sender)} · ${m.time}</span>
            <div
              dir="${m.rtl ? 'rtl' : 'ltr'}"
              class="max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${m.rtl ? 'font-arabic text-sm' : ''} ${
                m.mine
                  ? 'bg-cobaltBrand text-white rounded-br-sm'
                  : 'bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-inkPrimary dark:text-slate-100 rounded-bl-sm'
              }"
            >
              ${this.esc(m.text)}
            </div>
          </div>
        `).join('')}
      </div>

      ${isChannel ? `
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3 flex items-center justify-between gap-2">
          <span class="text-[11px] text-inkMuted dark:text-slate-400">${this.t('chats.channel_readonly')}</span>
          <button
            type="button"
            onclick="AriaApp.toggleChannelSub('${th.id}')"
            class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
              th.subscribed
                ? 'bg-paperSubtle dark:bg-slateSubtle text-inkPrimary dark:text-white border border-paperBorder dark:border-slateBorder'
                : 'bg-cobaltBrand text-white'
            }"
          >
            ${th.subscribed ? '✓ ' + this.t('chats.subscribed') : '+ ' + this.t('chats.subscribe')}
          </button>
        </div>
      ` : `
        <form onsubmit="AriaApp.sendThreadMessage(event)" class="flex items-center gap-2 pt-2">
          <input id="thread-msg-input" type="text" required placeholder="${this.t('chats.input_ph')}" class="flex-1 px-3.5 py-2.5 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
          <button type="submit" class="px-4 py-2.5 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
            ${this.t('chats.send')}
          </button>
        </form>
      `}
    `;
  },

  sendThreadMessage(event) {
    event.preventDefault();
    const inp = document.getElementById('thread-msg-input');
    const text = inp.value.trim();
    if (!text) return;
    const th = AriaState.threads.find(t => t.id === AriaState.activeChatId);
    const hasArabic = /[\u0600-\u06FF]/.test(text);
    th.messages.push({
      sender: 'Вы (Фаридун К.)',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mine: true,
      rtl: hasArabic
    });
    this.render();
  },

  renderCreateGroup(container) {
    const ui = AriaState.uiLang;
    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <form onsubmit="AriaApp.handleCreateGroup(event)" class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">Создать группу сообщества</h2>

        <div>
          <label class="block text-[11px] font-bold mb-1">Название группы *</label>
          <input id="new-grp-title" type="text" required placeholder="Напр.: Бартангский диалект и фольклор" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
        </div>

        <div>
          <label class="block text-[11px] font-bold mb-1">Основной язык группы</label>
          <select id="new-grp-lang" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
            ${AriaState.languages.map(l => `<option value="${l.iso}">${l.name[ui]} (${l.iso})</option>`).join('')}
          </select>
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
          Создать группу сообщества
        </button>
      </form>
    `;
  },

  handleCreateGroup(event) {
    event.preventDefault();
    const title = document.getElementById('new-grp-title').value.trim();
    const iso = document.getElementById('new-grp-lang').value;
    const newId = 'grp_' + Date.now();
    AriaState.threads.unshift({
      id: newId,
      type: 'group',
      title: `Сообщество: ${title}`,
      badge: `Группа · ${iso}`,
      avatar: iso.toUpperCase(),
      rtl: false,
      subscribers: 1,
      subscribed: true,
      unread: 0,
      messages: [
        { sender: 'Вы (Фаридун К.)', text: 'Группа сообщества создана! Добро пожаловать к обсуждению.', time: 'Сейчас', mine: true, rtl: false }
      ]
    });
    this.openChatThread(newId);
    this.showStatus('✓ Группа сообщества создана');
  },

  /* =====================================================================
     TAB 5: ПРОФИЛЬ
     - Top header with 'Рейтинги' and 'Настройки' inline buttons
     - Level calculation (floor(XP / 500) + 1) & progress bar
     - Known Languages ('Уже знаю'), Subscriptions ('На кого подписан'), Achievements
     ===================================================================== */
  getLevelInfo(xp) {
    const xpPerLevel = 500;
    const safeXP = Math.max(0, Number(xp) || 0);
    const level = Math.floor(safeXP / xpPerLevel) + 1;
    const intoLevel = safeXP % xpPerLevel;
    const pct = Math.round((intoLevel / xpPerLevel) * 100);
    return { level, intoLevel, xpPerLevel, pct };
  },

  renderProfile(container) {
    const ui = AriaState.uiLang;
    const isDark = document.documentElement.classList.contains('dark');
    const followingUsers = AriaState.socialUsers.filter(u => u.isFollowing);
    const followersCount = AriaState.socialUsers.filter(u => u.followsYou).length;
    const subscribedChannels = AriaState.threads.filter(t => t.type === 'channel' && t.subscribed);
    const lvlInfo = this.getLevelInfo(AriaState.userXP);

    container.innerHTML = `
      <!-- Top Profile Bar with 'Рейтинги' and 'Настройки' buttons -->
      <div class="flex items-center justify-between gap-2">
        <h1 class="text-xl font-bold text-inkPrimary dark:text-white truncate">${this.t('nav.profile')}</h1>
        <div class="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onclick="AriaApp.openSubScreen('rankings')"
            class="px-3 py-1.5 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand text-cobaltBrand dark:text-indigo-300 text-[11px] font-bold inline-flex items-center gap-1 transition shadow-2xs"
          >
            <span>🏆</span>
            <span>${this.t('profile.rankings_btn')}</span>
          </button>
          <button
            type="button"
            onclick="AriaApp.openSubScreen('settings')"
            class="px-3 py-1.5 rounded-xl aria-gradient text-white text-[11px] font-bold inline-flex items-center gap-1 transition shadow-2xs"
          >
            <span>⚙️</span>
            <span>${this.t('profile.settings_btn')}</span>
          </button>
        </div>
      </div>

      <!-- 1. User Header, Level Progress & Counters -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <div class="flex items-center gap-3.5">
          <!-- Custom Geometric Nested Diamond/Square Aria Emblem -->
          <div class="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-sm">
            <svg viewBox="0 0 100 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="ariaIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#38BDF8" />
                  <stop offset="50%" stop-color="#4353D8" />
                  <stop offset="100%" stop-color="#7C3AED" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" rx="22" fill="url(#ariaIconGrad)" />
              <g fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linejoin="round">
                <polygon points="50,14 86,50 50,86 14,50" />
                <rect x="30" y="30" width="40" height="40" />
                <polygon points="50,30 70,50 50,70 30,50" />
                <rect x="40" y="40" width="20" height="20" />
              </g>
              <text x="50" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Noto Sans, sans-serif" font-weight="800" font-size="15">A</text>
            </svg>
          </div>
          <div class="min-w-0 flex-1">
            <h2 class="text-sm font-extrabold text-inkPrimary dark:text-white leading-snug">MIRZOBOQI RAHIMZODA (Имрон)</h2>
            <p class="text-xs text-inkMuted dark:text-slate-400 truncate">@faridun_pamir · Хорог</p>
            <div class="flex items-center gap-2 mt-1 text-[11px] font-bold">
              <span class="px-2 py-0.5 rounded-md bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300">
                ${this.t('profile.level_label')} ${lvlInfo.level}
              </span>
              <span class="text-amberBrand">🔥 ${AriaState.userStreak} дн.</span>
              <span class="text-inkMuted dark:text-slate-300">⚡ ${AriaState.userXP} XP</span>
            </div>
          </div>
        </div>

        <!-- Level XP Progress Bar -->
        <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl p-3 space-y-1.5 border border-paperBorder dark:border-slateBorder">
          <div class="flex items-center justify-between text-[11px] font-bold">
            <span class="text-cobaltBrand dark:text-indigo-300">${this.t('profile.level_label')} ${lvlInfo.level} → ${lvlInfo.level + 1}</span>
            <span class="text-inkMuted dark:text-slate-300">${lvlInfo.intoLevel} / ${lvlInfo.xpPerLevel} XP (${this.t('profile.next_level_xp')})</span>
          </div>
          <div class="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div class="h-full aria-gradient rounded-full transition-all duration-300" style="width: ${lvlInfo.pct}%"></div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 pt-1 border-t border-paperBorder dark:border-slateBorder">
          <button type="button" onclick="AriaState.socialListMode='following'; AriaApp.openSubScreen('social_list');" class="bg-paperSubtle dark:bg-slateSubtle hover:border-cobaltBrand/40 border border-transparent rounded-xl py-2.5 px-2 text-center transition">
            <div class="text-base font-extrabold text-inkPrimary dark:text-white">${followingUsers.length}</div>
            <div class="text-[10.5px] font-semibold text-inkMuted">${this.t('profile.following')}</div>
          </button>

          <button type="button" onclick="AriaState.socialListMode='followers'; AriaApp.openSubScreen('social_list');" class="bg-paperSubtle dark:bg-slateSubtle hover:border-cobaltBrand/40 border border-transparent rounded-xl py-2.5 px-2 text-center transition">
            <div class="text-base font-extrabold text-inkPrimary dark:text-white">${followersCount}</div>
            <div class="text-[10.5px] font-semibold text-inkMuted">${this.t('profile.followers')}</div>
          </button>

          <button type="button" onclick="AriaState.socialListMode='channels'; AriaApp.openSubScreen('social_list');" class="bg-paperSubtle dark:bg-slateSubtle hover:border-cobaltBrand/40 border border-transparent rounded-xl py-2.5 px-2 text-center transition">
            <div class="text-base font-extrabold text-cobaltBrand dark:text-indigo-300">${subscribedChannels.length}</div>
            <div class="text-[10.5px] font-semibold text-inkMuted">${this.t('profile.channels_count')}</div>
          </button>
        </div>
      </article>

      <!-- 2. LANGUAGES I ALREADY KNOW ('Уже знаю') -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🗣️ ${this.t('profile.known_langs_title')}</h2>
          <button type="button" onclick="AriaApp.openSubScreen('add_known_lang')" class="text-[11px] font-bold text-cobaltBrand dark:text-indigo-300">
            ${this.t('profile.add_known_btn')}
          </button>
        </div>

        <div class="space-y-2">
          ${AriaState.knownLanguages.map(kl => {
            const l = this.getLangObj(kl.iso);
            return `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl px-3 py-2.5 flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-8 h-8 rounded-lg aria-gradient-cobalt text-white text-xs font-bold flex items-center justify-center shrink-0">
                    ${l.glyph}
                  </span>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(l.name[ui])} (${l.iso})</div>
                    <div class="text-[10.5px] text-inkMuted truncate">${this.esc(l.native)}</div>
                  </div>
                </div>
                <span class="shrink-0 px-2.5 py-0.5 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-[10.5px] font-bold">
                  ${this.esc(kl.level)}
                </span>
              </div>
            `;
          }).join('')}
        </div>
      </article>

      <!-- 3. SUBSCRIPTIONS ('На кого подписан и подписки') -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-sm font-bold text-inkPrimary dark:text-white">📌 ${this.t('profile.subscribed_to_title')}</h2>
          <div class="inline-flex bg-paperSubtle dark:bg-slateSubtle p-0.5 rounded-xl border border-paperBorder dark:border-slateBorder text-[10.5px] font-bold">
            <button
              type="button"
              onclick="AriaState.profileSubTab = 'users'; AriaApp.render();"
              class="px-2.5 py-1 rounded-lg transition ${
                AriaState.profileSubTab === 'users'
                  ? 'bg-cobaltBrand text-white'
                  : 'text-inkMuted dark:text-slate-400'
              }"
            >
              ${this.t('profile.followed_users_tab')} (${followingUsers.length})
            </button>
            <button
              type="button"
              onclick="AriaState.profileSubTab = 'channels'; AriaApp.render();"
              class="px-2.5 py-1 rounded-lg transition ${
                AriaState.profileSubTab === 'channels'
                  ? 'bg-cobaltBrand text-white'
                  : 'text-inkMuted dark:text-slate-400'
              }"
            >
              ${this.t('profile.followed_channels_tab')} (${subscribedChannels.length})
            </button>
          </div>
        </div>

        ${AriaState.profileSubTab === 'users' ? `
          <div class="space-y-2">
            ${followingUsers.length ? followingUsers.map(u => `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(u.name)} <span class="font-normal text-inkMuted">${this.esc(u.handle)}</span></div>
                  <div class="text-[10.5px] text-inkMuted truncate">${this.esc(u.bio)}</div>
                </div>
                <button
                  type="button"
                  onclick="AriaApp.toggleUserFollow('${u.id}')"
                  class="shrink-0 px-2.5 py-1 rounded-lg bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-[10.5px] font-bold text-inkMuted hover:text-red-600 transition"
                >
                  Отписаться
                </button>
              </div>
            `).join('') : `<div class="text-xs text-inkMuted py-2">Вы пока ни на кого не подписаны</div>`}
          </div>
        ` : `
          <div class="space-y-2">
            ${subscribedChannels.length ? subscribedChannels.map(ch => `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                <div onclick="AriaApp.switchTab('chats'); AriaApp.openChatThread('${ch.id}');" class="min-w-0 flex-1 cursor-pointer">
                  <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(ch.title)}</div>
                  <div class="text-[10.5px] text-inkMuted">${this.esc(ch.badge)} · ${ch.subscribers} подп.</div>
                </div>
                <button
                  type="button"
                  onclick="AriaApp.toggleChannelSub('${ch.id}')"
                  class="shrink-0 px-2.5 py-1 rounded-lg bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-[10.5px] font-bold text-inkMuted hover:text-red-600 transition"
                >
                  Отписаться
                </button>
              </div>
            `).join('') : `<div class="text-xs text-inkMuted py-2">Нет активных подписок на каналы</div>`}
          </div>
        `}
      </article>

      <!-- 4. CURRENTLY STUDYING LANGUAGES -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🎯 ${this.t('profile.studying_langs_title')}</h2>
          <button type="button" onclick="AriaState.activeTab='lessons'; AriaApp.openSubScreen('course_picker');" class="text-[11px] font-bold text-cobaltBrand dark:text-indigo-300">
            62 языка →
          </button>
        </div>

        <div class="space-y-2">
          ${AriaState.enrolledCourses.map(iso => {
            const l = this.getLangObj(iso);
            const lvl = (AriaState.courseLevels[iso] || 1.0).toFixed(1);
            const isActive = iso === AriaState.activeCourseIso;
            return `
              <button
                type="button"
                onclick="AriaApp.selectActiveCourse('${iso}'); AriaApp.switchTab('profile');"
                class="w-full px-3 py-2.5 rounded-xl border flex items-center justify-between text-left transition ${
                  isActive
                    ? 'bg-cobaltBrand/10 border-cobaltBrand dark:border-indigo-400'
                    : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
                }"
              >
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-8 h-8 rounded-lg aria-gradient-cobalt text-white text-xs font-bold flex items-center justify-center shrink-0">
                    ${l.glyph}
                  </span>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(l.name[ui])} (${l.iso})</div>
                    <div class="text-[10.5px] text-inkMuted">Уровень курса: ${lvl}</div>
                  </div>
                </div>
                <span class="text-[11px] font-bold ${isActive ? 'text-cobaltBrand dark:text-indigo-300' : 'text-inkMuted'}">
                  ${isActive ? '✓ Активен' : 'Выбрать'}
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </article>

      <!-- 5. ACHIEVEMENTS -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🏆 ${this.t('profile.achievements_title')}</h2>

        <div class="grid grid-cols-1 gap-2.5">
          ${AriaState.achievements.map(ach => `
            <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl p-3 flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-cobaltBrand/12 text-xl flex items-center justify-center shrink-0">
                ${ach.icon}
              </div>
              <div class="flex-1 min-w-0 space-y-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-inkPrimary dark:text-white truncate">${this.esc(ach.title[ui])}</span>
                  <span class="font-mono text-[10.5px] font-bold ${ach.progress === 100 ? 'text-cobaltBrand dark:text-indigo-300' : 'text-magentaBrand'}">${ach.progress}%</span>
                </div>
                <p class="text-[11px] text-inkMuted truncate">${this.esc(ach.desc[ui])}</p>
                <div class="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div class="h-full aria-gradient rounded-full" style="width: ${ach.progress}%"></div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </article>
    `;
  },

  renderRankingsView(container) {
    const ui = AriaState.uiLang;
    const myEntry = AriaState.leaderboardEntries.find(e => e.isCurrentUser);
    if (myEntry) {
      myEntry.xp = AriaState.userXP;
      myEntry.streak = AriaState.userStreak;
    }

    const filtered = AriaState.leaderboardEntries
      .filter(e => AriaState.rankingLangFilter === 'all' || e.langIso === AriaState.rankingLangFilter)
      .sort((a, b) => b.xp - a.xp);

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🏆 ${this.t('rankings.title')}</h2>
      </div>

      <select
        onchange="AriaState.rankingLangFilter = this.value; AriaApp.render();"
        class="w-full px-3 py-2.5 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl text-xs font-semibold"
      >
        <option value="all" ${AriaState.rankingLangFilter === 'all' ? 'selected' : ''}>${this.t('rankings.all_langs')} (62 языка)</option>
        ${AriaState.languages.slice(0, 15).map(l => `
          <option value="${l.iso}" ${AriaState.rankingLangFilter === l.iso ? 'selected' : ''}>
            ${l.name[ui]} (${l.iso})
          </option>
        `).join('')}
      </select>

      <div class="space-y-2">
        ${filtered.map((entry, index) => {
          const lang = this.getLangObj(entry.langIso);
          const lvl = this.getLevelInfo(entry.xp).level;
          const medal = index === 0 ? '🥇' : (index === 1 ? '🥈' : (index === 2 ? '🥉' : `#${index + 1}`));
          return `
            <div class="bg-paperCard dark:bg-slateCard border ${entry.isCurrentUser ? 'border-cobaltBrand ring-1 ring-cobaltBrand/30' : 'border-paperBorder dark:border-slateBorder'} rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-8 text-center font-extrabold text-sm text-inkPrimary dark:text-white shrink-0">${medal}</div>
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(entry.name)}</span>
                    ${entry.isCurrentUser ? `<span class="px-1.5 py-0.5 rounded bg-cobaltBrand text-white text-[9.5px] font-bold">${this.t('rankings.you_badge')}</span>` : ''}
                  </div>
                  <div class="text-[10.5px] text-inkMuted truncate">
                    ${this.t('profile.level_label')} ${lvl} · ${this.esc(lang.name[ui])} (${lang.iso}) · 🔥 ${entry.streak}д
                  </div>
                </div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-xs font-extrabold text-cobaltBrand dark:text-indigo-300">${entry.xp} XP</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  renderSettingsView(container) {
    const ui = AriaState.uiLang;
    const isDark = document.documentElement.classList.contains('dark');
    const appLangs = [
      { code: 'ru', title: 'Русский', sub: 'Интерфейс на русском языке', tag: 'RU' },
      { code: 'tgk', title: 'Тоҷикӣ', sub: 'Интерфейс бо забони тоҷикӣ', tag: 'TGK' },
      { code: 'en', title: 'English', sub: 'Interface in English', tag: 'EN' }
    ];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">⚙️ ${this.t('settings.title')}</h2>
      </div>

      <!-- App Language -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div>
          <h3 class="text-sm font-bold text-inkPrimary dark:text-white">🌐 ${this.t('profile.app_lang_title')}</h3>
          <p class="text-xs text-inkMuted dark:text-slate-400 mt-0.5">${this.t('profile.app_lang_desc')}</p>
        </div>

        <div class="space-y-2">
          ${appLangs.map(item => {
            const selected = ui === item.code;
            return `
              <button
                type="button"
                onclick="AriaApp.setUILang('${item.code}'); AriaApp.openSubScreen('settings'); AriaApp.showStatus('✓ ${item.title}');"
                class="w-full p-3 rounded-xl border flex items-center justify-between text-left transition ${
                  selected
                    ? 'bg-cobaltBrand/10 border-cobaltBrand dark:border-indigo-400'
                    : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
                }"
              >
                <div class="flex items-center gap-3">
                  <span class="w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                    selected ? 'bg-cobaltBrand text-white' : 'bg-paperCard dark:bg-slateCard text-inkMuted'
                  }">
                    ${item.tag}
                  </span>
                  <div>
                    <div class="text-xs font-bold text-inkPrimary dark:text-white">${item.title}</div>
                    <div class="text-[11px] text-inkMuted dark:text-slate-400">${item.sub}</div>
                  </div>
                </div>
                <span class="text-xs font-bold ${selected ? 'text-cobaltBrand dark:text-indigo-300' : 'text-transparent'}">✓</span>
              </button>
            `;
          }).join('')}
        </div>
      </article>

      <!-- Theme -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-2.5 shadow-2xs">
        <h3 class="text-sm font-bold text-inkPrimary dark:text-white">${this.t('profile.theme_title')}</h3>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="AriaApp.toggleTheme(false); AriaApp.openSubScreen('settings');" class="py-2.5 rounded-xl border text-xs font-bold ${!isDark ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'}">
            ☀️ ${this.t('profile.theme_light')}
          </button>
          <button type="button" onclick="AriaApp.toggleTheme(true); AriaApp.openSubScreen('settings');" class="py-2.5 rounded-xl border text-xs font-bold ${isDark ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'}">
            🌙 ${this.t('profile.theme_dark')}
          </button>
        </div>
      </article>

      <!-- Display & Pronunciation Toggles -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <h3 class="text-sm font-bold text-inkPrimary dark:text-white">🔊 ${this.t('settings.display_title')}</h3>

        <label class="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span class="text-xs font-semibold text-inkPrimary dark:text-slate-200">${this.t('settings.ipa_toggle')}</span>
          <input
            type="checkbox"
            ${AriaState.settings.showIPA ? 'checked' : ''}
            onchange="AriaState.settings.showIPA = this.checked; AriaApp.showStatus('✓ Настройки отображения обновлены');"
            class="w-4 h-4 rounded text-cobaltBrand"
          />
        </label>

        <label class="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span class="text-xs font-semibold text-inkPrimary dark:text-slate-200">${this.t('settings.audio_toggle')}</span>
          <input
            type="checkbox"
            ${AriaState.settings.autoAudio ? 'checked' : ''}
            onchange="AriaState.settings.autoAudio = this.checked; AriaApp.showStatus('✓ Настройки произношения обновлены');"
            class="w-4 h-4 rounded text-cobaltBrand"
          />
        </label>
      </article>

      <!-- Notifications & Privacy -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <h3 class="text-sm font-bold text-inkPrimary dark:text-white">🔔 ${this.t('settings.privacy_title')}</h3>

        <label class="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span class="text-xs font-semibold text-inkPrimary dark:text-slate-200">${this.t('settings.notif_toggle')}</span>
          <input
            type="checkbox"
            ${AriaState.settings.notifications ? 'checked' : ''}
            onchange="AriaState.settings.notifications = this.checked; AriaApp.showStatus('✓ Настройки уведомлений сохранены');"
            class="w-4 h-4 rounded text-cobaltBrand"
          />
        </label>
      </article>
    `;
  },

  renderSocialList(container) {
    const mode = AriaState.socialListMode;
    const titles = {
      following: this.t('profile.following'),
      followers: this.t('profile.followers'),
      channels: this.t('profile.channels_count')
    };

    let itemsHtml = '';
    if (mode === 'channels') {
      const channels = AriaState.threads.filter(t => t.type === 'channel' && t.subscribed);
      itemsHtml = channels.map(ch => `
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(ch.title)}</div>
            <div class="text-[11px] text-inkMuted">${ch.subscribers} подписчиков · Админ-канал</div>
          </div>
          <button
            type="button"
            onclick="AriaApp.toggleChannelSub('${ch.id}')"
            class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder"
          >
            Отписаться
          </button>
        </div>
      `).join('');
    } else {
      const users = AriaState.socialUsers.filter(u => mode === 'following' ? u.isFollowing : u.followsYou);
      itemsHtml = users.map(u => `
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-bold text-inkPrimary dark:text-white">${this.esc(u.name)} <span class="font-normal text-inkMuted">${this.esc(u.handle)}</span></div>
            <div class="text-[11px] text-inkMuted truncate">${this.esc(u.bio)}</div>
          </div>
          <button
            type="button"
            onclick="AriaApp.toggleUserFollow('${u.id}')"
            class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
              u.isFollowing ? 'bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder' : 'bg-cobaltBrand text-white'
            }"
          >
            ${u.isFollowing ? 'Подписан' : 'Подписаться'}
          </button>
        </div>
      `).join('');
    }

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${titles[mode]}</h2>
      </div>

      <div class="space-y-2.5">${itemsHtml}</div>
    `;
  },

  toggleUserFollow(userId) {
    const u = AriaState.socialUsers.find(x => x.id === userId);
    if (!u) return;
    u.isFollowing = !u.isFollowing;
    this.render();
  },

  renderAddKnownLang(container) {
    const ui = AriaState.uiLang;
    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <form onsubmit="AriaApp.handleAddKnownLang(event)" class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${this.t('profile.known_langs_title')}</h2>

        <div>
          <label class="block text-[11px] font-bold mb-1">Язык</label>
          <select id="known-lang-iso" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
            ${AriaState.languages.map(l => `<option value="${l.iso}">${l.name[ui]} (${l.iso})</option>`).join('')}
          </select>
        </div>

        <div>
          <label class="block text-[11px] font-bold mb-1">Уровень владения</label>
          <select id="known-lang-lvl" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
            <option value="Родной / Native">Родной / Native</option>
            <option value="C2 · Носитель / Эксперт">C2 · Носитель / Эксперт</option>
            <option value="C1 · Свободно">C1 · Свободно</option>
            <option value="B2 · Разговорный">B2 · Разговорный</option>
            <option value="B1 · Базовый">B1 · Базовый</option>
          </select>
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
          Сохранить в профиль
        </button>
      </form>
    `;
  },

  handleAddKnownLang(event) {
    event.preventDefault();
    const iso = document.getElementById('known-lang-iso').value;
    const level = document.getElementById('known-lang-lvl').value;
    const existing = AriaState.knownLanguages.find(k => k.iso === iso);
    if (existing) existing.level = level;
    else AriaState.knownLanguages.push({ iso, level });
    this.openSubScreen(null);
    this.showStatus('✓ Языковой паспорт профиля обновлён');
  },

  playAudio(word) {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(word);
        u.lang = 'ru-RU';
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
    this.showStatus(`🔊 ${word}`);
  }
};

window.addEventListener('DOMContentLoaded', () => AriaApp.init());
