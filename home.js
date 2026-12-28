/* The street, and one search across restaurants, shops, services, pros, community stories and apartment complexes. */
(() => {
const $ = id => document.getElementById(id), box = $('q');
document.querySelector('.street').insertAdjacentHTML('afterbegin', Street.hills);
$('shops').innerHTML = Street.street(NB.PLACES, NB.pins().length + NB.offers().length);
// Businesses come up in the same daily order as on their own pages
const ALL = [...Object.keys(APP_SECTIONS).flatMap(sec => daily(NB.PLACES.filter(b => b.sec === sec))), ...APP_COMMUNITY, ...daily(APP_APARTMENTS)];
function search() {
  const q = box.value.trim(), found = q ? NB.find(q, ALL) : [];
  document.querySelector('.road').hidden = $('street-shops').hidden = !!q; $('results').hidden = !q;
  history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname);
  $('say').textContent = !q ? '' : found.length ? `${found.length} found for \u201c${q}\u201d` : `Nothing for \u201c${q}\u201d yet. Try another word.`;
  $('groups').innerHTML = Object.entries({ ...APP_SECTIONS, community: 'Community', apartments: 'Home Sweet Home' }).map(([sec, name]) => {
    const list = found.filter(b => b.sec === sec);
    return list.length ? `<section><h2>${name}</h2><ul class="list">${list.slice(0, 4).map(NB.row).join('')}</ul>${list.length > 4 ? `<a class="btn more" href="${sec}?q=${encodeURIComponent(q)}">See all ${list.length} in ${name}</a>` : ''}</section>` : '';
  }).join('');
}
box.addEventListener('input', search);
document.addEventListener('here', () => { if (box.value) search(); });
$('find').addEventListener('submit', e => { e.preventDefault(); box.blur(); });
$('groups').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) NB.open(NB.get(b.dataset.id), b); });
box.value = new URLSearchParams(location.search).get('q') || box.value; if (box.value) search();
const jump = () => { if (location.hash === '#search') box.focus(); };
addEventListener('hashchange', jump); jump();
})();
