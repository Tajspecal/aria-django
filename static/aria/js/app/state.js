(function () {
  'use strict';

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
    availableTranslationLanguages: [],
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

  window.AriaState = AriaState;
  window.AriaApp = {};
})();
