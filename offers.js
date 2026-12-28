/* Every special and announcement in one list: the ones that end first on top, then the ones without an end date. */
(() => {
const $ = id => document.getElementById(id), { esc } = NB;
const KINDS = { all: 'All', eat: 'Eat and drink', retail: 'Retail', services: 'Services', news: 'Announcements' };
const typeOf = b => b.sec === 'menus' ? 'eat' : b.category === 'Shopping' ? 'retail' : 'services'; // Local Pros are services
const DEALS = [...NB.pins().map(b => [b, b.pin]), ...NB.offers().map(b => [b, b.offer])];
let kind = 'all';
function item([b, deal]) {
  const [a, z] = b.sec === 'pros' ? [`<a class="who" href="pros#${b.id}">`, '</a>'] : [`<button type="button" class="who" data-id="${b.id}">`, '</button>'];
  return `<li>${a}${Street.badge(b)}<span><b>${esc(b.name)}</b> ${NB.sample(b)}<small>${esc(b.desc)}${NB.distance(b) && ', ' + NB.distance(b)}</small></span>${z}${NB.offerBox(deal)}</li>`;
}
function render() {
  const list = DEALS.filter(([b, deal]) => kind === 'all' || (kind === 'news' ? deal.type === 'news' : typeOf(b) === kind));
  $('kinds').innerHTML = Object.entries(KINDS).map(([k, name]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${name}</button>`).join('');
  $('deals').innerHTML = list.map(item).join('');
  $('count').textContent = list.length ? `${list.length} to see` : 'Nothing here right now';
}
$('kinds').addEventListener('click', e => {
  const b = e.target.closest('[data-kind]'); if (!b) return;
  const x = $('kinds').scrollLeft; kind = b.dataset.kind; render(); $('kinds').scrollLeft = x;
  $('kinds').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
});
$('main').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) NB.open(NB.get(b.dataset.id), b); });
document.addEventListener('here', render);
render();
})();
