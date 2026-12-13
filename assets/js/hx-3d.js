/* MGEQuant · assets/js/hx-3d.js
   3D view of the "Read a chart bar by bar" sample chart (same 16 SAMPLE bars, not market data).
   Drag to orbit. Back, Next, Play, the arrow keys and "Show numbers" drive it, as in the flat view.
   A 2D button switches back to the flat chart. No libraries. */
(function () {
  'use strict';
  var root = document.getElementById('hx'); if (!root) return;
  var svg = root.querySelector('.hx-svg'), counter = root.querySelector('.hx-counter'), head = root.querySelector('.hx-head');
  var numsBox = root.querySelector('[data-a="nums"]'); if (!svg || !counter || !head) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var B = [[100,104,98,102],[102,106,101,105],[105,107,103,104],[104,106,104,105],[105,105.5,103.5,104],[104,108,102,107],[107,109,106,108],[108,108.5,106.5,107],
           [107,107.5,104.5,105],[105,106,104,104.5],[104.5,105.5,104.2,105.2],[105.2,108,105,107.8],[107.8,109.5,107,109],[109,110,106.5,107],[107,108,106,106.5],[106.5,108.5,106.2,108]];
  var N = B.length, COL = { '1': '#f2c14e', '2U': '#34d399', '2D': '#f87171', '3': '#4da3ff' };
  function kind(i) { if (i < 1) return null; var p = B[i - 1], b = B[i], up = b[1] > p[1], dn = b[2] < p[2]; return up && dn ? '3' : up ? '2U' : dn ? '2D' : '1'; }

  var cv = document.createElement('canvas'); cv.className = 'hx-3d'; cv.tabIndex = 0;
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', svg.getAttribute('aria-label') + ' Shown in 3D: drag to turn it.');
  svg.parentNode.insertBefore(cv, svg);
  var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'hx-toggle'; tg.textContent = '2D view'; tg.setAttribute('aria-pressed', 'true');
  head.appendChild(tg);
  var on = true; root.classList.add('hx3d-on');
  tg.addEventListener('click', function () { on = !on; root.classList.toggle('hx3d-on', on); tg.textContent = on ? '2D view' : '3D view'; tg.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on) draw(); });

  var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, yaw = -0.55, pitch = 0.32, sel = 1, drag = null, t0 = 0, idle = true;
  function readSel() { var m = /Bar (\d+)/.exec(counter.textContent || ''); if (m) sel = +m[1] - 1; }
  new MutationObserver(function () { readSel(); draw(); }).observe(counter, { childList: true, characterData: true, subtree: true });
  readSel();

  function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (!W) return; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function P(x, y, z) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
    var X = x * cy - z * sy, Z = x * sy + z * cy, Y = y * cx - Z * sx; Z = y * sx + Z * cx;
    var f = 16 / (16 + Z), s = W / 19;
    return [W / 2 + X * s * f, H * 0.56 - Y * s * f, Z];
  }
  function wx(i) { return (i - (N - 1) / 2) * 1.05; }
  function wy(v) { return (v - 104.5) * 0.62; }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return 'rgb(' + Math.round(r * k) + ',' + Math.round(g * k) + ',' + Math.round(b * k) + ')'; }
  function poly(pts, fill, stroke) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke(); } }

  function draw() {
    if (!on) return; if (!W) size(); if (!W) return;
    ctx.clearRect(0, 0, W, H);
    var g, i;
    /* floor grid */
    ctx.lineWidth = 1;
    for (g = -9; g <= 9; g += 1.5) { var a = P(g, wy(97), -2.5), b = P(g, wy(97), 2.5); ctx.strokeStyle = 'rgba(59, 139, 255,0.10)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (g = -2.5; g <= 2.5; g += 1.25) { var c = P(-9, wy(97), g), d = P(9, wy(97), g); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); }
    /* back wall price lines */
    for (var pv = 98; pv <= 110; pv += 4) { var l1 = P(-9, wy(pv), 2.5), l2 = P(9, wy(pv), 2.5); ctx.strokeStyle = 'rgba(195, 205, 218,0.08)'; ctx.beginPath(); ctx.moveTo(l1[0], l1[1]); ctx.lineTo(l2[0], l2[1]); ctx.stroke();
      ctx.fillStyle = 'rgba(154,160,171,0.7)'; ctx.font = '11px ui-monospace,Menlo,monospace'; ctx.fillText(pv.toFixed(0), l2[0] + 6, l2[1] + 4); }
    /* previous high / low planes for the selected bar */
    if (sel >= 1) {
      var p = B[sel - 1];
      [[p[1], 'previous high'], [p[2], 'previous low']].forEach(function (L) {
        var q = [P(wx(sel - 1) - 0.6, wy(L[0]), -0.9), P(wx(sel) + 0.6, wy(L[0]), -0.9), P(wx(sel) + 0.6, wy(L[0]), 0.9), P(wx(sel - 1) - 0.6, wy(L[0]), 0.9)];
        poly(q, 'rgba(214,218,226,0.08)', 'rgba(214,218,226,0.45)');
        ctx.fillStyle = '#d3d8e2'; ctx.font = '12px -apple-system,Segoe UI,Roboto,sans-serif'; ctx.fillText(L[1], q[1][0] + 6, q[1][1] + 4);
      });
      var bm = P(wx(sel), wy(111), 0), bb = P(wx(sel), wy(97), 0), gr = ctx.createLinearGradient(bm[0], bm[1], bb[0], bb[1]);
      gr.addColorStop(0, 'rgba(59, 139, 255,0)'); gr.addColorStop(1, 'rgba(59, 139, 255,0.22)'); ctx.strokeStyle = gr; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(bm[0], bm[1]); ctx.lineTo(bb[0], bb[1]); ctx.stroke();
    }
    /* candles, far ones first */
    var order = []; for (i = 0; i < N; i++) order.push([i, P(wx(i), 0, 0)[2]]);
    order.sort(function (a, b) { return b[1] - a[1]; });
    var nums = !numsBox || numsBox.checked;
    order.forEach(function (o) {
      var i = o[0], b = B[i], up = b[3] >= b[0], col = up ? '#34d399' : '#f87171', x = wx(i), w = 0.3, dz = 0.3;
      var y0 = wy(Math.min(b[0], b[3])), y1 = Math.max(y0 + 0.05, wy(Math.max(b[0], b[3])));
      var wt = P(x, wy(b[1]), 0), wb = P(x, wy(b[2]), 0); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(wt[0], wt[1]); ctx.lineTo(wb[0], wb[1]); ctx.stroke();
      var C = [P(x - w, y0, -dz), P(x + w, y0, -dz), P(x + w, y1, -dz), P(x - w, y1, -dz), P(x - w, y0, dz), P(x + w, y0, dz), P(x + w, y1, dz), P(x - w, y1, dz)];
      var F = [[[0,1,2,3], 1.0], [[4,5,6,7], 0.55], [[1,5,6,2], 0.75], [[0,4,7,3], 0.75], [[3,2,6,7], 1.15], [[0,1,5,4], 0.45]];
      F.forEach(function (f) { f.push((C[f[0][0]][2] + C[f[0][1]][2] + C[f[0][2]][2] + C[f[0][3]][2]) / 4); });
      F.sort(function (a, b) { return b[2] - a[2]; });
      var hl = i === sel;
      F.forEach(function (f) { poly(f[0].map(function (k) { return C[k]; }), f[1] > 1 ? shade(col, 1) : shade(col, f[1]), hl ? '#ffffff' : 'rgba(0,0,0,0.25)'); });
      if (hl) { ctx.shadowColor = col; ctx.shadowBlur = 18; poly([C[3], C[2], C[6], C[7]], null, '#ffffff'); ctx.shadowBlur = 0; }
      var k = kind(i);
      if (nums && k) { var lp = k === '2D' ? P(x, wy(b[2]) - 0.5, 0) : P(x, wy(b[1]) + 0.35, 0);
        ctx.font = '700 13px -apple-system,Segoe UI,Roboto,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = COL[k]; ctx.fillText(k, lp[0], lp[1]); ctx.textAlign = 'start'; }
    });
  }

  /* orbit by dragging; a tap picks the nearest bar */
  cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch, moved: false }; idle = false; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    yaw = Math.max(-1.3, Math.min(1.3, drag.yaw + dx * 0.006)); pitch = Math.max(-0.1, Math.min(1.1, drag.pitch + dy * 0.005)); draw(); });
  cv.addEventListener('pointerup', function (e) {
    if (drag && !drag.moved) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, best = 0, bd = 1e9;
      for (var i = 0; i < N; i++) { var q = P(wx(i), wy((B[i][1] + B[i][2]) / 2), 0), d = Math.abs(q[0] - x); if (d < bd) { bd = d; best = i; } }
      var hit = svg.querySelector('[data-i="' + best + '"]'); if (hit) hit.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    drag = null; });
  cv.addEventListener('pointercancel', function () { drag = null; });
  cv.addEventListener('keydown', function (e) {
    var a = e.key === 'ArrowRight' ? 'next' : e.key === 'ArrowLeft' ? 'prev' : null; if (!a) return;
    var b = root.querySelector('[data-a="' + a + '"]'); if (b) { b.click(); e.preventDefault(); } });
  if (numsBox) numsBox.addEventListener('change', draw);
  addEventListener('resize', function () { size(); draw(); });

  /* a slow sway until someone touches it */
  function sway(now) { if (!t0) t0 = now; if (idle && on && !document.hidden) { yaw = -0.55 + Math.sin((now - t0) / 4000) * 0.25; draw(); } if (idle) requestAnimationFrame(sway); }
  size(); draw(); if (!reduce) requestAnimationFrame(sway);
})();
