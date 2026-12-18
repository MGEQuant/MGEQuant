/* Shared header: marks the menu link for the section you are in. */
(function () {
  function norm(p) { try { p = decodeURIComponent(p); } catch (e) { } return p.replace(/index\.html$/, '').replace(/\/+$/, '/'); }
  function file(p) { return norm(p).split('/').filter(Boolean).pop() || ''; }
  function mark() {
    var here = norm(location.pathname), hf = file(location.pathname);
    var groups = {
      'research.html': /\/DevelopmentLogs\//.test(here) || hf === 'research.html',
      'in-action.html': hf === 'in-action.html',
      'mgequant-propfirm-calculator.html': /^(mgequant-propfirm-calculator|win-rate-calculator|real-earnings-calculator|account-room-calculator|apex-250k)\.html$/.test(hf)
    };
    [].forEach.call(document.querySelectorAll('.site-nav .links a'), function (a) {
      var raw = a.getAttribute('href') || '';
      if (raw.indexOf('#') >= 0) return;
      var u; try { u = new URL(a.href); } catch (e) { return; }
      var lp = norm(u.pathname), lf = file(u.pathname), on = false;
      if (groups.hasOwnProperty(lf)) on = groups[lf];
      else if (/\/$/.test(lp)) { var seg = lp.split('/').filter(Boolean).pop(); on = !!seg && here.indexOf('/' + seg + '/') >= 0; }
      else on = lf === hf;
      if (on) { a.setAttribute('aria-current', 'page'); a.classList.add('is-here'); }
    });
  }
  function init() { mark(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
