/* Menu15 location: asks only when someone taps; if they already allowed it, reuses it quietly.
   The position stays on this device (sessionStorage) and is never sent anywhere. */
window.M15Loc = (function () {
  var KEY = 'm15loc', MAX = 20 * 60 * 1000;
  function cached() { try { var v = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (v && Date.now() - v.t < MAX) return v; } catch (e) {} return null; }
  function save(p) { var v = { lat: p.coords.latitude, lng: p.coords.longitude, t: Date.now() }; try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} return v; }
  function ask(cb, fail) {
    if (!navigator.geolocation) { if (fail) fail(); return; }
    navigator.geolocation.getCurrentPosition(function (p) { cb(save(p)); }, function () { if (fail) fail(); }, { maximumAge: 600000, timeout: 15000 });
  }
  return {
    miles: function (a, b) { var R0 = 3958.8, t = Math.PI / 180, dl = (b.lat - a.lat) * t, dg = (b.lng - a.lng) * t;
      var x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a.lat * t) * Math.cos(b.lat * t) * Math.sin(dg / 2) * Math.sin(dg / 2); return 2 * R0 * Math.asin(Math.sqrt(x)); },
    label: function (d) { return d < 0.1 ? 'Right here' : (d < 10 ? d.toFixed(1) : Math.round(d)) + ' mi away'; },
    get: function (prompt, cb, fail) {
      var c = cached(); if (c) { cb(c); return; }
      if (prompt) { ask(cb, fail); return; }
      if (navigator.permissions && navigator.permissions.query) {
        navigator.permissions.query({ name: 'geolocation' }).then(function (s) { if (s.state === 'granted') ask(cb, fail); else if (fail) fail(); }, function () { if (fail) fail(); });
      } else if (fail) fail();
    }
  };
})();

/* Menu15 shell: phone tab bar (Menus, Nearby, Community, Map, More), a More menu on laptops, and tap counts.
   Set <body data-tab="menus|nearby|community|map|more"> to highlight the current tab. */
(function () {
  var cur = document.body.getAttribute('data-tab') || '';
  if (cur === 'plans' || cur === 'about' || cur === 'tip' || cur === 'map' || cur === 'perks') cur = 'more';
  var I = {
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    menus: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-7a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z"/>',
    nearby: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    community: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
  };
  var MORE = [
    ['Map', '/menus?map=all', 'Restaurants, shops and services on one map'],
    ['Perks for locals', '/perks', 'Little extras from businesses around town'],
    ['Make Plans', '/plans', 'Pick a spot and share it with the group'],
    ['Get Tipsy', '/tip', 'Work out the tip for one or the whole table'],
    ['Gallery', '/gallery', 'Photos from local restaurants'],
    ['About Menu15', '/about', 'What Menu15 is and how it works'],
    ['List your restaurant', '/about#restaurants', 'Put your menu in front of locals'],
    ['List your business on Nearby', '/about#nearby', 'For local shops and services'],
    ['Share with Community', '/about#community', 'Stories, pets, book picks and recipes'],
    ['Turn on alerts', '/#alerts', 'A heads-up when new spots join'],
    ['Contact us', '/about#contact', 'support@sixcrd.com']
  ];
  var T = [['home', 'Home', '/'], ['menus', 'Menus', '/menus'], ['nearby', 'Nearby', '/nearby'], ['community', 'Community', '/community'], ['more', 'More', '#']];
  function svg(k, w) { return '<svg aria-hidden="true" focusable="false" width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</svg>'; }
  function esc(s) { s = String(s); return s === 'Get Tipsy' ? '<span class="tipsy">Get <span class="tipcap">Tip</span>sy</span>' : s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var F = 'Montserrat,system-ui,sans-serif';
  var css =
    '.m15tabs{display:none}@media(max-width:720px){.m15tabs{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:40;background:rgba(255,255,255,.97);backdrop-filter:blur(10px);border-top:1px solid #D5DFE5;padding:4px 4px calc(4px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(30,41,48,.06)}' +
    '.m15tabs a,.m15tabs button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 2px 5px;color:#566570;text-decoration:none;font:700 11px ' + F + ';background:none;border:0;cursor:pointer}' +
    '.m15tabs [aria-current="page"]{color:#176B87}.m15tabs [aria-current="page"]::after{content:"";width:18px;height:3px;border-radius:2px;background:#C25440;margin-top:2px}' +
    'body{padding-bottom:calc(70px + env(safe-area-inset-bottom))!important}.mapbtn{display:none!important}}' +
    '.m15more{position:relative;display:inline-block}' +
    '.m15more>button{background:none;border:0;padding:0;cursor:pointer;color:#1E2930;font:700 13px ' + F + ';letter-spacing:1.4px;text-transform:uppercase;display:inline-flex;align-items:center;gap:5px}' +
    '.m15more>button[aria-current="page"]{color:#176B87}' +
    '.m15more>button svg{transition:transform .15s}.m15more>button[aria-expanded="true"] svg{transform:rotate(180deg)}' +
    '.m15menu{position:absolute;right:0;top:calc(100% + 14px);width:290px;background:#fff;border:1px solid #D5DFE5;border-radius:12px;box-shadow:0 14px 34px rgba(30,41,48,.14);padding:8px;z-index:50;text-align:left}' +
    '.m15menu a,.m15sheet a{display:block;padding:10px 12px;border-radius:8px;text-decoration:none;color:#1E2930;letter-spacing:0;text-transform:none}' +
    '.m15menu a:hover,.m15menu a:focus-visible,.m15sheet a:hover,.m15sheet a:focus-visible{background:#E9EFF2}' +
    '.m15menu b,.m15sheet b{display:block;font:700 14.5px ' + F + '}.m15menu small,.m15sheet small{display:block;font:13px/1.35 Lato,system-ui,sans-serif;color:#566570;margin-top:2px}' +
    '.m15menu hr,.m15sheet hr{border:0;border-top:1px solid #E9EFF2;margin:6px 4px}' +
    '.m15sheet{border:0;padding:0;margin:auto 0 0;width:100%;max-width:100%;max-height:85vh;border-radius:18px 18px 0 0;background:#fff;box-shadow:0 -10px 30px rgba(30,41,48,.18)}' +
    '.m15sheet::backdrop{background:rgba(20,30,36,.45)}' +
    '.m15sheet .in{padding:10px 12px calc(16px + env(safe-area-inset-bottom))}' +
    '.m15sheet .hd{display:flex;align-items:center;justify-content:space-between;padding:6px 8px 8px}' +
    '.m15sheet h2{margin:0;font:800 17px ' + F + ';color:#1E2930}' +
    '.m15sheet .x{border:0;background:#E9EFF2;border-radius:999px;width:36px;height:36px;font:700 18px ' + F + ';color:#1E2930;cursor:pointer}' +
    '.m15menu a[aria-current="page"],.m15sheet a[aria-current="page"]{background:#E9EFF2}' +
    '.tipcap{text-transform:uppercase}.tipsy{white-space:nowrap}.m15flinks{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 10px;margin:14px 0 4px;font:700 13px ' + F + '}.m15flinks a{color:#176B87;text-decoration:none}.m15flinks a:hover{text-decoration:underline}.m15flinks>span{color:#B8C4CC}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var here = location.pathname.replace(/\.html$/, '');
  function links() {
    return MORE.map(function (m, n) {
      var on = m[1] === here;
      return (n === 4 ? '<hr>' : '') + '<a href="' + m[1] + '"' + (on ? ' aria-current="page"' : '') + '><b>' + esc(m[0]) + '</b><small>' + esc(m[2]) + '</small></a>';
    }).join('');
  }

  /* Phone tab bar */
  var nav = document.createElement('nav'); nav.className = 'm15tabs'; nav.setAttribute('aria-label', 'Menu15');
  nav.innerHTML = T.map(function (t) {
    var on = t[0] === cur ? ' aria-current="page"' : '';
    if (t[0] === 'more') return '<button type="button" id="m15morebtn" aria-haspopup="dialog"' + on + '>' + svg('more', 22) + '<span>More</span></button>';
    return '<a href="' + t[2] + '"' + on + (t[0] === 'map' ? ' data-map' : '') + '>' + svg(t[0], 22) + '<span>' + t[1] + '</span></a>';
  }).join('');
  document.body.appendChild(nav);

  var sheet = document.createElement('dialog'); sheet.className = 'm15sheet'; sheet.setAttribute('aria-labelledby', 'm15sheet-h');
  sheet.innerHTML = '<div class="in"><div class="hd"><h2 id="m15sheet-h">More from Menu15</h2><button type="button" class="x" aria-label="Close">&times;</button></div>' + links() + '</div>';
  document.body.appendChild(sheet);
  var opener = null;
  function openSheet() { opener = document.activeElement; if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', ''); }
  function closeSheet() { if (sheet.close) sheet.close(); else sheet.removeAttribute('open'); }
  sheet.addEventListener('close', function () { if (opener && opener.focus) opener.focus(); });
  sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('.x')) closeSheet(); });
  document.getElementById('m15morebtn').addEventListener('click', openSheet);

  /* Footer links so Make Plans, Get Tipsy, Gallery and About stay reachable on laptops */
  var ft = document.querySelector('footer');
  if (ft && !ft.querySelector('.m15flinks')) {
    var fl = document.createElement('nav'); fl.className = 'm15flinks'; fl.setAttribute('aria-label', 'More from Menu15');
    fl.innerHTML = [['Perks for locals', '/perks'], ['Make Plans', '/plans'], ['Get Tipsy', '/tip'], ['Gallery', '/gallery'], ['About', '/about'], ['List your restaurant', '/about#restaurants'], ['Contact', '/about#contact']].map(function (l) { return '<a href="' + l[1] + '">' + esc(l[0]) + '</a>'; }).join('<span aria-hidden="true">&middot;</span>');
    var inner = ft.querySelector('.wrap') || ft;
    inner.insertBefore(fl, inner.firstChild ? inner.firstChild.nextSibling : null);
  }
})();

/* Menu15 analytics: counts taps only, no personal data. */
(function () {
  function ev(name, p) { try { if (window.gtag) gtag('event', name, p || {}); } catch (e) {} }
  var rest = (location.pathname.match(/^\/r\/([^\/?#]+)/) || [])[1] || '';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '', label = (a.textContent || '').trim().slice(0, 60);
    var p = { link_text: label };
    if (rest) p.restaurant = rest;
    if (/^tel:/i.test(h)) return ev('call_click', p);
    if (/^mailto:/i.test(h)) return ev('email_click', p);
    if (/google\.[a-z.]+\/maps|maps\.apple|maps\.google|\/dir\//i.test(h)) return ev('directions_click', p);
    if (/^\/r\//.test(h)) { p.target = h.slice(3); return ev('restaurant_open', p); }
    if (/^\/plans/.test(h)) return ev('plans_click', p);
    if (/^\/perks/.test(h)) return ev('perks_click', p);
    if (/^\/tip/.test(h)) return ev('tip_click', p);
    if (/^\/about/.test(h)) return ev('about_click', p);
    if (/^\/nearby\?/.test(h)) return ev('nearby_click', p);
    if (/^https?:/i.test(h) && a.hostname && a.hostname !== location.hostname) {
      p.link_domain = a.hostname;
      var t = label.toLowerCase();
      if (/order/.test(t)) return ev('order_click', p);
      if (/reserv/.test(t)) return ev('reservation_click', p);
      if (/review/.test(t)) return ev('reviews_click', p);
      return ev('outbound_click', p);
    }
  }, true);
})();

/* Home screen nudge: once, for returning visitors, never in the installed app. */
(function () {
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  if (standalone) return;
  var K = 'm15nudge', st = {};
  try { st = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) { return; }
  if (st.done) return;
  var today = new Date().toISOString().slice(0, 10);
  if (st.last !== today) { st.visits = (st.visits || 0) + 1; st.last = today; }
  try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {}
  var deferred = null;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  if ((st.visits || 0) < 2) return;
  setTimeout(function () {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (!deferred && !ios) return;
    var b = document.createElement('div');
    b.className = 'm15nudge'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Add Menu15 to your home screen');
    b.innerHTML = '<p>' + (ios ? 'Add Menu15 to your home screen: tap <b>Share</b>, then <b>Add to Home Screen</b>.' : 'Keep Menu15 on your home screen for quick menus.') + '</p>' +
      (deferred ? '<button type="button" class="add">Add</button>' : '') + '<button type="button" class="nx" aria-label="Dismiss">&times;</button>';
    var css = document.createElement('style');
    css.textContent = '.m15nudge{position:fixed;left:12px;right:12px;bottom:calc(80px + env(safe-area-inset-bottom));z-index:45;max-width:520px;margin:0 auto;display:flex;align-items:center;gap:10px;background:#1E2930;color:#fff;border-radius:12px;padding:10px 10px 10px 14px;box-shadow:0 10px 28px rgba(0,0,0,.25);font:14px/1.4 Lato,system-ui,sans-serif}' +
      '.m15nudge p{margin:0;flex:1}.m15nudge .add{border:0;border-radius:999px;background:#C25440;color:#fff;font:700 13px Montserrat,system-ui,sans-serif;padding:8px 14px;cursor:pointer}' +
      '.m15nudge .nx{border:0;background:none;color:#fff;font:700 20px Montserrat,system-ui,sans-serif;width:32px;height:32px;cursor:pointer}@media(min-width:721px){.m15nudge{bottom:20px}}';
    document.head.appendChild(css); document.body.appendChild(b);
    function done() { st.done = true; try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} b.remove(); }
    b.querySelector('.nx').addEventListener('click', done);
    var add = b.querySelector('.add');
    if (add) add.addEventListener('click', function () { deferred.prompt(); deferred.userChoice.then(function () { done(); }); try { if (window.gtag) gtag('event', 'install_prompt'); } catch (e) {} });
  }, 4000);
})();
