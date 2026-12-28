/* Home Sweet Home: the apartment complexes that share Menu15. Edit them in data/apartments.js. */
(() => {
const { esc } = NB, $ = id => document.getElementById(id), qs = new URLSearchParams(location.search), q = qs.get('q') || '', SHUFFLED = daily(APP_APARTMENTS);
const card = b => `<li><button type="button" class="home-card" data-id="${b.id}"><img src="${esc(b.photo)}" alt="" width="960" height="720" loading="lazy"><span class="hd"><b>${esc(b.name)}</b>${NB.sample(b)}</span><span class="meta">${esc(b.area)}${NB.distance(b) && ', ' + NB.distance(b)}</span><span class="txt">${esc(b.desc)}</span></button></li>`;
function render() {
  const list = NB.find(q, SHUFFLED);
  $('list').innerHTML = list.map(card).join('');
  $('count').textContent = (list.length ? list.length + (list.length === 1 ? ' complex' : ' complexes') : 'Nothing here yet') + (q ? ` for \u201c${q}\u201d` : '');
  $('clear').hidden = !q;
}
$('list').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) NB.open(NB.get(b.dataset.id), b); });
document.addEventListener('here', render);
render();
const first = APP_APARTMENTS.find(b => b.id === qs.get('open'));
if (first) NB.open(first, document.querySelector(`[data-id="${first.id}"]`));
})();
