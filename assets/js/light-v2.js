/* Light mode v2: after light-v2.css turns the dark panels light, this darkens any text, border or chip that was
   set light for the dark look, so everything stays readable. It undoes itself when the site goes back to dark. */
(function () {
  var SURF = ".site-foot, .lgx-hero, .page-head.rx-head, .bkx-hero, .lbx-hero, .mvx-head, .sx-head, .devlog-header, html:has(link[href*=\"in-action-v2\"]) main .page-head, .nfeat, #beta .mbq, .lbx-sticky, .mge-chat-panel .mge-chat-head, #failed .fx-head, #failed .shelf-notes li.nt-card:first-child, .clip, .nrow, .bkx-how .panel, .bkx-table, .bkx-node, .bkx-mid, .isx-card, .stx-body, .prx-card, #faq .labs-faq, .fqx-ask, .lbx-win, .mge-chat-panel, .site-foot .social a, .mvx-door, .why-log, .ticker, .mge-chat-panel .mge-chat-card, .mge-chat-panel .mge-chat-search, .mge-chat-panel .mge-chat-q, .mge-chat-mail, .mge-chat-mail .mge-chat-addr, .mge-chat-panel .mge-chat-answer, .door.d3, .d3-inside, #stack .stack-step .n, #stack .stack-step h3, #stack .fw h3, .three > .panel h2, #strategy .disc h3, #backtest .flog td:first-child, .why-log .wl-bar, .nrow .th, #failed .nt-head, #glossary .gl-card dt, #backtest .flog td:last-child, #beta .mbq-o button";
  var root = document.documentElement, mq = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
  function isLight() { var t = root.getAttribute('data-theme'); return t ? t === 'light' : !!(mq && mq.matches); }
  function rgba(s) { var m = s && s.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
  function lum(c) { function f(v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); } return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); }
  var surfList = SURF.split(/,(?![^(]*\))/).map(function (s) { return s.trim(); });
  function isSurf(n) { for (var i = 0; i < surfList.length; i++) { try { if (n.matches(surfList[i])) return true; } catch (e) { } } return false; }
  function set(el, prop, val) {
    el.style.setProperty(prop, val, 'important');
    var d = el.getAttribute('data-ltx'); el.setAttribute('data-ltx', d ? d + ' ' + prop : prop);
  }
  function clear() {
    [].forEach.call(document.querySelectorAll('[data-ltx]'), function (el) {
      el.getAttribute('data-ltx').split(' ').forEach(function (p) { el.style.removeProperty(p); });
      el.removeAttribute('data-ltx');
    });
  }
  function ink(c) {
    var mx = Math.max(c.r, c.g, c.b), mn = Math.min(c.r, c.g, c.b);
    if (c.b > c.r + 40 && c.b >= c.g) return '#1450b8';
    if (mx - mn > 70) return 'rgb(' + [c.r, c.g, c.b].map(function (v) { return Math.round(v * .55); }).join(',') + ')';
    var L = lum(c); return L > .75 ? '#161b26' : L > .45 ? '#3b4351' : '#5c6575';
  }
  function backdrop(el, top) {
    for (var n = el; n; n = n.parentElement) {
      if (n === top || (n !== el && isSurf(n))) return 'surface';
      var cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && !/url\(/.test(cs.backgroundImage)) return n === el && isSurf(n) ? 'surface' : 'image';
      var b = rgba(cs.backgroundColor);
      if (b && b.a >= .5) return lum(b) > .6 ? 'surface' : 'dark';
    }
    return 'surface';
  }
  function fix(top) {
    var all = [top].concat([].slice.call(top.querySelectorAll('*')));
    all.forEach(function (el) {
      if (/^(CANVAS|VIDEO|IMG|SCRIPT|STYLE|SOURCE|IFRAME)$/i.test(el.tagName) || (el.closest && el.closest('svg'))) return;
      if (el.hasAttribute('data-ltx')) return;
      var cs = getComputedStyle(el);
      if (backdrop(el, top) !== 'surface') return;
      var c = rgba(cs.color);
      if (c && lum(c) > .3) set(el, 'color', ink(c));
      if (el !== top) {
        var bg = rgba(cs.backgroundColor);
        if (bg && bg.a > 0 && bg.a < .5 && lum(bg) > .6 && cs.backgroundImage === 'none') set(el, 'background-color', 'rgba(22,104,220,.06)');
      }
      ['top', 'right', 'bottom', 'left'].forEach(function (s) {
        if (parseFloat(cs['border-' + s + '-width']) > 0) {
          var bc = rgba(cs['border-' + s + '-color']);
          if (bc && lum(bc) > .6 && Math.max(bc.r, bc.g, bc.b) - Math.min(bc.r, bc.g, bc.b) < 40) set(el, 'border-' + s + '-color', 'rgba(15,23,42,.14)');
        }
      });
    });
  }
  function run() {
    clear();
    if (isLight()) {
      var tops = [];
      surfList.forEach(function (s) { try { [].forEach.call(document.querySelectorAll(s), function (n) { if (tops.indexOf(n) < 0) tops.push(n); }); } catch (e) { } });
      tops.forEach(fix);
    }
  }
  var t; function later() { clearTimeout(t); t = setTimeout(run, 60); }
  function start() {
    run();
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 30); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    var pend = [], pt;
    new MutationObserver(function (ms) {
      if (!isLight()) return;
      ms.forEach(function (m) {
        if (!m.addedNodes.length) return;
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          for (var x = n; x && x !== document.body; x = x.parentElement) if (isSurf(x)) { if (pend.indexOf(x) < 0) pend.push(x); return; }
          surfList.forEach(function (s) { try { [].forEach.call(n.querySelectorAll(s), function (y) { if (pend.indexOf(y) < 0) pend.push(y); }); } catch (e) { } });
        });
      });
      if (pend.length) { clearTimeout(pt); pt = setTimeout(function () { var l = pend; pend = []; l.forEach(fix); }, 120); }
    }).observe(document.body, { childList: true, subtree: true });
    if (mq && mq.addEventListener) mq.addEventListener('change', later);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
