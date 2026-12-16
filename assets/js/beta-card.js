/* MGE Labs beta: centred pop-up card (all pages) + 3-tap "Is it for you?" (Labs page #beta).
   No tracking, no cookies: the only thing kept is the visitor's own "closed" choice in their browser. */
(function () {
  var KEY = 'mge_beta_card_closed_v1';
  var ADDRESS = 'support@mgequant.com';
  var css = [
    '.mbc-bg{position:fixed;inset:0;z-index:8999;background:rgba(4,6,10,.62);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}',
    '.mbc-bg.on{opacity:1;visibility:visible}',
    '.mbc{position:fixed;left:50%;top:50%;z-index:9000;width:min(440px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;text-align:center;background:linear-gradient(180deg,#12151c,#0c0e13 40%);color:#e8ecf2;border:1px solid #1a1e27;border-radius:20px;padding:30px 26px 20px;box-shadow:0 30px 70px -24px rgba(0,0,0,.9),0 0 0 1px rgba(59,139,255,.06);font:16px/1.5 system-ui,Segoe UI,Arial,sans-serif;transform:translate(-50%,-46%);opacity:0;visibility:hidden;transition:transform .3s ease,opacity .3s,visibility .3s}',
    '.mbc::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(59,139,255,.55),transparent) top/100% 1px no-repeat}',
    '.mbc.on{transform:translate(-50%,-50%);opacity:1;visibility:visible}',
    '.mbc-top{display:inline-flex;justify-content:center;gap:6px;font-size:.7rem;letter-spacing:.12em;font-weight:700;color:#8cc6ff;background:rgba(59,139,255,.1);border:1px solid rgba(59,139,255,.25);border-radius:999px;padding:4px 11px}',
    '.mbc-top b{color:inherit;font-weight:700}.mbc-top span{color:inherit;opacity:.85}',
    '.mbc h3{font-size:1.35rem;line-height:1.28;margin:.7em 0 .4em;letter-spacing:-.01em;color:inherit}',
    '.mbc p{margin:0 0 1em;color:#aeb5c2;font-size:.95rem}',
    '.mbc-cta{display:inline-block;font-weight:650;border-radius:999px;padding:11px 20px;color:#fff !important;text-decoration:none;background:linear-gradient(180deg,#4d9bff,#1668dc);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 16px -6px rgba(59,139,255,.65);transition:translate .15s ease,box-shadow .15s ease}',
    '.mbc-cta:hover,.mbc-cta:focus{translate:0 -1px;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 10px 22px -8px rgba(59,139,255,.75)}',
    '.mbc-later{font:inherit;font-size:.95rem;background:transparent;border:1px solid #1a1e27;border-radius:999px;padding:10px 16px;color:#c3ccd8;margin-left:8px;cursor:pointer}',
    '.mbc-later:hover,.mbc-later:focus{border-color:rgba(59,139,255,.45)}',
    '.mbc-x{position:absolute;top:12px;right:14px;background:none;border:0;color:#8a93a3;font-size:22px;cursor:pointer;line-height:1}',
    '.mbc-fine{font-size:.76rem !important;margin:.9em 0 0 !important;color:#8a93a3 !important}',
    ':root[data-theme="light"] .mbc{background:#fff;color:#141820;border-color:#d9dde4;box-shadow:0 30px 60px -30px rgba(20,40,80,.35)}',
    ':root[data-theme="light"] .mbc p{color:#4a5363}',
    ':root[data-theme="light"] .mbc-top{color:#1668dc;background:rgba(22,104,220,.08);border-color:rgba(22,104,220,.25)}',
    ':root[data-theme="light"] .mbc-later{border-color:#d9dde4;color:#3b4351}',
    ':root[data-theme="light"] .mbc-fine,:root[data-theme="light"] .mbc-x{color:#6b7484 !important}',
    ':root[data-theme="light"] .mbc-bg{background:rgba(20,30,50,.35)}',
    '@media (prefers-reduced-motion:reduce){.mbc,.mbc-bg,.mbc-cta{transition:none}}',
    '.mbq{margin-top:18px;border:1px solid #2a2e35;border-radius:14px;padding:18px;background:rgba(201,162,94,.06)}',
    '.mbq-k{font-size:.72rem;letter-spacing:.12em;font-weight:700;color:#c9a25e}',
    '.mbq h4{margin:.3em 0 .2em;font-size:1.1rem}',
    '.mbq-steps{display:flex;gap:6px;margin:10px 0 14px}.mbq-steps i{flex:1;height:5px;border-radius:3px;background:#2a2e35}.mbq-steps i.on{background:#c9a25e}',
    '.mbq-q{font-weight:700;margin-bottom:10px}.mbq-o{display:flex;flex-wrap:wrap;gap:8px}',
    '.mbq-o button{font:inherit;border:1px solid #2a2e35;background:transparent;color:inherit;border-radius:10px;padding:9px 14px;cursor:pointer}',
    '.mbq-o button:hover,.mbq-o button:focus{border-color:#c9a25e}',
    '.mbq-fit{color:#c9a25e;font-weight:800;margin:0 0 .3em}',
    '.mbq-go{display:inline-block;font-weight:700;border-radius:9px;padding:10px 16px;background:#c9a25e;color:#1b1408 !important;text-decoration:none;margin-right:10px}',
    '.mbq-again{font:inherit;background:none;border:0;color:inherit;opacity:.75;cursor:pointer;text-decoration:underline}',
    '.mbq-mail{border:1px solid #2a2e35;border-radius:10px;padding:12px;margin:8px 0}.mbq-mail>div{margin:2px 0 6px}.mbq-mail span{opacity:.7}',
    '.mbq-text{width:100%;box-sizing:border-box;margin:6px 0 8px;background:transparent;color:inherit;border:1px solid #2a2e35;border-radius:8px;padding:8px;font:14px/1.45 ui-monospace,Consolas,monospace;resize:vertical}',
    '.mbq-copy{font:inherit;font-size:.9rem;border:1px solid #c9a25e;background:transparent;color:#c9a25e;border-radius:8px;padding:4px 10px;cursor:pointer;margin-left:6px}',
    '.mbq-copy-main{background:#c9a25e;color:#1b1408;font-weight:700;padding:8px 14px;margin-left:0}',
    '.mbq-said{color:#c9a25e;font-weight:700;margin-left:6px}.mbq-alt{font-size:.9rem;opacity:.85;margin:.6em 0 0}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function copyText(t, said, area) {
    function ok(m) { if (said) { said.textContent = m; setTimeout(function () { said.textContent = ''; }, 3000); } }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      var done = false; try { done = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (!done && area) { area.focus(); area.select(); }
      ok(done ? 'Copied' : 'Press Ctrl+C to copy');
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { ok('Copied'); }, fallback);
    else fallback();
  }
  function closed() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function remember() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }

  /* ---- 3-tap quiz on the Labs page ---- */
  var host = document.getElementById('beta-quiz');
  if (host) {
    var Q = [
      { q: 'Do you trade on NinjaTrader 8 on Windows?', o: ['Yes', 'Not yet'] },
      { q: 'What do you trade?', o: ['Futures', 'Prop-firm accounts', 'Both'] },
      { q: 'Which accounts?', o: ['Own account', 'Prop-firm', 'Sim only'] }
    ];
    var A = [], i = 0;
    host.innerHTML = '<div class="mbq"><span class="mbq-k">30 DAYS FREE &middot; NO CARD</span><h4>Is MGE Labs for you? Three taps.</h4>' +
      '<div class="mbq-steps"><i class="on"></i><i></i><i></i></div><div class="mbq-body" aria-live="polite"></div></div>';
    var body = host.querySelector('.mbq-body'), bars = host.querySelectorAll('.mbq-steps i');
    function setBars() { for (var k = 0; k < bars.length; k++) bars[k].className = k <= Math.min(i, 2) ? 'on' : ''; }
    function draw() {
      setBars();
      if (i >= Q.length) return done();
      body.innerHTML = '<div class="mbq-q">' + Q[i].q + '</div><div class="mbq-o">' +
        Q[i].o.map(function (o) { return '<button type="button">' + o + '</button>'; }).join('') + '</div>';
      var bs = body.querySelectorAll('button');
      for (var k = 0; k < bs.length; k++) bs[k].addEventListener('click', function (e) { A.push(e.currentTarget.textContent); i++; draw(); });
    }
    function done() {
      if (A[0] === 'Yes') {
        var text = 'Hi MGEQuant,\n\nI would like to test MGE Labs.\nNinjaTrader 8 on Windows: ' + A[0] + '\nI trade: ' + A[1] +
          '\nAccounts: ' + A[2] + '\n\n(I will not add account names, numbers or screenshots.)';
        body.innerHTML = '<p class="mbq-fit">Looks like a fit.</p><p>30 days free, no card. Send this short e-mail from any mailbox you use (web mail is fine). If we invite you, we reply with your sign-up link.</p>' +
          '<div class="mbq-mail"><div><span>To:</span> ' + ADDRESS + ' <button type="button" class="mbq-copy" data-c="a">Copy address</button></div>' +
          '<div><span>Subject:</span> beta</div>' +
          '<textarea class="mbq-text" readonly rows="7" aria-label="E-mail text">' + text.replace(/</g, '&lt;') + '</textarea>' +
          '<button type="button" class="mbq-copy mbq-copy-main" data-c="t">Copy the e-mail text</button> <span class="mbq-said" aria-live="polite"></span></div>' +
          '<p class="mbq-alt">Use a mail app on this computer? <a href="mailto:' + ADDRESS + '?subject=beta&body=' + encodeURIComponent(text) + '">Open it there</a>. &middot; <button type="button" class="mbq-again">Start over</button></p>';
        var said = body.querySelector('.mbq-said');
        var copyBtns = body.querySelectorAll('.mbq-copy');
        for (var c = 0; c < copyBtns.length; c++) copyBtns[c].addEventListener('click', function (e) {
          copyText(e.currentTarget.getAttribute('data-c') === 'a' ? ADDRESS : text, said, body.querySelector('.mbq-text'));
        });
      } else {
        body.innerHTML = '<p><b>MGE Labs runs inside NinjaTrader 8 on Windows.</b> When you are set up, you are welcome to come back.</p>' +
          '<button type="button" class="mbq-again">Start over</button>';
      }
      body.querySelector('.mbq-again').addEventListener('click', function () { A = []; i = 0; draw(); });
    }
    draw();
  }

  /* ---- centred pop-up card (shown once, after some scrolling); never on the legal pages or the calculators ---- */
  var force = /[?&]betacard=1/.test(location.search);
  var page = location.pathname.replace(/\/$/, '').split('/').pop().replace(/\.html$/, '');
  var QUIET = ['privacy', 'terms', 'refund-policy', 'risk-disclaimer',
    'mgequant-propfirm-calculator', 'real-earnings-calculator', 'win-rate-calculator', 'apex-250k'];
  if (QUIET.indexOf(page) !== -1 && !force) return;
  if (closed() && !force) return;
  var onLabs = /labs(\.html)?$/.test(location.pathname.replace(/\/$/, ''));
  var card = document.createElement('div');
  card.className = 'mbc'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-label', 'MGE Labs beta program');
  card.innerHTML = '<button type="button" class="mbc-x" aria-label="Close">&times;</button>' +
    '<div class="mbc-top"><b>MGE LABS</b><span>BETA PROGRAM</span></div>' +
    '<h3>Trading several accounts on NinjaTrader 8?</h3>' +
    '<p>See every account, on every PC, in one journal, and how much room each one has left before its limit. Join the beta: 30 days free, no card.</p>' +
    '<a class="mbc-cta" href="' + (onLabs ? '#beta' : '/labs.html#beta') + '">See the beta &rarr;</a>' +
    '<button type="button" class="mbc-later">Not now</button>' +
    '<p class="mbc-fine">Software only. No signals, no investment advice.</p>';
  var bg = document.createElement('div'); bg.className = 'mbc-bg';
  document.body.appendChild(bg);
  document.body.appendChild(card);
  function hide() { card.classList.remove('on'); bg.classList.remove('on'); remember(); }
  bg.addEventListener('click', hide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && card.classList.contains('on')) hide(); });
  card.querySelector('.mbc-x').addEventListener('click', hide);
  card.querySelector('.mbc-later').addEventListener('click', hide);
  card.querySelector('.mbc-cta').addEventListener('click', hide);
  var shown = false;
  function maybe() {
    if (shown) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (force || h <= 0 || window.scrollY / h >= 0.33) {
      shown = true; window.removeEventListener('scroll', maybe);
      setTimeout(function () { bg.classList.add('on'); card.classList.add('on'); }, force ? 300 : 0);
    }
  }
  window.addEventListener('scroll', maybe, { passive: true });
  maybe();
})();
