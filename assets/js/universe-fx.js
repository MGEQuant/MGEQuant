/* Universe effects for the homepage: a drifting star field behind the page,
   3D tilt on cards, and cards that rise into place as you scroll.
   Everything is skipped for people who turn off motion. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  /* 1. star field */
  var cv = document.createElement('canvas'); cv.id = 'u-stars'; cv.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext('2d'), W, H, dpr, S = [], i, scrollY = 0, running = true;
  function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size();
  var count = W < 700 ? 90 : 180;
  for (i = 0; i < count; i++) S.push({ x: Math.random(), y: Math.random(), z: Math.random() * .9 + .1, t: Math.random() * 6 });
  function frame(now) {
    if (running) {
      ctx.clearRect(0, 0, W, H);
      for (i = 0; i < S.length; i++) {
        var s = S[i], y = (s.y * H - scrollY * s.z * .15) % H; if (y < 0) y += H;
        var x = (s.x * W + now * .004 * s.z) % W, a = .15 + .45 * s.z * (.6 + .4 * Math.sin(now / 900 + s.t));
        ctx.fillStyle = s.z > .85 ? 'rgba(59, 139, 255,' + a + ')' : 'rgba(195, 205, 218,' + a + ')';
        var r = .5 + s.z * 1.2; ctx.fillRect(x, y, r, r);
      }
    }
    requestAnimationFrame(frame);
  }
  addEventListener('scroll', function () { scrollY = window.scrollY; }, { passive: true });
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', function () { running = !document.hidden; });
  requestAnimationFrame(frame);

  var cards = [].slice.call(document.querySelectorAll('.door, .steps li, .panel.glass, .gallery .panel, .tw'));

  /* 2. 3D tilt, only with a mouse */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cards.forEach(function (c) {
      if (c.closest('#universe') || c.closest('#yourcall') || c.classList.contains('d3') || c.closest('.steps') || c.classList.contains('tw')) return;
      c.classList.add('u-tilt');
      var g = document.createElement('span'); g.className = 'u-glare'; g.setAttribute('aria-hidden', 'true'); c.appendChild(g);
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        var max = r.width > 600 ? 2.5 : 6;
        c.style.transform = 'perspective(900px) rotateX(' + ((.5 - py) * max) + 'deg) rotateY(' + ((px - .5) * max) + 'deg) translateZ(0)';
        c.style.setProperty('--gx', (px * 100) + '%'); c.style.setProperty('--gy', (py * 100) + '%');
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }

  /* 3. rise in on scroll */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('u-on'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    cards.forEach(function (c, k) {
      var r = c.getBoundingClientRect(); if (r.top < innerHeight) return;
      c.classList.add('u-in'); c.style.transitionDelay = (k % 3) * 80 + 'ms'; io.observe(c);
      c.addEventListener('transitionend', function f(ev) { if (ev.propertyName === 'transform' && c.classList.contains('u-on')) { c.style.transitionDelay = ''; c.classList.remove('u-in', 'u-on'); c.removeEventListener('transitionend', f); } });
    });
  }
})();
