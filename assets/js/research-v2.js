(function () {
  var items = document.querySelectorAll('.rx-item');
  if (!items.length) return;
  var n = { all: items.length, Failed: 0, 'No edge': 0, Closed: 0 };
  items.forEach(function (it) {
    (it.getAttribute('data-status') || '').split('|').forEach(function (s) { if (s in n) n[s]++; });
  });
  document.querySelectorAll('.rx-st').forEach(function (c) { c.setAttribute('data-s', c.textContent.trim()); });
  var set = function (id, v) { var e = document.getElementById(id); if (e) e.textContent = v; };
  set('rxs-all', n.all); set('rxs-failed', n.Failed); set('rxs-noedge', n['No edge']); set('rxs-closed', n.Closed);
  set('rxs-badge', n.all + ' entries');
})();
