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
function fxScan() { fxBarSync(); qa('.seg, .chips, .bt-in').forEach(fxInd); }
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
  var n = (LIVE && !AUTH) ? 0 : mine().length, cur = CUR ? CUR.name : '';
  if (cur === 'c') cur = 'cat';
  var items = [
    ['#/', 'home', IC.home, T('Главная', 'Басты бет'), '', T('Главная', 'Басты')],
    ['#/cat', 'cat', IC.layers, T('Дизайны', 'Дизайндар'), '', T('Дизайны', 'Дизайндар')],
    ['#/my', 'my', IC.mail, T('Мои приглашения', 'Менің шақыруларым'), n ? String(n) : '', T('Мои', 'Менікі')],
    ['#/prices', 'prices', IC.tag, T('Цены', 'Бағалар'), '', T('Цены', 'Бағалар')],
    ['#/faq', 'faq', IC.help, T('Вопросы и ответы', 'Сұрақ-жауап'), '', T('Вопросы', 'Сұрақтар')],
    ['#/about', 'about', IC.about, T('О нас', 'Біз туралы'), '', T('О нас', 'Біз туралы')],
    ['#/contacts', 'contacts', IC.phone, T('Контакты', 'Байланыс'), '', T('Контакты', 'Байланыс')]
  ];
  var k = 0, st = function () { return ' style="-webkit-transition-delay:' + (k * 28) + 'ms;transition-delay:' + (k++ * 28) + 'ms"'; };
  var w = document.createElement('div');
  w.className = 'sb-wrap'; w.id = 'sbm';
  w.innerHTML = '<div class="sb-bg" data-x></div><nav class="rail" aria-label="' + T('Меню', 'Мәзір') + '">' +
    '<button class="rl-b rl-x" data-x aria-label="' + T('Закрыть', 'Жабу') + '"' + st() + '>' + IC.x + '</button><i class="rl-sep"></i>' +
    (!LIVE ? '' : AUTH ? '<button class="rl-b rl-acc" id="rlAcc" aria-label="' + esc(meName() || T('Мой аккаунт', 'Менің аккаунтым')) + '"' + st() + '>' + accAvatar() + '<span class="rl-t">' + esc((meName() || T('Аккаунт', 'Аккаунт')).split(' ')[0]) + '</span></button><i class="rl-sep"></i>' :
      '<button class="rl-b rl-acc" id="rlIn" aria-label="' + T('Войти через Google', 'Google арқылы кіру') + '"' + st() + '><span class="av av0" aria-hidden="true">' + (window.GIC || IC.users) + '</span><span class="rl-t">' + T('Войти', 'Кіру') + '</span></button><i class="rl-sep"></i>') +
    items.map(function (x) {
      var on = cur === x[1];
      return '<a href="' + x[0] + '" data-go data-r="' + x[1] + '" class="rl-b' + (on ? ' on' : '') + '" aria-label="' + x[3] + '"' + (on ? ' aria-current="page"' : '') + st() + '>' + x[2] + (x[4] ? '<em>' + x[4] + '</em>' : '') + '<span class="rl-t">' + x[5] + '</span></a>';
    }).join('') +
    '<i class="rl-sep"></i><a class="rl-b rl-cta" href="#/cat" data-go aria-label="' + T('Создать приглашение', 'Шақыру жасау') + '"' + st() + '>' + IC.plus + '<span class="rl-t">' + T('Создать', 'Жасау') + '</span></a>' +
    '<div class="rl-row"' + st() + '><a class="rl-b rl-wa" href="https://wa.me/' + SITE.wa + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + IC.wa + '</a></div></nav>';
  document.body.appendChild(w);
  document.body.classList.add('noscroll');
  var rin = w.querySelector('#rlIn'); if (rin) rin.onclick = function () { rin.disabled = true; login(); };
  var rac = w.querySelector('#rlAcc'); if (rac) rac.onclick = function () { if (w._close) w._close(); setTimeout(accSheet, 200); };
  w._close = function () {
    if (w._gone) return; w._gone = 1; w.id = '';
    w.classList.remove('on'); document.body.classList.remove('noscroll');
    setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 460);
  };
  w.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    var a = t.closest('[data-go]');
    if (a) { e.preventDefault(); w._pick(a); return; }
    if (t.closest('[data-x]')) w._close();
  });
  var rail = w.querySelector('.rail'), hv = null, moved = false, sy = 0;
  function hvSet(el) { if (hv === el) return; if (hv) hv.classList.remove('hv'); hv = el; if (hv) hv.classList.add('hv'); }
  rail.addEventListener('touchstart', function (e) { moved = false; sy = e.touches[0].clientY; }, { passive: true });
  rail.addEventListener('touchmove', function (e) {
    var t = e.touches[0]; if (!moved && Math.abs(t.clientY - sy) < 8) return;
    moved = true; e.preventDefault();
    var el = document.elementFromPoint(t.clientX, t.clientY);
    hvSet(el && el.closest ? el.closest('.rl-b[data-go]') : null);
  }, { passive: false });
  rail.addEventListener('touchend', function (e) {
    if (!moved) return; e.preventDefault();
    var a = hv; hvSet(null);
    if (a) w._pick(a);
  }, { passive: false });
  rail.addEventListener('touchcancel', function () { moved = false; hvSet(null); });
  w._pick = function (a) {
    var r = a.getAttribute('data-r');
    if (r) qa('.rl-b[data-r]', w).forEach(function (b) { var on = b === a; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    go(a.getAttribute('href'));
  };
  w._sync = function () {
    var c = CUR ? CUR.name : ''; if (c === 'c') c = 'cat';
    qa('.rl-b[data-r]', w).forEach(function (b) { var on = b.getAttribute('data-r') === c; if (b.classList.contains('on') !== on) b.classList.toggle('on', on); });
  };
  (window.requestAnimationFrame || setTimeout)(function () { setTimeout(function () { w.classList.add('on'); }, 16); });
}
window.addEventListener('hashchange', function () { var w = $('sbm'); if (w && w._sync) setTimeout(w._sync, 0); });

/* ---------- glass bottom tab bar (phones) ----------
   The bar lives outside #app and is built once, so moving between pages only
   moves the highlight (it slides) instead of redrawing the whole bar. */
function fxBar() { return '<i class="bt-mark" hidden></i>'; }
var FX_BT = null, FX_BTL = '';
function fxBarBuild() {
  var it = [['#/', 'home', IC.home, T('Главная', 'Басты')], ['#/cat', 'cat', IC.layers, T('Дизайны', 'Дизайндар')], ['#/prices', 'prices', IC.tag, T('Цены', 'Бағалар')], ['#/faq', 'faq', IC.help, T('Вопросы', 'Сұрақтар')]];
  var n = document.createElement('nav'); n.className = 'bt'; n.id = 'bt'; n.setAttribute('aria-label', T('Разделы', 'Бөлімдер'));
  n.innerHTML = '<div class="bt-in">' + it.map(function (x) {
    return '<a href="' + x[0] + '" data-bt="' + x[1] + '">' + x[2] + '<span>' + x[3] + '</span></a>';
  }).join('') + '</div><a class="bt-my" href="#/my" data-bt="my" aria-label="' + T('Мои приглашения', 'Менің шақыруларым') + '">' + IC.mail + '<em></em></a>';
  document.body.appendChild(n); FX_BT = n; FX_BTL = LANG;
  fxBarDrag(n.querySelector('.bt-in'));
}
/* drag the highlight with a finger along the bar: it glides after the finger
   (eased every frame, so it never jitters), the tab under the finger lights up,
   and the page changes only when the finger is lifted over a tab */
function fxBarDrag(box) {
  var x0 = 0, drag = false, w = 0, last = null, tx = 0, cx = 0, ty = 0, raf = 0;
  var RAF = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
  var CAF = window.cancelAnimationFrame || clearTimeout;
  function tabs() { return qa('a[data-bt]', box); }
  function nearest(x) { var k = tabs(), best = null, d = 1e9; for (var i = 0; i < k.length; i++) { var c = k[i].offsetLeft + k[i].offsetWidth / 2, dd = Math.abs(c - x); if (dd < d) { d = dd; best = k[i]; } } return best; }
  function put(x) { var ind = box._ind; ind.style.webkitTransform = ind.style.transform = 'translate(' + x.toFixed(1) + 'px,' + ty + 'px)'; }
  function tick() {
    raf = 0; if (!drag) return;
    cx += (tx - cx) * (FX_RM ? 1 : 0.34);
    if (Math.abs(tx - cx) < 0.3) cx = tx;
    put(cx);
    if (cx !== tx) raf = RAF(tick);
  }
  function hvSet(nb) { if (nb === last) return; if (last) last.classList.remove('hv'); last = nb; if (nb) nb.classList.add('hv'); }
  function stop() { drag = false; if (raf) { CAF(raf); raf = 0; } box.classList.remove('drg'); }
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; drag = false; hvSet(null); }, { passive: true });
  box.addEventListener('touchmove', function (e) {
    var ind = box._ind; if (!ind || e.touches.length !== 1) return;
    var t = e.touches[0];
    if (!drag) {
      if (Math.abs(t.clientX - x0) < 6) return;
      drag = true; box.classList.add('drg'); w = ind.offsetWidth; ty = ind.offsetTop;
      cx = ind.getBoundingClientRect().left - box.getBoundingClientRect().left;
    }
    e.preventDefault();
    var r = box.getBoundingClientRect(), x = t.clientX - r.left;
    tx = Math.max(4, Math.min(box.clientWidth - w - 4, x - w / 2));
    if (!raf) raf = RAF(tick);
    hvSet(nearest(x));
  }, { passive: false });
  box.addEventListener('touchend', function (e) {
    if (!drag) return; e.preventDefault();
    var a = last; stop(); hvSet(null);
    box._p = '';
    if (a) { var h = a.getAttribute('href'); qa('a[data-bt]', box).forEach(function (x) { x.classList.toggle('on', x === a); }); fxSoon(); if (location.hash !== h && !(h === '#/' && (location.hash === '' || location.hash === '#'))) go(h); }
    else fxSoon();
  }, { passive: false });
  box.addEventListener('touchcancel', function () { if (!drag) return; stop(); hvSet(null); box._p = ''; fxSoon(); });
}
/* no long-press link preview or copy menu on the bars and the menu */
document.addEventListener('contextmenu', function (e) { var t = e.target; if (t && t.closest && t.closest('.bt, .rail, .chips, .seg')) e.preventDefault(); });
function fxBarSync() {
  var want = !!document.querySelector('#app .bt-mark');
  if (!want) { if (FX_BT) FX_BT.classList.add('off'); return; }
  if (FX_BT && FX_BTL !== LANG) { FX_BT.parentNode.removeChild(FX_BT); FX_BT = null; }
  if (!FX_BT) fxBarBuild();
  FX_BT.classList.remove('off');
  var cur = CUR ? CUR.name : 'home';
  if (cur === 'c') cur = 'cat';
  qa('[data-bt]', FX_BT).forEach(function (a) {
    var on = a.getAttribute('data-bt') === cur;
    if (a.classList.contains('on') !== on) a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  var em = FX_BT.querySelector('.bt-my em'), k = String(((LIVE && !AUTH) ? 0 : mine().length) || '');
  if (em.textContent !== k) { em.textContent = k; em.style.display = k ? '' : 'none'; }
}

