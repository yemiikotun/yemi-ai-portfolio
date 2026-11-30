// Turns each entry's stacked sections into tabs. Without JavaScript,
// every section stays visible, so nothing on the page is lost.
document.documentElement.classList.add('js');

document.querySelectorAll('.sections').forEach(function (group) {
  var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(group.querySelectorAll('[role="tabpanel"]'));

  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) {
      tabs[i].focus();
      tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i, false); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % tabs.length, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
    });
  });

  select(0, false);
});

// Moves the stock ticker, with a pause button. If the visitor's device asks
// for reduced motion, the ticker stays still and can be scrolled by hand.
(function () {
  var ticker = document.querySelector('.ticker');
  var track = ticker.querySelector('.ticker-track');
  var button = document.querySelector('.ticker-toggle');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var copy = track.querySelector('.ticker-list').cloneNode(true);
  var paused = false;
  copy.setAttribute('aria-hidden', 'true');

  function update() {
    if (reduced.matches) {
      if (copy.parentNode) track.removeChild(copy);
      ticker.classList.remove('is-moving');
      button.hidden = true;
      return;
    }
    if (!copy.parentNode) track.appendChild(copy);
    ticker.scrollLeft = 0;
    ticker.classList.add('is-moving');
    track.style.animationPlayState = paused ? 'paused' : '';
    button.textContent = paused ? 'Play ticker' : 'Pause ticker';
    button.hidden = false;
  }

  button.addEventListener('click', function () { paused = !paused; update(); });
  reduced.addEventListener('change', update);
  update();
}());
