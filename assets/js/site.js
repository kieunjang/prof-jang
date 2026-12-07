/* Academic theme: publication filters. */
(function () {
  /* Publications: filter buttons with automatic counts. */
  var bar = document.querySelector('.a-filters');
  if (bar) {
    var rows = document.querySelectorAll('.a-pubs .a-pub');
    var btns = bar.querySelectorAll('button');
    btns.forEach(function (b) {
      var f = b.getAttribute('data-f'), count = 0;
      rows.forEach(function (r) { if (f === 'all' || r.getAttribute('data-type') === f) count++; });
      var sup = document.createElement('sup');
      sup.textContent = count;
      b.appendChild(sup);
      if (!count) b.hidden = true;
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('on');
        b.setAttribute('aria-pressed', 'true');
        rows.forEach(function (r) { r.hidden = !(f === 'all' || r.getAttribute('data-type') === f); });
      });
    });
  }

})();
