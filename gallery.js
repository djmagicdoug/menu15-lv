/* Gallery: each business by name with up to five photos, in three sections. Tap a photo to see it large. */
(() => {
const { esc } = NB, $ = id => document.getElementById(id), MAX = 5;
const SECTIONS = { menus: ['Restaurants', 'See the menu', b => 'menus?open=' + b.id], nearby: ['Nearby', 'See details', b => 'nearby?open=' + b.id], pros: ['Local Pros', 'See the card', b => 'pros#' + b.id] };
const SHOWN = APP_GALLERY.map(g => ({ b: NB.get(g.id), photos: g.photos.slice(0, MAX) })).filter(g => g.b && g.photos.length);
const link = b => `<a href="${SECTIONS[b.sec][2](b)}">${SECTIONS[b.sec][1]}<span class="sr">, ${esc(b.name)}</span></a>`;
const src = file => /^https?:/.test(file) ? file : 'img/gallery/' + file;
let sec = new URLSearchParams(location.search).get('show');
if (!SECTIONS[sec]) sec = '';

function render() {
  $('cats').innerHTML = [['', 'All'], ...Object.entries(SECTIONS).map(([k, s]) => [k, s[0]])].map(([k, name]) => `<button type="button" data-sec="${k}" aria-pressed="${k === sec}">${name}</button>`).join('');
  $('rooms').innerHTML = Object.keys(SECTIONS).filter(k => !sec || k === sec).map(k => {
    const list = daily(SHOWN.filter(g => g.b.sec === k), g => g.b.id);
    return !list.length ? '' : `<section class="room"><h2>${SECTIONS[k][0]}</h2><ul>${list.map(({ b, photos }) => `<li><div class="room-hd"><div><h3>${esc(b.name)}</h3>${NB.sample(b)}</div>${link(b)}</div>
<div class="wall n${photos.length}">${photos.map(([file, alt], i) => `<button type="button" data-of="${b.id}" data-i="${i}"><img src="${esc(src(file))}" alt="${esc(alt)}" loading="lazy"></button>`).join('')}</div></li>`).join('')}</ul></section>`;
  }).join('');
}
$('cats').addEventListener('click', e => {
  const t = e.target.closest('[data-sec]'); if (!t) return;
  const x = $('cats').scrollLeft; sec = t.dataset.sec;
  history.replaceState(null, '', location.pathname + (sec ? '?show=' + sec : '')); render();
  $('cats').scrollLeft = x; $('cats').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
});

/* The large view: swipe, tap the arrows or use the arrow keys */
const view = document.createElement('dialog');
view.className = 'viewer'; view.setAttribute('aria-labelledby', 'v-name');
document.body.append(view);
const arrow = (go, label, d) => `<button type="button" data-go="${go}" aria-label="${label}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></button>`;
let opener, photos, at;
function mark(i) {
  at = i;
  view.querySelector('.v-say').textContent = `${i + 1} of ${photos.length}: ${photos[i][1]}`;
  view.querySelectorAll('[data-go]').forEach(b => { b.setAttribute('aria-disabled', !photos[i + +b.dataset.go]); });
}
function go(i, smooth) {
  if (!photos[i]) return;
  const strip = view.querySelector('.strip');
  strip.scrollTo({ left: i * strip.clientWidth, behavior: smooth && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' });
}
function open(button) {
  const g = SHOWN.find(s => s.b.id === button.dataset.of), one = g.photos.length < 2;
  opener = button; photos = g.photos;
  view.innerHTML = `<div class="v-top"><h2 id="v-name">${esc(g.b.name)}</h2><button type="button" data-close aria-label="Close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
<ul class="strip" tabindex="-1">${photos.map(([file, alt]) => `<li><img src="${esc(src(file))}" alt="${esc(alt)}"></li>`).join('')}</ul>
<div class="v-low">${one ? '' : arrow(-1, 'Previous photo', 'm15 5-7 7 7 7')}<p><span class="v-say" role="status"></span>${link(g.b)}</p>${one ? '' : arrow(1, 'Next photo', 'm9 5 7 7-7 7')}</div>`;
  view.showModal();
  const strip = view.querySelector('.strip'), i = +button.dataset.i;
  go(i); mark(i);
  strip.addEventListener('scroll', () => { const n = Math.round(strip.scrollLeft / strip.clientWidth); if (n !== at && photos[n]) mark(n); });
  view.querySelector('[data-close]').focus();
}
$('rooms').addEventListener('click', e => { const b = e.target.closest('[data-of]'); if (b) open(b); });
view.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) return view.close();
  const b = e.target.closest('[data-go]'); if (b) go(at + +b.dataset.go, true);
});
view.addEventListener('keydown', e => { const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (step) { e.preventDefault(); go(at + step, true); } });
addEventListener('resize', () => { if (view.open) go(at); });
view.addEventListener('close', () => { view.innerHTML = ''; opener.focus(); });
render();
})();
