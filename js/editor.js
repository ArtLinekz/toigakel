/* toigakel 2.0 — editor: tap any text to change it, tap a photo to replace it */
'use strict';
var ED = { doc: null, lang: 'kk', undo: [], redo: [], snapT: 0, last: '' };

function getPath(o, path) { var p = path.split('.'); for (var i = 0; i < p.length; i++) { if (o == null) return undefined; o = o[p[i]]; } return o; }
function setPath(o, path, v) {
  var p = path.split('.'), k = p.pop();
  for (var i = 0; i < p.length; i++) { if (o[p[i]] == null) o[p[i]] = /^\d+$/.test(p[i + 1] || '') ? [] : {}; o = o[p[i]]; }
  o[k] = v;
}
function setText(doc, path, v, lang) {
  var cur = getPath(doc, path);
  if (/^names\.|\.time$/.test(path)) { setPath(doc, path, v); return; }
  if (cur && typeof cur === 'object') { cur[lang] = v; return; }
  var o = {}; o[lang] = v; if (typeof cur === 'string' && lang !== 'kk') o.kk = cur; setPath(doc, path, o);
}
function edStore() {
  var d = ED.doc; d.updated = Date.now();
  var i = -1; DB.drafts.forEach(function (x, j) { if (x.id === d.id) i = j; });
  if (i < 0) DB.drafts.unshift(d); else DB.drafts[i] = d;
  save();
}
function snap() {
  var s = JSON.stringify(ED.doc);
  if (s === ED.last) return;
  if (ED.last) { ED.undo.push(ED.last); if (ED.undo.length > 40) ED.undo.shift(); ED.redo = []; }
  ED.last = s; edBtns();
}
function snapSoon() { clearTimeout(ED.snapT); ED.snapT = setTimeout(snap, 700); }
function edBtns() { var u = $('edU'), r = $('edR'); if (u) u.disabled = !ED.undo.length; if (r) r.disabled = !ED.redo.length; }
function histGo(back) {
  snap();
  var from = back ? ED.undo : ED.redo, to = back ? ED.redo : ED.undo;
  if (!from.length) return;
  to.push(ED.last); ED.last = from.pop(); ED.doc = JSON.parse(ED.last); edStore(); edRender(true);
}
function change(fn, keepScroll) { snap(); fn(ED.doc); edStore(); snap(); edRender(keepScroll !== false); }

VIEWS.edit = function (id) {
  var d = draft(id);
  if (!d) { go('#/'); return; }
  ED.doc = d; ED.lang = d.langs[0] || 'kk'; ED.undo = []; ED.redo = []; ED.last = JSON.stringify(d); ED.sel = null;
  var ds = design(d.design);
  $('app').innerHTML =
    '<div class="edw">' +
    '<header class="edh"><button class="ib" onclick="go(\'#/my\')" aria-label="' + T('Назад', 'Артқа') + '">' + IC.back + '</button>' +
    '<div class="edt"><b>' + esc(tx(ds.n, LANG)) + '</b><small>' + esc(catName(d.cat, LANG)) + ' · ' + esc(T('черновик сохраняется сам', 'өзі сақталады')) + '</small></div>' +
    '<button class="ib" id="edU" onclick="histGo(true)" aria-label="' + T('Отменить', 'Болдырмау') + '" disabled>' + IC.undo + '</button>' +
    '<button class="ib" id="edR" onclick="histGo(false)" aria-label="' + T('Повторить', 'Қайтару') + '" disabled>' + IC.redo + '</button>' +
    '<button class="ib" onclick="go(\'#/see/' + d.id + '\')" aria-label="' + T('Просмотр', 'Көру') + '">' + IC.eye + '</button>' +
    '<button class="btn s edpub" onclick="go(\'#/pay/' + d.id + '\')">' + T('Опубликовать', 'Жариялау') + '</button></header>' +
    '<div class="edtip" id="edTip">' + T('Нажмите на любой текст или фото, чтобы изменить', 'Кез келген мәтінді немесе фотоны басып өзгертіңіз') + '</div>' +
    '<div class="edc" id="edC"></div>' +
    '<nav class="edbar" id="edBar">' + [
      ['info', IC.text, T('Текст', 'Мәтін')], ['photo', IC.photo, T('Фото', 'Фото')], ['music', IC.music, T('Музыка', 'Музыка')],
      ['pal', IC.palette, T('Цвет', 'Түс')], ['more', IC.menu, T('Ещё', 'Тағы')]
    ].map(function (x) { return '<button data-tool="' + x[0] + '">' + x[1] + '<span>' + x[2] + '</span></button>'; }).join('') + '</nav></div>';
  edRender(false);
  var C = $('edC');
  C.addEventListener('input', function (e) {
    var el = e.target.closest && e.target.closest('[data-e]'); if (!el) return;
    var v = el.innerText.replace(/ /g, ' ').replace(/\n{3,}/g, '\n\n').replace(/\n$/, '');
    setText(ED.doc, el.getAttribute('data-e'), v, ED.lang); edStore(); snapSoon();
    if (/^names\./.test(el.getAttribute('data-e'))) { var m = C.querySelector('.mono'), s = C.querySelector('.sign'); if (s) s.textContent = ED.doc.names.a + (ED.doc.names.b ? ' & ' + ED.doc.names.b : ''); }
  });
  C.addEventListener('paste', function (e) {
    if (!(e.target.closest && e.target.closest('[data-e]'))) return;
    e.preventDefault();
    var t = (e.clipboardData || window.clipboardData).getData('text');
    document.execCommand('insertText', false, t);
  });
  C.addEventListener('keydown', function (e) {
    var el = e.target.closest && e.target.closest('[data-e]');
    if (el && e.key === 'Enter' && /^names\.|\.time$|\.pre$|\.place$/.test(el.getAttribute('data-e'))) { e.preventDefault(); el.blur(); }
  });
  C.addEventListener('focusout', function () { snap(); });
  C.addEventListener('change', function (e) {
    var c = e.target.getAttribute && e.target.getAttribute('data-color'); if (!c) return;
    var p = c.split('.'); var v = e.target.value;
    change(function (d) { d.blocks[+p[0]].colors[+p[1]] = v; });
  });
  C.addEventListener('click', function (e) {
    var t = e.target;
    var ph = t.closest('[data-ph]'); if (ph) { photoMenu(ph.getAttribute('data-ph')); return; }
    var act = t.closest('[data-act]'); if (act) { var a = act.getAttribute('data-act'); if (a === 'info') toolInfo(); if (a === 'map') toolMap(); return; }
    var sb = t.closest('[data-sec]'); if (sb) { secAct(sb.getAttribute('data-sec'), +sb.getAttribute('data-i')); return; }
    var pg = t.closest('[data-prog]'); if (pg) {
      var i = +pg.getAttribute('data-i');
      if (pg.getAttribute('data-prog') === 'add') change(function (d) { d.blocks[i].items.push({ time: '', text: L2('', '') }); });
      else { var j = +pg.getAttribute('data-j'); change(function (d) { d.blocks[i].items.splice(j, 1); }); }
      return;
    }
    var sec = t.closest('section.sec');
    if (sec) edSel(+sec.getAttribute('data-i'));
    var te = t.closest('[data-e]'); if (te) { edText(te); return; }
    if (t.closest('.opt,.send,.ibtn')) e.preventDefault();
  });
  C.addEventListener('keydown', function (e) {
    var te = e.target.closest && e.target.closest('[data-e]');
    if (te && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); edText(te); }
  });
  $('edBar').onclick = function (e) {
    var b = e.target.closest('[data-tool]'); if (!b) return;
    var k = b.getAttribute('data-tool');
    ({ info: toolInfo, secs: toolSecs, music: toolMusic, photo: toolPhoto, pal: toolPal, font: toolFont, env: toolEnv, auto: toolAuto, lang: toolLang, design: toolDesign, more: toolMore })[k]();
  };
  if (DB.seen & 1) $('edTip').style.display = 'none'; else { DB.seen |= 1; save(); setTimeout(function () { var t = $('edTip'); if (t) t.classList.add('fade'); }, 6000); }
};
function edRender(keep) {
  var C = $('edC'); if (!C) return;
  var y = keep ? C.scrollTop : 0;
  mountInvite(C, ED.doc, { mode: 'edit', lang: ED.lang });
  if (keep) C.scrollTop = y;
  if (ED.sel != null) edSel(ED.sel);
  edBtns();
}
function secAct(a, i) {
  change(function (d) {
    var b = d.blocks;
    if (a === 'up' && i > 1) { var t = b[i - 1]; b[i - 1] = b[i]; b[i] = t; ED.sel = i - 1; }
    if (a === 'dn' && i < b.length - 1) { var t2 = b[i + 1]; b[i + 1] = b[i]; b[i] = t2; ED.sel = i + 1; }
    if (a === 'del') ED.sel = null;
    if (a === 'hide') b[i].hidden = !b[i].hidden;
    if (a === 'del') b.splice(i, 1);
  });
  if (a === 'hide') toast(ED.doc.blocks[i] && ED.doc.blocks[i].hidden ? T('Раздел скрыт от гостей', 'Бөлім қонақтардан жасырылды') : T('Раздел снова виден', 'Бөлім қайта көрінеді'));
}

/* ---------- one section selected: only it shows its buttons ---------- */
function edSel(i) {
  ED.sel = i;
  var C = $('edC'); if (!C) return;
  Array.prototype.forEach.call(C.querySelectorAll('section.sec'), function (x) { x.classList.toggle('sel', +x.getAttribute('data-i') === i); });
}
/* ---------- text: edit in a plain field, not inside the decorative lettering ---------- */
function edText(el) {
  var path = el.getAttribute('data-e'), v = getPath(ED.doc, path);
  if (v && typeof v === 'object') v = v[ED.lang] || '';
  v = v == null ? '' : String(v);
  var one = /^names\.|\.time$|\.pre$|\.place$|\.title$/.test(path) && v.indexOf('\n') < 0;
  var sec = el.closest('section.sec'), bl = sec ? ED.doc.blocks[+sec.getAttribute('data-i')] : null;
  var title = bl && BLK[bl.t] ? tx(BLK[bl.t].n, LANG) : (/^names\./.test(path) ? T('Имя', 'Есім') : T('Текст', 'Мәтін'));
  var b = sheet('<form class="frm" id="edTx">' +
    (one ? '<input name="v" maxlength="120" autocomplete="off" value="' + esc(v) + '">' : '<textarea name="v" rows="5" maxlength="1200">' + esc(v) + '</textarea>') +
    '<button class="btn wide" type="submit">' + T('Сохранить', 'Сақтау') + '</button></form>', { title: title });
  var f = b.querySelector('#edTx'), inp = f.v;
  setTimeout(function () { try { inp.focus(); var n = inp.value.length; inp.setSelectionRange(n, n); } catch (e) {} }, 320);
  f.onsubmit = function (e) {
    e.preventDefault();
    var nv = inp.value.replace(/\u00a0/g, ' ').replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '');
    if (one) nv = nv.replace(/\n/g, ' ');
    closeSheet(true);
    if (nv !== v) change(function (d) { setText(d, path, nv, ED.lang); });
  };
}
function toolMore() {
  var it = [['secs', IC.layers, T('Разделы', 'Бөлімдер')], ['font', IC.text, T('Шрифт', 'Қаріп')], ['env', IC.mail, T('Конверт', 'Конверт')],
    ['auto', IC.down, T('Автолистание', 'Өзі жылжу')], ['lang', IC.globe, T('Языки', 'Тілдер')], ['design', IC.brush, T('Сменить дизайн', 'Дизайнды ауыстыру')]];
  var b = sheet('<div class="moregrid">' + it.map(function (x) { return '<button data-m="' + x[0] + '">' + x[1] + '<span>' + x[2] + '</span></button>'; }).join('') + '</div>', { title: T('Ещё', 'Тағы') });
  b.onclick = function (e) {
    var m = e.target.closest && e.target.closest('[data-m]'); if (!m) return;
    var k = m.getAttribute('data-m');
    ({ secs: toolSecs, font: toolFont, env: toolEnv, auto: toolAuto, lang: toolLang, design: toolDesign })[k]();
  };
}

/* ---------- photos ---------- */
function photoMenu(key) {
  var cur = key === 'cover' ? ED.doc.photos.cover : ED.doc.photos.g[+key.split('.')[1]];
  var b = sheet('<div class="list">' +
    '<button class="li" id="pmUp">' + IC.photo + (key === 'cover' ? T('Загрузить с телефона', 'Телефоннан жүктеу') : T('Загрузить с телефона (можно несколько)', 'Телефоннан жүктеу (бірнешеуін қатар)')) + '</button>' +
    (key === 'cover' ? '<button class="li" id="pmLib">' + IC.layers + T('Выбрать из наших фото', 'Біздің фотолардан таңдау') + '</button>' : '') +
    (cur ? '<button class="li danger" id="pmDel">' + IC.trash + T('Убрать фото', 'Фотоны алып тастау') + '</button>' : '') + '</div>',
    { title: T('Фото', 'Фото') });
  b.querySelector('#pmUp').onclick = function () {
    closeSheet(true);
    if (key !== 'cover') { pickFile('image/*', function (fs) { addPhotos(fs, +key.split('.')[1]); }, true); return; }
    pickFile('image/*', function (f) {
      readImage(f, key === 'cover' ? 1400 : 1100, function (u) {
        change(function (d) { if (key === 'cover') d.photos.cover = u; else d.photos.g[+key.split('.')[1]] = u; if (key !== 'cover') d.blocks.forEach(function (x) { if (x.t === 'gal') x.hidden = false; }); });
        toast(T('Фото добавлено', 'Фото қосылды'));
      });
    });
  };
  var lib = b.querySelector('#pmLib');
  if (lib) lib.onclick = function () {
    var h = '<div class="pgrid">' + [0, 1, 2, 3, 4, 5].map(function (n) { return '<button data-p="i/ph' + n + '.jpg" style="background-image:url(i/ph' + n + '.jpg)" aria-label="' + (n + 1) + '"></button>'; }).join('') + '</div>';
    var s = sheet(h, { title: T('Наши фото', 'Біздің фотолар') });
    s.onclick = function (e) { var x = e.target.closest('[data-p]'); if (!x) return; closeSheet(true); change(function (d) { d.photos.cover = x.getAttribute('data-p'); }); };
  };
  var del = b.querySelector('#pmDel');
  if (del) del.onclick = function () { closeSheet(true); change(function (d) { if (key === 'cover') d.photos.cover = ''; else d.photos.g.splice(+key.split('.')[1], 1); }); };
}
/* several photos at once into the gallery; at = slot the first one goes to (replaces it if taken) */
var GMAX = 8;
function addPhotos(files, at) {
  var g = ED.doc.photos.g, room = GMAX - g.length + (at < g.length ? 1 : 0);
  var list = files.slice(0, Math.max(0, room)), out = [], left = list.length;
  if (!left) { toast(T('Уже 8 фото — уберите одно, чтобы добавить новое', '8 фото толды — жаңасын қосу үшін біреуін алып тастаңыз')); return; }
  toast(T('Загружаем фото…', 'Фото жүктелуде…'));
  list.forEach(function (f, n) {
    var done = function (u) {
      if (u) out[n] = u;
      if (--left) return;
      var ok = out.filter(function (x) { return x; });
      if (!ok.length) return;
      change(function (d) {
        var gg = d.photos.g;
        ok.forEach(function (u2, k) { if (k === 0 && at < gg.length) gg[at] = u2; else if (gg.length < GMAX) gg.push(u2); });
        d.blocks.forEach(function (x) { if (x.t === 'gal') x.hidden = false; });
      });
      toast(ok.length + ' ' + T('фото добавлено', 'фото қосылды') + (files.length > list.length ? T(' (максимум 8)', ' (ең көбі 8)') : ''));
    };
    readImage(f, 1000, done, 0.75, function () { done(null); });
  });
}
function toolPhoto() {
  var d = ED.doc, g = d.photos.g;
  var b = sheet('<p class="mut">' + T('Главное фото — на обложке. Остальные — в разделе «Фотографии» (до 8 шт.).', 'Басты фото — мұқабада. Қалғандары «Фотолар» бөлімінде (8-ге дейін).') + '</p>' +
    '<div class="pgrid"><button data-k="cover" class="' + (d.photos.cover ? '' : 'emp') + '"' + (d.photos.cover ? ' style="background-image:url(&quot;' + esc(d.photos.cover) + '&quot;)"' : '') + '><span>' + T('Обложка', 'Мұқаба') + '</span></button>' +
    g.map(function (s, i) { return '<button data-k="g.' + i + '" style="background-image:url(&quot;' + esc(s) + '&quot;)"></button>'; }).join('') +
    (g.length < GMAX ? '<button data-k="add" class="emp">' + IC.plus + '</button>' : '') + '</div>' +
    (g.length < GMAX ? '<button class="btn wide" id="pmMany">' + IC.photo + T('Добавить несколько фото', 'Бірнеше фото қосу') + '</button>' : ''), { title: T('Фото', 'Фото') });
  var many = function () { closeSheet(true); pickFile('image/*', function (fs) { addPhotos(fs, ED.doc.photos.g.length); }, true); };
  b.onclick = function (e) {
    if (e.target.closest('#pmMany')) { many(); return; }
    var x = e.target.closest('[data-k]'); if (!x) return;
    if (x.getAttribute('data-k') === 'add') { many(); return; }
    closeSheet(true); photoMenu(x.getAttribute('data-k'));
  };
}

/* ---------- info form ---------- */
function toolInfo() {
  var d = ED.doc, venue = null;
  d.blocks.forEach(function (b) { if (b.t === 'venue') venue = b; });
  var two = ['wedding', 'kudalyk'].indexOf(d.cat) > -1, hasAge = ['merey', 'tugan', 'tusau', 'sundet', 'besik'].indexOf(d.cat) > -1;
  var b = sheet('<form class="frm" id="inf">' +
    '<label>' + (two ? T('Имя жениха', 'Күйеу жігіттің аты') : T('Имя виновника торжества', 'Той иесінің / мерекеленушінің аты')) + '<input name="a" maxlength="60" value="' + esc(d.names.a) + '"></label>' +
    (two ? '<label>' + T('Имя невесты', 'Қалыңдықтың аты') + '<input name="b" maxlength="60" value="' + esc(d.names.b) + '"></label>' : '') +
    (hasAge ? '<label>' + T('Возраст', 'Жасы') + '<input name="age" type="number" min="0" max="120" inputmode="numeric" value="' + (d.age || '') + '"></label>' : '') +
    '<div class="row2"><label>' + T('Дата', 'Күні') + '<input name="date" type="date" required value="' + esc(d.date) + '"></label>' +
    '<label>' + T('Время', 'Уақыты') + '<input name="time" type="time" value="' + esc(d.time) + '"></label></div>' +
    (venue ? '<label>' + T('Место', 'Орын') + '<input name="place" maxlength="80" value="' + esc(tx(venue.place, ED.lang)) + '"></label>' +
      '<label>' + T('Адрес', 'Мекенжай') + '<input name="addr" maxlength="120" value="' + esc(tx(venue.addr, ED.lang)) + '"></label>' +
      '<label>' + T('Ссылка на карту (2ГИС, Яндекс, Google) — можно оставить пустым', 'Карта сілтемесі (2ГИС, Яндекс, Google) — бос қалдыруға болады') + '<input name="map" type="url" inputmode="url" placeholder="https://2gis.kz/…" value="' + esc(venue.map || '') + '"></label>' : '') +
    '<button class="btn wide" type="submit">' + T('Сохранить', 'Сақтау') + '</button></form>', { title: T('Основные данные', 'Негізгі мәлімет') });
  b.querySelector('#inf').onsubmit = function (e) {
    e.preventDefault(); var f = e.target;
    var map = f.map ? f.map.value.trim() : '';
    if (map && !/^https:\/\/[^\s]+$/i.test(map)) { toast(T('Ссылка должна начинаться с https://', 'Сілтеме https:// деп басталуы керек')); return; }
    change(function (dd) {
      dd.names.a = f.a.value.trim(); if (f.b) dd.names.b = f.b.value.trim();
      if (f.age) dd.age = Math.max(0, Math.min(120, parseInt(f.age.value, 10) || 0));
      if (f.date.value) dd.date = f.date.value; dd.time = f.time.value;
      if (venue) dd.blocks.forEach(function (x) { if (x.t === 'venue') { setText(dd, 'blocks.' + dd.blocks.indexOf(x) + '.place', f.place.value.trim(), ED.lang); setText(dd, 'blocks.' + dd.blocks.indexOf(x) + '.addr', f.addr.value.trim(), ED.lang); x.map = map; } });
    });
    closeSheet(true); toast(T('Сохранено', 'Сақталды'));
  };
}
function toolMap() { toolInfo(); setTimeout(function () { var m = document.querySelector('#inf [name=map]'); if (m) m.focus(); }, 300); }

/* ---------- sections ---------- */
function toolSecs() {
  var d = ED.doc;
  var h = '<p class="mut">' + T('Порядок и видимость разделов. Скрытые разделы гости не видят.', 'Бөлімдердің реті мен көрінуі. Жасырылған бөлімді қонақтар көрмейді.') + '</p><div class="list">' +
    d.blocks.map(function (b, i) {
      if (i === 0) return '';
      var nm = b.t === 'text' ? (tx(b.title, ED.lang) || tx(BLK.text.n, LANG)) : tx(BLK[b.t].n, LANG);
      return '<div class="li sw"><span class="grow">' + esc(nm) + '</span>' +
        '<button class="ib s" data-m="up" data-i="' + i + '"' + (i < 2 ? ' disabled' : '') + ' aria-label="' + T('Выше', 'Жоғары') + '">' + IC.up + '</button>' +
        '<button class="ib s" data-m="dn" data-i="' + i + '"' + (i === d.blocks.length - 1 ? ' disabled' : '') + ' aria-label="' + T('Ниже', 'Төмен') + '">' + IC.dn + '</button>' +
        '<label class="tg"><input type="checkbox" data-m="vis" data-i="' + i + '"' + (b.hidden ? '' : ' checked') + '><span></span></label></div>';
    }).join('') + '</div><button class="btn o wide" id="addTx">' + IC.plus + T('Добавить свой текст', 'Өз мәтініңізді қосу') + '</button>';
  var b = sheet(h, { title: T('Разделы', 'Бөлімдер') });
  b.onclick = function (e) {
    var x = e.target.closest('[data-m]'); if (!x || x.tagName === 'INPUT') return;
    var i = +x.getAttribute('data-i'), m = x.getAttribute('data-m');
    if (m === 'up' && i > 1) change(function (dd) { var t = dd.blocks[i - 1]; dd.blocks[i - 1] = dd.blocks[i]; dd.blocks[i] = t; });
    if (m === 'dn') change(function (dd) { var t = dd.blocks[i + 1]; dd.blocks[i + 1] = dd.blocks[i]; dd.blocks[i] = t; });
    toolSecs();
  };
  b.onchange = function (e) { var x = e.target; if (x.getAttribute('data-m') !== 'vis') return; var i = +x.getAttribute('data-i'); change(function (dd) { dd.blocks[i].hidden = !x.checked; }); };
  b.querySelector('#addTx').onclick = function () {
    change(function (dd) { var fin = dd.blocks.length - 1; dd.blocks.splice(dd.blocks[fin].t === 'fin' ? fin : dd.blocks.length, 0, { t: 'text', title: L2('Жаңа бөлім', 'Новый раздел'), text: L2('Мәтініңізді осында жазыңыз', 'Напишите здесь свой текст') }); });
    closeSheet(true); toast(T('Раздел добавлен внизу. Нажмите на текст, чтобы изменить.', 'Бөлім төменге қосылды. Өзгерту үшін мәтінді басыңыз.'));
    var C = $('edC'); setTimeout(function () { var n = C.querySelectorAll('.s-text'); if (n.length) n[n.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 100);
  };
}

/* ---------- music ---------- */
var MOODS = [['old', L2('Бұрынғы сайттағы әуендер', 'Мелодии с прошлого сайта')], ['toy', L2('Той әуендері', 'Свадебные')], ['tender', L2('Нәзік', 'Нежные')], ['calm', L2('Байсалды', 'Спокойные')], ['joy', L2('Көңілді', 'Весёлые')], ['fest', L2('Салтанатты', 'Торжественные')], ['kids', L2('Балаларға', 'Детские')], ['mem', L2('Еске алу', 'Память')]];
var prevAu = null;
function muRow(val, title, artist, url, on) {
  return '<label class="li rad"><input type="radio" name="mu" value="' + esc(val) + '"' + (on ? ' checked' : '') + '><span class="grow"><b>' + esc(title) + '</b><small>' + esc(artist) + '</small></span>' +
    '<button type="button" class="ib s pl" data-pu="' + esc(url) + '" aria-label="' + T('Послушать', 'Тыңдау') + '">' + IC.play + '</button></label>';
}
function songsHTML(list, d) {
  var first = CAT2SB[d.cat] || 'wed';
  var cats = SBCAT.slice().sort(function (x, y) { return (x[0] === first ? 0 : 1) - (y[0] === first ? 0 : 1); });
  return cats.map(function (c) {
    var items = list.filter(function (s) { return s.cat === c[0]; });
    if (!items.length) return '';
    var open = c[0] === first || items.some(function (s) { return String(d.music) === 'sb' + s.n; });
    var rows = '<div class="list">' + items.map(function (s) {
      return muRow('sb' + s.n, s.title, s.artist, s.url, String(d.music) === 'sb' + s.n);
    }).join('') + '</div>';
    return '<details class="mucat"' + (open ? ' open' : '') + '><summary class="lh">' + esc(LANG === 'ru' ? c[2] : c[1]) + ' · ' + items.length + '</summary>' + rows + '</details>';
  }).join('');
}
var MUF = { 'ә': 'a', 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ғ': 'g', 'д': 'd', 'е': 'e', 'ё': 'e', 'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'i', 'і': 'i', 'к': 'k', 'қ': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'ң': 'n', 'о': 'o', 'ө': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ұ': 'u', 'ү': 'u', 'ф': 'f', 'х': 'h', 'һ': 'h', 'ц': 'c', 'ч': 'ch', 'ш': 'sh', 'щ': 'sh', 'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya',
  'ä': 'a', 'á': 'a', 'ğ': 'g', 'ı': 'i', 'ñ': 'n', 'ń': 'n', 'ö': 'o', 'ó': 'o', 'ş': 'sh', 'ü': 'u', 'ú': 'u', 'ū': 'u', 'j': 'zh', 'q': 'k', 'w': 'u', 'x': 'h', 'c': 'c' };
/* fold Kazakh/Russian/Latin spelling to one key, so «той», «toi» and «тои» all match */
function muFold(s) {
  s = String(s || '').toLowerCase(); var o = '';
  for (var i = 0; i < s.length; i++) { var ch = s.charAt(i); o += MUF.hasOwnProperty(ch) ? MUF[ch] : (/[a-z0-9]/.test(ch) ? ch : ' '); }
  return o.replace(/zhzh/g, 'zh').replace(/\s+/g, ' ').replace(/^ | $/g, '');
}
function toolMusic() {
  var d = ED.doc;
  var h = '<p class="mut">' + T('Музыка начинает играть, когда гость открывает конверт.', 'Әуен қонақ конвертті ашқанда ойнайды.') + '</p>' +
    '<div class="musrch"><input type="search" class="inp" id="muQ" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="' + T('Поиск: название песни или исполнитель', 'Іздеу: ән атауы не орындаушы') + '"><button type="button" class="ib s" id="muX" aria-label="' + T('Очистить', 'Тазалау') + '" hidden>' + IC.x + '</button></div>' +
    '<div id="muRes" hidden></div><div id="muAll">' +
    '<div class="list"><label class="li rad"><input type="radio" name="mu" value=""' + (d.music === '' ? ' checked' : '') + '><span class="grow">' + T('Без музыки', 'Әуенсіз') + '</span></label></div>' +
    '<div id="sbSongs"><p class="mut sm">' + T('Загружаем песни…', 'Әндер жүктелуде…') + '</p></div>' +
    MOODS.map(function (m) {
      var items = TRX.map(function (t, i) { return [t, i]; }).filter(function (x) { return x[0].m === m[0]; });
      if (!items.length) return '';
      return '<h4 class="lh">' + esc(tx(m[1], LANG)) + '</h4><div class="list">' + items.map(function (x) {
        var t = x[0], i = x[1];
        return muRow(String(i), LANG === 'ru' ? t.ru : t.kk, t.a, t.u, String(d.music) === String(i));
      }).join('') + '</div>';
    }).join('') + '</div><p class="mut sm"><a href="#/music" onclick="closeSheet()">' + T('Лицензии и авторы', 'Лицензиялар мен авторлар') + '</a></p>';
  var b = sheet(h, { title: T('Музыка', 'Музыка'), onClose: function () { if (prevAu) { prevAu.pause(); prevAu = null; } } });
  loadSongs(function (list) {
    var box = b.querySelector('#sbSongs'); if (!box) return;
    box.innerHTML = list.length ? songsHTML(list, ED.doc) : '<p class="mut sm">' + T('Песни из библиотеки сейчас не загрузились. Попробуйте позже.', 'Кітапханадағы әндер қазір жүктелмеді. Кейінірек қайталап көріңіз.') + '</p>';
  });
  var q = b.querySelector('#muQ'), qx = b.querySelector('#muX'), res = b.querySelector('#muRes'), all = b.querySelector('#muAll');
  function runSearch() {
    var key = muFold(q.value), words = key.split(' ').filter(Boolean);
    qx.hidden = !q.value;
    if (!words.length) { res.hidden = true; res.innerHTML = ''; all.hidden = false; return; }
    var cur = String(ED.doc.music), hits = [];
    (SONGS || []).forEach(function (s) { hits.push({ v: 'sb' + s.n, t: s.title, a: s.artist, u: s.url }); });
    TRX.forEach(function (t, i) { hits.push({ v: String(i), t: LANG === 'ru' ? t.ru : t.kk, a: t.a, u: t.u, o: t.kk + ' ' + t.ru }); });
    hits = hits.filter(function (h) {
      var hay = ' ' + muFold(h.t + ' ' + h.a + ' ' + (h.o || ''));
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
    var more = hits.length > 40; hits = hits.slice(0, 40);
    res.innerHTML = hits.length ? '<p class="mut sm">' + T('Найдено', 'Табылды') + ': ' + hits.length + (more ? '+' : '') + '</p><div class="list">' + hits.map(function (h) { return muRow(h.v, h.t, h.a, h.u, cur === h.v); }).join('') + '</div>' :
      '<p class="mut">' + (SONGS ? T('Ничего не нашлось. Попробуйте другое слово.', 'Ештеңе табылмады. Басқа сөзбен іздеп көріңіз.') : T('Песни ещё загружаются…', 'Әндер әлі жүктелуде…')) + '</p>';
    res.hidden = false; all.hidden = true;
  }
  q.oninput = runSearch;
  q.onkeydown = function (e) { if (e.keyCode === 13) { e.preventDefault(); q.blur(); } };
  qx.onclick = function () { q.value = ''; runSearch(); q.focus(); };
  loadSongs(function () { if (q.value) runSearch(); });
  b.onchange = function (e) {
    if (e.target.name !== 'mu') return; var v = e.target.value, song = null;
    qa('input[name="mu"]', b).forEach(function (x) { x.checked = x.value === v; });
    if (v.indexOf('sb') === 0) (SONGS || []).forEach(function (s) { if ('sb' + s.n === v) song = s; });
    change(function (dd) { dd.music = v; if (song) dd.mu = { u: song.url, t: song.title, a: song.artist }; else delete dd.mu; });
    toast(v === '' ? T('Без музыки', 'Әуенсіз') : T('Музыка выбрана', 'Әуен таңдалды'));
  };
  b.onclick = function (e) {
    var p = e.target.closest('[data-pu]'); if (!p) return; e.preventDefault();
    var u = p.getAttribute('data-pu');
    qa('[data-pu]', b).forEach(function (x) { x.innerHTML = IC.play; });
    if (prevAu && prevAu._u === u && !prevAu.paused) { prevAu.pause(); return; }
    if (prevAu) prevAu.pause();
    prevAu = new Audio(u); prevAu._u = u; p.innerHTML = IC.pause;
    var pr = prevAu.play(); if (pr && pr.then) pr.then(null, function () { p.innerHTML = IC.play; toast(T('Не удалось включить', 'Қосылмады')); });
  };
}

/* ---------- look ---------- */
function toolPal() {
  var d = ED.doc, cur = d.pal;
  var b = sheet('<div class="pals">' + Object.keys(PALS).map(function (k) {
    var p = PALS[k];
    return '<button data-p="' + k + '" class="' + (k === cur ? 'on' : '') + '"><span class="sw3"><i style="background:' + p.bg + '"></i><i style="background:' + p.acc + '"></i><i style="background:' + p.ink + '"></i></span><small>' + esc(LANG === 'ru' ? p.ru : p.kk) + '</small></button>';
  }).join('') + '</div>', { title: T('Цвет', 'Түс') });
  b.onclick = function (e) { var x = e.target.closest('[data-p]'); if (!x) return; var k = x.getAttribute('data-p'); change(function (dd) { dd.pal = k; }); qa('[data-p]', b).forEach(function (y) { y.classList.toggle('on', y === x); }); };
}
var FONTSETS = [
  ['toi', 'cor', 'cor', 'Классика'], ['toi', 'cosc', 'cor', 'Салтанат'], ['toi', 'prata', 'lora', 'Жібек'], ['bad', 'yes', 'phil', 'Дала'],
  ['cav', 'forum', 'mont', 'Минимал'], ['pac', 'com', 'nun', 'Балалар'], ['cav', 'mona', 'mont', 'Заманауи'], ['bad', 'cor', 'cor', 'Тыныш']
];
function toolFont() {
  var d = ED.doc, cur = (d.fonts || design(d.design).f).join();
  var b = sheet('<div class="fonts">' + FONTSETS.map(function (f, i) {
    return '<button data-f="' + i + '" class="' + (f.slice(0, 3).join() === cur ? 'on' : '') + '"><span style="font-family:' + esc(FONTS[f[0]]) + ';font-size:26px">' + esc(d.names.a || 'Әсем') + '</span>' +
      '<span style="font-family:' + esc(FONTS[f[1]]) + ';font-size:17px">' + T('Приглашение', 'Шақыру') + '</span><small>' + f[3] + '</small></button>';
  }).join('') + '</div>', { title: T('Шрифт', 'Қаріп') });
  b.onclick = function (e) { var x = e.target.closest('[data-f]'); if (!x) return; var f = FONTSETS[+x.getAttribute('data-f')]; change(function (dd) { dd.fonts = f.slice(0, 3); }); qa('[data-f]', b).forEach(function (y) { y.classList.toggle('on', y === x); }); };
}
function toolEnv() {
  var d = ED.doc;
  var b = sheet('<div class="li sw"><span class="grow">' + T('Конверт при открытии', 'Ашқанда конверт шығады') + '</span><label class="tg"><input type="checkbox" id="envOn"' + (d.env.on ? ' checked' : '') + '><span></span></label></div>' +
    '<label class="lbl">' + T('Надпись на конверте', 'Конверттегі жазу') + '<input id="envTx" maxlength="60" value="' + esc(tx(d.env.text, ED.lang)) + '"></label>' +
    '<p class="mut">' + T('Гость нажимает на печать — конверт раскрывается и включается музыка.', 'Қонақ мөрді басқанда конверт ашылып, әуен қосылады.') + '</p>', { title: T('Конверт', 'Конверт') });
  b.querySelector('#envOn').onchange = function (e) { var v = e.target.checked; change(function (dd) { dd.env.on = v; }); };
  b.querySelector('#envTx').oninput = function (e) { setText(ED.doc, 'env.text', e.target.value, ED.lang); edStore(); snapSoon(); };
}
function toolAuto() {
  var d = ED.doc;
  var b = sheet('<div class="li sw"><span class="grow">' + T('Приглашение листается само', 'Шақыру өзі жылжиды') + '</span><label class="tg"><input type="checkbox" id="auOn"' + (d.auto ? ' checked' : '') + '><span></span></label></div>' +
    '<p class="mut">' + T('После открытия страница медленно прокручивается вниз. Остановится, как только гость коснётся экрана.', 'Ашылғаннан кейін бет баяу төмен жылжиды. Қонақ экранды ұстаса, тоқтайды.') + '</p>', { title: T('Автолистание', 'Өзі жылжу') });
  b.querySelector('#auOn').onchange = function (e) { var v = e.target.checked; change(function (dd) { dd.auto = v; }); };
}
function toolLang() {
  var d = ED.doc;
  var b = sheet('<p class="mut">' + T('Если включить два языка, гость сможет переключать язык приглашения.', 'Екі тілді қоссаңыз, қонақ шақырудың тілін ауыстыра алады.') + '</p>' +
    '<div class="list">' + [['kk', 'Қазақша'], ['ru', 'Русский']].map(function (x) {
      return '<div class="li sw"><span class="grow">' + x[1] + '</span><label class="tg"><input type="checkbox" data-l="' + x[0] + '"' + (d.langs.indexOf(x[0]) > -1 ? ' checked' : '') + '><span></span></label></div>';
    }).join('') + '</div>' +
    (d.langs.length > 1 ? '<h4 class="lh">' + T('Сейчас редактирую', 'Қазір өңдеп жатырмын') + '</h4><div class="seg">' + d.langs.map(function (x) { return '<button data-e="' + x + '" class="' + (x === ED.lang ? 'on' : '') + '">' + (x === 'ru' ? 'Русский' : 'Қазақша') + '</button>'; }).join('') + '</div>' : ''),
    { title: T('Языки', 'Тілдер') });
  b.onchange = function (e) {
    var l = e.target.getAttribute('data-l'); if (!l) return;
    var on = e.target.checked;
    if (!on && d.langs.length === 1) { e.target.checked = true; toast(T('Нужен хотя бы один язык', 'Кемінде бір тіл керек')); return; }
    change(function (dd) { if (on) { if (dd.langs.indexOf(l) < 0) dd.langs.push(l); } else dd.langs = dd.langs.filter(function (x) { return x !== l; }); });
    if (ED.doc.langs.indexOf(ED.lang) < 0) { ED.lang = ED.doc.langs[0]; edRender(true); }
    toolLang();
  };
  b.onclick = function (e) { var x = e.target.closest('[data-e]'); if (!x) return; ED.lang = x.getAttribute('data-e'); edRender(true); toolLang(); };
}
function toolDesign() {
  var d = ED.doc, list = designsFor(d.cat).concat(DESIGNS.filter(function (x) { return x.cats.indexOf(d.cat) < 0; }));
  var b = sheet('<p class="mut">' + T('Текст и фото останутся, поменяется только оформление.', 'Мәтін мен фото қалады, тек безендіру ауысады.') + '</p><div class="dgrid">' + list.map(function (x) {
    var demo = clone(d); demo.design = x.id; demo.pal = x.pal; delete demo.fonts;
    if (!demo.photos.cover && x.ph) demo.photos.cover = 'i/' + x.ph + '.jpg';
    return '<button class="dcard' + (x.id === d.design ? ' on' : '') + '" data-d="' + x.id + '"><div class="thumb"><div class="tsc">' + invHTML(demo, { mode: 'thumb', lang: ED.lang }) + '</div></div><b>' + esc(tx(x.n, LANG)) + '</b>' + (x.tier === 'vip' ? '<span class="vip">VIP</span>' : '') + '</button>';
  }).join('') + '</div>', { title: T('Дизайн', 'Дизайн'), full: true });
  b.onclick = function (e) {
    var x = e.target.closest('[data-d]'); if (!x) return;
    var nd = design(x.getAttribute('data-d'));
    change(function (dd) { dd.design = nd.id; dd.pal = nd.pal; delete dd.fonts; delete dd.cv; if (!dd.photos.cover && nd.ph) dd.photos.cover = 'i/' + nd.ph + '.jpg'; }, false);
    closeSheet(true);
    var hd = document.querySelector('.edt b'); if (hd) hd.textContent = tx(nd.n, LANG);
    toast(T('Дизайн изменён', 'Дизайн ауысты') + (nd.tier === 'vip' ? ' · VIP ' + money(SITE.price.vip) : ''));
  };
}
