(function () {
  var buttons = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('#grid .card');
  var count = document.getElementById('count');
  function apply(f) {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = f === 'all' || c.getAttribute('data-region') === f;
      c.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false');
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
  });
  apply('all');
})();
