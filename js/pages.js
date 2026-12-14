/* toigakel 2.0 — site pages */
'use strict';
var WA_FMT = function (w) { return '+' + w.replace(/^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5'); };
function lglC() { return 'WhatsApp: <a href="https://wa.me/' + SITE.wa + '" target="_blank" rel="noopener">' + WA_FMT(SITE.wa) + '</a> · ' + T('Алматы', 'Алматы'); }
var LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true" class="lg"><circle cx="16" cy="16" r="15" class="lg-c"/><path d="M16 23c0-7-4-11-8-11 0 5 3 9 8 11zm0 0c0-7 4-11 8-11 0 5-3 9-8 11z" class="lg-l"/><circle cx="16" cy="9" r="2.2" class="lg-l"/></svg>';

function shell(inner, opt) {
  opt = opt || {};
  return '<header class="hd"><a class="brand" href="#/" aria-label="toigakel">' + LOGO + '<span>toigakel</span></a>' +
    '<nav class="hn"><a href="#/" data-nav="home">' + T('Дизайны', 'Дизайндар') + '</a><a href="#/prices">' + T('Цены', 'Бағалар') + '</a><a href="#/my" data-nav="my">' + T('Мои приглашения', 'Менің шақыруларым') + '</a></nav>' +
    '<div class="hr"><button class="lng" onclick="setLang(LANG===\'ru\'?\'kk\':\'ru\')" aria-label="' + T('Сменить язык', 'Тілді ауыстыру') + '">' + (LANG === 'ru' ? 'ҚАЗ' : 'РУС') + '</button>' + accBtn() +
    '<button class="ib menu" onclick="menuOpen()" aria-label="' + T('Меню', 'Мәзір') + '">' + IC.menu + '</button></div></header>' +
    '<main class="mn ' + (opt.cls || '') + '">' + inner + '</main>' + (opt.nofoot ? '' : footer()) + (opt.nobar ? '' : fxBar());
}
function footer() {
  return '<footer class="ft"><div class="ftg"><div><a class="brand" href="#/">' + LOGO + '<span>toigakel</span></a><p class="mut">' + T('Онлайн-приглашения на той. Сделано в Казахстане.', 'Тойға онлайн-шақыру. Қазақстанда жасалған.') + '</p>' +
    '<a class="btn o s" href="https://wa.me/' + SITE.wa + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a></div>' +
    '<div class="ftl"><a href="#/about">' + T('О нас', 'Біз туралы') + '</a><a href="#/faq">' + T('Вопросы и ответы', 'Сұрақ-жауап') + '</a><a href="#/contacts">' + T('Контакты', 'Байланыс') + '</a><a href="#/my">' + T('Мои приглашения', 'Менің шақыруларым') + '</a></div>' +
    '<div class="ftl"><a href="#/offer">' + T('Публичная оферта', 'Жария оферта') + '</a><a href="#/privacy">' + T('Конфиденциальность', 'Құпиялылық') + '</a><a href="#/refund">' + T('Возврат денег', 'Ақшаны қайтару') + '</a><a href="#/music">' + T('Лицензии музыки', 'Музыка лицензиялары') + '</a></div></div>' +
    '<p class="mut sm">© ' + new Date().getFullYear() + ' toigakel · ' + T('Шрифты Google Fonts (OFL), музыка Wikimedia Commons', 'Қаріптер Google Fonts (OFL), әуендер Wikimedia Commons') + '</p></footer>';
}
function menuOpen() { fxMenu(); }
var KEEP_Y = null;
function mount(html, opt) { $('app').innerHTML = shell(html, opt); if (KEEP_Y === null) window.scrollTo(0, 0); }
function price(dsOrDoc) { var ds = dsOrDoc.design ? design(dsOrDoc.design) : dsOrDoc; return SITE.price[ds.tier] || SITE.price.std; }

/* ---------- home / catalog ---------- */
var HOME = { cat: '', kind: 'site', tier: '' };
function cardThumb(ds, cat) {
  var d = newDoc(ds.id, cat); d.langs = [LANG === 'ru' ? 'ru' : 'kk'];
  return '<div class="thumb"><div class="tsc">' + invHTML(d, { mode: 'thumb', lang: d.langs[0] }) + '</div></div>';
}
function gridHTML() {
  var list = designsFor(HOME.cat);
  if (HOME.tier) list = list.filter(function (ds) { return (ds.tier === 'vip' ? 'vip' : 'std') === HOME.tier; });
  else if (!HOME.cat) list = list.slice().sort(function (a, b) { return (b.tier === 'vip') - (a.tier === 'vip'); });
  if (!list.length) return '<p class="mut g-empty">' + (HOME.tier === 'vip' ? T('В этой категории пока нет VIP-дизайнов.', 'Бұл санатта әзірге VIP дизайн жоқ.') : T('В этой категории пока нет стандартных дизайнов.', 'Бұл санатта әзірге стандарт дизайн жоқ.')) + '</p>';
  return list.map(function (ds) {
    var cat = HOME.cat && ds.cats.indexOf(HOME.cat) > -1 ? HOME.cat : ds.cats[0];
    return '<article class="card dc">' +
      '<a class="dc-p" href="#/d/' + ds.id + '/' + cat + '" aria-label="' + T('Посмотреть', 'Көру') + ' ' + esc(tx(ds.n, LANG)) + '">' + cardThumb(ds, cat) +
      (ds.tier === 'vip' ? '<span class="vip">VIP</span>' : '') + (HOME.kind === 'video' ? '<span class="vid">' + IC.video + '</span>' : '') + '<span class="dc-eye">' + IC.eye + '</span></a>' +
      '<div class="dc-b"><div><b>' + esc(tx(ds.n, LANG)) + '</b>' + (HOME.cat ? '' : '<small>' + esc(catName(cat, LANG)) + '</small>') + '</div><span class="pr">' + money(price(ds)) + '</span></div>' +
      '<div class="dc-a"><a class="btn s" href="#/new/' + ds.id + '/' + cat + (HOME.kind === 'video' ? '/video' : '') + '">' + T('Выбрать', 'Таңдау') + '</a></div></article>';
  }).join('');
}
/* soft category change: chip glides, grid fades out, new cards come in one by one */
var CAT_T = 0;
function kindNote() {
  return HOME.kind === 'video' ? T('Короткое видео с музыкой для WhatsApp и Instagram. Входит в цену.', 'WhatsApp пен Instagram-ға әуенді қысқа видео. Бағасына кіреді.') : '';
}
/* switch site / video in place: the pill glides, the note and the cards cross-fade */
var KIND_T = 0;
function kindPick(b) {
  var k = b.getAttribute('data-k'), n = document.querySelector('.kind-n');
  if (k === HOME.kind) return;
  HOME.kind = k;
  qa('.kind button').forEach(function (x) { x.classList.toggle('on', x === b); });
  gridSwap(0);
  if (!n) return;
  clearTimeout(KIND_T);
  if (window.FX_RM) { n.innerHTML = kindNote(); return; }
  n.classList.add('tx-out');
  KIND_T = setTimeout(function () { n.innerHTML = kindNote(); n.classList.remove('tx-out'); }, 220);
}
function gridSwap(dir) {
  var g = $('grid'); if (!g) return;
  clearTimeout(CAT_T);
  if (window.FX_RM) { g.innerHTML = gridHTML(); return; }
  var c = dir > 0 ? 'g-l' : dir < 0 ? 'g-r' : 'g-u';
  g.classList.remove('g-in', 'g-l', 'g-r', 'g-u'); g.classList.add('g-out', c);
  CAT_T = setTimeout(function () {
    g.innerHTML = gridHTML();
    g.classList.remove('g-out'); void g.offsetWidth; g.classList.add('g-in');
    CAT_T = setTimeout(function () { g.classList.remove('g-in', 'g-l', 'g-r', 'g-u'); }, 900);
  }, 230);
}
function tierHTML() {
  var b = function (k, t) { return '<button data-t="' + k + '" class="' + (HOME.tier === k ? 'on' : '') + '">' + t + '</button>'; };
  return '<div class="seg tier">' + b('', T('Все', 'Барлығы')) + b('std', T('Стандарт', 'Стандарт') + '<span class="tp">' + money(SITE.price.std) + '</span>') + b('vip', 'VIP<span class="tp">' + money(SITE.price.vip) + '</span>') + '</div>';
}
/* from the price cards: open the catalog already filtered */
function toCat(t) {
  HOME.tier = t; var c = $('cat');
  if (!c) { go('#/cat'); return; }
  qa('.tier button').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-t') === t); });
  if (window.fxScan) fxScan();
  gridSwap(0); c.scrollIntoView({ behavior: 'smooth' });
}
function tierPick(b) {
  var k = b.getAttribute('data-t');
  if (k === HOME.tier) return;
  HOME.tier = k;
  qa('.tier button').forEach(function (x) { x.classList.toggle('on', x === b); });
  gridSwap(0);
}
/* the switch and categories stick right under the header */
function cbarTop() {
  var h = document.querySelector('.hd');
  if (h) document.documentElement.style.setProperty('--hdh', h.offsetHeight + 'px');
}
window.addEventListener('resize', cbarTop);
function catPick(b, dir) {
  var c = b.getAttribute('data-c'), g = $('grid');
  if (c === (HOME.cat || '') && !dir) return;
  if (!dir) { var bs = qa('.chips button'), i0 = -1, i1 = -1; for (var i = 0; i < bs.length; i++) { if (bs[i].classList.contains('on')) i0 = i; if (bs[i] === b) i1 = i; } dir = i1 >= i0 ? 1 : -1; }
  HOME.cat = c;
  qa('.chips button').forEach(function (x) { x.classList.toggle('on', x === b); });
  if (!g) return;
  gridSwap(dir > 0 ? 1 : -1);
}
/* swipe the design grid left or right to change category */
function catSwipe() {
  var g = $('grid'); if (!g) return;
  var x0 = 0, y0 = 0, t0 = 0, on = false;
  g.addEventListener('touchstart', function (e) { if (e.touches.length !== 1) { on = false; return; } on = true; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
  g.addEventListener('touchend', function (e) {
    if (!on) return; on = false;
    var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.6 || Date.now() - t0 > 700) return;
    var bs = qa('.chips button'), i = 0;
    for (var k = 0; k < bs.length; k++) if (bs[k].classList.contains('on')) i = k;
    var j = i + (dx < 0 ? 1 : -1);
    if (j < 0 || j >= bs.length) return;
    catPick(bs[j], dx < 0 ? 1 : -1);
  }, { passive: true });
}
VIEWS.home = function () {
  var hero = newDoc('gulshoq', 'wedding'); hero.langs = [LANG === 'ru' ? 'ru' : 'kk'];
  var h = '<section class="hero"><div class="hero-t">' +
    '<h1>' + T('Онлайн-приглашение на той — сайт-приглашение за 5 минут', 'Тойға онлайн шақырту — сайт шақыртуды 5 минутта жасаңыз') + '</h1>' +
    '<p class="lead">' + T('Выберите дизайн, поменяйте текст прямо на телефоне и отправьте ссылку в WhatsApp. Ответы гостей приходят сразу.', 'Дизайнды таңдаңыз, мәтінді телефонда өзгертіңіз де, сілтемені WhatsApp-қа жіберіңіз. Қонақтардың жауабы бірден келеді.') + '</p>' +
    '<div class="row2 hero-a"><a class="btn" href="#cat" onclick="document.getElementById(\'cat\').scrollIntoView({behavior:\'smooth\'});return false">' + T('Выбрать дизайн', 'Дизайн таңдау') + '</a><a class="btn o" href="#/d/gulshoq/wedding">' + IC.eye + T('Пример', 'Үлгі') + '</a></div>' +
    '<ul class="ticks"><li>' + IC.check + T('от ', '') + money(SITE.price.std) + T('', '-ден бастап') + '</li><li>' + IC.check + T('Kaspi', 'Kaspi') + '</li><li>' + IC.check + T('Казахский и русский', 'Қазақша және орысша') + '</li></ul></div>' +
    '<a class="phone" href="#/d/gulshoq/wedding" aria-label="' + T('Открыть пример', 'Үлгіні ашу') + '"><div class="phone-s"><div class="tsc">' + invHTML(hero, { mode: 'thumb', lang: hero.langs[0] }) + '</div></div></a></section>' +
    '<section class="cat" id="cat"><div class="cbar"><div class="seg kind"><button data-k="site" class="' + (HOME.kind === 'site' ? 'on' : '') + '">' + IC.site + T('Сайт-приглашение', 'Сайт-шақыру') + '</button><button data-k="video" class="' + (HOME.kind === 'video' ? 'on' : '') + '">' + IC.video + T('Видео-приглашение', 'Видео-шақыру') + '</button></div>' +
    '<div class="chips" role="tablist"><button data-c="" class="' + (HOME.cat ? '' : 'on') + '">' + T('Все', 'Барлығы') + '</button>' + CATS.map(function (c) { return '<button data-c="' + c.id + '" class="' + (HOME.cat === c.id ? 'on' : '') + '">' + esc(c[LANG === 'ru' ? 'ru' : 'kk']) + '</button>'; }).join('') + '</div></div>' +
    '<p class="mut kind-n">' + kindNote() + '</p>' + tierHTML() +
    '<div class="grid" id="grid">' + gridHTML() + '</div></section>' +
    howHTML() + featHTML() + pricesHTML() +
    '<section class="sec2"><h2>' + T('Частые вопросы', 'Жиі қойылатын сұрақтар') + '</h2>' + FAQS().slice(1, 5).map(faqItem).join('') + '<a class="btn o" href="#/faq">' + T('Все вопросы', 'Барлық сұрақ') + '</a></section>' + seoHTML();
  mount(h, { cls: 'home' });
  qa('.chips button').forEach(function (b) { b.onclick = function () { catPick(b); }; });
  catSwipe();
  qa('.kind button').forEach(function (b) { b.onclick = function () { kindPick(b); }; });
  qa('.tier button').forEach(function (b) { b.onclick = function () { tierPick(b); }; });
  cbarTop();
  if (!DB.lang && !(DB.seen & 2)) langAsk();
};
/* plain text and real links for people who come from Google search */
function seoHTML() {
  var kk = [['Онлайн шақырту', '/onlain-shakyrtu/'], ['Той шақыру', '/toi-shakyru/'], ['Үйлену тойға шақырту', '/shakyrtu/uylenu-toi/'], ['Қыз ұзатуға шақырту', '/shakyrtu/kyz-uzatu/'], ['Құдалыққа шақырту', '/shakyrtu/kudalyk/'], ['Мерейтойға шақырту', '/shakyrtu/merey-toi/'], ['Тұсау кесерге шақырту', '/shakyrtu/tusau-keser/'], ['Сүндет тойға шақырту', '/shakyrtu/sundet-toi/'], ['Бесік тойға шақырту', '/shakyrtu/besik-toi/'], ['Туған күнге шақырту', '/shakyrtu/tugan-kun/']];
  var ru = [['Онлайн-приглашение', '/priglashenie/onlain/'], ['Электронное приглашение', '/priglashenie/elektronnoe/'], ['Пригласительное на той', '/priglashenie/na-toi/'], ['Приглашение на свадьбу', '/priglashenie/svadba/'], ['Приглашение на кыз узату', '/priglashenie/kyz-uzatu/'], ['Онлайн-приглашение на той', '/priglashenie/']];
  var li = function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; };
  return '<section class="sec2 seo"><h2>' + T('Сайт-приглашение и электронное приглашение на той', 'Сайт шақырту және тойға онлайн шақыру') + '</h2>' +
    '<p class="mut">' + T('toigakel помогает сделать онлайн-приглашение на свадьбу, кыз узату, кудалык, юбилей, тусаукесер и сундет той. Это электронное пригласительное в виде сайта: гость открывает ссылку в WhatsApp, видит конверт, слышит музыку и отвечает, придёт ли он.',
      'toigakel арқылы үйлену тойға, қыз ұзатуға, құдалыққа, мерейтойға, тұсаукесер мен сүндет тойға онлайн шақырту жасайсыз. Бұл сайт түріндегі электронды шақыру: қонақ сілтемені WhatsApp-та ашады, конвертті көреді, әуенді естиді және келетінін жазады.') + '</p>' +
    '<div class="seol">' + (LANG === 'ru' ? ru.concat(kk) : kk.concat(ru)).map(li).join('') + '</div></section>';
}
function langAsk() {
  DB.seen |= 2; save();
  var b = sheet('<p class="lead">Тілді таңдаңыз · Выберите язык</p><div class="row2"><button class="btn" data-l="kk">Қазақша</button><button class="btn o" data-l="ru">Русский</button></div>', { title: 'toigakel' });
  b.onclick = function (e) { var x = e.target.closest('[data-l]'); if (!x) return; closeSheet(true); setLang(x.getAttribute('data-l')); };
}
function howHTML() {
  var s = [[T('Выберите дизайн', 'Дизайн таңдаңыз'), T('Более 30 дизайнов для свадьбы, кыз узату, юбилея, тусаукесера и других праздников.', 'Үйлену тойы, қыз ұзату, мерейтой, тұсаукесер және басқа тойларға арналған 30-дан астам дизайн.')],
    [T('Измените под себя', 'Өзіңізге қарай өзгертіңіз'), T('Нажмите на текст или фото прямо в приглашении. Можно менять цвета, шрифт, музыку и разделы.', 'Шақырудағы мәтінді немесе фотоны басыңыз. Түсін, қарпін, әуенін және бөлімдерін өзгертуге болады.')],
    [T('Оплатите и отправьте', 'Төлеп, жіберіңіз'), T('Оплата через Kaspi. Ссылку отправляете в WhatsApp, а ответы гостей видите в своём кабинете.', 'Kaspi арқылы төлейсіз. Сілтемені WhatsApp-қа жібересіз, қонақтардың жауабын кабинетіңізден көресіз.')]];
  return '<section class="sec2" id="how"><h2>' + T('Как это работает', 'Қалай жұмыс істейді') + '</h2><ol class="steps">' + s.map(function (x, i) { return '<li><span>' + (i + 1) + '</span><div><b>' + x[0] + '</b><p class="mut">' + x[1] + '</p></div></li>'; }).join('') + '</ol></section>';
}
function featHTML() {
  var f = [[IC.mail, T('Конверт и музыка', 'Конверт пен әуен'), T('Гость открывает конверт — и начинает играть музыка.', 'Қонақ конвертті ашады — әуен ойнай бастайды.')],
    [IC.users, T('Ответы гостей', 'Қонақтардың жауабы'), T('Кто придёт, сколько человек, пожелания — всё в одном месте, можно скачать список.', 'Кім келеді, неше адам, тілектер — бәрі бір жерде, тізімді жүктеп алуға болады.')],
    [IC.heart, T('Ссылка с именем', 'Аты жазылған сілтеме'), T('Каждому гостю своя ссылка: «Құрметті Айдос!».', 'Әр қонаққа жеке сілтеме: «Құрметті Айдос!».')],
    [IC.globe, T('Два языка', 'Екі тіл'), T('Казахский и русский в одном приглашении, гость сам переключает.', 'Бір шақыруда қазақша мен орысша, қонақ өзі ауыстырады.')],
    [IC.video, T('Видео-приглашение', 'Видео-шақыру'), T('Короткое видео 9:16 из вашего приглашения — для статуса и сторис.', 'Шақыруыңыздан 9:16 қысқа видео — статус пен сторисқа.')],
    [IC.edit, T('Правки бесплатно', 'Өзгерту тегін'), T('Время, адрес или текст можно менять до самого тоя.', 'Уақытын, мекенжайын, мәтінін тойға дейін өзгерте аласыз.')]];
  return '<section class="sec2"><h2>' + T('Что внутри', 'Ішінде не бар') + '</h2><div class="feats">' + f.map(function (x) { return '<div class="feat">' + x[0] + '<b>' + x[1] + '</b><p class="mut">' + x[2] + '</p></div>'; }).join('') + '</div></section>';
}
function pricesHTML() {
  var row = function (t, p, items, btn, hl) {
    return '<div class="price' + (hl ? ' hl' : '') + '"><b>' + t + '</b><div class="pval">' + p + '</div><ul>' + items.map(function (i) { return '<li>' + IC.check + i + '</li>'; }).join('') + '</ul>' + btn + '</div>';
  };
  var common = [T('Все разделы, конверт и музыка', 'Барлық бөлім, конверт пен әуен'), T('Ответы гостей и пожелания', 'Қонақ жауаптары мен тілектер'), T('Видео-приглашение', 'Видео-шақыру')];
  return '<section class="sec2" id="prices"><h2>' + T('Цены', 'Бағалар') + '</h2><p class="mut">' + T('Оплата один раз. Гостей без ограничений.', 'Төлем бір рет. Қонақ саны шексіз.') + '</p><div class="prices">' +
    row(T('Стандарт', 'Стандарт'), money(SITE.price.std), common, '<a class="btn o" href="#/cat" onclick="toCat(\'std\');return false">' + T('Выбрать дизайн', 'Дизайн таңдау') + '</a>') +
    row('VIP', money(SITE.price.vip), [T('Премиум-дизайны с фото и анимацией', 'Фотосы мен анимациясы бар премиум дизайндар'), T('Всё, что есть в Стандарте', 'Стандарттағының бәрі')], '<a class="btn" href="#/cat" onclick="toCat(\'vip\');return false">' + T('Смотреть VIP', 'VIP көру') + '</a>', true) +
    row(T('Сделайте за меня', 'Бізге тапсырыңыз'), money(SITE.price.pro), [T('Дизайнер соберёт приглашение по вашим данным', 'Дизайнер мәліметіңіз бойынша шақыруды өзі жасайды'), T('Правки в WhatsApp', 'Түзетулер WhatsApp арқылы'), T('Готово в течение дня', 'Бір күнде дайын')],
      '<a class="btn o" target="_blank" rel="noopener" href="' + waLink(T('Здравствуйте! Хочу заказать приглашение «Сделайте за меня».', 'Сәлеметсіз бе! «Бізге тапсырыңыз» шақыруын тапсырыс бергім келеді.'), SITE.wa) + '">' + IC.wa + T('Написать', 'Жазу') + '</a>') + '</div></section>';
}
VIEWS.prices = function () { mount(pricesHTML()); };
/* #/cat or #/cat/<category>: catalog scrolled into view */
VIEWS.cat = function (c) {
  HOME.cat = CATS.some(function (x) { return x.id === c; }) ? c : '';
  VIEWS.home();
  setTimeout(function () { var el = $('cat'); if (el) el.scrollIntoView(); }, 30);
};

/* ---------- design preview (demo) ---------- */
var DEMO_G = ['i/ph0.jpg', 'i/ph4.jpg', 'i/ph1.jpg', 'i/ph5.jpg', 'i/ph2.jpg', 'i/ph3.jpg'];
function demoDoc(ds, cat) {
  var doc = newDoc(ds.id, cat), me = LANG === 'ru' ? 'ru' : 'kk';
  doc.langs = [me, me === 'ru' ? 'kk' : 'ru'];
  /* VIP sells photos: show the cover and a few gallery pictures in wedding-type demos */
  if (ds.tier === 'vip' && ['wedding', 'uzatu', 'kudalyk'].indexOf(cat) > -1) {
    if (!doc.photos.cover) doc.photos.cover = 'i/ph3.jpg';
    doc.photos.g = DEMO_G.filter(function (x) { return x !== doc.photos.cover; }).slice(0, 4);
    doc.blocks.forEach(function (b) { if (b.t === 'gal') b.hidden = false; });
  }
  return doc;
}
function demoList(cat) { return DESIGNS.filter(function (x) { return x.cats.indexOf(cat) > -1; }); }
/* the demo page and its envelope move together when the client swipes */
/* while the envelope is closed it covers the page, so only the envelope moves */
function demoEnv() { return document.querySelector('body > .env:not(.open)'); }
function demoEls() { var pv = $('pv'), env = demoEnv(), c = env && env.querySelector('.env-card'); return c ? [c] : pv ? [pv] : []; }
function demoSet(els, x, op, tr) {
  els.forEach(function (el) {
    el.style.webkitTransition = el.style.transition = tr || 'none';
    el.style.webkitTransform = el.style.transform = x ? 'translate3d(' + x + 'px,0,0)' : '';
    el.style.opacity = op == null ? '' : op;
  });
}
function demoGo(step) {
  if (DEMO.busy) return;
  var p = (CUR.arg || '').split('/'), ds = design(p[0]), cat = p[1] || ds.cats[0], list = demoList(cat), i = 0;
  list.forEach(function (x, j) { if (x.id === ds.id) i = j; });
  var n = list[(i + step + list.length) % list.length];
  if (!n || n.id === ds.id) return;
  var hash = '#/d/' + n.id + '/' + cat, w = window.innerWidth || 375, dir = step > 0 ? 1 : -1;
  if (RT_RM || !history.replaceState) { location.replace(hash); return; }
  DEMO.busy = true; DEMO.lang = INV.lang; DEMO.noEnv = !document.querySelector('body > .env');
  /* old design slides away and fades */
  demoSet(demoEls(), -dir * w * 0.5, 0, 'transform .34s cubic-bezier(.4,0,.2,1), opacity .3s ease');
  setTimeout(function () {
    var oe = demoEnv(), obg = oe ? getComputedStyle(oe).backgroundColor : '';
    history.replaceState(history.state, '', hash);
    CUR = parseRoute();
    VIEWS.d(CUR.arg);
    /* the envelope's background blends from the old colour to the new one */
    var ne = demoEnv();
    if (ne && obg) {
      ne.style.backgroundColor = obg; void ne.offsetWidth;
      ne.style.webkitTransition = ne.style.transition = 'background-color .55s ease, opacity .8s ease, visibility .8s';
      ne.style.backgroundColor = '';
    }
    /* new design comes in from the other side, softly */
    var els = demoEls();
    demoSet(els, dir * w * 0.3, 0);
    void document.body.offsetWidth;
    demoSet(els, 0, 1, 'transform .55s cubic-bezier(.16,1,.3,1), opacity .45s ease');
    setTimeout(function () { demoSet(demoEls(), 0, null); DEMO.busy = false; }, 600);
  }, 300);
}
VIEWS.d = function (arg) {
  var p = arg.split('/'), ds = design(p[0]), cat = p[1] || ds.cats[0];
  var doc = demoDoc(ds, cat), list = demoList(cat), pos = 0;
  list.forEach(function (x, j) { if (x.id === ds.id) pos = j; });
  var vip = ds.tier === 'vip';
  var inside = vip ? T('Фото, анимация, конверт, музыка, видео', 'Фото, анимация, конверт, әуен, видео') : T('Конверт, музыка, ответы гостей, видео', 'Конверт, әуен, қонақ жауабы, видео');
  $('app').innerHTML = '<div class="pv" id="pv"></div>' +
    (list.length > 1 ? '<button class="pvnav l" onclick="demoGo(-1)" aria-label="' + T('Предыдущий дизайн', 'Алдыңғы дизайн') + '">' + IC.back + '</button>' +
      '<button class="pvnav r" onclick="demoGo(1)" aria-label="' + T('Следующий дизайн', 'Келесі дизайн') + '">' + IC.back + '</button>' : '') +
    '<div class="pvbar"><button class="ib" onclick="history.length>1?history.back():go(\'#/\')" aria-label="' + T('Назад', 'Артқа') + '">' + IC.back + '</button>' +
    '<div class="grow"><b>' + esc(tx(ds.n, LANG)) + (list.length > 1 ? ' <i class="pvn">' + (pos + 1) + '/' + list.length + '</i>' : '') + '</b>' +
    '<small>' + money(price(ds)) + (vip ? ' · VIP' : '') + '</small><small class="pvin">' + esc(inside) + '</small></div>' +
    '<button class="ib pvv" onclick="demoVideo()" aria-label="' + T('Посмотреть видео', 'Видеосын көру') + '">' + IC.video + '<span>' + T('Видео', 'Видео') + '</span></button>' +
    '<a class="btn" href="#/new/' + ds.id + '/' + cat + '">' + T('Выбрать', 'Таңдау') + '</a></div>';
  window.scrollTo(0, 0);
  DEMO.doc = doc;
  /* the space behind the sliding page takes the design's own colour, so nothing flashes */
  try { document.body.style.backgroundColor = getPal(doc).bg; } catch (e) {}
  var keep = DEMO.lang && doc.langs.indexOf(DEMO.lang) > -1 ? DEMO.lang : '', noEnv = !!DEMO.noEnv; DEMO.lang = ''; DEMO.noEnv = false;
  /* once the client has opened one envelope, the next designs open straight away */
  mountInvite($('pv'), doc, { mode: 'view', lang: keep || undefined, noEnv: noEnv });
};
var DEMO = { doc: null, x: 0, y: 0, ok: false, busy: false, lock: '', dx: 0, t: 0, lang: '', noEnv: false };
/* swipe: the page follows the finger, and on release moves on to the next design or springs back */
document.addEventListener('touchstart', function (e) {
  DEMO.ok = false; DEMO.lock = '';
  if (DEMO.busy || document.body.getAttribute('data-view') !== 'd' || !e.touches || e.touches.length !== 1 || $('vdemo')) return;
  var t = e.target; if (t && t.closest && t.closest('.gal,.pvbar,.ltog,.pvnav,input,textarea,.sheet')) return;
  DEMO.ok = true; DEMO.x = e.touches[0].clientX; DEMO.y = e.touches[0].clientY; DEMO.t = Date.now(); DEMO.dx = 0;
}, { passive: true });
document.addEventListener('touchmove', function (e) {
  if (!DEMO.ok || !e.touches) return;
  var dx = e.touches[0].clientX - DEMO.x, dy = e.touches[0].clientY - DEMO.y;
  if (!DEMO.lock) {
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
    DEMO.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (DEMO.lock === 'y') { DEMO.ok = false; return; }
  }
  e.preventDefault();
  var w = window.innerWidth || 375;
  DEMO.dx = dx;
  demoSet(demoEls(), dx * 0.85, 1 - Math.min(0.45, Math.abs(dx) / w * 0.7));
}, { passive: false });
function demoEnd() {
  if (!DEMO.ok) return; DEMO.ok = false;
  if (DEMO.lock !== 'x') return;
  var dx = DEMO.dx, v = Math.abs(dx) / Math.max(1, Date.now() - DEMO.t), w = window.innerWidth || 375;
  if (Math.abs(dx) > w * 0.22 || (Math.abs(dx) > 40 && v > 0.45)) demoGo(dx < 0 ? 1 : -1);
  else demoSet(demoEls(), 0, 1, 'transform .45s cubic-bezier(.16,1,.3,1), opacity .35s ease');
}
document.addEventListener('touchend', demoEnd, { passive: true });
document.addEventListener('touchcancel', demoEnd, { passive: true });
/* the 15 second video of this demo, played in a window over the page */
function demoVideo() {
  var d = DEMO.doc; if (!d || $('vdemo')) return;
  var lang = (INV.lang || d.langs[0]);
  var w = document.createElement('div'); w.id = 'vdemo'; w.className = 'vdemo';
  w.innerHTML = '<div class="vd-in"><canvas id="vc" width="' + VW + '" height="' + VH + '"></canvas>' +
    '<p>' + T('Такое видео вы сделаете из своего приглашения для статуса WhatsApp и сторис.', 'Шақыруыңыздан WhatsApp статусы мен сторисқа осындай видео жасайсыз.') + '</p></div>' +
    '<button class="ib vd-x" aria-label="' + T('Закрыть', 'Жабу') + '">' + IC.x + '</button>';
  document.body.appendChild(w);
  void w.offsetWidth; w.classList.add('on');
  var close = function () { cancelAnimationFrame(VID.raf); w.classList.remove('on'); setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 350); };
  w.querySelector('.vd-x').onclick = close;
  w.onclick = function (e) { if (e.target === w) close(); };
  VID.img = null;
  var fonts = (d.fonts || design(d.design).f).map(function (k) { return FONTS[k].split(',')[0].replace(/'/g, ''); });
  var ready = Promise.resolve();
  try { if (document.fonts && document.fonts.load) ready = Promise.all(fonts.map(function (f) { return document.fonts.load('40px "' + f + '"', d.names.a + 'әіңғүұқөһ'); })).catch(function () {}); } catch (e) {}
  var src = d.photos.cover;
  var img = new Promise(function (ok) { if (!src) return ok(); var im = new Image(); im.onload = function () { VID.img = im; ok(); }; im.onerror = function () { ok(); }; im.src = src; });
  Promise.all([ready, img]).then(function () { if ($('vdemo')) vLoop(d, lang); });
}
window.addEventListener('hashchange', function () { if (!/^#\/d\//.test(location.hash)) document.body.style.backgroundColor = ''; var w = $('vdemo'); if (w) { cancelAnimationFrame(VID.raf); w.parentNode.removeChild(w); } });
/* making an invitation needs the client's Google account first, so every order belongs to its owner */
function needSignIn(back) {
  sheet('<div class="acs">' + LOGO + '<b class="acs-n">' + T('Сначала войдите', 'Алдымен кіріңіз') + '</b><p class="mut">' + T('Приглашение сохранится в вашем Google-аккаунте. Так вы увидите свои заказы с любого телефона, и их не увидит никто другой.', 'Шақыру сіздің Google аккаунтыңызда сақталады. Сонда тапсырыстарыңызды кез келген телефоннан көресіз, ал басқа ешкім көрмейді.') + '</p>' +
    '<button class="btn gbtn wide" id="nsG">' + GIC + T('Войти через Google', 'Google арқылы кіру') + '</button></div>', { title: T('Вход', 'Кіру') });
  var g = $('nsG'); if (g) g.onclick = function () { g.disabled = true; login(back); };
}
document.addEventListener('click', function (e) {
  if (!LIVE || AUTH || !e.target.closest) return;
  var a = e.target.closest('a[href^="#/new/"]'); if (!a) return;
  e.preventDefault(); needSignIn(a.getAttribute('href'));
}, true);
VIEWS.new = function (arg) {
  if (LIVE && !AUTH) {   // opened by address: ask to sign in, then come back here
    mount('<div class="msg">' + LOGO + '<h2>' + T('Сначала войдите', 'Алдымен кіріңіз') + '</h2><p class="mut">' + T('Приглашение сохранится в вашем Google-аккаунте.', 'Шақыру сіздің Google аккаунтыңызда сақталады.') + '</p><button class="btn gbtn" onclick="login(\'#/new/' + esc(arg).replace(/'/g, '') + '\')">' + GIC + T('Войти через Google', 'Google арқылы кіру') + '</button></div>');
    return;
  }
  var p = arg.split('/'), cat = p[1] || design(p[0]).cats[0], d = null;
  /* reuse an untouched draft of the same design (a second tap or Back must not make a copy) */
  for (var i = 0; i < DB.drafts.length; i++) {
    var x = DB.drafts[i];
    if (x.design === p[0] && x.cat === cat && !x.updated && !x.cid && !x.paidAt && (x.own || '') === myId()) { d = x; DB.drafts.splice(i, 1); break; }
  }
  if (!d) { d = newDoc(p[0], cat); if (myId()) d.own = myId(); }
  DB.drafts.unshift(d); save(true);
  location.replace('#/' + (p[2] === 'video' ? 'video/' : 'edit/') + d.id);
};
/* own draft preview, exactly as guests will see it */
VIEWS.see = function (id) {
  var d = draft(id); if (!d) { go('#/my'); return; }
  $('app').innerHTML = '<div class="pv" id="pv"></div><div class="pvbar"><button class="ib" onclick="go(\'#/edit/' + id + '\')" aria-label="' + T('Назад', 'Артқа') + '">' + IC.back + '</button>' +
    '<div class="grow"><b>' + T('Так увидят гости', 'Қонақтар осылай көреді') + '</b><small>' + T('Попробуйте конверт и ответ', 'Конверт пен жауапты байқап көріңіз') + '</small></div>' +
    (d.cid ? '<a class="btn" href="#/done/' + id + '">' + T('Ссылка', 'Сілтеме') + '</a>' : '<a class="btn" href="#/pay/' + id + '">' + T('Опубликовать', 'Жариялау') + '</a>') + '</div>';
  window.scrollTo(0, 0);
  mountInvite($('pv'), d, { mode: 'view', guest: CUR.guest || '' });
};

/* ---------- guest view from the cloud ---------- */
VIEWS.i = async function (id, r) {
  $('app').innerHTML = '<div class="pv load" id="pv"><div class="spin"></div></div>';
  var p = null;
  try { p = await rpc('get_invite', { p_id: id }); } catch (e) { p = null; }
  if (p && p.expired) { $('app').innerHTML = msgPage(T('Срок приглашения закончился', 'Шақырудың мерзімі аяқталды'), T('Ссылка больше не работает. Спросите у хозяев новую.', 'Сілтеме енді жұмыс істемейді. Той иелерінен жаңасын сұраңыз.')); return; }
  if (!p || !p.tpl) { $('app').innerHTML = msgPage(T('Приглашение не найдено', 'Шақыру табылмады'), T('Ссылка неверная или ещё не оплачена. Попросите хозяев отправить её ещё раз.', 'Сілтеме қате немесе әлі төленбеген. Той иелерінен қайта жіберуін сұраңыз.')); return; }
  if (p.tpl !== 'v2') { location.replace('/v1.html#i-' + p.id + (r.guest ? '&g=' + encodeURIComponent(r.guest) : '')); return; }
  var doc = p.data; doc.cid = p.id;
  document.title = (doc.names.a + (doc.names.b ? ' & ' + doc.names.b : '')) + ' · toigakel';
  try { rpc('log_view', { p_id: p.id, p_visitor: vid(), p_tag: (r.guest || '').slice(0, 60) }).catch(function () {}); } catch (e) {}
  var lang = doc.langs.indexOf(LANG) > -1 && DB.lang ? LANG : doc.langs[0];
  mountInvite($('pv'), doc, { mode: 'view', guest: r.guest, cid: p.id, lang: lang });
  $('pv').classList.remove('load');
};
function msgPage(h, p) { return '<div class="msg">' + LOGO + '<h2>' + esc(h) + '</h2><p class="mut">' + esc(p) + '</p><a class="btn o" href="/">' + T('На главную', 'Басты бет') + '</a></div>'; }

/* ---------- my invitations ---------- */
var CL = { list: null, busy: false, err: '' };
function statusPill(d) {
  var tm = terms(d); if (tm && (d.status === 'paid' || d.status === 'check' || d.demoPaid) && Date.now() > tm.live) return '<span class="pill">' + T('Срок закончился', 'Мерзімі бітті') + '</span>';
  if (d.status === 'paid') return '<span class="pill ok">' + T('Опубликовано', 'Жарияланды') + '</span>';
  if (d.status === 'wait') return '<span class="pill">' + T('Оплата проверяется', 'Төлем тексерілуде') + '</span>';
  if (d.status === 'rejected') return '<span class="pill bad">' + T('Оплата не найдена', 'Төлем табылмады') + '</span>';
  if (d.status === 'check') return '<span class="pill ok">' + T('Работает · оплата проверяется', 'Жұмыс істейді · төлем тексерілуде') + '</span>';
  return '<span class="pill">' + T('Черновик', 'Жоба') + '</span>';
}
VIEWS.my = function () {
  var h = '<div class="pg"><h1>' + T('Мои приглашения', 'Менің шақыруларым') + '</h1>';
  if (LIVE && !AUTH) {   // signed out: nothing of anyone's is shown
    mount(h + '<div class="card empty lgo">' + LOGO + '<h3>' + T('Войдите, чтобы увидеть свои приглашения', 'Шақыруларыңызды көру үшін кіріңіз') + '</h3><p class="mut">' + T('Каждое приглашение хранится в вашем Google-аккаунте. Войдите, и вы увидите свои заказы с любого телефона.', 'Әр шақыру сіздің Google аккаунтыңызда сақталады. Кірсеңіз, тапсырыстарыңызды кез келген телефоннан көресіз.') + '</p>' +
      '<button class="btn gbtn wide" onclick="login(\'#/my\')">' + GIC + T('Войти через Google', 'Google арқылы кіру') + '</button></div></div>');
    return;
  }
  var ds = mine();
  if (!ds.length) h += '<div class="card empty">' + LOGO + '<h3>' + T('Пока нет приглашений', 'Әзірге шақыру жоқ') + '</h3><p class="mut">' + T('Выберите дизайн и соберите первое приглашение.', 'Дизайн таңдап, алғашқы шақыруды жасаңыз.') + '</p><a class="btn" href="#/">' + T('Выбрать дизайн', 'Дизайн таңдау') + '</a></div>';
  h += '<div class="mylist">' + ds.map(function (d) {
    var x = design(d.design);
    return '<article class="card my"><a class="my-t" href="#/see/' + d.id + '"><div class="thumb"><div class="tsc">' + invHTML(d, { mode: 'thumb', lang: d.langs[0] }) + '</div></div></a>' +
      '<div class="my-b"><b>' + esc(d.names.a + (d.names.b ? ' & ' + d.names.b : '')) + '</b><small>' + esc(catName(d.cat, LANG)) + ' · ' + esc(fmtDate(d.date, LANG)) + '</small>' + statusPill(d) +
      '<div class="my-a">' + (d.cid ? '<a class="btn s" href="#/done/' + d.id + '">' + IC.share + T('Ссылка', 'Сілтеме') + '</a><a class="btn o s" href="#/guests/' + d.id + '">' + IC.users + T('Ответы', 'Жауаптар') + '</a>' :
        '<a class="btn s" href="#/pay/' + d.id + '">' + T('Опубликовать', 'Жариялау') + '</a>') +
      '<a class="btn o s" href="#/edit/' + d.id + '">' + IC.edit + T('Изменить', 'Өзгерту') + '</a><a class="btn o s" href="#/video/' + d.id + '">' + IC.video + T('Видео', 'Видео') + '</a>' +
      '<button class="btn o s danger" data-del="' + d.id + '">' + IC.trash + T('Удалить', 'Өшіру') + '</button></div></div></article>';
  }).join('') + '</div>';
  if (LIVE && AUTH) h += '<div id="cloudL"></div>';
  h += '</div>';
  mount(h);
  qa('[data-del]').forEach(function (b) {
    b.onclick = function () {
      var id = b.getAttribute('data-del'), d = draft(id); if (!d) return;
      var paid = d.demoPaid || /^(paid|check|wait)$/.test(d.status || '');
      if (!paid) { delInvite(d, b); return; }   // unpaid: delete at once
      confirmBox(T('Вы оплатили это приглашение. Точно удалить? Ссылка перестанет открываться у гостей, ответы гостей тоже удалятся. Это нельзя отменить.', 'Сіз бұл шақыру үшін төлем жасадыңыз. Шынымен өшіргіңіз келе ме? Сілтеме қонақтарда ашылмай қалады, қонақтардың жауаптары да өшеді. Мұны қайтару мүмкін емес.'), T('Да, удалить', 'Иә, өшіру'), function () { delInvite(d, b); });
    };
  });
  if (LIVE && AUTH) cloudList();
};
async function delInvite(d, b) {
  if (b) b.disabled = true;
  if (d.cid && LIVE) {
    if (!AUTH) { if (b) b.disabled = false; login('#/my'); return; }
    try { await rpc('delete_invite', { p_id: d.cid }); }
    catch (e) { if (b) b.disabled = false; toast(T('Не удалось удалить: ', 'Өшіру мүмкін болмады: ') + e.message); return; }
  }
  DB.drafts = DB.drafts.filter(function (x) { return x.id !== d.id; }); save(true);
  toast(T('Приглашение удалено', 'Шақыру өшірілді')); VIEWS.my();
}
async function cloudList() {
  var box = $('cloudL'); if (!box) return;
  try {
    if (!ME) await meLoad();
    var L = await api('/rest/v1/invites?select=id,tpl,title,status,data,price,created_at,paid_at,slug&order=created_at.desc');
    var me = myId(), have = {}, add = 0;
    DB.drafts.forEach(function (d) { if (d.cid && (d.own || '') === me) have[d.cid] = d; });
    (L || []).forEach(function (i) {
      var d = have[i.id];
      if (d) { d.slug = i.slug || d.slug; if (i.status && i.status !== d.status && i.status !== 'draft') d.status = i.status; return; }
      if (i.tpl === 'v2' && i.data && i.data.names) {   // made on another phone with this account: show it here too
        d = clone(i.data); d.cid = i.id; d.status = i.status; d.slug = i.slug; d.own = me; d.id = uid(10); d.csig = JSON.stringify(cloudData(d));
        DB.drafts.unshift(d); add = 1;
      }
    });
    save(true);
    if (add && CUR.name === 'my') { VIEWS.my(); return; }
    var other = (L || []).filter(function (i) { return i.tpl !== 'v2'; });
    if (!other.length) return;
    box.innerHTML = '<h2 class="h2s">' + T('Другие приглашения в аккаунте', 'Аккаунттағы басқа шақырулар') + '</h2><div class="list">' + other.map(function (i) {
      return '<div class="li"><span class="grow"><b>' + esc(i.title || '—') + '</b><small>' + esc(i.status || '') + (i.tpl !== 'v2' ? ' · ' + T('старая версия', 'ескі нұсқа') : '') + '</small></span>' +
        '<a class="btn s o" href="/v1.html#cabinet">' + T('Открыть', 'Ашу') + '</a></div>';
    }).join('') + '</div>';
  } catch (e) { box.innerHTML = '<p class="mut">' + esc(e.message) + '</p>'; }
}
var GIC = '<svg viewBox="0 0 48 48" aria-hidden="true" class="gic"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

/* ---------- payment ---------- */
var RC = null, PDFJS = null;
function pdfLib() {
  if (PDFJS) return PDFJS;
  PDFJS = new Promise(function (ok, no) {
    var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    s.onload = function () { try { pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; ok(pdfjsLib); } catch (e) { no(e); } };
    s.onerror = no; document.head.appendChild(s);
  });
  return PDFJS;
}
async function pdfText(dataUrl) {
  var lib = await pdfLib(), bin = atob(dataUrl.split(',')[1]), u = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  var doc = await lib.getDocument({ data: u }).promise, t = '';
  for (var p = 1; p <= Math.min(doc.numPages, 3); p++) { var c = await (await doc.getPage(p)).getTextContent(); t += c.items.map(function (x) { return x.str; }).join(' ') + '\n'; }
  return t.replace(/ /g, ' ');
}
function rcCheck(t, sum) {
  var r = { amount: null, payee: null, date: null, no: null }, m, re;
  var am = []; re = /(\d{1,3}(?:[  ]\d{3})*|\d+)(?:[.,]\d{2})?\s*(?:₸|тг|kzt)/gi; while ((m = re.exec(t))) am.push(+m[1].replace(/\D/g, ''));
  if (am.length) r.amount = am.indexOf(sum) > -1;
  var kzn = function (x) { return x.toLowerCase().replace(/[қәғңөұүһі]/g, function (c) { return { 'қ': 'к', 'ә': 'а', 'ғ': 'г', 'ң': 'н', 'ө': 'о', 'ұ': 'у', 'ү': 'у', 'һ': 'х', 'і': 'и' }[c]; }).replace(/[.\s ]+/g, ' '); };
  r.payee = kzn(t).indexOf(kzn(SITE.kaspi.owner).trim()) > -1 ? true : null;
  var ds = []; re = /(\d{2})\.(\d{2})\.(\d{4})/g; while ((m = re.exec(t))) ds.push(new Date(+m[3], +m[2] - 1, +m[1]).getTime());
  if (ds.length) { var now = Date.now(); r.date = ds.some(function (d) { return d <= now + 864e5 && now - d <= 3 * 864e5; }); }
  var nm = t.match(/(?:квитанц\S*|чек\S*|№)\D{0,25}(\d{6,})/i); if (nm) r.no = nm[1];
  return r;
}
function payProblems(d) {
  var p = [];
  if (!d.names.a.trim()) p.push(T('Не указано имя', 'Есім жазылмаған'));
  var dt = pd(d.date); if (!dt) p.push(T('Не указана дата', 'Күні көрсетілмеген')); else if (dt < new Date(new Date().setHours(0, 0, 0, 0))) p.push(T('Дата уже прошла', 'Күні өтіп кеткен'));
  return p;
}
/* purchase terms: edit for 30 days, link works 60 days but never ends before the day + 7 */
var TERM_EDIT = 30, TERM_LIVE = 60;
function dd(n) { var t = new Date(n); return p2(t.getDate()) + '.' + p2(t.getMonth() + 1) + '.' + t.getFullYear(); }
function terms(d) {
  if (!d.paidAt) return null;
  var day = 864e5, ev = pd(d.date), live = d.paidAt + TERM_LIVE * day;
  if (ev && ev.getTime() + 8 * day > live) live = ev.getTime() + 8 * day;
  return { edit: d.paidAt + TERM_EDIT * day, live: live };
}
function editClosed(d) { var t = terms(d); return !!(t && Date.now() > t.edit); }
function invNo(d) { return String(d.slug || d.cid || d.id).toUpperCase(); }
function payWa(d, sum) {
  var m = T('Здравствуйте! Оплатил(а) приглашение № ' + invNo(d) + ', ' + money(sum) + '. Отправляю чек.', 'Сәлеметсіз бе! № ' + invNo(d) + ' шақыруын төледім, ' + money(sum) + '. Чекті жіберемін.');
  return waLink(m, SITE.wa);
}
function payStep(n) {
  var w = $('psw'); if (!w) return;
  if (+w.getAttribute('data-s') >= n) return;
  w.setAttribute('data-s', n);
}
VIEWS.pay = function (id) {
  var d = draft(id); if (!d) { go('#/my'); return; }
  if ((d.cid || d.demoWait) && (d.status === 'paid' || d.status === 'check' || d.status === 'wait')) { location.replace('#/done/' + id); return; }
  var ds = design(d.design), sum = price(d), probs = payProblems(d), dt = pd(d.date);
  var h = '<div class="pg narrow"><a class="back" href="#/edit/' + id + '">' + IC.back + T('К редактору', 'Редакторға') + '</a><h1>' + T('Публикация', 'Жариялау') + '</h1>' +
    '<div class="psw" id="psw" data-s="1"><div class="psb"><span></span></div><ol><li><i>1</i>' + T('Оплата', 'Төлеу') + '</li><li><i>2</i>' + T('Чек', 'Чек') + '</li><li><i>3</i>' + T('Ссылка', 'Сілтеме') + '</li></ol></div>' +
    '<div class="card ord"><div class="thumb sm"><div class="tsc">' + invHTML(d, { mode: 'thumb', lang: d.langs[0] }) + '</div></div><div><b>' + esc(d.names.a + (d.names.b ? ' & ' + d.names.b : '')) + '</b><small>' + esc(tx(ds.n, LANG)) + (ds.tier === 'vip' ? ' · VIP' : '') + (dt ? ' · ' + dd(dt) : '') + '</small>' +
    '<p class="otk">' + IC.check + T('Ссылка, ответы гостей и видео', 'Сілтеме, қонақ жауабы, видео') + '</p></div></div>';
  if (probs.length) h += '<div class="card warn">' + probs.map(esc).join('<br>') + '<br><a href="#/edit/' + id + '">' + T('Исправить', 'Түзету') + '</a></div>';
  if (LIVE && !AUTH) {
    h += '<div class="card"><h3>' + T('Войдите', 'Кіріңіз') + '</h3><p class="mut">' + T('Ответы гостей придут в ваш аккаунт.', 'Қонақ жауаптары аккаунтыңызға келеді.') + '</p><button class="btn gbtn wide" onclick="login(\'#/pay/' + id + '\')">' + GIC + T('Войти через Google', 'Google арқылы кіру') + '</button></div>';
    mount(h + '</div>'); return;
  }
  h += '<div class="card kp"><h3 class="kh"><i>1</i>' + T('Оплатите в Kaspi', 'Kaspi-де төлеңіз') + '</h3>' +
    '<div class="kpa"><div class="kbig">' + money(sum) + '</div><button class="btn o s" onclick="copyText(\'' + sum + '\')">' + IC.copy + T('Копировать', 'Көшіру') + '</button></div>' +
    '<a class="btn kaspi wide" id="kpGo" href="' + esc(SITE.kaspi.qr) + '" target="_blank" rel="noopener">' + T('Оплатить через Kaspi', 'Kaspi арқылы төлеу') + '</a>' +
    '<div class="kqd"><div class="q">' + qrSvg(SITE.kaspi.qr) + '</div><p class="mut sm">' + T('С компьютера: отсканируйте камерой телефона.', 'Компьютерден: телефон камерасымен сканерлеңіз.') + '</p></div>' +
    '<p class="mut sm">' + T('Получатель', 'Алушы') + ': <b>' + esc(SITE.kaspi.owner) + '</b></p></div>' +
    '<div class="card kp"><h3 class="kh"><i>2</i>' + T('Отправьте чек', 'Чекті жіберіңіз') + '</h3>' +
    '<p class="mut sm">' + T('Чек — в истории Kaspi: откройте платёж.', 'Чек Kaspi тарихында: төлемді ашыңыз.') + '</p>' +
    '<button class="chk" id="chkL"><span class="ci">' + IC.up + '</span><span class="ct"><b>' + T('Выбрать чек', 'Чекті таңдау') + '</b><small>' + T('Фото, скриншот или PDF', 'Сурет, скриншот немесе PDF') + '</small></span></button>' +
    '<p class="err" id="kse"></p><button class="btn wide sbtn" id="chkB" disabled>' + T('Отправить и получить ссылку', 'Жіберіп, сілтеме алу') + '</button>' +
    '<a class="btn wa o wide wao" id="chkW" target="_blank" rel="noopener" href="' + esc(payWa(d, sum)) + '">' + IC.wa + T('Отправить чек в WhatsApp', 'Чекті WhatsApp-қа жіберу') + '</a>' +
    '<p class="mut xs">' + T('Оплачивая, вы принимаете', 'Төлеу арқылы сіз') + ' <a href="#/offer">' + T('оферту', 'офертаны') + '</a>' + T(' и ', ' және ') + '<a href="#/refund">' + T('условия возврата', 'қайтару шарттарын') + '</a>' + T('.', ' қабылдайсыз.') + '</p></div>' +
    '<p class="mut xs center">' + T('Изменять можно ' + TERM_EDIT + ' дней, ссылка работает ' + TERM_LIVE + ' дней после оплаты.', 'Төлегеннен кейін ' + TERM_EDIT + ' күн өзгертуге болады, сілтеме ' + TERM_LIVE + ' күн жұмыс істейді.') + '</p>';
  if (!LIVE) h += '<div class="card note sm">' + T('Предварительная версия: оплата не настоящая.', 'Алдын ала нұсқа: төлем нағыз емес.') + '<button class="btn o wide" id="demoPay">' + T('Посмотреть, что дальше', 'Әрі қарай не болатынын көру') + '</button></div>';
  mount(h + '</div>');
  RC = null;
  $('kpGo').onclick = function () { copyText(String(sum), T('Сумма скопирована', 'Сома көшірілді')); payStep(2); };
  $('chkW').onclick = function () { payStep(2); };
  $('chkL').onclick = function () {
    pickFile('image/*,application/pdf', function (f) {
      var e = $('kse'), v = $('chkL'), b = $('chkB'); e.textContent = ''; RC = null; b.disabled = true; b.classList.remove('ready');
      var ok = function () {
        v.classList.add('ok'); b.disabled = false; payStep(3);
        setTimeout(function () { b.classList.add('ready'); if (b.scrollIntoView) { try { b.scrollIntoView({ behavior: FX_RM ? 'auto' : 'smooth', block: 'center' }); } catch (x) { b.scrollIntoView(false); } } }, 60);
      };
      var isPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
      if (isPdf) {
        if (f.size > 1.5e6) { e.textContent = T('PDF больше 1,5 МБ. Загрузите скриншот чека.', 'PDF 1,5 МБ-тан үлкен. Чектің скриншотын жүктеңіз.'); return; }
        var rd = new FileReader(); rd.onload = function () { RC = { t: 'pdf', d: rd.result, n: f.name.slice(0, 60) }; v.innerHTML = '<span class="ci">' + IC.check + '</span><span class="ct"><b>PDF · ' + esc(f.name) + '</b><small>' + T('Нажмите, чтобы заменить', 'Ауыстыру үшін басыңыз') + '</small></span>'; ok(); }; rd.readAsDataURL(f); return;
      }
      readImage(f, 1400, function (u) { RC = { t: 'img', d: u, n: f.name.slice(0, 60) }; v.innerHTML = '<img src="' + u + '" alt=""><span class="ct"><b>' + T('Чек выбран', 'Чек таңдалды') + '</b><small>' + T('Нажмите, чтобы заменить', 'Ауыстыру үшін басыңыз') + '</small></span>'; ok(); });
    });
  };
  $('chkB').onclick = function () { payDone(d, sum); };
  if ($('demoPay')) $('demoPay').onclick = function () { demoWait(d, sum); };
};
async function payDone(d, sum) {
  var e = $('kse'), b = $('chkB');
  if (!RC) { e.textContent = T('Загрузите чек', 'Чекті жүктеңіз'); return; }
  if (!LIVE) { demoWait(d, sum); return; }
  b.disabled = true; e.textContent = T('Проверяем чек…', 'Чекті тексеріп жатырмыз…');
  var fail = function (m) { e.textContent = m; b.disabled = false; };
  var r = null;
  if (RC.t === 'pdf') {
    try { r = rcCheck(await pdfText(RC.d), sum); } catch (x) { r = null; }
    if (r) {
      if (r.amount === false) return fail(T('Сумма в чеке не совпадает с суммой заказа.', 'Чектегі сома тапсырыс сомасымен сәйкес емес.') + ' ' + money(sum));
      if (r.payee === false) return fail(T('Чек не на этого получателя.', 'Чек басқа алушыға жасалған.'));
      if (r.date === false) return fail(T('Этот чек старый. Загрузите чек сегодняшнего перевода.', 'Бұл чек ескі. Бүгінгі аударымның чегін жүктеңіз.'));
      if (r.no) { try { if (await rpc('rc_used', { p_no: r.no })) return fail(T('Этот чек уже использован.', 'Бұл чек бұрын қолданылған.')); } catch (x) {} }
    }
  }
  var auto = !!(r && r.amount && r.payee && r.date && r.no);
  try {
    e.textContent = T('Сохраняем приглашение…', 'Шақыруды сақтап жатырмыз…');
    await cloudSave(d);
    await rpc('send_check', { p_id: d.cid, p_pay: { m: 'qr', sender: 'Kaspi', chk: true, at: Date.now(), sum: sum, rc: { t: RC.t, d: RC.d, n: RC.n, no: r && r.no || null, auto: auto ? 1 : 0 } }, p_price: sum });
    d.status = 'wait'; d.price = sum; save(true);
    tgPing(d.cid);
    go('#/done/' + d.id);
  } catch (x) { fail(T('Не получилось отправить. Проверьте интернет и попробуйте ещё раз. Ошибка: ', 'Жіберілмеді. Интернетті тексеріп, қайта көріңіз. Қате: ') + x.message); }
}
function cloudData(d) {
  var c = clone(d); delete c.status; delete c.cid; delete c.slug; delete c.own; delete c.csig; delete c.demoPaid; delete c.demoWait; delete c.waitAt;
  if (/^data:/.test(c.photos.cover || '') && c.photos.cover.length > 900000) c.photos.cover = '';
  c.photos.g = (c.photos.g || []).filter(function (p) { return !/^data:/.test(p) || p.length < 500000; }).slice(0, 8);
  return c;
}
async function cloudSave(d) {
  if (!CLOUD()) return null;
  var body = { tpl: 'v2', data: cloudData(d), title: d.names.a + (d.names.b ? ' & ' + d.names.b : '') };
  if (d.cid) await api('/rest/v1/invites?id=eq.' + d.cid, { method: 'PATCH', body: body, headers: { Prefer: 'return=minimal' } });
  else { var r = await api('/rest/v1/invites?select=id', { method: 'POST', body: body, headers: { Prefer: 'return=representation' } }); d.cid = r[0].id; save(true); }
  d.csig = JSON.stringify(cloudData(d)); return d.cid;
}
setInterval(function () { if (!CLOUD()) return; mine().forEach(function (d) { if (d.cid && d.csig !== JSON.stringify(cloudData(d))) cloudSave(d).catch(function () {}); }); }, 4000);

/* ---------- done: the link ---------- */
function linkOf(d, g) {
  if (!d.cid) return location.origin + location.pathname + '#/see/' + d.id + (g ? '#g=' + encodeURIComponent(g) : '');
  return d.slug ? location.origin + '/' + d.slug + (g ? '#g=' + encodeURIComponent(g) : '') : location.origin + '/#i-' + d.cid + (g ? '&g=' + encodeURIComponent(g) : '');
}
/* waiting for the owner to confirm the payment in Telegram */
function tgPing(cid) { try { fetch(SB.u + '/functions/v1/tg', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB.k }, body: JSON.stringify({ check: cid }) }).catch(function () {}); } catch (e) {} }
function demoWait(d, sum) { d.demoWait = true; d.status = 'wait'; d.price = sum; d.waitAt = Date.now(); save(true); go('#/done/' + d.id); }
var WAITT = null;
function waitView(d) {
  clearTimeout(WAITT);
  var no = d.status === 'rejected';
  var h = '<div class="pg narrow"><div class="wt' + (no ? ' no' : '') + '"><div class="wt-i">' + (no ? IC.x : '<span class="wt-sp"></span>') + '</div>' +
    '<h1>' + (no ? T('Оплата не найдена', 'Төлем табылмады') : T('Проверяем оплату', 'Төлемді тексеріп жатырмыз')) + '</h1>' +
    '<p>' + (no ? T('Если вы оплатили, напишите нам и приложите чек.', 'Төлеген болсаңыз, бізге жазып, чекті жіберіңіз.') : T('Ссылка откроется здесь сама, как только оплату подтвердят. Страницу можно закрыть.', 'Төлем расталған соң сілтеме осында өзі ашылады. Бетті жаба беруге болады.')) + '</p>' +
    '<div class="pok-r"><div><span>' + T('Сумма', 'Сома') + '</span><b>' + money(d.price || price(d)) + '</b></div><div><span>' + T('Приглашение', 'Шақыру') + '</span><b>' + esc(invNo(d)) + '</b></div></div>' +
    '<a class="btn wa wide" target="_blank" rel="noopener" href="' + esc(payWa(d, d.price || price(d))) + '">' + IC.wa + T('Написать в WhatsApp', 'WhatsApp-қа жазу') + '</a>' +
    (no ? '<a class="btn o wide" href="#/pay/' + d.id + '" onclick="DB.drafts.forEach(function(x){if(x.id===\'' + d.id + '\'){x.status=\'draft\';}});save(true)">' + T('Загрузить чек ещё раз', 'Чекті қайта жүктеу') + '</a>' : '') + '</div>' +
    (d.demoWait && !no ? '<div class="card note sm">' + T('Предварительная версия: через 6 секунд оплата «подтвердится», как после кнопки в Telegram.', 'Алдын ала нұсқа: 6 секундтан кейін Telegram-дағы батырма басылғандай төлем «расталады».') + '</div>' : '') + '</div>';
  mount(h);
  if (no) return;
  var id = d.id;
  var done = function () { d.status = 'paid'; d.paidAt = Date.now(); if (d.demoWait) d.demoPaid = true; save(true); if (CUR.name === 'done' && CUR.arg === id) { toast(T('Оплата подтверждена', 'Төлем расталды')); VIEWS.done(id); } };
  if (d.demoWait) { WAITT = setTimeout(done, 6000); return; }
  var poll = function () {
    if (CUR.name !== 'done' || CUR.arg !== id) return;
    api('/rest/v1/invites?select=status,paid_at&id=eq.' + d.cid).then(function (r) {
      var st = r && r[0] && r[0].status;
      if (st === 'paid') { d.paidAt = r[0].paid_at ? Date.parse(r[0].paid_at) : Date.now(); done(); return; }
      if (st === 'rejected') { d.status = 'rejected'; save(true); waitView(d); return; }
      WAITT = setTimeout(poll, 6000);
    }).catch(function () { WAITT = setTimeout(poll, 10000); });
  };
  WAITT = setTimeout(poll, 4000);
}
VIEWS.done = function (id) {
  var d = draft(id); if (!d) { go('#/my'); return; }
  if (!d.cid && !d.demoPaid && !d.demoWait) { location.replace('#/pay/' + id); return; }
  if (d.status === 'wait' || d.status === 'rejected') { waitView(d); return; }
  var url = linkOf(d), msg = invText(d);
  var h = '<div class="pg narrow">' + payOkHTML(d) +
    (d.cid ? '' : '<div class="card note">' + T('Предварительная версия: эта ссылка открывается только на вашем телефоне.', 'Алдын ала нұсқа: бұл сілтеме тек сіздің телефоныңызда ашылады.') + '</div>') +
    '<div class="card lcard" id="lnkc"><div class="lnk" id="lnk">' + esc(url.replace(/^https?:\/\//, '')) + '</div><div class="row3">' +
    '<button class="btn" onclick="copyText(\'' + esc(url) + '\')">' + IC.copy + T('Копировать', 'Көшіру') + '</button>' +
    '<a class="btn wa" target="_blank" rel="noopener" href="' + esc(waLink(msg + '\n' + url)) + '">' + IC.wa + 'WhatsApp</a>' +
    '<a class="btn o" target="_blank" rel="noopener" href="' + esc(tgLink(url, msg)) + '">' + IC.tg + 'Telegram</a></div>' +
    '<a class="btn o wide" href="' + esc(url) + '" target="_blank" rel="noopener">' + IC.eye + T('Открыть как гость', 'Қонақ ретінде ашу') + '</a></div>' +
    '<div class="card"><h3>' + T('Ссылка с именем гостя', 'Қонақтың аты жазылған сілтеме') + '</h3><p class="mut">' + T('Приглашение откроется с обращением: «Құрметті Айдос!»', 'Шақыру «Құрметті Айдос!» деп ашылады') + '</p>' +
    '<div class="row2"><input id="gName" maxlength="50" placeholder="' + T('Имя гостя', 'Қонақтың аты') + '"><button class="btn o" id="gGo">' + IC.wa + T('Отправить', 'Жіберу') + '</button></div><button class="lk" id="gCp">' + T('Скопировать ссылку', 'Сілтемені көшіру') + '</button></div>' +
    (d.cid && LIVE ? '<div class="card"><h3>' + T('Своя короткая ссылка', 'Өз қысқа сілтемеңіз') + '</h3><div class="row2"><span class="pre">' + esc(location.host) + '/</span><input id="slv" maxlength="40" value="' + esc(d.slug || slugify(d.names.a + (d.names.b ? '-' + d.names.b : ''))) + '" autocapitalize="none"><button class="btn o" id="slOk">' + T('Сохранить', 'Сақтау') + '</button></div><p class="err" id="slm"></p></div>' : '') +
    '<div class="card qrc"><div class="q">' + qrSvg(url) + '</div><div><h3>' + T('QR-код', 'QR-код') + '</h3><p class="mut">' + T('Для печатных открыток и табличек на столы.', 'Баспа ашықхаттарға және үстелдегі тақтайшаларға.') + '</p></div></div>' +
    '<div class="tiles"><a href="#/guests/' + id + '">' + IC.users + T('Ответы гостей', 'Қонақтар жауабы') + '</a><a href="#/edit/' + id + '">' + IC.edit + T('Изменить', 'Өзгерту') + '</a><a href="#/video/' + id + '">' + IC.video + T('Видео', 'Видео') + '</a><a href="#/my">' + IC.layers + T('Все приглашения', 'Барлық шақыру') + '</a></div>' +
    '<p class="mut sm center">' + T('Изменения в приглашении сразу видны по той же ссылке.', 'Шақырудағы өзгерістер сол сілтемеде бірден көрінеді.') + '</p></div>';
  mount(h);
  var gl = function () { var n = $('gName').value.trim(); if (!n) { toast(T('Напишите имя', 'Атын жазыңыз')); return ''; } return linkOf(d, n); };
  $('gGo').onclick = function () { var u = gl(); if (u) window.open(waLink(msg + '\n' + u), '_blank'); };
  $('gCp').onclick = function () { var u = gl(); if (u) copyText(u); };
  if ($('slOk')) $('slOk').onclick = function () { slugSave(d); };
  $('poDone').onclick = function () { var c = $('lnkc'); if (c) c.scrollIntoView({ behavior: FX_RM ? 'auto' : 'smooth', block: 'center' }); c.classList.remove('hl'); void c.offsetWidth; c.classList.add('hl'); };
};
function p2(n) { return (n < 10 ? '0' : '') + n; }
function payOkHTML(d) {
  var t = new Date(d.paidAt || Date.now()), num = String(d.slug || d.cid || d.id).toUpperCase();
  var when = p2(t.getDate()) + '.' + p2(t.getMonth() + 1) + '.' + t.getFullYear() + ', ' + p2(t.getHours()) + ':' + p2(t.getMinutes());
  var chk = d.status === 'check';
  var tm = terms(d.paidAt ? d : { paidAt: Date.now(), date: d.date });
  var title = d.cid ? (chk ? T('Чек отправлен', 'Чек жіберілді') : T('Оплата прошла', 'Төлем өтті')) : T('Приглашение готово', 'Шақыру дайын');
  var sub = chk ? T('Ссылка уже работает. Мы проверим оплату в течение дня.', 'Сілтеме қазір жұмыс істейді. Төлемді бір күн ішінде тексереміз.') : T('Осталось отправить ссылку гостям.', 'Енді сілтемені қонақтарға жіберсеңіз болды.');
  return '<div class="pok"><div class="pok-c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg></div>' +
    '<h1>' + title + '</h1><p>' + sub + '</p>' +
    '<div class="pok-r"><div><span>' + T('Сумма', 'Сома') + '</span><b>' + money(d.price || price(d)) + '</b></div>' +
    '<div><span>' + T('Дизайн', 'Дизайн') + '</span><b>' + esc(tx(design(d.design).n, LANG)) + '</b></div>' +
    '<div><span>' + T('Дата', 'Күні') + '</span><b>' + when + '</b></div>' +
    (tm ? '<div><span>' + T('Изменять можно до', 'Өзгертуге болады') + '</span><b>' + dd(tm.edit) + T('', ' дейін') + '</b></div><div><span>' + T('Ссылка работает до', 'Сілтеме жұмыс істейді') + '</span><b>' + dd(tm.live) + T('', ' дейін') + '</b></div>' : '') + '</div>' +
    '<div class="pok-n"><span>' + T('Приглашение', 'Шақыру') + ' <b>' + esc(num) + '</b></span><button class="pok-cp" onclick="copyText(\'' + esc(num) + '\')">' + T('Копировать', 'Көшіру') + '</button></div>' +
    '<button class="pok-d" id="poDone">' + T('Готово, к ссылке', 'Дайын, сілтемеге өту') + '</button>' +
    '<p class="pok-a">' + IC.check + (chk ? T('Ссылка работает, оплата на проверке', 'Сілтеме жұмыс істейді, төлем тексерілуде') : T('Приглашение активно', 'Шақыру белсенді')) + '</p></div>';
}
function invText(d) {
  var l = d.langs[0], pre = tx((d.blocks[0] || {}).pre, l);
  return pre + ': ' + d.names.a + (d.names.b ? ' & ' + d.names.b : '') + ' · ' + fmtDate(d.date, l);
}
var TL = { 'а': 'a', 'ә': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ғ': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'қ': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'ң': 'n', 'о': 'o', 'ө': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ұ': 'u', 'ү': 'u', 'ф': 'f', 'х': 'h', 'һ': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sh', 'ъ': '', 'ы': 'y', 'і': 'i', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya' };
function slugify(s) { return String(s || '').toLowerCase().split('').map(function (c) { return TL[c] !== undefined ? TL[c] : c; }).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, ''); }
async function slugSave(d) {
  var v = slugify($('slv').value), m = $('slm');
  if (!/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(v)) { m.textContent = T('Нужно от 3 до 40 знаков: латинские буквы, цифры, дефис.', '3-тен 40 таңбаға дейін керек: латын әріптері, сандар, сызықша.'); return; }
  try {
    var r = await api('/rest/v1/invites?id=eq.' + d.cid + '&select=id,slug', { method: 'PATCH', body: { slug: v }, headers: { Prefer: 'return=representation' } });
    if (!r || !r[0] || r[0].slug !== v) { m.textContent = T('Эту ссылку уже нельзя изменить.', 'Бұл сілтемені енді өзгертуге болмайды.'); return; }
    d.slug = v; save(true); VIEWS.done(d.id); toast(T('Ссылка сохранена', 'Сілтеме сақталды'));
  } catch (e) { m.textContent = /23505|duplicate|409/i.test(e.message) ? T('Такая ссылка уже занята', 'Бұл сілтеме бос емес') : e.message; }
}

/* ---------- guests' answers ---------- */
VIEWS.guests = async function (id) {
  var d = draft(id); if (!d) { go('#/my'); return; }
  var head = '<div class="pg"><a class="back" href="#/my">' + IC.back + T('Мои приглашения', 'Менің шақыруларым') + '</a><h1>' + T('Ответы гостей', 'Қонақтар жауабы') + '</h1><p class="mut">' + esc(d.names.a + (d.names.b ? ' & ' + d.names.b : '')) + ' · ' + esc(fmtDate(d.date, LANG)) + '</p>';
  if (!d.cid || !LIVE) { mount(head + '<div class="card note">' + T('Ответы появятся здесь после публикации приглашения.', 'Жауаптар шақыру жарияланғаннан кейін осында шығады.') + '</div>' + guestsHTML(demoRows(), {}) + '</div>'); return; }
  if (!AUTH) { mount(head + '<div class="card"><button class="btn gbtn wide" onclick="login(\'#/guests/' + id + '\')">' + GIC + T('Войти через Google', 'Google арқылы кіру') + '</button></div></div>'); return; }
  mount(head + '<div class="spin"></div></div>');
  try {
    var rows = await api('/rest/v1/rsvps?select=id,name,answer,answer_text,guests,guest_tag,created_at&invite_id=eq.' + d.cid + '&order=created_at.desc');
    var st = {}; try { (await rpc('my_stats') || []).forEach(function (s) { if (s.invite_id === d.cid) st = s; }); } catch (e) {}
    mount(head + guestsHTML(rows || [], st, d) + '</div>');
    var c = $('csv'); if (c) c.onclick = function () { csvDownload(rows || [], d); };
  } catch (e) {
    var net = /load failed|failed to fetch|network/i.test(e.message || '');
    mount(head + '<div class="card warn">' + (net ? T('Не удалось загрузить ответы. Проверьте интернет и попробуйте ещё раз.', 'Жауаптарды жүктеу мүмкін болмады. Интернетті тексеріп, қайта көріңіз.') : esc(e.message)) +
      '<button class="btn o s" id="gRe">' + T('Повторить', 'Қайта көру') + '</button></div></div>');
    var g = $('gRe'); if (g) g.onclick = function () { VIEWS.guests(id); };
  }
};
function demoRows() {
  var n = Date.now();
  return [{ name: 'Айдос Серікұлы', answer: 'yes', answer_text: 'Жұбайыммен келемін', guests: 2, created_at: new Date(n - 3600e3).toISOString() },
    { name: 'Мәдина', answer: 'yes', answer_text: 'Иә, келемін', guests: 1, created_at: new Date(n - 7200e3).toISOString() },
    { name: 'Ержан', answer: 'no', answer_text: 'Өкінішке орай, келе алмаймын', guests: 0, created_at: new Date(n - 9e6).toISOString() },
    { name: 'Гүлнар апай', answer: 'yes', answer_text: 'Бақытты болыңдар! Шаңырақтарың берік болсын!', guests: 0, guest_tag: 'wish', created_at: new Date(n - 9e6).toISOString() }];
}
function guestsHTML(rows, st) {
  var ans = rows.filter(function (r) { return r.guest_tag !== 'wish'; }), wish = rows.filter(function (r) { return r.guest_tag === 'wish'; });
  var yes = ans.filter(function (r) { return r.answer === 'yes'; }), no = ans.filter(function (r) { return r.answer === 'no'; });
  var ppl = yes.reduce(function (s, r) { return s + (+r.guests || 1); }, 0);
  var views = st.views || st.view_count || st.opens || '';
  var tm = function (r) { var x = new Date(r.created_at); return isNaN(x) ? '' : x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0') + ' ' + String(x.getHours()).padStart(2, '0') + ':' + String(x.getMinutes()).padStart(2, '0'); };
  return '<div class="stats"><div><b>' + ppl + '</b><small>' + T('человек придут', 'адам келеді') + '</small></div><div><b>' + no.length + '</b><small>' + T('не смогут', 'келе алмайды') + '</small></div>' +
    '<div><b>' + (views !== '' ? views : ans.length) + '</b><small>' + (views !== '' ? T('открыли ссылку', 'сілтемені ашты') : T('всего ответов', 'барлық жауап')) + '</small></div></div>' +
    (ans.length ? '<div class="card"><div class="list">' + ans.map(function (r) {
      return '<div class="li ans"><span class="dot ' + (r.answer === 'yes' ? 'y' : 'n') + '"></span><span class="grow"><b>' + esc(r.name) + '</b><small>' + esc(r.answer_text || '') + (r.answer === 'yes' && +r.guests > 1 ? ' · ' + r.guests + ' ' + T('чел.', 'адам') : '') + (r.guest_tag ? ' · ' + T('ссылка', 'сілтеме') + ': ' + esc(r.guest_tag) : '') + '</small></span><small class="mut">' + tm(r) + '</small></div>';
    }).join('') + '</div><button class="btn o s" id="csv">' + T('Скачать список (Excel)', 'Тізімді жүктеу (Excel)') + '</button></div>' : '<div class="card empty"><p class="mut">' + T('Пока никто не ответил. Отправьте ссылку гостям.', 'Әзірге ешкім жауап бермеді. Сілтемені қонақтарға жіберіңіз.') + '</p></div>') +
    (wish.length ? '<h2 class="h2s">' + T('Пожелания', 'Тілектер') + '</h2>' + wish.map(function (r) { return '<blockquote class="card wish"><p>' + esc(r.answer_text) + '</p><cite>' + esc(r.name) + '</cite></blockquote>'; }).join('') : '');
}
function csvDownload(rows, d) {
  var q = function (s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; };
  var csv = '﻿' + [[T('Имя', 'Аты'), T('Ответ', 'Жауап'), T('Человек', 'Адам'), T('Ссылка', 'Сілтеме'), T('Время', 'Уақыт')].map(q).join(';')].concat(rows.filter(function (r) { return r.guest_tag !== 'wish'; }).map(function (r) {
    return [r.name, r.answer_text, r.answer === 'yes' ? (r.guests || 1) : 0, r.guest_tag || '', r.created_at].map(q).join(';');
  })).join('\r\n');
  try { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'qonaqtar-' + (slugify(d.names.a) || 'toi') + '.csv'; document.body.appendChild(a); a.click(); a.remove(); }
  catch (e) { copyText(csv); }
}

/* ---------- info pages ---------- */
function FAQS() {
  return [
    [T('Сколько стоит?', 'Қанша тұрады?'), T('Стандартные дизайны — ', 'Стандарт дизайндар — ') + money(SITE.price.std) + T(', VIP — ', ', VIP — ') + money(SITE.price.vip) + T('. Оплата один раз, количество гостей не ограничено.', '. Төлем бір рет, қонақ саны шексіз.')],
    [T('Можно посмотреть до оплаты?', 'Төлемей тұрып көруге бола ма?'), T('Да. Соберите приглашение, нажмите «Просмотр» — оно откроется так, как увидят гости. Платите только когда всё нравится.', 'Иә. Шақыруды жинап, «Көру» батырмасын басыңыз — қонақтар қалай көрсе, солай ашылады. Бәрі ұнаған соң ғана төлейсіз.')],
    [T('Как гости отвечают?', 'Қонақтар қалай жауап береді?'), T('В приглашении есть кнопки «Приду», «Придём вдвоём», «Не смогу». Ответы сразу видны в разделе «Ответы гостей».', 'Шақыруда «Келемін», «Жұбайыммен келемін», «Келе алмаймын» батырмалары бар. Жауаптар бірден «Қонақтар жауабы» бөлімінде көрінеді.')],
    [T('Можно изменить после оплаты?', 'Төлегеннен кейін өзгертуге бола ма?'), T('Да, текст, время и адрес можно менять до самого тоя. Изменения видны по той же ссылке.', 'Иә, мәтінін, уақытын, мекенжайын тойға дейін өзгертуге болады. Өзгерістер сол сілтемеде көрінеді.')],
    [T('Почему музыка не играет сразу?', 'Әуен неге бірден ойнамайды?'), T('Телефоны не разрешают включать звук без нажатия. Поэтому есть конверт: гость нажимает на печать — и начинает играть музыка.', 'Телефондар басылмай дыбыс шығаруға рұқсат бермейді. Сондықтан конверт бар: қонақ мөрді басқанда әуен ойнай бастайды.')],
    [T('Сколько работает ссылка?', 'Сілтеме қанша уақыт жұмыс істейді?'), T('Три месяца после оплаты — с запасом после тоя.', 'Төлемнен кейін үш ай — тойдан кейін де біраз уақыт.')],
    [T('Как сделать видео-приглашение?', 'Видео-шақыруды қалай жасаймын?'), T('В «Моих приглашениях» нажмите «Видео». Получится короткое вертикальное видео с музыкой. На старых iPhone (до iOS 14.5) видео может не записаться — тогда можно скачать картинку-открытку.', '«Менің шақыруларым» бөлімінде «Видео» батырмасын басыңыз. Әуені бар қысқа тік видео шығады. Ескі iPhone-да (iOS 14.5-ке дейін) видео жазылмауы мүмкін — онда ашықхат-суретті жүктей аласыз.')],
    [T('Можно вернуть деньги?', 'Ақшаны қайтаруға бола ма?'), T('Да, пока вы не отправили приглашение гостям, или если ошибка возникла по нашей вине. Подробно — на странице «Возврат денег».', 'Иә, шақыруды қонақтарға жібермей тұрып немесе қате біздің кінәмізден болса. Толығырақ — «Ақшаны қайтару» бетінде.')],
    [T('Не хочу заполнять сам. Можно заказать?', 'Өзім толтырғым келмейді. Тапсыруға бола ма?'), T('Да, тариф «Сделайте за меня» — ', 'Иә, «Бізге тапсырыңыз» тарифі — ') + money(SITE.price.pro) + T(': присылаете данные в WhatsApp, дизайнер делает всё сам.', ': мәліметті WhatsApp-қа жібересіз, дизайнер бәрін өзі жасайды.')]
  ];
}
function faqItem(q) { return '<details class="fq"><summary>' + q[0] + '</summary><p class="mut">' + q[1] + '</p></details>'; }
VIEWS.faq = function () { mount('<div class="pg narrow"><h1>' + T('Вопросы и ответы', 'Сұрақ-жауап') + '</h1>' + FAQS().map(faqItem).join('') + '<a class="btn" href="#/contacts">' + T('Задать вопрос', 'Сұрақ қою') + '</a></div>'); };
VIEWS.about = function () {
  mount('<div class="pg narrow"><h1>' + T('О нас', 'Біз туралы') + '</h1><p class="lead">' + T('toigakel — казахстанский сервис онлайн-приглашений. ' + DESIGNS.length + ' дизайнов для свадьбы, кыз узату, сундет тоя, тусаукесера, юбилея и других праздников. Вы собираете приглашение за 5 минут и отправляете гостям ссылку в WhatsApp.', 'toigakel — қазақстандық онлайн-шақыру сервисі. Үйлену тойы, қыз ұзату, сүндет той, тұсаукесер, мерейтой және басқа тойларға ' + DESIGNS.length + ' дизайн. Шақыруды 5 минутта жинап, қонақтарға WhatsApp арқылы сілтеме жібересіз.') + '</p>' + featHTML() + '<a class="btn" href="#/">' + T('Выбрать дизайн', 'Дизайн таңдау') + '</a></div>');
};
VIEWS.contacts = function () {
  mount('<div class="pg narrow"><h1>' + T('Контакты', 'Байланыс') + '</h1><p class="lead">' + T('Пишите в WhatsApp — так быстрее всего. Отвечаем каждый день.', 'WhatsApp-қа жазыңыз — ең жылдам жолы. Күн сайын жауап береміз.') + '</p>' +
    '<div class="card"><h3>WhatsApp</h3><p class="big">' + WA_FMT(SITE.wa) + '</p><a class="btn wa" target="_blank" rel="noopener" href="' + waLink(T('Здравствуйте! Вопрос по приглашению', 'Сәлеметсіз бе! Шақыру бойынша сұрақ'), SITE.wa) + '">' + IC.wa + T('Написать', 'Жазу') + '</a></div>' +
    '<div class="card"><div class="kv"><span>' + T('Каждый день', 'Күн сайын') + '</span><b>09:00–22:00</b><span>' + T('Город', 'Қала') + '</span><b>' + T('Алматы', 'Алматы') + '</b></div></div></div>');
};
function legalPage(k) { var x = LEGALP[k](); mount('<div class="pg narrow"><h1>' + x[0] + '</h1>' + x[1].map(function (i) { return '<div class="card"><h3>' + i[0] + '</h3><p class="mut">' + i[1] + '</p></div>'; }).join('') + '</div>'); }
VIEWS.offer = function () { legalPage('offer'); };
VIEWS.privacy = function () { legalPage('privacy'); };
VIEWS.refund = function () { legalPage('refund'); };
VIEWS.music = function () {
  mount('<div class="pg narrow"><h1>' + T('Лицензии музыки', 'Музыка лицензиялары') + '</h1><p class="mut">' + T('Все мелодии взяты с Wikimedia Commons и распространяются по открытым лицензиям.', 'Барлық әуен Wikimedia Commons-тан алынған, ашық лицензиямен таратылады.') + '</p><div class="list">' +
    TRX.filter(function (t) { return t.src; }).map(function (t) { return '<div class="li"><span class="grow"><b>' + esc(t.a) + ' — ' + esc(LANG === 'ru' ? t.ru : t.kk) + '</b><small>' + esc(t.lic) + (t.by ? ' · ' + esc(t.by) : '') + '</small></span><a class="lk" href="' + esc(t.src) + '" target="_blank" rel="noopener">' + T('Источник', 'Дереккөз') + '</a></div>'; }).join('') + '</div>' +
    '<p class="mut sm">' + T('Шрифт Toi Script основан на Great Vibes (SIL Open Font License).', 'Toi Script қарпі Great Vibes негізінде жасалған (SIL Open Font License).') + '</p></div>');
};
VIEWS.nf = function () { mount('<div class="msg"><b class="n404">404</b><h2>' + T('Такой страницы нет', 'Мұндай бет жоқ') + '</h2><a class="btn" href="#/">' + T('На главную', 'Басты бет') + '</a></div>'); };

/* ---------- start ---------- */
(function () { if (AUTH && LIVE) meLoad(); ownPreload(route); })();
