'use strict';
/* Theme toggle, game finder and install tabs. No tracking, no external requests. */
(function () {
  var root = document.documentElement;

  /* ---- theme ---- */
  var themeBtn = document.querySelector('.theme');
  var meta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0d1117' : '#f7f4ee');
    if (themeBtn) themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    
  });

  /* ---- game finder ---- */
  var q = document.getElementById('q');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var games = Array.prototype.slice.call(document.querySelectorAll('.game'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.games .group'));
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var clear = document.getElementById('clear');
  var filter = 'all';
  var total = games.length;
  var labels = { d: 'daily', m: '2+ player', s: 'solo' };

  function update() {
    var term = (q.value || '').trim().toLowerCase();
    var words = term ? term.split(/\s+/) : [];
    var shown = 0;
    games.forEach(function (g) {
      var okF = filter === 'all' || g.getAttribute('data-flags').indexOf(filter) !== -1;
      var hay = g.getAttribute('data-search');
      var okQ = words.every(function (w) { return hay.indexOf(w) !== -1; });
      var show = okF && okQ;
      g.hidden = !show;
      if (show) shown++;
    });
    groups.forEach(function (sec) {
      sec.hidden = !sec.querySelector('.game:not([hidden])');
    });
    empty.hidden = shown !== 0;
    if (filter === 'all' && !words.length) count.textContent = 'Showing all ' + total + ' games';
    else count.textContent = 'Showing ' + shown + ' of ' + total + (filter !== 'all' ? ' · ' + labels[filter] + ' games' : ' games');
  }
  function setFilter(f) {
    filter = f;
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === f)); });
    update();
  }
  if (q) {
    q.addEventListener('input', update);
    chips.forEach(function (c) { c.addEventListener('click', function () { setFilter(c.getAttribute('data-filter')); }); });
    clear.addEventListener('click', function () { q.value = ''; setFilter('all'); q.focus(); });
  }

  /* ---- install tabs ---- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var pick = isIOS ? 'tab-ios' : isAndroid ? 'tab-android' : (/Mobi/.test(ua) ? 'tab-ios' : 'tab-desktop');
  var pickEl = document.getElementById(pick);
  if (pickEl) selectTab(pickEl);
})();
