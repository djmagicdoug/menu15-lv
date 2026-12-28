/* Shared by every page: small helpers, icons, the pop-up, dates, and what people save on their phone. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const ICONS = {
  call: '<path d="M5 3h4l2 5-2.5 2a12 12 0 0 0 5.500 5.500l2-2.500 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  text: '<path d="M4 4h16v12H10l-5 4.500V16H4z"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18"/>',
  mark: '<path d="M6 3h12v18l-6-4.500L6 21z"/>',
  pin: '<path d="M8 3h8M9.500 3l-.8 8M14.500 3l.8 8M6 14c0-2 2.500-3 6-3s6 1 6 3zM12 14v7"/>',
  turn: '<path d="M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5"/>',
  share: '<path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 12v8h14v-8"/>',
  search: '<circle cx="10.700" cy="10.700" r="7"/><path d="m16 16 5 5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  undo: '<path d="M4 9h10a6 6 0 0 1 0 12h-4"/><path d="m8 5-4 4 4 4"/>',
  wrench: '<path d="M14.500 6.500a4.500 4.500 0 0 1 6-1l-3 3 1 2 2 .5 1-1a4.500 4.500 0 0 1-6.500 4.500L8 21.500a2 2 0 0 1-3.500-3L12 11a4.500 4.500 0 0 1 2.500-4.500z" transform="translate(-1 -1)"/>',
  scissors: '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8 15.500 17 3M16 15.500 7 3"/>',
  weight: '<path d="M8 12h8M5 7v10M8 5v14M16 5v14M19 7v10M2.500 10v4M21.500 10v4"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.500" r="3.800"/>',
  hammer: '<path d="M4 9V5h9c3 0 5 1.500 6 4h-5v3h-4V9z"/><path d="M10.500 12 10 21h4l-.5-9"/>',
  spray: '<path d="M9 10h6l1.500 3v8h-9v-8zM10 10V7h4v3M10 7V4h5l2 2.500h-3"/><path d="M4 3.500v0M4 7v0M6.500 5.200v0"/>',
  eye: '<path d="M2.500 14c4-6 15-6 19 0-4 5-15 5-19 0z"/><circle cx="12" cy="14" r="2.500"/><path d="M4 9 2.800 7M9 6.800 8.500 4.500M15 6.800l.5-2.300M20 9l1.200-2"/>',
  bolt: '<path d="M13 2 5 13.500h6L10 22l9-12.500h-6z"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
  music: '<path d="M9 18V6l10-3v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15" r="2.500"/>',
  pen: '<path d="m4 20 1-5L16 4l4 4L9 19zM13 7l4 4M13 21h7"/>',
  paw: '<circle cx="6" cy="10" r="1.800"/><circle cx="10" cy="6" r="1.800"/><circle cx="14.500" cy="6" r="1.800"/><circle cx="18.500" cy="10" r="1.800"/><path d="M12 11c3 0 6 4 5 7-1 2.500-3 1-5 1s-4 1.500-5-1c-1-3 2-7 5-7z"/>',
};
const icon = (name, size = 20) => `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.pen}</svg>`;
const pushpin = (color) => `<svg class="pushpin" width="28" height="36" viewBox="0 0 28 36" aria-hidden="true"><path d="M15 22 23 33" stroke="#3b2408" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><path d="M14 20v11" stroke="#aab3bf" stroke-width="2"/><ellipse cx="14" cy="19" rx="9" ry="4.500" fill="${color}"/><ellipse cx="14" cy="19" rx="9" ry="4.500" fill="#000" fill-opacity=".22"/><path d="M9 7h10l1.500 11c-3 2-10 2-13 0z" fill="${color}"/><ellipse cx="14" cy="6.500" rx="8" ry="4.200" fill="${color}"/><ellipse cx="12" cy="5.400" rx="4" ry="1.600" fill="#fff" fill-opacity=".5"/></svg>`;
const TILT = [-1.3, .9, -.5, 1.4, -.9, .6, -1.5, 1, -.4, 1.2, -1, .7];

/* Dates, always in Las Vegas time and written as 2027-02-14. */
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
const plusDays = (iso, n) => new Date(Date.parse(iso + 'T12:00Z') + n * 864e5).toISOString().slice(0, 10);
const weekday = (iso) => new Date(iso + 'T12:00Z').getUTCDay();
const prettyDate = (iso, long) => new Date(iso + 'T12:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', ...(long ? { weekday: 'long' } : {}) });
const lastDay = (ends) => {
  if (ends === 'thursday') return plusDays(TODAY, (4 - weekday(TODAY) + 7) % 7);
  if (ends === 'month') { const [y, m] = plusDays(TODAY, 7).split('-').map(Number); return new Date(Date.UTC(y, m, 0, 12)).toISOString().slice(0, 10); } // in the last week, the end of next month
  return ends;
};

const PROS = window.LP_PROS;
const proById = (id) => PROS.find((p) => p.id === id);
/* A pin (the offer or announcement of the month) runs for a week or the whole month; a standing offer stays up. Both can be kept, so both become a "deal". */
const deal = (pro, kind) => {
  const d = pro[kind];
  if (!d) return null;
  const every = kind === 'offer', ends = every ? '' : lastDay(d.ends);
  return { ...d, pro, every, type: d.type || 'special', key: `${pro.id}/${kind}/${d.headline}`.toLowerCase().replace(/[^a-z0-9/]+/g, '-'), ends,
    live: every || ((!d.starts || d.starts <= TODAY) && TODAY <= ends), soon: !every && ends <= plusDays(TODAY, 3) };
};
const PINS = PROS.map((p) => deal(p, 'pin')).filter((d) => d?.live);
const OFFERS = PROS.map((p) => deal(p, 'offer')).filter(Boolean);
const DEALS = [...PINS, ...OFFERS];
const dealByKey = (key) => DEALS.find((d) => d.key === key);
const kindOf = (d) => d.type === 'announcement' ? 'Announcement' : 'Special';
const until = (d) => d.every ? d.limit || '' : d.ends === TODAY ? 'Last day today' : 'Until ' + prettyDate(d.ends);

/* What people save stays on their own phone. Private windows can refuse, and then it lasts until the page closes. */
const store = (key, empty) => {
  let value;
  try { value = JSON.parse(localStorage.getItem(key)); } catch {}
  value ??= empty;
  return { get: () => value, set: (v) => { value = v; try { localStorage.setItem(key, JSON.stringify(v)); } catch {} } };
};
const savedCards = store('oneapp-pros', []);
const keptDeals = store('oneapp-board', []); // [{ key, used }], newest first
const isKept = (key) => keptDeals.get().some((k) => k.key === key);
const toggleKept = (key) => keptDeals.set(isKept(key) ? keptDeals.get().filter((k) => k.key !== key) : [{ key }, ...keptDeals.get()]);

/* The pop-up and the short message at the bottom. */
document.body.insertAdjacentHTML('beforeend', '<dialog id="sheet" aria-labelledby="sheet-title"></dialog><div id="toast" role="status"></div>');
const sheet = $('#sheet');
const openSheet = (html, cls = '') => {
  sheet.className = cls;
  sheet.innerHTML = `<button class="close" data-close aria-label="Close">${icon('close')}</button>${html}`;
  const h = $('h2', sheet);
  if (h) h.id = 'sheet-title';
  if (sheet.open) $('.close', sheet).focus(); else sheet.showModal();
  sheet.scrollTop = 0;
};
let toastTimer;
const toast = (text) => { const t = $('#toast'); (sheet.open ? sheet : document.body).append(t); t.textContent = text; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3000); };
document.addEventListener('click', (e) => {
  if (e.target === sheet || e.target.closest('[data-close]')) return sheet.close();
  if (e.target.closest('[data-sample]')) { e.preventDefault(); toast("This is a sample card, so there's nobody to reach yet."); }
});

/* Real cards call, text and open websites. Sample cards say they're samples. */
const digits = (p) => p.phone.replace(/\D/g, '');
const reachLinks = (p) => [
  ['call', 'Call', `tel:+1${digits(p)}`],
  ['text', 'Text', `sms:+1${digits(p)}`],
  ...(p.website || p.sample ? [['web', 'Website', p.website || '#']] : []),
].map(([k, label, href]) => ({ k, label, attrs: p.sample ? 'href="#" data-sample' : `href="${esc(href)}"${k === 'web' ? ' target="_blank" rel="noopener"' : ''}` }));
const sampleTag = (p) => p.sample ? '<span class="sample">Sample</span>' : '';
