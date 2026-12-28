/* The map. Map drawing by Leaflet, streets by OpenStreetMap. */
(() => {
const { esc, Here } = NB, PLACES = NB.PLACES.filter(b => b.lat), $ = id => document.getElementById(id), card = $('card');
const from = new URLSearchParams(location.search).get('show');
let cat = from in APP_SECTIONS ? from : '', picked = null, dot = null;
if (!window.L) { $('map').innerHTML = '<p>The map didn\u2019t load. <a href="./">Back to the home page</a>.</p>'; return; }

const map = L.map('map', { scrollWheelZoom: false }).setView([36.1, -115.17], 11);
map.attributionControl.setPrefix('<a href="https://leafletjs.com/">Leaflet</a>');
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
const group = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 44, iconCreateFunction: c => L.divIcon({ className: 'many', html: `<b>${c.getChildCount()}</b>`, iconSize: [48, 48] }) }).addTo(map);
const pin = (b, on) => L.divIcon({ className: 'mk' + (on ? ' on' : ''), iconSize: [46, 58], iconAnchor: [23, 56], html: `<svg width="46" height="58" viewBox="0 0 46 58" aria-hidden="true"><path d="M23 57C18 46 2 38 2 23a21 21 0 0 1 42 0c0 15-16 23-21 34z" fill="${on ? '#142F50' : b.sec === 'menus' ? '#B4442F' : '#176B87'}" stroke="#fff" stroke-width="2"/></svg>${b.logo ? `<img src="${esc(b.logo)}" alt="">` : ''}` });
const marks = new Map(PLACES.map(b => [b, L.marker([b.lat, b.lng], { icon: pin(b), title: b.name, alt: `${b.name}, ${b.category}` }).on('click', () => pick(b))]));

function pick(b) {
  if (picked) marks.get(picked).setIcon(pin(picked));
  picked = b; card.hidden = !b;
  if (!b) return;
  marks.get(b).setIcon(pin(b, true));
  card.innerHTML = `${Street.badge(b)}<div><b>${esc(b.name)}</b> ${NB.sample(b)}<span class="meta">${esc(b.category)}${NB.distance(b) && ', ' + NB.distance(b)}</span>${Street.tag(b)}</div><button type="button" class="btn solid">See details</button>`;
  card.scrollIntoView({ block: 'nearest' });
}
function show() {
  const list = PLACES.filter(b => !cat || b.sec === cat);
  group.clearLayers(); group.addLayers(list.map(b => marks.get(b)));
  if (picked && !list.includes(picked)) pick(null);
  $('cats').innerHTML = ['', 'menus', 'nearby'].map(c => `<button type="button" data-cat="${c}" aria-pressed="${cat === c}">${APP_SECTIONS[c] || 'All'}</button>`).join('');
  $('count').textContent = list.length + (list.length === 1 ? ' place' : ' places') + ' on the map';
  if (list.length) map.fitBounds(L.latLngBounds(list.map(b => [b.lat, b.lng])), { padding: [46, 60], maxZoom: 14, animate: false });
}
$('cats').addEventListener('click', e => {
  const c = e.target.closest('[data-cat]'); if (!c) return;
  const x = $('cats').scrollLeft; cat = c.dataset.cat; show(); $('cats').scrollLeft = x;
  $('cats').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
});
card.addEventListener('click', e => { const b = e.target.closest('button'); if (b) NB.open(picked, b); });
document.addEventListener('here', () => { if (picked) pick(picked); });
map.on('click', () => pick(null));
$('me').addEventListener('click', async () => {
  try {
    const p = await Here.ask(); NB.setHere(p);
    if (dot) dot.remove();
    dot = L.marker([p.lat, p.lng], { icon: L.divIcon({ className: 'here', iconSize: [20, 20] }), title: 'You are here', alt: 'You are here', keyboard: false }).addTo(map);
    map.setView([p.lat, p.lng], 13, { animate: false });
  } catch { NB.toast('We couldn\u2019t find where you are. Check that location is allowed for this site.'); }
});
show();
})();
