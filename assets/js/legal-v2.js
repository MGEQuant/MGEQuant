/* Legal pages v2: builds the header, section list and reading bar from the page itself. Text is moved, never changed. */
(function () {
  var art = document.querySelector('article.legal'), head = document.querySelector('main .page-head');
  if (!art || !head) return;
  var meta = art.querySelector('.meta'), toc = art.querySelector('.legal-toc');
  var h2s = [].slice.call(art.querySelectorAll('h2'));
  head.classList.add('lgx-hero');
  var badge = document.createElement('span');
  badge.className = 'lgx-badge';
  badge.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg> Legal · MGE Labs';
  head.insertBefore(badge, head.firstChild);
  if (meta) head.appendChild(meta);
  var words = (art.textContent || '').split(/\s+/).length;
  var rd = document.createElement('p');
  rd.className = 'lgx-read';
  rd.textContent = h2s.length + ' sections · about ' + Math.max(1, Math.round(words / 220)) + ' min read';
  head.appendChild(rd);
  if (toc) {
    head.appendChild(toc);
    var here = location.pathname.split('/').pop() || '';
    [].forEach.call(toc.querySelectorAll('a'), function (a) {
      if ((a.getAttribute('href') || '').split('/').pop() === here) a.setAttribute('aria-current', 'page');
    });
  }
  // numbered headings with ids
  var items = h2s.map(function (h, i) {
    var t = h.textContent, m = t.match(/^\s*(\d+)\.\s*(.*)$/);
    var num = m ? m[1] : '\u2022', label = m ? m[2] : t;
    if (!h.id) h.id = 's' + (i + 1) + '-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (m) h.innerHTML = '<span class="lgx-n" aria-hidden="true">' + num + '</span><span><span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">' + num + '. </span>' + label.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
    return { h: h, num: num, label: label };
  });
  // layout
  var grid = document.createElement('div'); grid.className = 'lgx-grid';
  var side = document.createElement('aside'); side.className = 'lgx-side'; side.setAttribute('aria-label', 'On this page');
  side.innerHTML = '<p>On this page</p>';
  var jump = document.createElement('details'); jump.className = 'lgx-jump';
  jump.innerHTML = '<summary>Jump to section <span></span></summary><nav aria-label="Sections"></nav>';
  var jnav = jump.querySelector('nav'), jcur = jump.querySelector('summary span');
  items.forEach(function (it) {
    var html = '<b>' + it.num + '</b><span></span>';
    var a = document.createElement('a'); a.href = '#' + it.h.id; a.innerHTML = html; a.lastChild.textContent = it.label;
    side.appendChild(a); it.a = a;
    var b = document.createElement('a'); b.href = '#' + it.h.id; b.innerHTML = html; b.lastChild.textContent = it.label;
    b.addEventListener('click', function () { jump.open = false; });
    jnav.appendChild(b);
  });
  art.parentNode.insertBefore(grid, art);
  grid.appendChild(side); grid.appendChild(art);
  art.insertBefore(jump, art.firstChild);
  // reading bar, active section, back to top
  var bar = document.createElement('div'); bar.className = 'lgx-bar'; document.body.appendChild(bar);
  var top = document.createElement('button'); top.className = 'lgx-top'; top.type = 'button'; top.setAttribute('aria-label', 'Back to top'); top.textContent = '↑';
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(top);
  function m2(n) { return /^\d/.test(n); }
  var ticking = false;
  function upd() {
    ticking = false;
    var r = art.getBoundingClientRect(), total = r.height - innerHeight * 0.6;
    var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    bar.style.width = (p * 100) + '%';
    top.classList.toggle('show', scrollY > 600);
    var cur = null;
    items.forEach(function (it) { if (it.h.getBoundingClientRect().top < 140) cur = it; });
    items.forEach(function (it) { it.a.classList.toggle('on', it === cur); });
    jcur.textContent = cur ? (m2(cur.num) ? cur.num + '. ' : '') + cur.label : '';
    if (cur && side.scrollHeight > side.clientHeight) {
      var o = cur.a.offsetTop - side.clientHeight / 2;
      if (Math.abs(side.scrollTop - o) > 60) side.scrollTop = o;
    }
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd);
  upd();
})();
