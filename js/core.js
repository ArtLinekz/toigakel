/* toigakel 2.0 — core: utils, i18n, storage, router, sheets, cloud */
'use strict';
var $ = function (id) { return document.getElementById(id); };
var qa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var uid = function (n) { var a = 'abcdefghijkmnpqrstuvwxyz23456789', s = ''; for (var i = 0; i < (n || 8); i++) s += a.charAt(Math.floor(Math.random() * a.length)); return s; };
var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
var money = function (n) { return String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸'; };

/* ---------- settings the owner fills ---------- */
var SITE = {
  name: 'toigakel',
  wa: '77066106272',                       // WhatsApp for support
  kaspi: { owner: 'Ақжол Ж.', qr: 'https://qr.kaspi.kz/17224032603763181553284914131428617899212' },
  price: { std: 1490, vip: 2490, pro: 7990 },
  keepDays: 180,                           // how long a paid invitation stays online
  legal: { name: '', bin: '', addr: '', email: '' }
};

/* ---------- storage ---------- */
var DB = { lang: '', drafts: [], seen: 0 };
(function () { try { var x = JSON.parse(localStorage.getItem('tg2') || 'null'); if (x) DB = Object.assign(DB, x); } catch (e) {} })();
var saveT = 0;
function save(now) {
  clearTimeout(saveT);
  var f = function () { try { localStorage.setItem('tg2', JSON.stringify(DB)); } catch (e) { toast(T('Память телефона заполнена. Удалите лишние фото.', 'Телефон жады толды. Артық фотоларды өшіріңіз.')); } };
  if (now) f(); else saveT = setTimeout(f, 250);
}
/* every invitation belongs to the Google account it was made or paid in; other accounts never see it */
function mine() { var me = myId(); return DB.drafts.filter(function (d) { return (d.own || '') === me; }); }
function draft(id) { if (LIVE && !AUTH) return null; var me = myId(); for (var i = 0; i < DB.drafts.length; i++) if (DB.drafts[i].id === id && (DB.drafts[i].own || '') === me) return DB.drafts[i]; return null; }

/* ---------- language ---------- */
var LANG = DB.lang || ((navigator.language || '').slice(0, 2) === 'ru' ? 'ru' : 'kk');
function T(ru, kk) { return LANG === 'ru' ? ru : kk; }
/* change language in place: same page, same scroll, the text cross-fades (no reload, no jump to the top) */
var LG_T = 0;
function setLang(l) {
  var app = $('app');
  function draw() {
    LANG = l; DB.lang = l; save(true); document.documentElement.lang = l === 'ru' ? 'ru' : 'kk';
    var y = window.pageYOffset, r = CUR || parseRoute();
    if (window.stopInvite) stopInvite();
    closeSheet(true);
    KEEP_Y = y;
    try { (VIEWS[r.name] || VIEWS.nf)(r.arg, r); } finally { KEEP_Y = null; }
    if (window.fitThumbs) fitThumbs();
    if (window.fxBarSync) fxBarSync();
    window.scrollTo(0, y);
  }
  clearTimeout(LG_T);
  if (RT_RM || !app || !app.firstChild) { draw(); return; }
  app.classList.remove('lg-in'); app.classList.add('lg-out');
  if (window.FX_BT) FX_BT.classList.add('lg-out');
  LG_T = setTimeout(function () {
    draw();
    app.classList.remove('lg-out'); void app.offsetWidth; app.classList.add('lg-in');
    if (window.FX_BT) { FX_BT.classList.remove('lg-out'); FX_BT.classList.add('lg-in'); }
    LG_T = setTimeout(function () { app.classList.remove('lg-in'); if (window.FX_BT) FX_BT.classList.remove('lg-in'); }, 520);
  }, 220);
}
document.documentElement.lang = LANG === 'ru' ? 'ru' : 'kk';

/* ---------- toast ---------- */
var toastT = 0;
function toast(m) {
  var t = $('toast'); if (!t) return;
  t.textContent = m; t.className = 'toast on';
  clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'toast'; }, 2600);
}

/* ---------- bottom sheet ---------- */
var sheetClose = null;
function sheet(html, opt) {
  opt = opt || {};
  closeSheet(true);
  var w = document.createElement('div');
  w.className = 'sh-wrap' + (opt.full ? ' full' : '');
  w.id = 'sheet';
  w.innerHTML = '<div class="sh-bg" data-x></div><div class="sh" role="dialog" aria-modal="true"' + (opt.title ? ' aria-label="' + esc(opt.title) + '"' : '') + '>' +
    '<div class="sh-h"><span class="sh-grip"></span>' + (opt.title ? '<b>' + esc(opt.title) + '</b>' : '<b></b>') +
    '<button class="ib sh-x" data-x aria-label="' + T('Закрыть', 'Жабу') + '">' + IC.x + '</button></div>' +
    '<div class="sh-b">' + html + '</div></div>';
  document.body.appendChild(w);
  document.body.classList.add('noscroll');
  w.addEventListener('click', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-x') || (e.target.closest && e.target.closest('[data-x]'))) closeSheet(); });
  sheetClose = opt.onClose || null;
  setTimeout(function () { w.classList.add('on'); }, 10);
  return w.querySelector('.sh-b');
}
function closeSheet(quiet) {
  var w = $('sheet'); if (!w) return;
  w.id = ''; w.classList.remove('on');
  document.body.classList.remove('noscroll');
  setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 260);
  var f = sheetClose; sheetClose = null; if (f && !quiet) f();
}
function confirmBox(text, yes, onYes) {
  var b = sheet('<p class="lead">' + esc(text) + '</p><div class="row2"><button class="btn o" data-x>' + T('Отмена', 'Бас тарту') + '</button><button class="btn" id="cfY">' + esc(yes) + '</button></div>');
  b.querySelector('#cfY').onclick = function () { closeSheet(true); onYes(); };
}

/* ---------- icons ---------- */
var svgI = function (p, extra) { return '<svg viewBox="0 0 24 24" aria-hidden="true" ' + (extra || '') + '>' + p + '</svg>'; };
var IC = {
  x: svgI('<path d="M6 6l12 12M18 6L6 18"/>'),
  menu: svgI('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  back: svgI('<path d="M15 5l-7 7 7 7"/>'),
  eye: svgI('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  share: svgI('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'),
  undo: svgI('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>'),
  redo: svgI('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>'),
  text: svgI('<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'),
  layers: svgI('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>'),
  music: svgI('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
  mail: svgI('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  down: svgI('<path d="M7 6l5 5 5-5M7 13l5 5 5-5"/>'),
  palette: svgI('<path d="M12 3a9 9 0 100 18c1.1 0 1.6-.8 1.6-1.6 0-1-.8-1.3-.8-2.2 0-.9.7-1.4 1.6-1.4H17a4 4 0 004-4c0-4.9-4-8.8-9-8.8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>'),
  globe: svgI('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
  photo: svgI('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
  info: svgI('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  brush: svgI('<path d="M4 20c3 0 5-1.5 5-4a3 3 0 00-3-3c-1.7 0-2 1.5-2 3 0 2-1 3-1 4h1z"/><path d="M9 13l10-10 2 2-10 10"/>'),
  up: svgI('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  dn: svgI('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  hide: svgI('<path d="M3 3l18 18"/><path d="M10.6 6.1A10 10 0 0112 6c6.4 0 10 6 10 6a17 17 0 01-3 3.6M6.2 7.4C3.6 9.2 2 12 2 12s3.6 6 10 6a9.7 9.7 0 004.3-1"/>'),
  trash: svgI('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  plus: svgI('<path d="M12 5v14M5 12h14"/>'),
  check: svgI('<path d="M5 12l5 5 9-10"/>'),
  copy: svgI('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>'),
  logout: svgI('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/>'),
  users: svgI('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.7-3.6 3.3-5.5 6.5-5.5s5.8 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.4 0 4 1.4 4.5 4"/>'),
  heart: svgI('<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.2 12 20 12 20z"/>'),
  edit: svgI('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/>'),
  video: svgI('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>'),
  site: svgI('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>'),
  play: svgI('<path d="M8 5v14l11-7z"/>', 'class="fill"'),
  pause: svgI('<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>', 'class="fill"'),
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>',
  tg: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M21.5 4.2L2.9 11.4c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.4-1.4zM9 14.1l9.5-6c.5-.3.9-.1.5.2l-7.8 7.1-.3 3.3L9 14.1z"/></svg>'
};

/* ---------- dates ---------- */
var MON = {
  kk: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  ruN: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
var WD = { kk: ['дс', 'сс', 'ср', 'бс', 'жм', 'сн', 'жс'], ru: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'], en: ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'] };
var WDF = {
  kk: ['дүйсенбі', 'сейсенбі', 'сәрсенбі', 'бейсенбі', 'жұма', 'сенбі', 'жексенбі'],
  ru: ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
};
function pd(s) { var p = String(s || '').split('-'); if (p.length !== 3) return null; var d = new Date(+p[0], +p[1] - 1, +p[2]); return isNaN(d) ? null : d; }
function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function fmtDate(s, l) {
  var d = pd(s); if (!d) return '';
  if (l === 'ru') return d.getDate() + ' ' + MON.ru[d.getMonth()] + ' ' + d.getFullYear();
  if (l === 'en') return MON.en[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  return d.getFullYear() + ' жылғы ' + d.getDate() + ' ' + MON.kk[d.getMonth()];
}
function fmtDots(s) { var d = pd(s); if (!d) return ''; return String(d.getDate()).padStart(2, '0') + ' · ' + String(d.getMonth() + 1).padStart(2, '0') + ' · ' + d.getFullYear(); }
function wday(s, l) { var d = pd(s); if (!d) return ''; return WDF[l || 'kk'][(d.getDay() + 6) % 7]; }

/* ---------- images ---------- */
function readImage(file, max, cb, q, fail) {   // fail: optional, called when the photo can't be read
  fail = fail || function () {};
  if (!file) { fail(); return; }
  if (!/^image\//.test(file.type || 'image/')) { toast(T('Это не фото', 'Бұл фото емес')); fail(); return; }
  var r = new FileReader();
  r.onload = function () {
    var im = new Image();
    im.onload = function () {
      var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, max / Math.max(w, h));
      var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      var u = '';
      try { u = c.toDataURL('image/jpeg', q || 0.8); } catch (e) { toast(T('Не удалось прочитать фото', 'Фотоны оқу мүмкін болмады')); fail(); return; }
      cb(u);
    };
    im.onerror = function () { toast(T('Не удалось открыть фото (HEIC?). Сохраните как JPEG.', 'Фото ашылмады (HEIC?). JPEG етіп сақтаңыз.')); fail(); };
    im.src = r.result;
  };
  r.onerror = function () { fail(); };
  r.readAsDataURL(file);
}
function pickFile(accept, cb, multi) {   // multi: cb gets an array of files
  var i = document.createElement('input'); i.type = 'file'; i.accept = accept || 'image/*';
  if (multi) i.multiple = true;
  i.style.cssText = 'position:fixed;left:-9999px;top:0';
  document.body.appendChild(i);
  i.onchange = function () {
    var fs = i.files ? Array.prototype.slice.call(i.files) : []; document.body.removeChild(i);
    if (!fs.length) return;
    if (multi) cb(fs); else cb(fs[0]);
  };
  i.click();
}

/* ---------- copy / share ---------- */
function copyText(t, ok) {
  var done = function () { toast(ok || T('Скопировано', 'Көшірілді')); };
  if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t).then(done, function () { fallback(); }); return; }
  fallback();
  function fallback() {
    var a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length);
    try { document.execCommand('copy'); done(); } catch (e) { prompt(T('Скопируйте:', 'Көшіріп алыңыз:'), t); }
    document.body.removeChild(a);
  }
}
function shareLink(url, text) {
  if (navigator.share) { navigator.share({ title: SITE.name, text: text || '', url: url }).catch(function () {}); return; }
  copyText((text ? text + '\n' : '') + url, T('Ссылка скопирована', 'Сілтеме көшірілді'));
}
var waLink = function (text, phone) { return 'https://wa.me/' + (phone || '') + '?text=' + encodeURIComponent(text); };
var tgLink = function (url, text) { return 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text || ''); };
function qrSvg(t) { try { var q = qrcode(0, 'M'); q.addData(t); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) { return ''; } }

/* ---------- cloud (same Supabase project as toigakel 1) ---------- */
var SB = { u: 'https://hursjefrhwfgdzvxyabo.supabase.co', k: 'sb_publishable_hkV1ZkNqD2uV6RHupz87Aw_cIBqrmt6' };
var LIVE = /(^|\.)toigakel\.kz$|^toigakel(-v2)?\.onrender\.com$/.test(location.hostname);   // only the real domain signs in and saves to the cloud
var AUTH = null, ME = null;
try { AUTH = JSON.parse(localStorage.getItem('tg_auth') || 'null'); } catch (e) {}
(function () {   // OAuth return: #access_token=...
  var h = location.hash;
  if (/access_token=/.test(h)) {
    var p = {}; h.slice(1).split('&').forEach(function (kv) { var a = kv.split('='); p[a[0]] = sdec(a[1] || ''); });
    AUTH = { access_token: p.access_token, refresh_token: p.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (+p.expires_in || 3600) };
    try { localStorage.setItem('tg_auth', JSON.stringify(AUTH)); } catch (e) {}
    var back = ''; try { back = localStorage.getItem('tg2_back') || ''; localStorage.removeItem('tg2_back'); } catch (e) {}
    history.replaceState(null, '', location.pathname + (back || '#/my'));
  }
})();
async function tok() {
  if (!AUTH) return null;
  if (AUTH.expires_at - 90 < Date.now() / 1000) {
    try {
      var r = await fetch(SB.u + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB.k, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: AUTH.refresh_token }) });
      if (!r.ok) throw 0; var j = await r.json();
      AUTH = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (j.expires_in || 3600) };
      localStorage.setItem('tg_auth', JSON.stringify(AUTH));
    } catch (e) { AUTH = null; localStorage.removeItem('tg_auth'); return null; }
  }
  return AUTH.access_token;
}
async function api(path, o) {
  o = o || {};
  var t = await tok();
  var hd = Object.assign({ apikey: SB.k }, o.body ? { 'Content-Type': 'application/json' } : {}, o.headers || {});
  hd.Authorization = 'Bearer ' + (t || SB.k);
  var go1 = function () { return fetch(SB.u + path, { method: o.method || 'GET', headers: hd, body: o.body ? JSON.stringify(o.body) : undefined }); };
  var r;
  try { r = await go1(); } catch (e) {   // Safari's "Load failed": the connection dropped; try once more
    if ((o.method || 'GET') !== 'GET') throw e;
    await new Promise(function (ok) { setTimeout(ok, 800); }); r = await go1();
  }
  if (!r.ok) { var m = 'HTTP ' + r.status; try { var j = await r.json(); m = j.message || j.error_description || j.msg || m; } catch (e) {} throw new Error(m); }
  var tx = await r.text(); return tx ? JSON.parse(tx) : null;
}
var rpc = function (fn, args) { return api('/rest/v1/rpc/' + fn, { method: 'POST', body: args || {} }); };
function login(back, prov) {
  if (!LIVE) { toast(T('Вход работает на основном сайте. Здесь всё сохраняется на телефоне.', 'Кіру негізгі сайтта жұмыс істейді. Мұнда бәрі телефонда сақталады.')); return; }
  try { localStorage.setItem('tg2_back', back || location.hash); } catch (e) {}
  location.href = SB.u + '/auth/v1/authorize?provider=' + (prov || 'google') + '&redirect_to=' + encodeURIComponent(location.origin + location.pathname);
}
var MYID = { t: '', id: '' };
function myId() {
  if (!AUTH || !AUTH.access_token) return '';
  if (MYID.t === AUTH.access_token) return MYID.id;
  var id = '';
  try { var p = AUTH.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; id = JSON.parse(atob(p)).sub || ''; } catch (e) {}
  if (id) MYID = { t: AUTH.access_token, id: id };
  return id || MYID.id;
}
/* drafts made before signing in on this phone join the account that signs in */
function claimDrafts() { var me = myId(); if (!me) return; var ch = 0; DB.drafts.forEach(function (d) { if (!d.own) { d.own = me; ch = 1; } }); if (ch) save(true); }
if (AUTH && LIVE) claimDrafts();
function logout() { AUTH = null; ME = null; MYID = { t: '', id: '' }; try { localStorage.removeItem('tg_auth'); localStorage.removeItem('tg2_me'); } catch (e) {} route(); }
if (AUTH && LIVE) setTimeout(function () { meLoad(); }, 0);
async function meLoad() {
  if (!AUTH) return null;
  try { ME = await api('/auth/v1/user'); } catch (e) { ME = null; }
  if (ME) { try { localStorage.setItem('tg2_me', JSON.stringify({ n: meName(), e: ME.email || '' })); } catch (e) {} accPaint(); }
  return ME;
}
/* ---------- account: avatar with the first letter, in its own colour ---------- */
var ACC_C = ['#B5562F', '#2E7D6B', '#5B5EA6', '#A23B72', '#C08A1E', '#3B7EA1', '#7A5C3E', '#4F7A28'];
function meName() {
  var m = ME && ME.user_metadata || {};
  if (ME) return m.full_name || m.name || (ME.email || '').split('@')[0] || '';
  try { return (JSON.parse(localStorage.getItem('tg2_me') || 'null') || {}).n || ''; } catch (e) { return ''; }
}
function meMail() {
  if (ME) return ME.email || '';
  try { return (JSON.parse(localStorage.getItem('tg2_me') || 'null') || {}).e || ''; } catch (e) { return ''; }
}
function accAvatar(cls) {
  var n = meName() || meMail() || '?', key = meMail() || n, h = 0;
  for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 9973;
  return '<span class="av ' + (cls || '') + '" style="background:' + ACC_C[h % ACC_C.length] + '" aria-hidden="true">' + esc(n.charAt(0).toUpperCase()) + '</span>';
}
function accBtn() {
  if (!LIVE || AUTH) return '';
  return '<button class="inb" onclick="login()" aria-label="' + T('Войти через Google', 'Google арқылы кіру') + '">' + (window.GIC || '') + '<span class="inb-s">' + T('Войти', 'Кіру') + '</span></button>';
}
function accPaint() { qa('.rl-acc .av').forEach(function (a) { a.outerHTML = accAvatar(); }); qa('.rl-acc .rl-t').forEach(function (t) { t.textContent = (meName() || T('Аккаунт', 'Аккаунт')).split(' ')[0]; }); }
function accSheet() {
  sheet('<div class="acs">' + accAvatar('av-l') + '<b class="acs-n">' + esc(meName() || T('Аккаунт', 'Аккаунт')) + '</b>' +
    (meMail() ? '<span class="acs-e">' + esc(meMail()) + '</span>' : '') +
    '<p class="mut">' + T('Вы вошли через Google', 'Сіз Google арқылы кірдіңіз') + '</p>' +
    '<button class="btn o wide" id="acOut">' + IC.logout + T('Выйти', 'Шығу') + '</button></div>', { title: T('Аккаунт', 'Аккаунт') });
  var o = $('acOut'); if (o) o.onclick = function () { closeSheet(); logout(); toast(T('Вы вышли из аккаунта', 'Аккаунттан шықтыңыз')); };
}
var CLOUD = function () { return LIVE && !!AUTH; };

/* ---------- router ---------- */
var VIEWS = { i0: function () {} }, CUR = { name: '', arg: '' };
function sdec(x) { try { return decodeURIComponent(x); } catch (e) { return x; } }
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function parseRoute() {
  if (/^#i=/.test(location.hash)) { location.replace('/v1.html' + location.hash); return { name: 'i0', arg: '' }; }   // toigakel 1 links that carry the whole invitation
  var h = location.hash.replace(/^#\/?/, '');
  if (/^i-/.test(h)) {   // guest links of toigakel 1 style: #i-<id>&g=Name
    var ps = h.slice(2).split('&'), g0 = '';
    ps.slice(1).forEach(function (kv) { if (kv.indexOf('g=') === 0) g0 = sdec(kv.slice(2)); });
    return { name: 'i', arg: ps[0].replace(/[^A-Za-z0-9_-]/g, ''), guest: g0 };
  }
  var gIdx = h.indexOf('#g='); var guest = '';
  if (h.indexOf('g=') === 0) { guest = sdec(h.slice(2)); h = ''; }
  if (gIdx > -1) { guest = sdec(h.slice(gIdx + 3)); h = h.slice(0, gIdx); }
  if (h === 'cat') h = 'cat/';
  var p = h.split('/');
  // short guest links: /<slug>  or /?i=<id>
  var path = location.pathname.replace(/^\/+|\/+$/g, '');
  var qi = (location.search.match(/[?&]i=([A-Za-z0-9_-]{4,64})/) || [])[1];
  if (qi) return { name: 'i', arg: qi, guest: guest };
  if (path && /^[A-Za-z0-9_-]{3,64}$/.test(path) && !/^(index\.html)$/.test(path)) return { name: 'i', arg: path, guest: guest };
  return { name: p[0] || 'home', arg: p.slice(1).join('/'), guest: guest };
}
/* soft page change: old page fades out, new one fades in; header and bottom bar stay */
var RT_TF = { home: 1, cat: 1, c: 1, prices: 1, faq: 1, my: 1, about: 1, contacts: 1, offer: 1, privacy: 1, refund: 1, music: 1, nf: 1, guests: 1, done: 1 };
var RT_T = 0, RT_N = 0, RT_L = 0, RT_RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
function routeDraw(r) {
  var v = VIEWS[r.name] || VIEWS.nf, app = $('app');
  document.body.setAttribute('data-view', r.name);
  app.classList.remove('pg-out');
  RT_L = Date.now();
  v(r.arg, r);
  if (!RT_N++ || RT_RM) return;
  app.classList.remove('pg-in'); app.classList.toggle('pg-tf', !!RT_TF[r.name]); void app.offsetWidth; app.classList.add('pg-in');
  clearTimeout(app._pgi); app._pgi = setTimeout(function () { app.classList.remove('pg-in'); app.classList.remove('pg-tf'); }, 680);
}
function route() {
  var r = parseRoute(), app = $('app');
  if (window.stopInvite) stopInvite();
  closeSheet(true);
  CUR = r;
  if (window.fxBarSync) fxBarSync();
  clearTimeout(RT_T);
  if (!RT_N || RT_RM || !app.firstChild || Date.now() - RT_L < 400) { routeDraw(r); return; }
  var prev = document.body.getAttribute('data-view');
  app.classList.remove('pg-in'); app.classList.toggle('pg-tf', !!RT_TF[prev]); app.classList.add('pg-out');
  RT_T = setTimeout(function () { routeDraw(CUR); }, 260);
}
window.addEventListener('hashchange', route);

/* scale invitation thumbnails (drawn at 390px wide) to their box */
function fitThumbs() {
  qa('.tsc').forEach(function (t) {
    var w = t.parentNode.clientWidth; if (!w) return;
    var k = w / 390;
    if (t._k === k) return; t._k = k;
    t.style.webkitTransform = t.style.transform = 'scale(' + k + ')';
  });
}
var fitT = 0;
function fitSoon() { clearTimeout(fitT); fitT = setTimeout(fitThumbs, 30); }
window.addEventListener('resize', function () { qa('.tsc').forEach(function (t) { t._k = 0; }); fitSoon(); });
if (window.MutationObserver) new MutationObserver(fitSoon).observe(document.documentElement, { childList: true, subtree: true });

/* own songs on the preview site live in IndexedDB on this phone; OWNU holds a playable blob URL per draft */
var OWNU = {};
function idbOpen(cb) {
  try {
    var r = window.indexedDB.open('tg2', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('f'); };
    r.onsuccess = function () { cb(r.result); };
    r.onerror = function () { cb(null); };
  } catch (e) { cb(null); }
}
function idbPut(k, v, cb) {
  idbOpen(function (db) {
    if (!db) { cb(false); return; }
    try { var t = db.transaction('f', 'readwrite'); t.objectStore('f').put(v, k); t.oncomplete = function () { cb(true); }; t.onerror = t.onabort = function () { cb(false); }; } catch (e) { cb(false); }
  });
}
function idbGet(k, cb) {
  idbOpen(function (db) {
    if (!db) { cb(null); return; }
    try { var r = db.transaction('f', 'readonly').objectStore('f').get(k); r.onsuccess = function () { cb(r.result || null); }; r.onerror = function () { cb(null); }; } catch (e) { cb(null); }
  });
}
function ownPreload(cb) {
  var need = (DB.drafts || []).filter(function (d) { return d.music === 'own' && d.mu && d.mu.local && !OWNU[d.id]; });
  if (!need.length) { cb(); return; }
  var left = need.length, fired = false;
  var fin = function () { if (!fired) { fired = true; cb(); } };
  setTimeout(fin, 1500);
  need.forEach(function (d) { idbGet('own_' + d.id, function (b) { if (b) OWNU[d.id] = URL.createObjectURL(b); if (--left === 0) fin(); }); });
}
