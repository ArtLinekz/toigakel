/* toigakel 2.0 — interface effects: sliding tab highlight, glowing toggles, glass menu, bottom tab bar */
'use strict';
var FX_RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

IC.home = svgI('<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>');
IC.tag = svgI('<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.5"/>');
IC.help = svgI('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .6-1.5 1.2-1.5 2.3"/><circle cx="12" cy="17" r=".6"/>');
IC.about = svgI('<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 3.6-6 7-6s6 2 7 6"/>');
IC.phone = svgI('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>');

/* ---------- sliding highlight under the active tab ---------- */
function fxKids(box) {
  var out = [], c = box.children;
  for (var i = 0; i < c.length; i++) if (c[i].className !== 'ind' && c[i].tagName !== 'I') out.push(c[i]);
  return out;
}
function fxInd(box) {
  var ind = box._ind;
  if (!ind) {
    ind = document.createElement('i'); ind.className = 'ind'; ind.setAttribute('aria-hidden', 'true');
    box.insertBefore(ind, box.firstChild); box._ind = ind; box.classList.add('has-ind', 'nt');
  }
  var on = null, k = fxKids(box);
  for (var i = 0; i < k.length; i++) if (k[i].classList.contains('on')) { on = k[i]; break; }
  if (!on || !on.offsetWidth) { if (!on) { ind.style.opacity = '0'; box._p = ''; } return; }
  var p = on.offsetLeft + ',' + on.offsetTop + ',' + on.offsetWidth + ',' + on.offsetHeight;
  if (box._p === p) return;
  var first = !box._p; box._p = p;
  if (first) box.classList.add('nt');
  var t = 'translate(' + on.offsetLeft + 'px,' + on.offsetTop + 'px)';
  ind.style.webkitTransform = ind.style.transform = t;
  ind.style.width = on.offsetWidth + 'px'; ind.style.height = on.offsetHeight + 'px'; ind.style.opacity = '1';
  if (first) setTimeout(function () { box.classList.remove('nt'); }, 40);
  else if (box.scrollWidth > box.clientWidth + 4) {
    var want = on.offsetLeft - (box.clientWidth - on.offsetWidth) / 2;
    fxScrollX(box, Math.max(0, Math.min(want, box.scrollWidth - box.clientWidth)));
  }
}
function fxScrollX(el, to) {
  if (FX_RM || !window.requestAnimationFrame) { el.scrollLeft = to; return; }
  var from = el.scrollLeft, t0 = 0;
  function st(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 300); k = 1 - Math.pow(1 - k, 3); el.scrollLeft = from + (to - from) * k; if (k < 1) requestAnimationFrame(st); }
  requestAnimationFrame(st);
}
function fxScan() { qa('.seg, .chips, .bt-in').forEach(fxInd); }
var fxQ = 0;
function fxSoon() { if (fxQ) return; fxQ = 1; (window.requestAnimationFrame || setTimeout)(function () { fxQ = 0; fxScan(); }, 16); }
if (window.MutationObserver) new MutationObserver(fxSoon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
window.addEventListener('resize', function () { qa('.has-ind').forEach(function (b) { b._p = ''; }); fxSoon(); });
window.addEventListener('load', function () { qa('.has-ind').forEach(function (b) { b._p = ''; }); fxSoon(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { qa('.has-ind').forEach(function (b) { b._p = ''; }); fxSoon(); });

/* ---------- glowing toggle with sparkles ---------- */
document.addEventListener('change', function (e) {
  var t = e.target;
  if (!t || t.type !== 'checkbox' || !t.closest) return;
  var lb = t.closest('.tg'); if (!lb || !t.checked || FX_RM) return;
  for (var i = 0; i < 14; i++) (function (i) {
    var s = document.createElement('i'); s.className = 'spk';
    var a = Math.random() * Math.PI * 2, r = 10 + Math.random() * 16;
    s.style.left = (34 + Math.random() * 8) + 'px'; s.style.top = (12 + Math.random() * 8) + 'px';
    lb.appendChild(s);
    setTimeout(function () {
      var tr = 'translate(' + Math.round(Math.cos(a) * r) + 'px,' + Math.round(Math.sin(a) * r) + 'px) scale(.2)';
      s.style.webkitTransform = s.style.transform = tr; s.style.opacity = '0';
    }, 20 + i * 12);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 900);
  })(i);
}, true);

/* ---------- glass side menu ---------- */
function fxMenu() {
  closeSheet(true);
  var old = $('sbm'); if (old) old.parentNode.removeChild(old);
  var n = DB.drafts.length, cur = CUR ? CUR.name : '';
  var items = [
    ['#/', 'home', IC.home, T('Главная', 'Басты бет')],
    ['#/cat', 'cat', IC.layers, T('Дизайны', 'Дизайндар'), '31'],
    ['#/my', 'my', IC.mail, T('Мои приглашения', 'Менің шақыруларым'), n ? String(n) : ''],
    ['#/prices', 'prices', IC.tag, T('Цены', 'Бағалар')],
    ['#/faq', 'faq', IC.help, T('Вопросы и ответы', 'Сұрақ-жауап')],
    ['#/about', 'about', IC.about, T('О нас', 'Біз туралы')],
    ['#/contacts', 'contacts', IC.phone, T('Контакты', 'Байланыс')]
  ];
  var w = document.createElement('div');
  w.className = 'sb-wrap'; w.id = 'sbm';
  w.innerHTML = '<div class="sb-bg" data-x></div><nav class="sb" aria-label="' + T('Меню', 'Мәзір') + '">' +
    '<div class="sb-h"><a class="brand" href="#/" data-x>' + LOGO + '<span>toigakel</span></a><button class="ib sb-x" data-x aria-label="' + T('Закрыть', 'Жабу') + '">' + IC.x + '</button></div>' +
    '<div class="sb-l">' + items.map(function (x) {
      return '<a href="' + x[0] + '" data-x class="' + (cur === x[1] ? 'on' : '') + '"><span class="sb-i">' + x[2] + (x[4] ? '<em>' + x[4] + '</em>' : '') + '</span><span>' + x[3] + '</span></a>';
    }).join('') + '</div>' +
    '<a class="sb-cta" href="#/cat" data-x><span>' + T('Создать приглашение', 'Шақыру жасау') + '</span>' + IC.plus + '</a>' +
    '<div class="sb-f"><div class="seg"><button class="' + (LANG === 'kk' ? 'on' : '') + '" data-lg="kk">Қазақша</button><button class="' + (LANG === 'ru' ? 'on' : '') + '" data-lg="ru">Русский</button></div>' +
    '<a class="btn o s wide" href="https://wa.me/' + SITE.wa + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a></div></nav>';
  document.body.appendChild(w);
  document.body.classList.add('noscroll');
  var close = function () { w.classList.remove('on'); document.body.classList.remove('noscroll'); setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 320); };
  w.addEventListener('click', function (e) {
    var lg = e.target.closest && e.target.closest('[data-lg]');
    if (lg) { close(); setLang(lg.getAttribute('data-lg')); return; }
    if (e.target.closest && e.target.closest('[data-x]')) close();
  });
  setTimeout(function () { w.classList.add('on'); }, 10);
}
window.addEventListener('hashchange', function () { var w = $('sbm'); if (w) { document.body.classList.remove('noscroll'); w.parentNode.removeChild(w); } });

/* ---------- glass bottom tab bar (phones) ---------- */
function fxBar() {
  var cur = CUR ? CUR.name : 'home', n = DB.drafts.length;
  var it = [['#/', 'home', IC.home, T('Главная', 'Басты')], ['#/cat', 'cat', IC.layers, T('Дизайны', 'Дизайндар')], ['#/prices', 'prices', IC.tag, T('Цены', 'Бағалар')], ['#/faq', 'faq', IC.help, T('Вопросы', 'Сұрақтар')]];
  return '<nav class="bt" aria-label="' + T('Разделы', 'Бөлімдер') + '"><div class="bt-in">' + it.map(function (x) {
    return '<a href="' + x[0] + '" aria-label="' + x[3] + '" class="' + (cur === x[1] ? 'on' : '') + '">' + x[2] + '<span>' + x[3] + '</span></a>';
  }).join('') + '</div><a class="bt-my' + (cur === 'my' ? ' on' : '') + '" href="#/my" aria-label="' + T('Мои приглашения', 'Менің шақыруларым') + '">' + IC.mail + (n ? '<em>' + n + '</em>' : '') + '</a></nav>';
}
