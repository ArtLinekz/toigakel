/* toigakel 2.0 — the invitation itself: render for guests, previews and the editor */
'use strict';

var IL = {
  kk: {
    open: 'Ашу', days: 'күн', hours: 'сағат', mins: 'минут', secs: 'секунд', started: 'Той басталды!', passed: 'Той өтті. Келгеніңізге рахмет!',
    when: 'Басталуы', map: 'Картадан ашу', addcal: 'Күнтізбеге қосу', name: 'Аты-жөніңіз', yes: 'Иә, келемін', plus2: 'Жұбайыммен келемін', plusF: 'Отбасымызбен келеміз',
    no: 'Өкінішке орай, келе алмаймын', howmany: 'Неше адам?', send: 'Жіберу', thanks: 'Рахмет! Жауабыңыз жеткізілді.', thanksNo: 'Рахмет, хабарлағаныңызға!',
    wish: 'Тілегіңіз', wishSent: 'Рахмет! Тілегіңіз жеткізілді.', needName: 'Атыңызды жазыңыз', needAns: 'Жауапты таңдаңыз', needWish: 'Тілегіңізді жазыңыз',
    dear: 'Құрметті ', made: 'toigakel арқылы жасалған', own: 'Өз шақыруыңызды жасаңыз', scroll: 'Төмен жылжытыңыз', age: 'жас', music: 'Әуен',
    days7: ['дүйсенбі', 'сейсенбі', 'сәрсенбі', 'бейсенбі', 'жұма', 'сенбі', 'жексенбі'], add: 'Қосу', months: MON.kk, wd: WD.kk, again: 'Жауапты өзгерту', demo: 'Бұл үлгі. Нағыз шақыруда жауап той иелеріне барады.'
  },
  ru: {
    open: 'Открыть', days: 'дней', hours: 'часов', mins: 'минут', secs: 'секунд', started: 'Праздник начался!', passed: 'Праздник прошёл. Спасибо, что были с нами!',
    when: 'Начало', map: 'Открыть на карте', addcal: 'Добавить в календарь', name: 'Ваше имя и фамилия', yes: 'Да, приду', plus2: 'Придём вдвоём', plusF: 'Придём семьёй',
    no: 'К сожалению, не смогу', howmany: 'Сколько человек?', send: 'Отправить', thanks: 'Спасибо! Ваш ответ передан.', thanksNo: 'Спасибо, что сообщили!',
    wish: 'Ваше пожелание', wishSent: 'Спасибо! Пожелание передано.', needName: 'Напишите своё имя', needAns: 'Выберите ответ', needWish: 'Напишите пожелание',
    dear: '', made: 'Сделано в toigakel', own: 'Создайте своё приглашение', scroll: 'Листайте вниз', age: 'лет', music: 'Музыка',
    days7: WDF.ru, add: 'Добавить', months: MON.ruN, wd: WD.ru, again: 'Изменить ответ', demo: 'Это образец. В настоящем приглашении ответ уйдёт хозяевам.'
  }
};
function tx(v, l) { if (v == null) return ''; if (typeof v !== 'object') return String(v); return v[l] != null && v[l] !== '' ? v[l] : (v.kk || v.ru || ''); }
function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
function getPal(doc) { return PALS[doc.pal] || PALS[design(doc.design).pal] || PALS.ivory; }
function themeStyle(doc) {
  var ds = design(doc.design), p = getPal(doc), f = doc.fonts || ds.f;
  return '--bg:' + p.bg + ';--paper:' + p.paper + ';--ink:' + p.ink + ';--muted:' + p.muted + ';--acc:' + p.acc + ';--acc2:' + p.acc2 +
    ';--fs:' + FONTS[f[0]] + ';--ft:' + FONTS[f[1]] + ';--fb:' + FONTS[f[2]];
}
function ageWord(n, l) { if (l !== 'ru') return 'жас'; var a = n % 10, b = n % 100; if (a === 1 && b !== 11) return 'год'; if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'года'; return 'лет'; }

/* ---------- original line art ---------- */
var ART = (function () {
  function leaf(x, y, ang, s) {
    return '<path transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ') scale(' + s + ')" d="M0 0C5-7 15-7 20 0C15 7 5 7 0 0Z"/>';
  }
  function wreath() {
    var o = '', cx = 150, cy = 150, r = 118, i, a, x, y, side;
    for (side = -1; side <= 1; side += 2) {
      o += '<path class="st" d="M' + cx + ' ' + (cy + r) + ' A' + r + ' ' + r + ' 0 0 ' + (side < 0 ? 1 : 0) + ' ' + (cx + side * r * Math.sin(2.4)) + ' ' + (cy + r * Math.cos(2.4)) + '"/>';
      for (i = 0; i < 13; i++) {
        a = 0.18 + i * 0.17;                                  // radians from bottom
        x = cx + side * r * Math.sin(a); y = cy + r * Math.cos(a);
        var tang = (side < 0 ? 180 : 0) - side * (a * 57.3) ;
        o += leaf(x, y, tang + (i % 2 ? 40 : -40) * side - 90 * side, 1.05 - i * 0.03);
        if (i % 4 === 2) o += '<circle cx="' + (x + side * 9).toFixed(1) + '" cy="' + (y - 4).toFixed(1) + '" r="2.6"/>';
      }
    }
    return '<svg class="art wreath" viewBox="0 0 300 300" aria-hidden="true"><g class="fl">' + o + '</g></svg>';
  }
  var curl = 'M6 94C6 52 36 20 72 20C98 20 110 44 96 58C84 70 64 62 68 48C71 39 82 40 82 48';
  function corner(cls) {
    return '<svg class="art corner ' + (cls || '') + '" viewBox="0 0 120 120" aria-hidden="true"><g class="st">' +
      '<path d="' + curl + '"/><path transform="matrix(0 1 1 0 0 0)" d="' + curl + '"/><path d="M6 6L30 30M6 6h40M6 6v40"/></g></svg>';
  }
  function rosette() {
    var o = '';
    for (var k = 0; k < 4; k++) o += '<g transform="rotate(' + (k * 90) + ' 100 100)"><path d="M100 100C100 70 118 50 140 50C156 50 163 65 154 74C147 81 135 76 138 68"/><path d="M100 100C70 100 50 82 50 60C50 44 65 37 74 46C81 53 76 65 68 62"/></g>';
    return '<svg class="art rosette" viewBox="0 0 200 200" aria-hidden="true"><g class="st">' + o + '<circle cx="100" cy="100" r="9"/></g></svg>';
  }
  function crescent() { return '<svg class="art moon" viewBox="0 0 100 100" aria-hidden="true"><path class="fl" d="M58 8A42 42 0 1 0 92 70A34 34 0 1 1 58 8Z"/></svg>'; }
  function starsField(n, seed) {
    var o = '', s = seed || 7;
    var rnd = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (var i = 0; i < n; i++) {
      var x = rnd() * 100, y = rnd() * 100, r = 0.6 + rnd() * 1.6;
      o += '<path style="animation-delay:' + (rnd() * 3).toFixed(2) + 's" d="M' + x.toFixed(1) + ' ' + (y - r * 2).toFixed(1) + 'Q' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x + r * 2).toFixed(1) + ' ' + y.toFixed(1) + 'Q' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + x.toFixed(1) + ' ' + (y + r * 2).toFixed(1) + 'Q' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x - r * 2).toFixed(1) + ' ' + y.toFixed(1) + 'Q' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + x.toFixed(1) + ' ' + (y - r * 2).toFixed(1) + 'Z"/>';
    }
    return '<svg class="art starsf" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g class="fl tw">' + o + '</g></svg>';
  }
  function rings() {
    return '<svg class="art rings" viewBox="0 0 200 120" aria-hidden="true"><g class="st thick"><circle cx="80" cy="70" r="36"/><circle cx="120" cy="70" r="36"/></g>' +
      '<path class="fl" d="M80 22l8 8-8 10-8-10z"/><path class="st" d="M72 30h16"/></svg>';
  }
  function balloons() {
    var b = function (x, y, c, rot) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><path d="M0 70C-4 90 6 100 0 130" class="st thin"/><ellipse cx="0" cy="34" rx="26" ry="32" fill="' + c + '"/><path d="M-5 66h10l-5 6z" fill="' + c + '"/><ellipse cx="-9" cy="22" rx="5" ry="9" fill="#fff" opacity=".35"/></g>';
    };
    return '<svg class="art balloons" viewBox="0 0 200 170" aria-hidden="true">' + b(60, 10, 'var(--acc)', -10) + b(140, 0, 'var(--acc2)', 8) + b(100, 30, 'var(--ink)', 0) + '</svg>';
  }
  function cloud(cls) { return '<svg class="art cloud ' + (cls || '') + '" viewBox="0 0 120 60" aria-hidden="true"><path class="fl" d="M24 52C10 52 4 44 4 36C4 26 13 20 22 22C24 10 34 4 46 4C60 4 68 13 70 22C74 18 80 16 86 16C99 16 108 25 108 36C114 38 116 44 116 46C116 50 112 52 108 52Z"/></svg>'; }
  function seal(a, b) {
    var pts = '', n = 40;
    for (var i = 0; i < n; i++) { var ang = i / n * Math.PI * 2, r = 46 + (i % 2 ? 3 : 0); pts += (i ? 'L' : 'M') + (50 + r * Math.cos(ang)).toFixed(1) + ' ' + (50 + r * Math.sin(ang)).toFixed(1); }
    return '<svg class="art seal" viewBox="0 0 100 100" aria-hidden="true"><path class="fl" d="' + pts + 'Z"/><circle cx="50" cy="50" r="36" class="sealin"/>' +
      '<text x="50" y="59" text-anchor="middle" class="sealtx">' + esc(a) + (b ? '&amp;' + esc(b) : '') + '</text></svg>';
  }
  var DIV = {
    leaf: '<svg viewBox="0 0 160 24" aria-hidden="true"><path class="st" d="M10 12h50M100 12h50"/><g class="fl"><path d="M80 12C74 4 66 4 62 8C66 14 74 14 80 12Z"/><path d="M80 12C86 4 94 4 98 8C94 14 86 14 80 12Z"/><circle cx="80" cy="12" r="2.4"/></g></svg>',
    oyu: '<svg viewBox="0 0 160 30" aria-hidden="true"><g class="st"><path d="M80 24C80 12 70 6 62 8C56 10 56 18 62 19C66 20 68 16 66 14"/><path d="M80 24C80 12 90 6 98 8C104 10 104 18 98 19C94 20 92 16 94 14"/><path d="M10 22h44M106 22h44"/></g></svg>',
    dot: '<svg viewBox="0 0 160 12" aria-hidden="true"><g class="fl"><circle cx="66" cy="6" r="2"/><circle cx="80" cy="6" r="3"/><circle cx="94" cy="6" r="2"/></g></svg>',
    line: '<svg viewBox="0 0 160 14" aria-hidden="true"><path class="st" d="M10 7h58M92 7h58"/><path class="fl" d="M80 1l6 6-6 6-6-6z"/></svg>',
    ring: '<svg viewBox="0 0 160 20" aria-hidden="true"><path class="st" d="M10 10h52M98 10h52"/><g class="st"><circle cx="75" cy="10" r="7"/><circle cx="85" cy="10" r="7"/></g></svg>',
    star: '<svg viewBox="0 0 160 20" aria-hidden="true"><path class="st" d="M10 10h56M94 10h56"/><path class="fl" d="M80 1L82.5 7.5 89 10 82.5 12.5 80 19 77.5 12.5 71 10 77.5 7.5Z"/></svg>',
    tulip: '<svg viewBox="0 0 160 30" aria-hidden="true"><path class="st" d="M10 20h52M98 20h52M80 28V16"/><path class="fl" d="M80 18C72 18 70 10 71 4L75 8 80 2 85 8 89 4C90 10 88 18 80 18Z"/></svg>'
  };
  return { wreath: wreath, corner: corner, rosette: rosette, crescent: crescent, stars: starsField, rings: rings, balloons: balloons, cloud: cloud, seal: seal, div: DIV };
})();

/* ---------- small builders ---------- */
function E(o, path, val, cls, tag, ph) {   // editable text
  tag = tag || 'div';
  if (o.mode === 'edit') return '<' + tag + ' class="' + cls + ' ed" data-e="' + path + '" role="button" tabindex="0" data-pl="' + esc(ph || '…') + '">' + nl2br(val) + '</' + tag + '>';
  if (!val) return '';
  return '<' + tag + ' class="' + cls + '">' + nl2br(val) + '</' + tag + '>';
}
function photoStyle(src) { return src ? ' style="background-image:url(&quot;' + esc(src) + '&quot;)"' : ''; }
function PH(o, key, src, cls) {
  var ed = o.mode === 'edit';
  return '<div class="ph ' + (cls || '') + (src ? '' : ' empty') + '"' + photoStyle(src) + (ed ? ' data-ph="' + key + '" role="button" aria-label="' + T('Изменить фото', 'Фотоны өзгерту') + '"' : '') + '>' +
    (ed ? '<span class="ph-tip">' + IC.photo + '</span>' : '') + '</div>';
}
function initials(doc) { var a = (doc.names.a || '').trim().charAt(0), b = (doc.names.b || '').trim().charAt(0); return [a, b]; }

/* ---------- covers ---------- */
function coverHTML(doc, o) {
  var ds = design(doc.design), l = o.lang, cv = doc.cv || ds.cv, b0 = doc.blocks[0] || {};
  var pre = E(o, 'blocks.0.pre', tx(b0.pre, l), 'cv-pre', 'div', T('Надпись', 'Жазу'));
  var na = E(o, 'names.a', doc.names.a, 'nm', 'span', T('Имя', 'Есім'));
  var nb = doc.names.b || o.mode === 'edit' && ['wedding', 'kudalyk'].indexOf(doc.cat) > -1 ? E(o, 'names.b', doc.names.b, 'nm', 'span', T('Имя', 'Есім')) : '';
  var names = '<div class="cv-names' + (nb ? ' two' : '') + '">' + na + (nb ? '<span class="amp">&amp;</span>' + nb : '') + '</div>';
  var date = '<div class="cv-date" ' + (o.mode === 'edit' ? 'data-act="info" role="button"' : '') + '>' + esc(fmtDots(doc.date)) + '</div>';
  var wd = '<div class="cv-wd"' + (o.mode === 'edit' ? ' data-act="info" role="button"' : '') + '>' + esc(wday(doc.date, l)) + (doc.time ? ' · ' + esc(doc.time) : '') + '</div>';
  var hint = o.mode === 'view' ? '<div class="cv-hint" aria-hidden="true"><span></span>' + esc(IL[l].scroll) + '</div>' : '';
  var ini = initials(doc), photo = doc.photos.cover, age = doc.age || 0;
  var ageEl = '<div class="cv-age"' + (o.mode === 'edit' ? ' data-act="info" role="button"' : '') + '><b>' + age + '</b><small>' + esc(ageWord(age, l)) + '</small></div>';
  var fx = fxHTML(ds.fx);
  var h = '';
  switch (cv) {
    case 'photo':
      h = PH(o, 'cover', photo, 'cv-bg') + '<div class="cv-shade"></div>' + fx + '<div class="cv-in">' + pre + names + '<div class="cv-line"></div>' + date + wd + '</div>' + hint; break;
    case 'split':
      h = PH(o, 'cover', photo, 'cv-top') + '<div class="cv-in">' + fx + pre + names + date + wd + '</div>' + hint; break;
    case 'arch':
      h = fx + '<div class="cv-in">' + pre + PH(o, 'cover', photo, 'cv-arch') + names + date + wd + '</div>' + hint; break;
    case 'mono':
      h = fx + '<div class="cv-in">' + pre + '<div class="mono"><span>' + esc(ini[0]) + '</span>' + (ini[1] ? '<i></i><span>' + esc(ini[1]) + '</span>' : '') + '</div>' + names + '<div class="cv-line"></div>' + date + wd + '</div>' + hint; break;
    case 'seal':
      h = '<div class="flap"></div>' + fx + '<div class="cv-in">' + ART.seal(ini[0], ini[1]) + pre + names + date + wd + '</div>' + hint; break;
    case 'oyu':
      h = ART.corner('tl') + ART.corner('tr') + ART.corner('bl') + ART.corner('br') + fx + '<div class="cv-in">' + ART.rosette() + pre + names + date + wd + '</div>' + hint; break;
    case 'type':
      var d = pd(doc.date) || new Date();
      h = fx + '<div class="cv-in"><div class="big" ' + (o.mode === 'edit' ? 'data-act="info" role="button"' : '') + '><span>' + String(d.getDate()).padStart(2, '0') + '</span><span>' + String(d.getMonth() + 1).padStart(2, '0') + '</span></div>' +
        '<div class="yr">' + d.getFullYear() + '</div>' + pre + names + wd + '</div>' + hint; break;
    case 'sky':
      h = ART.stars(46, (doc.names.a || 'x').length * 13) + ART.crescent() + fx + '<div class="cv-in">' + pre + names + (age && (doc.cat === 'besik' || doc.cat === 'tusau' || doc.cat === 'tugan' || doc.cat === 'sundet') ? ageEl : '') + date + wd + '</div>' + hint; break;
    case 'kids':
      h = ART.cloud('c1') + ART.cloud('c2') + ART.balloons() + fx + '<div class="cv-in">' + pre + names + (age ? ageEl : '') + date + wd + '</div>' + hint; break;
    case 'age':
      h = fx + '<div class="cv-in">' + pre + ageEl + names + '<div class="cv-line"></div>' + date + wd + '</div>' + hint; break;
    case 'ring':
      h = fx + '<div class="cv-in">' + pre + ART.rings() + names + date + wd + '</div>' + hint; break;
    default: /* frame */
      h = fx + '<div class="cv-in">' + pre + '<div class="wr">' + ART.wreath() + '<div class="wr-c">' + names + '</div></div>' + date + wd + '</div>' + hint;
  }
  // covers without their own photo slot: show the uploaded photo as a round picture on top
  if (photo && ['photo', 'split', 'arch'].indexOf(cv) < 0) { var pic = PH(o, 'cover', photo, 'cv-pic'); h = h.replace('<div class="cv-in">', function (m) { return m + pic; }); }
  return '<section class="cv" data-i="0">' + h + '</section>';
}
function fxHTML(fx) {
  if (!fx || fx === 'stars') return '';
  var o = '', n = fx === 'confetti' ? 18 : 12;
  for (var i = 0; i < n; i++) o += '<i style="left:' + Math.round(i * 100 / n + (i * 37 % 7)) + '%;animation-delay:' + ((i * 0.83) % 7).toFixed(2) + 's;animation-duration:' + (7 + (i * 1.7) % 5).toFixed(1) + 's"></i>';
  return '<div class="fx fx-' + fx + '" aria-hidden="true">' + o + '</div>';
}

/* ---------- sections ---------- */
function secCtl(o, i, b) {
  if (o.mode !== 'edit') return '';
  return '<div class="ctl" contenteditable="false"><span class="ctl-n">' + esc(BLK[b.t] ? tx(BLK[b.t].n, LANG) : '') + '</span>' +
    '<button data-sec="up" data-i="' + i + '" aria-label="' + T('Выше', 'Жоғары') + '">' + IC.up + '</button>' +
    '<button data-sec="dn" data-i="' + i + '" aria-label="' + T('Ниже', 'Төмен') + '">' + IC.dn + '</button>' +
    '<button data-sec="hide" data-i="' + i + '" aria-label="' + T('Скрыть', 'Жасыру') + '">' + (b.hidden ? IC.eye : IC.hide) + '</button>' +
    (b.t === 'text' ? '<button data-sec="del" data-i="' + i + '" aria-label="' + T('Удалить', 'Өшіру') + '">' + IC.trash + '</button>' : '') + '</div>';
}
var BLK = {
  invite: { n: L2('Шақыру мәтіні', 'Текст приглашения') },
  cal: { n: L2('Күнтізбе', 'Календарь') },
  count: { n: L2('Кері санақ', 'Обратный отсчёт') },
  prog: { n: L2('Бағдарлама', 'Программа') },
  venue: { n: L2('Мекенжай', 'Место') },
  dress: { n: L2('Дресс-код', 'Дресс-код') },
  gal: { n: L2('Фотолар', 'Фотографии') },
  hosts: { n: L2('Той иелері', 'Хозяева') },
  gift: { n: L2('Сыйлық туралы', 'О подарках') },
  rsvp: { n: L2('Жауап беру', 'Ответ гостей') },
  wish: { n: L2('Тілектер', 'Пожелания') },
  text: { n: L2('Өз мәтініңіз', 'Свой текст') },
  fin: { n: L2('Соңғы сөз', 'Финал') }
};
function secHTML(doc, b, i, o) {
  var l = o.lang, L = IL[l], p = 'blocks.' + i + '.', ds = design(doc.design);
  var title = function (ph) { return E(o, p + 'title', tx(b.title, l), 'h', 'h2', ph || T('Заголовок', 'Тақырып')); };
  var text = E(o, p + 'text', tx(b.text, l), 'tx', 'div', T('Текст', 'Мәтін'));
  var div = '<div class="dv" aria-hidden="true">' + (ART.div[ds.orn] || ART.div.line) + '</div>';
  var inner = '';
  switch (b.t) {
    case 'invite':
      inner = (o.guest ? '<div class="greet">' + esc(L.dear + o.guest) + (l === 'ru' ? ', вы приглашены!' : '!') + '</div>' : '') + title() + div + text; break;
    case 'cal':
      inner = calHTML(doc, o); break;
    case 'count':
      inner = title() + '<div class="cd" data-cd="' + esc(doc.date + 'T' + (doc.time || '00:00')) + '">' +
        ['days', 'hours', 'mins', 'secs'].map(function (k) { return '<div><b>0</b><small>' + L[k] + '</small></div>'; }).join('') + '</div>'; break;
    case 'prog':
      inner = title() + '<ol class="pg">' + (b.items || []).map(function (it, j) {
        return '<li><div class="pg-t">' + E(o, p + 'items.' + j + '.time', it.time, 'pt', 'span', '00:00') + '</div><div class="pg-d"></div><div class="pg-x">' + E(o, p + 'items.' + j + '.text', tx(it.text, l), 'px', 'span', T('Что будет', 'Не болады')) +
          (o.mode === 'edit' ? '<button class="mini" data-prog="del" data-i="' + i + '" data-j="' + j + '" aria-label="' + T('Удалить', 'Өшіру') + '">' + IC.x + '</button>' : '') + '</div></li>';
      }).join('') + '</ol>' + (o.mode === 'edit' ? '<button class="addrow" data-prog="add" data-i="' + i + '">' + IC.plus + T('Добавить время', 'Уақыт қосу') + '</button>' : ''); break;
    case 'venue':
      var addr = tx(b.addr, l), map = b.map || (addr ? 'https://2gis.kz/search/' + encodeURIComponent(addr) : '');
      inner = title() + div + E(o, p + 'place', tx(b.place, l), 'place', 'div', T('Название места', 'Орын атауы')) + E(o, p + 'addr', addr, 'tx', 'div', T('Адрес', 'Мекенжай')) +
        (o.mode === 'edit' ? '<button class="ibtn" data-act="map">' + IC.globe + (b.map ? T('Ссылка на карту добавлена', 'Карта сілтемесі қосылған') : T('Добавить ссылку на карту', 'Карта сілтемесін қосу')) + '</button>' :
          (map ? '<a class="ibtn" href="' + esc(map) + '" target="_blank" rel="noopener">' + IC.globe + esc(L.map) + '</a>' : '')); break;
    case 'dress':
      inner = title() + text + '<div class="dots">' + (b.colors || []).map(function (c, j) {
        return o.mode === 'edit' ? '<label class="dotc" style="background:' + esc(c) + '"><input type="color" value="' + esc(c) + '" data-color="' + i + '.' + j + '" aria-label="' + T('Цвет', 'Түс') + '"></label>' : '<span class="dotc" style="background:' + esc(c) + '"></span>';
      }).join('') + '</div>'; break;
    case 'gal':
      var g = doc.photos.g || [];
      inner = title() + '<div class="gal">' + g.map(function (src, j) { return PH(o, 'g.' + j, src, 'gp'); }).join('') +
        (o.mode === 'edit' && g.length < 8 ? '<button class="gp gadd" data-ph="g.' + g.length + '">' + IC.plus + '<span>' + T('Фото', 'Фото') + '</span></button>' : '') + '</div>'; break;
    case 'hosts': case 'gift': case 'text':
      inner = title() + div + text; break;
    case 'rsvp':
      var plus = ['wedding', 'kudalyk', 'korp', 'uzatu', 'merey'].indexOf(doc.cat) > -1 ? L.plus2 : L.plusF;
      inner = title() + text + '<form class="rs" data-rsvp novalidate><input name="n" maxlength="80" autocomplete="name" placeholder="' + esc(L.name) + '" aria-label="' + esc(L.name) + '"' + (o.mode !== 'view' ? ' disabled' : '') + '>' +
        '<div class="opts" role="radiogroup">' + [['yes', L.yes], ['plus', plus], ['no', L.no]].map(function (x) { return '<button type="button" class="opt" data-a="' + x[0] + '" role="radio" aria-checked="false">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
        '<div class="cnt" hidden><span>' + esc(L.howmany) + '</span><button type="button" data-n="-1">−</button><b>2</b><button type="button" data-n="1">+</button></div>' +
        '<button class="send" type="submit">' + esc(L.send) + '</button><p class="ok" hidden></p></form>'; break;
    case 'wish':
      inner = title() + text + '<form class="rs" data-wish novalidate><input name="n" maxlength="60" placeholder="' + esc(L.name) + '" aria-label="' + esc(L.name) + '"' + (o.mode !== 'view' ? ' disabled' : '') + '>' +
        '<textarea name="w" rows="3" maxlength="300" placeholder="' + esc(L.wish) + '" aria-label="' + esc(L.wish) + '"' + (o.mode !== 'view' ? ' disabled' : '') + '></textarea>' +
        '<button class="send" type="submit">' + esc(L.send) + '</button><p class="ok" hidden></p></form>'; break;
    case 'fin':
      var nm = doc.names.a + (doc.names.b ? ' & ' + doc.names.b : '');
      inner = div + E(o, p + 'text', tx(b.text, l), 'fin', 'div', T('Последние слова', 'Соңғы сөз')) + '<div class="sign">' + esc(nm) + '</div>'; break;
  }
  return '<section class="sec s-' + b.t + (b.hidden ? ' is-hidden' : '') + (o.mode === 'view' ? ' rv' : '') + '" data-i="' + i + '">' + secCtl(o, i, b) + '<div class="si">' + inner + '</div></section>';
}
function calHTML(doc, o) {
  var l = o.lang, L = IL[l], d = pd(doc.date) || new Date(), y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
  var first = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), cells = '';
  for (var i = 0; i < first; i++) cells += '<span></span>';
  for (i = 1; i <= n; i++) cells += i === day ? '<span class="on"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-4.9-8-11A4.6 4.6 0 0112 7.3 4.6 4.6 0 0120 10c0 6.1-8 11-8 11z"/></svg><b>' + i + '</b></span>' : '<span>' + i + '</span>';
  return '<div class="calm"' + (o.mode === 'edit' ? ' data-act="info" role="button"' : '') + '>' + esc(L.months[m]) + ' ' + y + '</div>' +
    '<div class="calg">' + L.wd.map(function (w) { return '<em>' + w + '</em>'; }).join('') + cells + '</div>' +
    '<div class="calw"' + (o.mode === 'edit' ? ' data-act="info" role="button"' : '') + '>' + esc(L.days7[(d.getDay() + 6) % 7]) + (doc.time ? ' · ' + esc(L.when.toLowerCase()) + ' ' + esc(doc.time) : '') + '</div>' +
    (o.mode === 'view' ? '<button class="ibtn" data-ics>' + IC.plus + esc(L.addcal) + '</button>' : '');
}

/* ---------- whole page ---------- */
function invHTML(doc, o) {
  o = Object.assign({ mode: 'view', lang: doc.langs ? doc.langs[0] : 'kk' }, o || {});
  if (!IL[o.lang]) o.lang = 'kk';
  var ds = design(doc.design), p = getPal(doc);
  var cls = 'inv cv-' + (doc.cv || ds.cv) + (p.dark ? ' dark' : '') + ' m-' + o.mode + ' orn-' + ds.orn;
  var body = coverHTML(doc, o);
  if (o.mode !== 'thumb') doc.blocks.forEach(function (b, i) { if (i === 0) return; if (b.hidden && o.mode !== 'edit') return; body += secHTML(doc, b, i, o); });
  if (o.mode === 'view') body += '<footer class="ift"><a href="/" target="_blank" rel="noopener">' + esc(IL[o.lang].made) + '</a></footer>';
  return '<div class="' + cls + '" style="' + themeStyle(doc) + '" lang="' + (o.lang === 'ru' ? 'ru' : 'kk') + '">' + body + '</div>';
}

/* ---------- live behaviour for guests ---------- */
var INV = { timers: [], audio: null, io: null, raf: 0, root: null };
function stopInvite() {
  INV.timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); INV.timers = [];
  if (INV.audio) { try { INV.audio.pause(); } catch (e) {} INV.audio = null; }
  if (INV.io) { INV.io.disconnect(); INV.io = null; }
  cancelAnimationFrame(INV.raf);
  qa('.mbtn,.env,.ltog').forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
}
function trackUrl(doc) {
  if (doc.music == null || doc.music === '') return '';
  if (String(doc.music).indexOf('sb') === 0) return doc.mu && doc.mu.u || '';   // song from the toigakel library (Supabase)
  if (doc.music === 'own') return doc.mu ? (doc.mu.local ? OWNU[doc.id] || '' : doc.mu.u || '') : '';   // the client's own song
  var t = TRX[+doc.music]; return t ? t.u : '';
}

/* opt: {mode, lang, guest, cid, scroller(element or null=window), host(element to put floating buttons in), noEnv} */
function mountInvite(root, doc, opt) {
  opt = opt || {}; stopInvite(); INV.root = root;
  var lang = opt.lang || (doc.langs && doc.langs[0]) || 'kk';
  INV.lang = lang;
  root.innerHTML = invHTML(doc, { mode: opt.mode || 'view', lang: lang, guest: opt.guest });
  var inv = root.firstChild, host = opt.host || document.body, L = IL[lang];
  // countdown
  qa('[data-cd]', inv).forEach(function (el) {
    var p = el.getAttribute('data-cd').split('T'), dd = pd(p[0]), hm = (p[1] || '0:0').split(':');
    if (!dd) return; dd.setHours(+hm[0] || 0, +hm[1] || 0, 0, 0);
    var bs = el.querySelectorAll('b');
    var tick = function () {
      var s = Math.floor((dd - Date.now()) / 1000);
      if (s <= 0) { el.innerHTML = '<p class="cd-end">' + esc(s > -86400 ? L.started : L.passed) + '</p>'; return false; }
      bs[0].textContent = Math.floor(s / 86400); bs[1].textContent = Math.floor(s % 86400 / 3600); bs[2].textContent = Math.floor(s % 3600 / 60); bs[3].textContent = s % 60;
      return true;
    };
    if (tick()) INV.timers.push(setInterval(tick, 1000));
  });
  // reveal on scroll
  var rv = qa('.rv', inv);
  if ('IntersectionObserver' in window && rv.length && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    INV.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); INV.io && INV.io.unobserve(e.target); } }); }, { root: opt.scroller || null, rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    rv.forEach(function (n) { INV.io.observe(n); });
    INV.timers.push(setTimeout(function () { rv.forEach(function (n) { n.classList.add('in'); }); }, 9000));   // never leave anything hidden
  } else rv.forEach(function (n) { n.classList.add('in'); });
  if (opt.mode && opt.mode !== 'view') return inv;

  // calendar file
  qa('[data-ics]', inv).forEach(function (b) { b.onclick = function () { icsDownload(doc, lang); }; });
  // RSVP and wishes
  qa('form[data-rsvp]', inv).forEach(function (f) { rsvpForm(f, doc, opt, L); });
  qa('form[data-wish]', inv).forEach(function (f) { wishForm(f, doc, opt, L); });

  // music
  var url = trackUrl(doc), mb = null;
  if (url) {
    var au = new Audio(); au.src = url; au.loop = true; au.preload = 'none'; INV.audio = au;
    mb = document.createElement('button'); mb.className = 'mbtn'; mb.setAttribute('aria-label', L.music); mb.innerHTML = IC.music;
    mb.setAttribute('style', themeStyle(doc));
    var setUI = function () { mb.classList.toggle('on', !au.paused); };
    au.addEventListener('play', setUI); au.addEventListener('pause', setUI);
    au.addEventListener('play', function () {
      try {
        var ms = navigator.mediaSession;
        if (!ms) return;
        if (window.MediaMetadata) ms.metadata = new MediaMetadata({ title: document.title || 'toigakel', artist: 'toigakel' });
        ['seekbackward', 'seekforward', 'seekto', 'previoustrack', 'nexttrack'].forEach(function (a) {
          try { ms.setActionHandler(a, null); } catch (e) {}
        });
      } catch (e) {}
    });
    mb.onclick = function () { if (au.paused) au.play().catch(function () {}); else au.pause(); };
    host.appendChild(mb);
  }
  // languages
  if (doc.langs && doc.langs.length > 1) {
    var lt = document.createElement('div'); lt.className = 'ltog'; lt.setAttribute('style', themeStyle(doc));
    lt.innerHTML = doc.langs.map(function (x) { return '<button data-l="' + x + '"' + (x === lang ? ' class="on"' : '') + '>' + (x === 'ru' ? 'РУС' : 'ҚАЗ') + '</button>'; }).join('');
    lt.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || b.classList.contains('on')) return;
      var playing = INV.audio && !INV.audio.paused, t = INV.audio ? INV.audio.currentTime : 0;
      var o2 = Object.assign({}, opt, { lang: b.getAttribute('data-l'), noEnv: true });
      mountInvite(root, doc, o2);
      if (playing && INV.audio) { INV.audio.currentTime = t; INV.audio.play().catch(function () {}); }
    };
    host.appendChild(lt);
  }
  var start = function () {
    if (INV.audio) INV.audio.play().catch(function () {});
    if (doc.auto) autoScroll(opt.scroller);
  };
  // envelope
  if (doc.env && doc.env.on && !opt.noEnv) {
    var ini = initials(doc), env = document.createElement('div');
    env.className = 'env'; env.setAttribute('style', themeStyle(doc)); env.setAttribute('role', 'dialog');
    env.innerHTML = '<div class="env-card"><div class="env-flap"></div><div class="env-body"><p class="env-t">' + esc(tx(doc.env.text, lang)) + '</p>' +
      '<div class="env-n">' + esc(doc.names.a) + (doc.names.b ? ' &amp; ' + esc(doc.names.b) : '') + '</div>' +
      (opt.guest ? '<p class="env-g">' + esc(L.dear + opt.guest) + '</p>' : '') + '</div>' +
      '<button class="env-seal" aria-label="' + esc(L.open) + '"><span>' + esc(ini[0]) + (ini[1] ? '&amp;' + esc(ini[1]) : '') + '</span></button>' +
      '<button class="env-btn">' + esc(L.open) + '</button></div>';
    host.appendChild(env);
    var opened = false, open = function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      if (opened) return; opened = true;
      env.classList.add('open'); start();
      INV.timers.push(setTimeout(function () { env.classList.add('gone'); }, 900));
      INV.timers.push(setTimeout(function () { if (env.parentNode) env.parentNode.removeChild(env); }, 1700));
    };
    env.querySelector('.env-seal').onclick = open; env.querySelector('.env-btn').onclick = open;
    env.onclick = open;   // a tap anywhere on the screen opens it too
  } else if (doc.auto && !opt.noEnv) INV.timers.push(setTimeout(function () { autoScroll(opt.scroller); }, 2500));
  return inv;
}
function autoScroll(sc) {
  var el = sc || document.scrollingElement || document.documentElement, stop = false, acc = 0;
  var halt = function () { stop = true; };
  ['touchstart', 'wheel', 'mousedown', 'keydown'].forEach(function (ev) { (sc || window).addEventListener(ev, halt, { passive: true, once: true }); });
  var step = function () {
    if (stop) return;
    acc += 0.6; if (acc >= 1) { var n = Math.floor(acc); acc -= n; el.scrollTop += n; }
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) return;
    INV.raf = requestAnimationFrame(step);
  };
  INV.timers.push(setTimeout(function () { INV.raf = requestAnimationFrame(step); }, 1200));
}
function icsDownload(doc, l) {
  var d = pd(doc.date); if (!d) return;
  var hm = (doc.time || '18:00').split(':'); d.setHours(+hm[0] || 0, +hm[1] || 0);
  var f = function (x) { return x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0') + 'T' + String(x.getHours()).padStart(2, '0') + String(x.getMinutes()).padStart(2, '0') + '00'; };
  var e = new Date(d.getTime() + 5 * 3600000), v = null;
  doc.blocks.forEach(function (b) { if (b.t === 'venue') v = b; });
  var title = tx((doc.blocks[0] || {}).pre, l) + ': ' + doc.names.a + (doc.names.b ? ' & ' + doc.names.b : '');
  var clean = function (s) { return String(s || '').replace(/[\\,;]/g, function (c) { return '\\' + c; }).replace(/\n/g, ' '); };
  var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//toigakel//KZ', 'BEGIN:VEVENT', 'UID:' + (doc.cid || doc.id) + '@toigakel', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(d), 'DTEND:' + f(e),
    'SUMMARY:' + clean(title), 'LOCATION:' + clean(v ? tx(v.place, l) + ', ' + tx(v.addr, l) : ''), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  try {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'toi.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { document.body.removeChild(a); }, 100);
  } catch (e2) { location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics); }
}

/* ---------- RSVP / wishes ---------- */
function vid() { var v = ''; try { v = localStorage.getItem('tg_vid') || ''; if (!v) { v = Math.random().toString(36).slice(2, 12); localStorage.setItem('tg_vid', v); } } catch (e) { v = 'x' + Math.random().toString(36).slice(2, 9); } return v; }
async function rpcRetry(fn, args) {
  for (var i = 0; i < 4; i++) { try { await rpc(fn, args); return true; } catch (e) { await new Promise(function (z) { setTimeout(z, 1200 * (i + 1)); }); } }
  try { var q = JSON.parse(localStorage.getItem('tg_rq') || '[]'); q.push(args); localStorage.setItem('tg_rq', JSON.stringify(q.slice(-20))); } catch (e) {}
  return false;
}
(function () { try { var q = JSON.parse(localStorage.getItem('tg_rq') || '[]'); if (q.length) { localStorage.removeItem('tg_rq'); q.forEach(function (a) { rpc('submit_rsvp', a).catch(function () {}); }); } } catch (e) {} })();
function rsvpForm(f, doc, opt, L) {
  var ans = '', n = 2, cnt = f.querySelector('.cnt'), ok = f.querySelector('.ok');
  var key = 'tg_ans_' + (opt.cid || doc.id);
  try { var prev = JSON.parse(localStorage.getItem(key) || 'null'); if (prev) { f.n.value = prev.n || ''; } } catch (e) {}
  qa('.opt', f).forEach(function (b) {
    b.onclick = function () {
      ans = b.getAttribute('data-a');
      qa('.opt', f).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
      cnt.hidden = ans !== 'plus';
    };
  });
  qa('[data-n]', cnt).forEach(function (b) { b.onclick = function () { n = Math.max(2, Math.min(15, n + +b.getAttribute('data-n'))); cnt.querySelector('b').textContent = n; }; });
  f.onsubmit = function (e) {
    e.preventDefault();
    var name = f.n.value.trim();
    if (!name) { toast(L.needName); f.n.focus(); return; }
    if (!ans) { toast(L.needAns); return; }
    var label = f.querySelector('.opt.on').textContent;
    var args = { p_id: opt.cid, p_name: name.slice(0, 80), p_answer: ans === 'no' ? 'no' : 'yes', p_answer_text: label.slice(0, 80), p_guests: ans === 'no' ? 0 : (ans === 'plus' ? n : 1), p_tag: (opt.guest || '').slice(0, 60) };
    if (opt.cid) rpcRetry('submit_rsvp', args);
    try { localStorage.setItem(key, JSON.stringify({ n: name, a: ans })); } catch (e2) {}
    ok.textContent = (ans === 'no' ? L.thanksNo : L.thanks) + (opt.cid ? '' : ' ' + L.demo);
    ok.hidden = false; f.classList.add('done');
  };
}
function wishForm(f, doc, opt, L) {
  var ok = f.querySelector('.ok');
  f.onsubmit = function (e) {
    e.preventDefault();
    var name = f.n.value.trim(), w = f.w.value.trim();
    if (!name) { toast(L.needName); f.n.focus(); return; }
    if (!w) { toast(L.needWish); f.w.focus(); return; }
    if (opt.cid) {
      rpc('submit_wish', { p_id: opt.cid, p_name: name.slice(0, 60), p_text: w.slice(0, 300) }).catch(function () {
        return rpcRetry('submit_rsvp', { p_id: opt.cid, p_name: name.slice(0, 80), p_answer: 'yes', p_answer_text: w.slice(0, 80), p_guests: 0, p_tag: 'wish' });
      });
    }
    ok.textContent = L.wishSent + (opt.cid ? '' : ' ' + L.demo); ok.hidden = false; f.classList.add('done'); f.w.value = '';
  };
}
