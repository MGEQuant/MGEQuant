/* Shared FAQ behaviour: Yes/No/Not yet tags, and one question open at a time */
(function () {
  var all = document.querySelectorAll('#faq .labs-faq');
  all.forEach(function (d) {
    var p = d.querySelector('p'); if (!p || p.querySelector('.fq-pill')) return;
    var m = p.firstChild && p.firstChild.nodeType === 3 && p.firstChild.nodeValue.match(/^\s*(Not yet|No|Yes)([.:])\s*/);
    if (m) {
      p.firstChild.nodeValue = p.firstChild.nodeValue.slice(m[0].length);
      var pill = document.createElement('span');
      pill.className = 'fq-pill ' + (m[1] === 'Yes' ? 'fq-yes' : m[1] === 'No' ? 'fq-no' : 'fq-ny');
      pill.textContent = m[1]; p.insertBefore(pill, p.firstChild);
    }
    d.addEventListener('toggle', function () { if (d.open) all.forEach(function (o) { if (o !== d) o.open = false; }); });
  });
})();
