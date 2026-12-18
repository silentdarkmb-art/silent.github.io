/* =====================================================
   BLOXBURST — Side Navigation (desktop)
   Para magdagdag o magbago ng link, i-edit ang NAV sa ibaba.
   Lahat ng path ay mula sa root ng site.
   ===================================================== */
(function () {
  var NAV = [
    { items: [
      { icon: 'house', text: 'Home',    href: '' },
      { icon: 'bell', text: 'Updates', href: 'updates' }
    ]},
    { label: 'Codes', items: [
      { icon: 'gamepad-2', text: 'Game Codes',      href: 'pages/gamecode' },
      { icon: 'ticket', text: 'Promo Codes',     href: 'promo/promo-latest-codes' },
      { icon: 'clipboard-list', text: 'How to Redeem',   href: 'promo/promo-how-to-redeem' },
      { icon: 'wrench', text: 'Troubleshoot',    href: 'promo/promo-troubleshoot' }
    ]},
    { label: 'Guides', items: [
      { icon: 'swords', text: 'Game Guides',     href: 'pages/guides' },
      { icon: 'library', text: 'Wiki',            href: 'pages/wiki' }
    ]},
    { label: 'More', items: [
      { icon: 'flask-conical', text: 'Slime RNG Calculator', href: 'tools/slime-rng-calculator' }
    ]}
  ];

  // Root ng site, kinuha mula sa lokasyon ng script na ito (assets/js/sidebar.js)
  var me = document.currentScript;
  var ROOT = me ? new URL('../../', me.src).href : location.origin + '/';
  var ROOT_PATH = new URL(ROOT).pathname;

  // ── Local preview (Go Live / Live Server / file://) ──
  // Sa GitHub Pages gumagana ang links na walang .html (hal. /pages/gamecode).
  // Sa local server hindi, kaya dito lang namin dinadagdagan ng .html.
  var IS_LOCAL = location.protocol === 'file:' ||
    /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(location.hostname);

  function localUrl(href) {
    if (!IS_LOCAL) return href;
    try {
      var u = new URL(href, location.href);
      if (u.origin !== location.origin && u.protocol !== 'file:') return href;
      var last = u.pathname.split('/').pop();
      if (!last) u.pathname += 'index.html';
      else if (last.indexOf('.') === -1) u.pathname += '.html';
      else return href;
      return u.href;
    } catch (e) { return href; }
  }

  // Para magamit din ng ibang script (hal. search suggestions na gumagamit ng window.location)
  window.bbLocalUrl = localUrl;

  if (IS_LOCAL) {
    // Ayusin ang click sa kahit anong link (pati yung ginagawa ng script.js)
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href]');
      if (!a || a.target === '_blank' || ev.defaultPrevented) return;
      var raw = a.getAttribute('href');
      if (!raw || raw.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(raw)) return;
      var fixed = localUrl(a.href);
      if (fixed !== a.href) a.href = fixed;
    }, true);
  }

  function clean(p) {
    return decodeURIComponent(p).replace(/\/index(\.html)?$/i, '/').replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
  }

  // Idagdag agad ang class para hindi sumilip ang lumang top nav habang naglo-load
  var root = document.documentElement;
  root.classList.add('bb-sb');
  try { if (localStorage.getItem('bbSidebarMin') === '1') root.classList.add('bb-sb-min'); } catch (e) {}

  function build() {
    if (document.querySelector('.bb-sidebar')) return;

    var here = clean(location.pathname);

    var aside = document.createElement('aside');
    aside.className = 'bb-sidebar';
    aside.setAttribute('aria-label', 'Main navigation');

    var html = '<a class="bb-sb-logo" href="' + localUrl(ROOT) + '" aria-label="BLOXBURST Home">' +
               '<img src="' + ROOT + 'Images/FinalLogo.png" alt="BLOXBURST"></a>' +
               '<div class="bb-sb-scroll">';

    NAV.forEach(function (group) {
      if (group.label) html += '<div class="bb-sb-label">' + group.label + '</div>';
      group.items.forEach(function (it) {
        var url = localUrl(ROOT + it.href);
        var active = clean(ROOT_PATH + it.href) === here;
        html += '<a class="bb-sb-link' + (active ? ' is-active' : '') + '" href="' + url + '" title="' + it.text + '"' +
                (active ? ' aria-current="page"' : '') + '>' +
                '<span class="bb-sb-ico" aria-hidden="true"><i class="bbi bbi-' + it.icon + '"></i></span>' +
                '<span class="bb-sb-txt">' + it.text + '</span></a>';
      });
    });

    html += '</div><div class="bb-sb-foot">' +
            '<button type="button" class="bb-sb-toggle" aria-label="Collapse sidebar">' +
            '<span class="bb-sb-ico" aria-hidden="true">«</span><span class="bb-sb-txt">Collapse</span></button></div>';

    aside.innerHTML = html;
    document.body.insertBefore(aside, document.body.firstChild);

    aside.querySelector('.bb-sb-toggle').addEventListener('click', function () {
      var on = root.classList.toggle('bb-sb-min');
      try { localStorage.setItem('bbSidebarMin', on ? '1' : '0'); } catch (e) {}
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
