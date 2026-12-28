/* Menus and Nearby: one list, one row of categories, and everything else behind the Filter button. */
(() => {
if (new URLSearchParams(location.search).has('map')) location.replace('map'); // links from the earlier site
const { esc, Here } = NB, $ = id => document.getElementById(id), qs = new URLSearchParams(location.search);
const sec = document.body.dataset.section, ALL = NB.PLACES.filter(b => b.sec === sec), SHUFFLED = daily(ALL), sheet = $('filter');
const state = { cat: '', where: '', open: false, q: qs.get('q') || '' };
let me = null;
$('where').innerHTML = `<option value="">All of Las Vegas</option><option value="me">Near me</option><optgroup label="Neighborhoods">${[...new Set(ALL.map(b => b.area))].sort().map(a => `<option>${esc(a)}</option>`).join('')}</optgroup>`;

function render() {
  const { where: w } = state, wait = b => Street.status(b).wait;
  let list = NB.find(state.q, SHUFFLED).filter(b => !state.cat || b.category === state.cat), next = [];
  if (w && w !== 'me') list = list.filter(b => b.area === w);
  if (w === 'me') list.sort((a, b) => Here.miles(me, a) - Here.miles(me, b));
  if (state.open) { // the closed ones wait below, the soonest to open first
    next = list.filter(b => wait(b) > 0 && wait(b) < Infinity).sort((a, b) => wait(a) - wait(b)).slice(0, 4);
    list = list.filter(b => wait(b) === 0);
  }
  $('cats').innerHTML = ['', ...NB.categories(ALL)].map(c => `<button type="button" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(c || 'All')}</button>`).join('');
  $('list').innerHTML = list.map(NB.row).join(''); $('list').hidden = !list.length;
  $('next-list').innerHTML = next.map(NB.row).join(''); $('next').hidden = !next.length;
  const n = (w ? 1 : 0) + (state.open ? 1 : 0);
  $('filter-n').textContent = n ? ': ' + n : '';
  $('count').textContent = (list.length ? list.length + (list.length === 1 ? ' place' : ' places') + (state.open ? ' open now' : '') : state.open ? 'Nothing open right now' : 'Nothing here yet') + (w === 'me' ? ' near you' : w ? ' in ' + w : '') + (state.q ? ` for \u201c${state.q}\u201d` : '');
  $('clear').hidden = !n && !state.q;
}
$('cats').addEventListener('click', e => {
  const c = e.target.closest('[data-cat]'); if (!c) return;
  const x = $('cats').scrollLeft; state.cat = c.dataset.cat; render(); $('cats').scrollLeft = x;
  $('cats').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
});
$('main').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) NB.open(NB.get(b.dataset.id), b); });
$('filter-open').addEventListener('click', () => sheet.showModal());
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-done]')) sheet.close(); });
$('only-open').addEventListener('change', e => { state.open = e.target.checked; render(); });
$('where').addEventListener('change', async () => {
  const v = $('where').value;
  if (v === 'me') {
    try { me = await Here.ask(); NB.setHere(me); }
    catch { $('where').value = state.where; return NB.toast('We couldn\u2019t find where you are. Check that location is allowed for this site.'); }
  }
  state.where = v; render();
});
$('clear').addEventListener('click', () => {
  Object.assign(state, { where: '', open: false, q: '' }); $('where').value = ''; $('only-open').checked = false;
  history.replaceState(null, '', location.pathname); render(); $('filter-open').focus();
});
document.addEventListener('here', render);
render();
const first = NB.get(qs.get('open'));
if (first) NB.open(first, document.querySelector(`[data-id="${first.id}"]`));
})();
