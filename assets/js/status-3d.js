/* MGEQuant · assets/js/status-3d.js
   3D skyline of the "Research status" list: one tower per idea, one block per pipeline stage reached.
   Reads the list on the page, so updating the list updates the chart. Drag to orbit, tap a tower to pick it.
   The list stays below as the readable version. No libraries. */
(function () {
  'use strict';
  var box = document.getElementById('status'); if (!box) return;
  var list = box.querySelector('.stages'); if (!list) return;
  var rows = [].slice.call(list.querySelectorAll('li[data-stage]'));
  var D = rows.map(function (li) { var a = li.querySelector('a'), l = li.querySelector('.lbl');
    return { name: (a || li).textContent.trim(), stage: +li.getAttribute('data-stage') || 0, lbl: l ? l.textContent.trim() : '', li: li }; });
  if (!D.length) return;
  var STAGES = ['Idea', 'Hypothesis', 'Prototype', 'Backtest', 'Forward test', 'Break / refine', 'Document'];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* phones/tablets: no dragging, so a finger on the chart scrolls the page and the chart keeps moving by itself; a tap still picks a tower */
  var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;

  var wrap = document.createElement('div'); wrap.className = 's3d';
  var cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
  var tip = document.createElement('div'); tip.className = 's3d-tip'; tip.setAttribute('aria-live', 'polite');
  tip.textContent = touch ? 'Tap a tower to see how far that idea has got.' : 'Drag to turn it. Tap a tower to see how far that idea has got.';
  wrap.appendChild(cv); wrap.appendChild(tip); list.parentNode.insertBefore(wrap, list);

  var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, yaw = 0.62, pitch = 0.5, sel = -1, drag = null, idle = true, t0 = 0, grow = reduce ? 1 : 0;
  var n = D.length, gap = 1.25;
  function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (!W) return; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function P(x, y, z) { var cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
    var X = x * cy - z * sy, Z = x * sy + z * cy, Y = y * cx - Z * sx; Z = y * sx + Z * cx;
    var f = 14 / (14 + Z), s = Math.min(W / (n * gap + 3), H / 8.5); return [W / 2 + X * s * f, H * 0.72 - Y * s * f, Z]; }
  function tx(i) { return (i - (n - 1) / 2) * gap; }
  function poly(pts, fill, stroke) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } }
  function cube(x, y, h, w, top, side, front, edge) {
    var C = [P(x - w, y, -w), P(x + w, y, -w), P(x + w, y + h, -w), P(x - w, y + h, -w), P(x - w, y, w), P(x + w, y, w), P(x + w, y + h, w), P(x - w, y + h, w)];
    var F = [[[0,1,2,3], front], [[4,5,6,7], side], [[1,5,6,2], side], [[0,4,7,3], side], [[3,2,6,7], top]];
    F.forEach(function (f) { f.push((C[f[0][0]][2] + C[f[0][1]][2] + C[f[0][2]][2] + C[f[0][3]][2]) / 4); });
    F.sort(function (a, b) { return b[2] - a[2]; });
    F.forEach(function (f) { poly(f[0].map(function (k) { return C[k]; }), f[1], edge); });
  }
  function draw(now) {
    if (!W) size(); if (!W) return; ctx.clearRect(0, 0, W, H);
    var i, s, half = (n - 1) / 2 * gap + 0.9;
    /* floor and stage lines on the back wall */
    poly([P(-half, 0, -1), P(half, 0, -1), P(half, 0, 1), P(-half, 0, 1)], 'rgba(59, 139, 255,0.05)', 'rgba(59, 139, 255,0.22)');
    for (s = 1; s <= 7; s++) { var y = s * 0.62, a = P(-half, y, 1), b = P(half, y, 1);
      ctx.strokeStyle = 'rgba(195, 205, 218,' + (s === 5 ? 0.22 : 0.08) + ')'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      ctx.fillStyle = 'rgba(154,160,171,0.8)'; ctx.font = '10px ui-monospace,Menlo,monospace'; ctx.fillText('0' + s + ' ' + STAGES[s - 1], b[0] + 6, b[1] + 3); }
    var order = D.map(function (d, i) { return [i, P(tx(i), 0, 0)[2]]; }).sort(function (a, b) { return b[1] - a[1]; });
    var pulse = reduce ? 1 : 0.65 + 0.35 * Math.sin((now || 0) / 380);
    order.forEach(function (o) {
      var i = o[0], d = D[i], x = tx(i), on = i === sel, lim = d.stage * grow;
      for (s = 0; s < d.stage; s++) {
        if (s >= lim) break;
        var h = Math.min(1, lim - s) * 0.56, last = s === d.stage - 1;
        if (last) cube(x, s * 0.62, h, 0.38, 'rgba(201,255,249,' + (0.75 * pulse + 0.2) + ')', 'rgba(59, 139, 255,' + 0.55 * pulse + ')', 'rgba(59, 139, 255,' + 0.8 * pulse + ')', on ? '#ffffff' : 'rgba(201,255,249,0.6)');
        else cube(x, s * 0.62, h, 0.38, on ? 'rgba(59, 139, 255,0.75)' : 'rgba(195, 205, 218,0.55)', on ? 'rgba(20,50,120,0.85)' : 'rgba(78, 88, 104,0.75)', on ? 'rgba(45,95,205,0.85)' : 'rgba(70,105,200,0.8)', on ? 'rgba(255,255,255,0.7)' : 'rgba(195, 205, 218,0.25)');
      }
      var lp = P(x, -0.05, -0.75); ctx.save(); ctx.translate(lp[0], lp[1] + 6); ctx.rotate(-0.5);
      ctx.font = (on ? '700 ' : '600 ') + '11px -apple-system,Segoe UI,Roboto,sans-serif'; ctx.fillStyle = on ? '#eef1f6' : 'rgba(214,218,226,0.75)'; ctx.textAlign = 'right';
      ctx.fillText(d.name, 0, 0); ctx.restore();
    });
  }
  function pick(i) { sel = i; var d = D[i]; tip.textContent = d.name + ': stage ' + d.stage + ' of 7, ' + STAGES[d.stage - 1] + (d.lbl ? ' (' + d.lbl.replace(/^\d+\s*/, '') + ')' : '') + '.';
    D.forEach(function (x, j) { x.li.classList.toggle('s3d-on', j === i); }); draw(performance.now()); }
  if (touch) cv.style.touchAction = 'auto';
  cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch, moved: false }; if (touch) return; idle = false; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; if (touch) return;
    yaw = Math.max(-1.2, Math.min(1.2, drag.yaw + dx * 0.006)); pitch = Math.max(0.05, Math.min(1.1, drag.pitch + dy * 0.005)); if (reduce) draw(); });
  cv.addEventListener('pointerup', function (e) {
    if (drag && !drag.moved) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, best = -1, bd = 40;
      D.forEach(function (d, i) { var q = P(tx(i), d.stage * 0.31, 0), dd = Math.abs(q[0] - x); if (dd < bd) { bd = dd; best = i; } }); if (best >= 0) pick(best); }
    drag = null; });
  cv.addEventListener('pointercancel', function () { drag = null; });
  D.forEach(function (d, i) { d.li.addEventListener('mouseenter', function () { pick(i); }); var a = d.li.querySelector('a'); if (a) a.addEventListener('focus', function () { pick(i); }); });
  addEventListener('resize', function () { size(); draw(performance.now()); });

  var visible = true;
  if (!('IntersectionObserver' in window)) t0 = performance.now();
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !t0 && !reduce) t0 = performance.now(); }).observe(cv);
  function loop(now) {
    if (visible && !document.hidden) {
      if (t0) grow = Math.min(7, (now - t0) / 260);
      if (idle && t0) yaw = 0.62 + Math.sin((now - t0) / 4500) * 0.22;
      draw(now);
    }
    requestAnimationFrame(loop);
  }
  size(); if (reduce) { grow = 7; draw(0); } else requestAnimationFrame(loop);
})();
