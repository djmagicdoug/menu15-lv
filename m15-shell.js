/* Menu15 demo shell: bottom tab bar on phones, shared across pages.
   Set <body data-tab="menus|nearby|plans|community|map"> to highlight the current tab. */
(function () {
  var cur = document.body.getAttribute('data-tab') || '';
  var I = {
    menus: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-7a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z"/>',
    nearby: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    plans: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M9 16l2 2 4-4"/>',
    community: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>'
  };
  var T = [['menus', 'Menus', '/'], ['nearby', 'Nearby', '/nearby'], ['plans', 'Plans', '/plans'], ['community', 'Community', '/community'], ['map', 'Map', '/?map=all']];
  var css = '.m15tabs{display:none}@media(max-width:720px){.m15tabs{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:40;background:rgba(255,255,255,.97);backdrop-filter:blur(10px);border-top:1px solid #D5DFE5;padding:4px 4px calc(4px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(30,41,48,.06)}' +
    '.m15tabs a{display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 2px 5px;color:#566570;text-decoration:none;font:700 11px Montserrat,system-ui,sans-serif}' +
    '.m15tabs a[aria-current="page"]{color:#176B87}.m15tabs a[aria-current="page"]::after{content:"";width:18px;height:3px;border-radius:2px;background:#C25440;margin-top:2px}' +
    'body{padding-bottom:calc(70px + env(safe-area-inset-bottom))!important}.mapbtn{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var nav = document.createElement('nav'); nav.className = 'm15tabs'; nav.setAttribute('aria-label', 'Menu15');
  nav.innerHTML = T.map(function (t) {
    return '<a href="' + t[2] + '"' + (t[0] === cur ? ' aria-current="page"' : '') + (t[0] === 'map' ? ' data-map' : '') + '><svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + I[t[0]] + '</svg><span>' + t[1] + '</span></a>';
  }).join('');
  document.body.appendChild(nav);
})();
