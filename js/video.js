/* toigakel 2.0 — video invitation (9:16) and picture card, drawn on a canvas in the browser */
'use strict';
var VID = { raf: 0, rec: null, img: null, au: null, ctxA: null };
var VW = 720, VH = 1280, VDUR = 15;

function vText(ctx, s, x, y, font, color, opts) {
  opts = opts || {};
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = opts.align || 'center'; ctx.textBaseline = 'middle';
  if (opts.ls && ctx.letterSpacing !== undefined) ctx.letterSpacing = opts.ls + 'px';
  ctx.globalAlpha = opts.a == null ? 1 : opts.a;
  ctx.fillText(s, x, y);
  if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '0px';
  ctx.globalAlpha = 1;
}
function vWrap(ctx, s, font, maxW) {
  ctx.font = font; var words = String(s || '').split(/\s+/), lines = [], cur = '';
  words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur); return lines.slice(0, 5);
}
var ease = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
function vFrame(ctx, doc, t, lang) {
  var p = getPal(doc), ds = design(doc.design), f = doc.fonts || ds.f;
  var fs = FONTS[f[0]], ft = FONTS[f[1]], fb = FONTS[f[2]];
  var dark = !!p.dark || !!VID.img;
  // background
  ctx.globalAlpha = 1; ctx.fillStyle = p.bg; ctx.fillRect(0, 0, VW, VH);
  var g = ctx.createRadialGradient(VW / 2, VH * 0.42, 40, VW / 2, VH * 0.42, VH * 0.75);
  g.addColorStop(0, p.acc2); g.addColorStop(1, p.bg); ctx.globalAlpha = 0.65; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1;
  var sc = function (a, b) { return ease((t - a) / (b - a)); };
  var vis = function (a, b) { return Math.min(sc(a, a + 0.8), 1 - sc(b - 0.6, b)); };
  // scene 1: cover
  var a1 = vis(0, 5.2);
  if (a1 > 0) {
    if (VID.img) {
      var im = VID.img, z = 1 + 0.12 * (t / 5.2), iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(VW / iw, VH / ih) * z;
      ctx.globalAlpha = a1; ctx.drawImage(im, (VW - iw * k) / 2, (VH - ih * k) / 2, iw * k, ih * k);
      var sh = ctx.createLinearGradient(0, 0, 0, VH); sh.addColorStop(0, 'rgba(0,0,0,.15)'); sh.addColorStop(0.55, 'rgba(0,0,0,.35)'); sh.addColorStop(1, 'rgba(0,0,0,.7)');
      ctx.fillStyle = sh; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1;
    }
    var ink = VID.img ? '#FFFFFF' : p.ink, acc = VID.img ? '#F1DDB0' : p.acc;
    var yb = VID.img ? VH * 0.62 : VH * 0.46, u = sc(0.3, 1.6);
    vText(ctx, tx((doc.blocks[0] || {}).pre, lang).toUpperCase(), VW / 2, yb - 190 + 20 * (1 - u), '500 26px ' + ft, acc, { a: a1 * u, ls: 5 });
    var two = doc.names.b;
    vText(ctx, doc.names.a, VW / 2, yb - (two ? 70 : 0), '96px ' + fs, ink, { a: a1 * sc(0.8, 2.2) });
    if (two) { vText(ctx, '&', VW / 2, yb + 20, 'italic 54px ' + ft, acc, { a: a1 * sc(1.2, 2.4) }); vText(ctx, doc.names.b, VW / 2, yb + 110, '96px ' + fs, ink, { a: a1 * sc(1.6, 3) }); }
    ctx.globalAlpha = a1 * sc(2, 3.2); ctx.strokeStyle = acc; ctx.lineWidth = 2; ctx.beginPath(); var lw = 140 * sc(2, 3.4); ctx.moveTo(VW / 2 - lw, yb + 200); ctx.lineTo(VW / 2 + lw, yb + 200); ctx.stroke(); ctx.globalAlpha = 1;
    vText(ctx, fmtDots(doc.date), VW / 2, yb + 250, '500 34px ' + ft, ink, { a: a1 * sc(2.4, 3.6), ls: 4 });
  }
  // scene 2: date
  var a2 = vis(5, 10.2);
  if (a2 > 0) {
    var d = pd(doc.date) || new Date(), L = IL[lang];
    vText(ctx, (lang === 'ru' ? 'Дата' : 'Той күні').toUpperCase(), VW / 2, VH * 0.27, '500 26px ' + ft, p.acc, { a: a2, ls: 6 });
    vText(ctx, String(d.getDate()), VW / 2, VH * 0.42, '300 260px ' + ft, p.ink, { a: a2 * sc(5.3, 6.6) });
    vText(ctx, L.months[d.getMonth()] + ' ' + d.getFullYear(), VW / 2, VH * 0.56, '60px ' + fs, p.acc, { a: a2 * sc(5.8, 7) });
    vText(ctx, L.days7[(d.getDay() + 6) % 7] + (doc.time ? ' · ' + doc.time : ''), VW / 2, VH * 0.64, '500 34px ' + fb, p.ink, { a: a2 * sc(6.3, 7.4), ls: 2 });
  }
  // scene 3: place and closing words
  var a3 = vis(10, 15.6);
  if (a3 > 0) {
    var v = null, fin = null; doc.blocks.forEach(function (b) { if (b.t === 'venue' && !b.hidden) v = b; if (b.t === 'fin') fin = b; });
    var y = VH * 0.3;
    if (v) {
      vText(ctx, tx(v.title, lang).toUpperCase(), VW / 2, y, '500 26px ' + ft, p.acc, { a: a3, ls: 6 });
      vWrap(ctx, tx(v.place, lang), '600 50px ' + ft, VW - 120).forEach(function (ln, i) { vText(ctx, ln, VW / 2, y + 90 + i * 62, '600 50px ' + ft, p.ink, { a: a3 * sc(10.3, 11.4) }); });
      vWrap(ctx, tx(v.addr, lang), '32px ' + fb, VW - 140).forEach(function (ln, i) { vText(ctx, ln, VW / 2, y + 230 + i * 44, '32px ' + fb, p.muted, { a: a3 * sc(10.8, 11.8) }); });
    }
    if (fin) vWrap(ctx, tx(fin.text, lang), '64px ' + fs, VW - 120).forEach(function (ln, i) { vText(ctx, ln, VW / 2, VH * 0.68 + i * 78, '64px ' + fs, p.acc, { a: a3 * sc(11.6, 13) }); });
    vText(ctx, 'toigakel', VW / 2, VH - 70, '500 22px ' + fb, p.muted, { a: a3 * 0.8, ls: 3 });
  }
  // thin frame
  ctx.globalAlpha = 0.55; ctx.strokeStyle = VID.img && a1 > 0.5 ? '#ffffff' : p.acc; ctx.lineWidth = 1.5; ctx.strokeRect(34, 34, VW - 68, VH - 68); ctx.globalAlpha = 1;
}
function vStop() {
  cancelAnimationFrame(VID.raf);
  if (VID.rec && VID.rec.state === 'recording') try { VID.rec.stop(); } catch (e) {}
  if (VID.au) { VID.au.pause(); VID.au = null; }
}
VIEWS.video = function (id) {
  var d = draft(id); if (!d) { go('#/my'); return; }
  vStop(); VID.img = null;
  var canRec = !!(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream);
  var h = '<div class="pg narrow"><a class="back" href="#/my">' + IC.back + T('Мои приглашения', 'Менің шақыруларым') + '</a><h1>' + T('Видео-приглашение', 'Видео-шақыру') + '</h1>' +
    '<p class="mut">' + T('Короткое вертикальное видео (15 сек) из вашего приглашения — для статуса WhatsApp и сторис.', 'Шақыруыңыздан жасалған қысқа тік видео (15 сек) — WhatsApp статусы мен сторисқа.') + '</p>' +
    '<div class="vbox"><canvas id="vc" width="' + VW + '" height="' + VH + '"></canvas></div>' +
    '<div class="row2"><button class="btn" id="vRec"' + (canRec ? '' : ' disabled') + '>' + IC.video + T('Записать видео', 'Видео жазу') + '</button><button class="btn o" id="vPng">' + IC.photo + T('Скачать картинку', 'Суретті жүктеу') + '</button></div>' +
    '<p class="mut sm" id="vMsg">' + (canRec ? T('Запись идёт 15 секунд, не закрывайте страницу.', 'Жазу 15 секунд жүреді, бетті жаппаңыз.') : T('Этот телефон не умеет записывать видео в браузере (нужен iOS 14.5 или новее). Можно скачать картинку-открытку.', 'Бұл телефон браузерде видео жаза алмайды (iOS 14.5 не жаңасы керек). Ашықхат-суретті жүктей аласыз.')) + '</p>' +
    '<div id="vOut"></div><a class="btn o wide" href="#/edit/' + id + '">' + IC.edit + T('Изменить текст', 'Мәтінді өзгерту') + '</a></div>';
  mount(h);
  var c = $('vc'), ctx = c.getContext('2d'), lang = d.langs[0], t0 = performance.now();
  var fonts = (d.fonts || design(d.design).f).map(function (k) { return FONTS[k].split(',')[0].replace(/'/g, ''); });
  var ready = Promise.resolve();
  try { if (document.fonts && document.fonts.load) ready = Promise.all(fonts.map(function (f) { return document.fonts.load('40px "' + f + '"', d.names.a + 'әіңғүұқөһ'); })).catch(function () {}); } catch (e) {}
  var src = d.photos.cover;
  var loadImg = new Promise(function (ok) { if (!src) return ok(); var im = new Image(); im.onload = function () { VID.img = im; ok(); }; im.onerror = function () { ok(); }; im.src = src; });
  Promise.all([ready, loadImg]).then(function () { vLoop(d, lang); });
  $('vPng').onclick = function () {
    var cc = document.createElement('canvas'); cc.width = VW; cc.height = VH; vFrame(cc.getContext('2d'), d, 4, lang);
    cc.toBlob(function (b) { saveBlob(b, 'toigakel-' + (slugify(d.names.a) || 'toi') + '.png'); }, 'image/png');
  };
  $('vRec').onclick = function () { vRecord(d, lang); };
};
function vLoop(d, lang) {
  var c = $('vc'); if (!c) return;
  var ctx = c.getContext('2d'), t0 = performance.now();
  cancelAnimationFrame(VID.raf);
  var loop = function (now) { if (!$('vc')) return; var t = ((now - t0) / 1000) % VDUR; if (!VID.rec || VID.rec.state !== 'recording') vFrame(ctx, d, t, lang); VID.raf = requestAnimationFrame(loop); };
  VID.raf = requestAnimationFrame(loop);
}
function saveBlob(b, name) {
  var f = null; try { f = new File([b], name, { type: b.type }); } catch (e) {}
  if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: 'toigakel' }).catch(function () {}); return; }
  var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 200);
}
function vRecord(d, lang) {
  var c = $('vc'), ctx = c.getContext('2d'), btn = $('vRec'), msg = $('vMsg');
  var stream = c.captureStream(30), mime = '';
  ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].some(function (m) { if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) { mime = m; return true; } return false; });
  var url = trackUrl(d);
  if (url) {
    try {
      var au = new Audio(); au.crossOrigin = 'anonymous'; au.src = url; VID.au = au;
      var AC = window.AudioContext || window.webkitAudioContext;
      VID.ctxA = VID.ctxA || new AC();
      if (VID.ctxA.resume) VID.ctxA.resume().catch(function () {});
      var srcN = VID.ctxA.createMediaElementSource(au), dest = VID.ctxA.createMediaStreamDestination();
      srcN.connect(dest); srcN.connect(VID.ctxA.destination);
      dest.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
      au.play().catch(function () {});
    } catch (e) { VID.au = null; }
  }
  var chunks = [], rec;
  try { rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 4e6 } : undefined); } catch (e) { msg.textContent = T('Не удалось начать запись.', 'Жазу басталмады.'); return; }
  VID.rec = rec; btn.disabled = true;
  rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
  rec.onstop = function () {
    if (VID.au) { VID.au.pause(); VID.au = null; }
    btn.disabled = false;
    var type = rec.mimeType || mime || 'video/webm', ext = /mp4/.test(type) ? 'mp4' : 'webm', b = new Blob(chunks, { type: type });
    var name = 'toigakel-' + (slugify(d.names.a) || 'toi') + '.' + ext, u = URL.createObjectURL(b);
    // poster: iPhone does not paint the first frame of a recorded video until it plays
    var poster = '';
    try { var pc = document.createElement('canvas'); pc.width = VW / 2; pc.height = VH / 2; var px = pc.getContext('2d'); px.scale(0.5, 0.5); vFrame(px, d, 4, lang); poster = pc.toDataURL('image/jpeg', 0.8); } catch (e) {}
    if (b.size < 20000) { msg.textContent = T('Видео не записалось. Попробуйте ещё раз или скачайте картинку.', 'Видео жазылмады. Қайта байқап көріңіз немесе суретті жүктеңіз.'); vLoop(d, lang); return; }
    $('vOut').innerHTML = '<div class="card vcard"><video src="' + u + '"' + (poster ? ' poster="' + poster + '"' : '') + ' controls playsinline webkit-playsinline preload="metadata" class="vres"></video><button class="btn wide" id="vSave">' + IC.share + T('Сохранить или отправить', 'Сақтау не жіберу') + '</button>' +
      (ext === 'webm' ? '<p class="mut sm">' + T('Формат WebM. Если телефон не открывает, отправьте как файл.', 'WebM форматы. Телефон ашпаса, файл ретінде жіберіңіз.') + '</p>' : '') + '</div>';
    $('vSave').onclick = function () { saveBlob(b, name); };
    var vv = document.querySelector('#vOut video');
    if (vv) vv.addEventListener('error', function () {
      msg.textContent = T('Этот браузер не показывает видео, но его можно сохранить кнопкой ниже.', 'Бұл браузер видеоны көрсетпейді, бірақ төмендегі батырмамен сақтауға болады.');
    });
    msg.textContent = T('Готово!', 'Дайын!');
    vLoop(d, lang);
  };
  var t0 = performance.now();
  rec.start(500); msg.textContent = T('Записываем… 15 сек', 'Жазып жатырмыз… 15 сек');
  var step = function (now) {
    var t = (now - t0) / 1000;
    vFrame(ctx, d, Math.min(t, VDUR), lang);
    msg.textContent = T('Записываем… ', 'Жазып жатырмыз… ') + Math.max(0, Math.ceil(VDUR - t)) + T(' сек', ' сек');
    if (t < VDUR) VID.raf = requestAnimationFrame(step); else rec.stop();
  };
  cancelAnimationFrame(VID.raf); VID.raf = requestAnimationFrame(step);
}
window.addEventListener('hashchange', function () { if (!/^#\/video/.test(location.hash)) vStop(); });
