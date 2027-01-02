/* The More menu, the same on every page. To add, remove or reorder a page, edit these two lists. */
(() => {
const PAGES = [
  ['offers', 'Specials and announcements for locals', '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.200"/>'],
  ['community', 'Community', '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'],
  ['gallery', 'Gallery', '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.500" cy="9.500" r="1.500"/><path d="m4 18 5.500-5.500 3.500 3.500 3-3 4.500 4.500"/>'],
  ['apartments', '<span>Home Sweet Home<small>Apartment complexes that share Menu15</small></span>', '<path d="M5 21V4h9v17M14 9h5v12M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>'],
  ['plans', 'Make Plans', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M9 16l2 2 4-4"/>'],
  ['tip', 'Tip calculator', '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.500 7h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>'],
  ['saved', 'Saved', '<path d="M6 3h12v18l-6-4.500L6 21z"/>']
];
const REST = [['map', 'Map'], ['about', 'About'], ['about#business', 'Get listed'], ['about#contact', 'Contact'], ['https://sixcrdpolicies.sixcrd.com/', 'Terms and Privacy']];

const page = location.pathname.split('/').pop().replace('.html', ''), here = page === 'story' || page === 'share' ? 'community' : page;
const now = href => href === here ? ' aria-current="page"' : '';
const icon = (paths, size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const menu = document.createElement('dialog');
menu.id = 'menu'; menu.setAttribute('aria-labelledby', 'menu-h');
menu.innerHTML = `<div class="menu-top"><h2 id="menu-h">More</h2><button type="button" aria-label="Close">${icon('<path d="M5 5l14 14M19 5 5 19"/>', 20)}</button></div>
<ul class="menu-main">${PAGES.map(([href, name, art]) => `<li><a href="${href}"${now(href)}>${icon(art)}${name}</a></li>`).join('')}</ul>
<ul class="menu-rest">${REST.map(([href, name]) => `<li><a href="${href}"${now(href)}>${name}</a></li>`).join('')}</ul>`;
document.body.append(menu);
menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('a, button')) menu.close(); });

const elsewhere = [...PAGES, ...REST].some(([href]) => href === here);
document.querySelectorAll('.more-open').forEach(b => {
  if (elsewhere && !(b.closest('.tnav') && b.closest('.tnav').querySelector('[aria-current]'))) b.classList.add('on');
  b.addEventListener('click', () => menu.showModal());
});
})();
