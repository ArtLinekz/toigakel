/* toigakel 2.0 — categories, palettes, fonts, designs, default texts */
'use strict';

var CATS = [
  { id: 'wedding', kk: 'Үйлену тойы', ru: 'Свадьба' },
  { id: 'uzatu', kk: 'Қыз ұзату', ru: 'Кыз узату' },
  { id: 'kudalyk', kk: 'Құдалық', ru: 'Кудалык' },
  { id: 'merey', kk: 'Мерейтой', ru: 'Юбилей' },
  { id: 'tugan', kk: 'Туған күн', ru: 'День рождения' },
  { id: 'tusau', kk: 'Тұсаукесер', ru: 'Тусаукесер' },
  { id: 'besik', kk: 'Бесік той', ru: 'Бесик той' },
  { id: 'sundet', kk: 'Сүндет той', ru: 'Сундет той' },
  { id: 'as', kk: 'Ас беру', ru: 'Ас (поминки)' },
  { id: 'korp', kk: 'Корпоратив', ru: 'Корпоратив' }
];
function catName(id, l) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i][l === 'ru' ? 'ru' : 'kk']; return ''; }

/* fonts that have every Kazakh letter */
var FONTS = {
  toi: "'Toi Script', 'Bad Script', cursive",
  bad: "'Bad Script', cursive",
  cav: "'Caveat', cursive",
  pac: "'Pacifico', cursive",
  cor: "'Cormorant Garamond', 'Times New Roman', serif",
  cosc: "'Cormorant SC', 'Cormorant Garamond', serif",
  coun: "'Cormorant Unicase', 'Cormorant Garamond', serif",
  prata: "'Prata', Georgia, serif",
  forum: "'Forum', Georgia, serif",
  yes: "'Yeseva One', Georgia, serif",
  lora: "'Lora', Georgia, serif",
  phil: "'Philosopher', Georgia, serif",
  mont: "'Montserrat', 'Helvetica Neue', Arial, sans-serif",
  mona: "'Montserrat Alternates', 'Montserrat', sans-serif",
  nun: "'Nunito', 'Helvetica Neue', Arial, sans-serif",
  com: "'Comfortaa', 'Nunito', sans-serif",
  rub: "'Rubik', 'Helvetica Neue', Arial, sans-serif"
};

/* palettes: bg, paper (cards), ink, muted, acc (accent), acc2 (soft accent), dark flag */
var PALS = {
  ivory: { kk: 'Піл сүйегі', ru: 'Слоновая кость', bg: '#F7F2EA', paper: '#FFFDF9', ink: '#2B2420', muted: '#8A7E73', acc: '#A8823F', acc2: '#E9DCC6' },
  blush: { kk: 'Қызғылт', ru: 'Пудровый', bg: '#F8EEEB', paper: '#FFFAF8', ink: '#3A2A2A', muted: '#9A8380', acc: '#B76E6A', acc2: '#F0D9D4' },
  sage: { kk: 'Шалфей', ru: 'Шалфей', bg: '#EEF1EA', paper: '#FBFCF8', ink: '#25302A', muted: '#76847A', acc: '#5F7A61', acc2: '#D7E0D2' },
  navy: { kk: 'Түнгі көк', ru: 'Ночной синий', bg: '#141B2D', paper: '#1C2540', ink: '#F3EEE4', muted: '#A9B0C2', acc: '#D8B46A', acc2: '#2C3858', dark: 1 },
  emerald: { kk: 'Зүбәржат', ru: 'Изумруд', bg: '#0F2A24', paper: '#163830', ink: '#F4EFE3', muted: '#A9BDB3', acc: '#D6B36A', acc2: '#21473D', dark: 1 },
  wine: { kk: 'Шие', ru: 'Вишня', bg: '#3B1420', paper: '#4A1C29', ink: '#F7ECE6', muted: '#CFAFB4', acc: '#E3BE84', acc2: '#5E2736', dark: 1 },
  noir: { kk: 'Қара-алтын', ru: 'Чёрное золото', bg: '#121212', paper: '#1B1B1B', ink: '#F2EDE4', muted: '#9E978C', acc: '#CDAA63', acc2: '#2A2722', dark: 1 },
  sky: { kk: 'Аспан', ru: 'Небо', bg: '#EAF2F8', paper: '#FFFFFF', ink: '#1E2E3D', muted: '#6F8394', acc: '#3F7CAC', acc2: '#D3E4F1' },
  sun: { kk: 'Күн', ru: 'Солнце', bg: '#FFF6E5', paper: '#FFFFFF', ink: '#3A2A12', muted: '#9B866A', acc: '#E08E2B', acc2: '#FBE3BA' },
  mint: { kk: 'Жалбыз', ru: 'Мята', bg: '#EAF7F2', paper: '#FFFFFF', ink: '#173A32', muted: '#67877E', acc: '#2E9C82', acc2: '#CBEDE1' },
  lilac: { kk: 'Сирень', ru: 'Сирень', bg: '#F2EEF8', paper: '#FFFFFF', ink: '#2D2540', muted: '#857C99', acc: '#7D63B5', acc2: '#E1D8F1' },
  sand: { kk: 'Құм', ru: 'Песок', bg: '#EFE6D8', paper: '#FAF5EC', ink: '#33291D', muted: '#8C7C66', acc: '#8A5A2B', acc2: '#E0D0B6' },
  steppe: { kk: 'Дала', ru: 'Степь', bg: '#F3EBDD', paper: '#FFF9F0', ink: '#2C2118', muted: '#8E7D6B', acc: '#B0472E', acc2: '#EED7C6' },
  pearl: { kk: 'Інжу', ru: 'Жемчуг', bg: '#F4F4F2', paper: '#FFFFFF', ink: '#26272B', muted: '#85878F', acc: '#6E7381', acc2: '#E4E5E8' },
  neon: { kk: 'Неон', ru: 'Неон', bg: '#0D0B1F', paper: '#171433', ink: '#F4F1FF', muted: '#A49FCC', acc: '#FF4FA3', acc2: '#2A2457', dark: 1 },
  gray: { kk: 'Сұр', ru: 'Тихий серый', bg: '#EDEDEB', paper: '#F8F8F6', ink: '#2A2A2A', muted: '#808080', acc: '#4E5A57', acc2: '#DADAD6' }
};

/*  Designs. cv = cover layout, orn = ornament for dividers, fx = light animation,
    f = [script, title, body], ph = demo photo, tier std|vip */
var DESIGNS = [
  /* wedding */
  { id: 'akgul', n: { kk: 'Ақ гүл', ru: 'Белый цветок' }, cats: ['wedding', 'uzatu'], cv: 'frame', pal: 'ivory', f: ['toi', 'cor', 'cor'], orn: 'leaf', fx: 'petals', tier: 'std' },
  { id: 'inzhu', n: { kk: 'Інжу', ru: 'Жемчужина' }, cats: ['wedding'], cv: 'arch', pal: 'pearl', f: ['toi', 'cosc', 'cor'], orn: 'dot', fx: '', ph: 'ph2', tier: 'std' },
  { id: 'belgi', n: { kk: 'Белгі', ru: 'Монограмма' }, cats: ['wedding', 'kudalyk'], cv: 'mono', pal: 'sand', f: ['toi', 'coun', 'cor'], orn: 'line', fx: '', tier: 'std' },
  { id: 'mor', n: { kk: 'Мөр', ru: 'Печать' }, cats: ['wedding', 'uzatu'], cv: 'seal', pal: 'blush', f: ['toi', 'cor', 'lora'], orn: 'leaf', fx: 'petals', tier: 'std' },
  { id: 'kuntizbe', n: { kk: 'Күнтізбе', ru: 'Календарь' }, cats: ['wedding', 'merey', 'korp'], cv: 'type', pal: 'gray', f: ['cav', 'forum', 'mont'], orn: 'line', fx: '', tier: 'std' },
  { id: 'saqina', n: { kk: 'Алтын сақина', ru: 'Золотые кольца' }, cats: ['wedding'], cv: 'ring', pal: 'noir', f: ['toi', 'cosc', 'cor'], orn: 'ring', fx: 'stars', tier: 'vip' },
  { id: 'tungi', n: { kk: 'Түнгі бақ', ru: 'Ночной сад' }, cats: ['wedding', 'uzatu'], cv: 'photo', pal: 'emerald', f: ['toi', 'cor', 'cor'], orn: 'leaf', fx: 'stars', ph: 'ph5', tier: 'vip' },
  { id: 'zhibek', n: { kk: 'Жібек', ru: 'Шёлк' }, cats: ['wedding', 'uzatu', 'kudalyk'], cv: 'split', pal: 'wine', f: ['toi', 'prata', 'lora'], orn: 'oyu', fx: '', ph: 'ph1', tier: 'vip' },
  { id: 'bi', n: { kk: 'Би', ru: 'Первый танец' }, cats: ['wedding'], cv: 'photo', pal: 'noir', f: ['toi', 'cosc', 'cor'], orn: 'dot', fx: '', ph: 'ph0', tier: 'vip' },
  { id: 'gulshoq', n: { kk: 'Гүл шоғы', ru: 'Букет' }, cats: ['wedding', 'uzatu'], cv: 'arch', pal: 'sage', f: ['toi', 'cor', 'cor'], orn: 'leaf', fx: 'petals', ph: 'ph3', tier: 'std' },
  { id: 'shanyrak', n: { kk: 'Шаңырақ', ru: 'Шанырак' }, cats: ['wedding', 'kudalyk', 'merey'], cv: 'oyu', pal: 'steppe', f: ['bad', 'yes', 'phil'], orn: 'oyu', fx: '', tier: 'std' },
  { id: 'zal', n: { kk: 'Сарай', ru: 'Дворец' }, cats: ['wedding', 'korp'], cv: 'split', pal: 'navy', f: ['toi', 'cosc', 'cor'], orn: 'dot', fx: 'stars', ph: 'ph4', tier: 'vip' },
  /* uzatu / kudalyk */
  { id: 'uki', n: { kk: 'Үкі', ru: 'Перо филина' }, cats: ['uzatu', 'kudalyk'], cv: 'oyu', pal: 'wine', f: ['toi', 'prata', 'lora'], orn: 'oyu', fx: 'petals', tier: 'vip' },
  { id: 'syrga', n: { kk: 'Сырға', ru: 'Серьги' }, cats: ['uzatu'], cv: 'frame', pal: 'lilac', f: ['toi', 'cor', 'cor'], orn: 'dot', fx: 'petals', tier: 'std' },
  { id: 'kyzgaldak', n: { kk: 'Қызғалдақ', ru: 'Тюльпан' }, cats: ['uzatu', 'kudalyk', 'tugan'], cv: 'mono', pal: 'blush', f: ['bad', 'yes', 'lora'], orn: 'tulip', fx: '', tier: 'std' },
  { id: 'dastarkhan', n: { kk: 'Дастарқан', ru: 'Дастархан' }, cats: ['kudalyk', 'merey', 'as'], cv: 'oyu', pal: 'sand', f: ['bad', 'yes', 'phil'], orn: 'oyu', fx: '', tier: 'std' },
  /* merey / tugan */
  { id: 'altyn60', n: { kk: 'Алтын жас', ru: 'Золотой юбилей' }, cats: ['merey'], cv: 'age', pal: 'noir', f: ['toi', 'cosc', 'cor'], orn: 'dot', fx: 'stars', tier: 'vip' },
  { id: 'kumis', n: { kk: 'Күміс', ru: 'Серебро' }, cats: ['merey', 'korp'], cv: 'age', pal: 'pearl', f: ['toi', 'forum', 'mont'], orn: 'line', fx: '', tier: 'std' },
  { id: 'tulpar', n: { kk: 'Тұлпар', ru: 'Тулпар' }, cats: ['merey', 'sundet'], cv: 'oyu', pal: 'emerald', f: ['bad', 'yes', 'phil'], orn: 'oyu', fx: '', tier: 'std' },
  { id: 'aqzhaulyq', n: { kk: 'Ақ жаулық', ru: 'Белый платок' }, cats: ['merey'], cv: 'frame', pal: 'sand', f: ['toi', 'cor', 'cor'], orn: 'leaf', fx: '', tier: 'std' },
  { id: 'sharlar', n: { kk: 'Шарлар', ru: 'Шары' }, cats: ['tugan', 'tusau', 'besik'], cv: 'kids', pal: 'sun', f: ['pac', 'com', 'nun'], orn: 'dot', fx: 'confetti', tier: 'std' },
  { id: 'neon', n: { kk: 'Неон', ru: 'Неон' }, cats: ['tugan', 'korp'], cv: 'age', pal: 'neon', f: ['pac', 'mona', 'mont'], orn: 'star', fx: 'confetti', tier: 'std' },
  { id: 'garysh', n: { kk: 'Ғарыш', ru: 'Космос' }, cats: ['tugan', 'sundet'], cv: 'sky', pal: 'navy', f: ['pac', 'mona', 'nun'], orn: 'star', fx: 'stars', tier: 'std' },
  /* kids */
  { id: 'qadam', n: { kk: 'Алғашқы қадам', ru: 'Первый шаг' }, cats: ['tusau'], cv: 'kids', pal: 'mint', f: ['pac', 'com', 'nun'], orn: 'dot', fx: 'confetti', tier: 'std' },
  { id: 'bulttar', n: { kk: 'Бұлттар', ru: 'Облака' }, cats: ['tusau', 'besik', 'tugan'], cv: 'kids', pal: 'sky', f: ['pac', 'com', 'nun'], orn: 'dot', fx: '', tier: 'std' },
  { id: 'aibesik', n: { kk: 'Ай бесік', ru: 'Лунная колыбель' }, cats: ['besik'], cv: 'sky', pal: 'lilac', f: ['toi', 'com', 'nun'], orn: 'star', fx: 'stars', tier: 'std' },
  { id: 'batyr', n: { kk: 'Батыр', ru: 'Батыр' }, cats: ['sundet'], cv: 'oyu', pal: 'navy', f: ['bad', 'yes', 'phil'], orn: 'oyu', fx: 'stars', tier: 'std' },
  /* as */
  { id: 'dua', n: { kk: 'Дұға', ru: 'Молитва' }, cats: ['as'], cv: 'sky', pal: 'gray', f: ['bad', 'cor', 'cor'], orn: 'line', fx: '', tier: 'std', calm: 1 },
  { id: 'eske', n: { kk: 'Еске алу', ru: 'Память' }, cats: ['as'], cv: 'arch', pal: 'sand', f: ['bad', 'cor', 'cor'], orn: 'line', fx: '', tier: 'std', calm: 1, ph: '' },
  /* korp */
  { id: 'gala', n: { kk: 'Гала', ru: 'Гала-вечер' }, cats: ['korp'], cv: 'type', pal: 'noir', f: ['cav', 'mona', 'mont'], orn: 'line', fx: 'confetti', tier: 'std' },
  { id: 'jyl', n: { kk: 'Жыл қорытындысы', ru: 'Итоги года' }, cats: ['korp'], cv: 'sky', pal: 'emerald', f: ['cav', 'mona', 'mont'], orn: 'star', fx: 'stars', tier: 'std' }
];
function design(id) { for (var i = 0; i < DESIGNS.length; i++) if (DESIGNS[i].id === id) return DESIGNS[i]; return DESIGNS[0]; }
function designsFor(cat) { return DESIGNS.filter(function (d) { return !cat || d.cats.indexOf(cat) > -1; }); }

/* ---------- default content ---------- */
var L2 = function (kk, ru) { return { kk: kk, ru: ru }; };
var DEF = {
  wedding: {
    names: { a: 'Нұрлан', b: 'Әсем' },
    pre: L2('Үйлену тойына шақыру', 'Приглашение на свадьбу'),
    title: L2('Құрметті ағайын-туыс, құда-жекжат, дос-жаран!', 'Дорогие родные и друзья!'),
    text: L2('Сіздерді балаларымыз Нұрлан мен Әсемнің шаңырақ көтеру тойына арналған салтанатты ақ дастарқанымыздың қадірлі қонағы болуға шақырамыз.', 'Приглашаем вас разделить с нами радость — свадебное торжество наших детей Нурлана и Асем. Будем счастливы видеть вас среди самых дорогих гостей.'),
    prog: [['17:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['18:00', L2('Салтанатты кіріс', 'Торжественный вход')], ['19:00', L2('Беташар', 'Беташар')], ['20:00', L2('Ақ дастарқан, той кеші', 'Праздничный ужин и вечер')]],
    hosts: L2('Той иелері: Серік — Гүлнар', 'Хозяева торжества: Серик и Гульнар'),
    fin: L2('Тойымыздың қадірлі қонағы болыңыз!', 'Будем рады видеть вас!')
  },
  uzatu: {
    names: { a: 'Аружан', b: '' },
    pre: L2('Қыз ұзату тойына шақыру', 'Приглашение на кыз узату'),
    title: L2('Құрметті ағайын-туыс, дос-жаран!', 'Дорогие родные и друзья!'),
    text: L2('Сіздерді аяулы қызымыз Аружанды ұзату тойына арналған салтанатты кешіміздің қадірлі қонағы болуға шақырамыз.', 'Приглашаем вас на торжество в честь проводов нашей любимой дочери Аружан. Разделите с нами этот трогательный вечер.'),
    prog: [['17:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['18:00', L2('Той кеші', 'Начало вечера')], ['21:00', L2('Қыз шығару', 'Проводы невесты')]],
    hosts: L2('Той иелері: Бауыржан — Майра', 'Хозяева торжества: Бауыржан и Майра'),
    fin: L2('Келіңіздер, қуанышымызға ортақ болыңыздар!', 'Будем рады видеть вас!')
  },
  kudalyk: {
    names: { a: 'Ерлан', b: 'Дана' },
    pre: L2('Құдалыққа шақыру', 'Приглашение на кудалык'),
    title: L2('Құрметті құдалар!', 'Дорогие сваты!'),
    text: L2('Балаларымыз Ерлан мен Дананың бақытына арналған құдалық кешімізге шақырамыз. Екі әулеттің татулығы жарасқан жылы кеш болсын.', 'Приглашаем вас на кудалык в честь наших детей Ерлана и Даны. Пусть этот вечер станет началом крепкой дружбы двух семей.'),
    prog: [['18:00', L2('Құдаларды қарсы алу', 'Встреча сватов')], ['19:00', L2('Ақ дастарқан', 'Праздничный ужин')]],
    hosts: L2('Той иелері: Асқар — Сәуле', 'Хозяева: Аскар и Сауле'),
    fin: L2('Құрметпен күтеміз!', 'С уважением ждём вас!')
  },
  merey: {
    names: { a: 'Қайрат Сәрсенұлы', b: '' }, age: 60,
    pre: L2('Мерейтойға шақыру', 'Приглашение на юбилей'),
    title: L2('Құрметті ағайын-туыс, дос-жаран, әріптестер!', 'Дорогие родные, друзья и коллеги!'),
    text: L2('Әкеміз Қайрат Сәрсенұлының 60 жасқа толу мерейтойына арналған салтанатты ақ дастарқанымызға шақырамыз.', 'Приглашаем вас на праздничный вечер в честь 60-летнего юбилея нашего отца Кайрата Сарсеновича.'),
    prog: [['18:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['19:00', L2('Ақ дастарқан', 'Праздничный ужин')], ['20:30', L2('Тілектер мен ән-күй', 'Поздравления и музыка')]],
    hosts: L2('Той иелері: балалары мен немерелері', 'Хозяева: дети и внуки'),
    fin: L2('Қуанышымызға ортақ болыңыз!', 'Разделите с нами радость!')
  },
  tugan: {
    names: { a: 'Айлин', b: '' }, age: 7,
    pre: L2('Туған күнге шақыру', 'Приглашение на день рождения'),
    title: L2('Қымбатты достар!', 'Дорогие друзья!'),
    text: L2('Айлиннің туған күніне арналған көңілді мерекеге шақырамыз. Ойын, торт және көп қуаныш болады!', 'Приглашаем на весёлый праздник в честь дня рождения Айлин. Будут игры, торт и много радости!'),
    prog: [['15:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['15:30', L2('Ойын-сауық', 'Игры и аниматоры')], ['17:00', L2('Торт', 'Торт')]],
    hosts: L2('Ата-анасы: Тимур — Жанар', 'Родители: Тимур и Жанар'),
    fin: L2('Сізді күтеміз!', 'Ждём вас!')
  },
  tusau: {
    names: { a: 'Алихан', b: '' }, age: 1,
    pre: L2('Тұсаукесер тойына шақыру', 'Приглашение на тусаукесер'),
    title: L2('Құрметті ағайын-туыс, дос-жаран!', 'Дорогие родные и друзья!'),
    text: L2('Ұлымыз Алиханның алғашқы қадамына арналған тұсаукесер тойына шақырамыз. Жолы ашық, қадамы құтты болсын!', 'Приглашаем на тусаукесер — праздник первых шагов нашего сына Алихана. Пусть его путь будет светлым!'),
    prog: [['17:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['18:00', L2('Тұсаукесер рәсімі', 'Обряд тусаукесер')], ['18:30', L2('Ақ дастарқан', 'Праздничный ужин')]],
    hosts: L2('Ата-анасы: Дәурен — Айгүл', 'Родители: Даурен и Айгуль'),
    fin: L2('Қуанышымызға ортақ болыңыз!', 'Разделите с нами радость!')
  },
  besik: {
    names: { a: 'Сафия', b: '' },
    pre: L2('Бесік тойына шақыру', 'Приглашение на бесик той'),
    title: L2('Құрметті ағайын-туыс!', 'Дорогие родные!'),
    text: L2('Қызымыз Сафияны бесікке салу тойына шақырамыз. Бесігі берік, ғұмыры ұзақ болсын!', 'Приглашаем на бесик той нашей дочери Сафии. Пусть её колыбель будет крепкой, а жизнь — долгой и счастливой!'),
    prog: [['17:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['17:30', L2('Бесікке салу рәсімі', 'Обряд бесик той')], ['18:00', L2('Ақ дастарқан', 'Праздничный ужин')]],
    hosts: L2('Ата-анасы: Нұржан — Әлия', 'Родители: Нуржан и Алия'),
    fin: L2('Сізді күтеміз!', 'Ждём вас!')
  },
  sundet: {
    names: { a: 'Нұрислам', b: '' }, age: 5,
    pre: L2('Сүндет тойына шақыру', 'Приглашение на сундет той'),
    title: L2('Құрметті ағайын-туыс, құда-жекжат!', 'Дорогие родные и друзья!'),
    text: L2('Ұлымыз Нұрисламның сүндет тойына арналған ақ дастарқанымызға шақырамыз. Азамат болып ер жетсін!', 'Приглашаем на сундет той нашего сына Нурислама. Пусть растёт настоящим джигитом!'),
    prog: [['17:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['18:00', L2('Атқа мінгізу', 'Посадка на коня')], ['18:30', L2('Ақ дастарқан', 'Праздничный ужин')]],
    hosts: L2('Ата-анасы: Ғалым — Мадина', 'Родители: Галым и Мадина'),
    fin: L2('Қадірлі қонағымыз болыңыз!', 'Будем рады видеть вас!')
  },
  as: {
    names: { a: 'Мұхтар Әбдіұлы', b: '' },
    pre: L2('Асқа шақыру', 'Приглашение на ас'),
    title: L2('Құрметті ағайын-туыс, дос-жаран!', 'Дорогие родные и близкие!'),
    text: L2('Марқұм әкеміз Мұхтар Әбдіұлының жылдық асына шақырамыз. Құран бағыштап, марқұмды бірге еске алайық.', 'Приглашаем вас на годовой ас в память о нашем отце Мухтаре Абдиевиче. Давайте вместе почтим его память.'),
    prog: [['12:00', L2('Қонақтарды қарсы алу', 'Встреча гостей')], ['13:00', L2('Құран оқу', 'Чтение Корана')], ['13:30', L2('Ас беру', 'Поминальный обед')]],
    hosts: L2('Ас иелері: балалары', 'Организаторы: дети'),
    fin: L2('Алла марқұмның жанын жәннатта етсін.', 'Светлая память.')
  },
  korp: {
    names: { a: 'Жыл кеші', b: '' },
    pre: L2('Корпоративке шақыру', 'Приглашение на корпоратив'),
    title: L2('Құрметті әріптестер!', 'Дорогие коллеги!'),
    text: L2('Жылды бірге қорытындылап, жетістіктерімізді атап өтейік. Көңілді кеш, сыйлықтар мен тосын сыйлар күтіп тұр!', 'Давайте вместе подведём итоги года и отметим наши успехи. Впереди яркий вечер, награды и сюрпризы!'),
    prog: [['19:00', L2('Жиналу', 'Сбор гостей')], ['19:30', L2('Марапаттау', 'Награждение')], ['20:30', L2('Кеш, би', 'Вечеринка')]],
    hosts: L2('Ұйымдастырушы: компания ұжымы', 'Организатор: команда компании'),
    fin: L2('Кездескенше!', 'До встречи!')
  }
};

/* a ready invitation for a design and category */
function newDoc(designId, cat) {
  var ds = design(designId); cat = cat || ds.cats[0];
  var D = DEF[cat] || DEF.wedding, calm = !!ds.calm || cat === 'as';
  var dt = new Date(); dt.setDate(dt.getDate() + 60); dt.setDate(dt.getDate() + ((6 - dt.getDay() + 7) % 7));   // a Saturday ~2 months ahead
  var blocks = [
    { t: 'cover', pre: clone(D.pre) },
    { t: 'invite', title: clone(D.title), text: clone(D.text) },
    { t: 'cal' },
    { t: 'count', title: L2('Тойға дейін қалды', 'До торжества осталось') },
    { t: 'prog', title: L2('Той бағдарламасы', 'Программа'), items: D.prog.map(function (p) { return { time: p[0], text: clone(p[1]) }; }) },
    { t: 'venue', title: L2('Мекенжай', 'Место проведения'), place: L2('«Алтын Орда» мейрамханасы', 'Ресторан «Алтын Орда»'), addr: L2('Алматы қ., Абай даңғылы, 10', 'г. Алматы, пр. Абая, 10'), map: '' },
    { t: 'dress', title: L2('Дресс-код', 'Дресс-код'), text: L2('Кешке ашық, жайлы киім түстерін таңдаңыз.', 'Будем рады, если вы поддержите цвета нашего вечера.'), colors: ['#E9DCC6', '#C9A66B', '#7E8B6E', '#2B2420'], hidden: cat !== 'wedding' && cat !== 'uzatu' && cat !== 'korp' },
    { t: 'gal', title: L2('Біздің сәттер', 'Наши моменты'), hidden: true },
    { t: 'hosts', title: L2('Той иелері', 'Хозяева торжества'), text: clone(D.hosts) },
    { t: 'gift', title: L2('Тілек', 'Пожелание'), text: L2('Ең үлкен сыйлық — сіздің келуіңіз.', 'Лучший подарок — ваше присутствие.'), hidden: true },
    { t: 'rsvp', title: L2('Келетініңізді растаңыз', 'Подтвердите присутствие'), text: L2('Жауабыңызды той күніне дейін бір апта бұрын беріңізші.', 'Пожалуйста, ответьте за неделю до праздника.') },
    { t: 'wish', title: L2('Тілек қалдыру', 'Оставить пожелание'), text: L2('Жылы лебізіңізді жазып қалдырыңыз.', 'Напишите тёплые слова.') },
    { t: 'fin', text: clone(D.fin) }
  ];
  if (calm) { blocks = blocks.filter(function (b) { return ['count', 'dress', 'gift', 'wish'].indexOf(b.t) < 0; }); }
  if (cat === 'as') blocks.forEach(function (b) { if (b.t === 'rsvp') b.title = L2('Келетініңізді хабарлаңыз', 'Сообщите, придёте ли вы'); });
  return {
    v: 2, id: uid(10), design: ds.id, cat: cat, pal: ds.pal, langs: [LANG === 'ru' ? 'ru' : 'kk'],
    names: clone(D.names), age: D.age || 0, date: ymd(dt), time: (D.prog[0] || ['18:00'])[0],
    env: { on: cat !== 'as', text: L2('Сізге шақыру келді', 'Вам приглашение') },
    auto: false, music: calm ? '' : (cat === 'tugan' || cat === 'tusau' || cat === 'besik' ? pickTrack('kids') : pickTrack('toy')),
    photos: { cover: ds.ph ? 'i/' + ds.ph + '.jpg' : (ds.cv === 'photo' || ds.cv === 'split' || ds.cv === 'arch' ? 'i/ph0.jpg' : ''), g: [] },
    blocks: blocks, created: Date.now(), status: 'draft'
  };
}
function pickTrack(m) { for (var i = 0; i < TRX.length; i++) if (TRX[i].m === m) return String(i); return '0'; }
