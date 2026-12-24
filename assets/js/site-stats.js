/* BLOXBURST live site stats.
   Fills every element with data-stat="games|codes|guides" from the real data files,
   so the numbers always match the game list. Counts of 100 or more are rounded down
   to the nearest hundred and shown with a "+" (for example 399 -> "300+"). */
(function () {
  var src = (document.currentScript && document.currentScript.src) || '';
  var root = src ? new URL('../../', src).href : '/';
  function fmt(n) {
    n = Number(n) || 0;
    if (n < 100) return String(n);
    return (Math.floor(n / 100) * 100).toLocaleString('en-US') + '+';
  }
  function fill(key, value) {
    document.querySelectorAll('[data-stat="' + key + '"]').forEach(function (el) {
      el.textContent = fmt(value);
    });
  }
  function getJSON(path) {
    return fetch(root + path + '?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  if (document.querySelector('[data-stat="games"], [data-stat="codes"]')) {
    getJSON('data/games.json').then(function (games) {
      if (!Array.isArray(games)) return;
      fill('games', games.length);
      fill('codes', games.reduce(function (t, g) { return t + (parseInt(g.activeCodes, 10) || 0); }, 0));
    }).catch(function () {});
  }
  if (document.querySelector('[data-stat="guides"]')) {
    getJSON('data/game-guides.json').then(function (guides) {
      if (Array.isArray(guides)) fill('guides', guides.length);
    }).catch(function () {});
  }
})();
