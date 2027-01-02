/* Community: stories and recipes in the same list as everything else. Each one opens on its own page. */
(() => {
const old = new URLSearchParams(location.search), oldId = old.get('story') || old.get('recipe');
if (oldId) location.replace('story?id=' + encodeURIComponent(oldId)); // links from the earlier site
const { esc } = NB, $ = id => document.getElementById(id), qs = new URLSearchParams(location.search), KINDS = COMMUNITY_KINDS;
const MEALS = [...new Set(APP_COMMUNITY.filter(b => b.kind === 'cooking').map(b => b.category))];
const ASK = {
  '': 'Have a story, a pet or a recipe to share?',
  team: 'Own a business with a paid listing? Show off your team, how you do it, or a favorite customer.',
  reading: 'Written a book, a short story or a poem? Have a book to recommend? Share it here.',
  pets: 'Have a pet with a story? Send a photo and a few lines.',
  cooking: 'Got a dish your family asks for? Share the recipe.'
};
const state = { kind: KINDS[qs.get('kind')] ? qs.get('kind') : '', meal: '', q: qs.get('q') || '' };
const pill = (attr, value, label, on) => `<button type="button" data-${attr}="${esc(value)}" aria-pressed="${on}">${esc(label)}</button>`;

function render() {
  const { kind, meal, q } = state;
  const list = NB.find(q, APP_COMMUNITY).filter(b => (!kind || b.kind === kind) && (!meal || b.category === meal));
  $('cats').innerHTML = pill('kind', '', 'All', !kind) + Object.entries(KINDS).map(([k, name]) => pill('kind', k, name, k === kind)).join('');
  $('meals').hidden = kind !== 'cooking';
  $('meals').innerHTML = pill('meal', '', 'All meals', !meal) + MEALS.map(m => pill('meal', m, m, m === meal)).join('');
  $('list').innerHTML = list.map(NB.row).join('');
  const word = kind === 'cooking' ? 'recipe' : 'story', many = kind === 'cooking' ? 'recipes' : kind ? 'stories' : 'stories and recipes';
  $('count').textContent = (list.length ? list.length + ' ' + (list.length === 1 ? word : many) : 'Nothing here yet') + (q ? ` for \u201c${q}\u201d` : '');
  $('clear').hidden = !q;
  const to = 'share' + (kind ? '?kind=' + kind : '');
  $('share').href = to;
  $('ask').innerHTML = `${ASK[kind]} <a href="${to}">Share yours</a>. It\u2019s free.`;
}
const address = () => history.replaceState(null, '', location.pathname + (state.kind ? '?kind=' + state.kind : ''));
function pick(row, change) {
  row.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const x = row.scrollLeft; change(b.dataset); address(); render(); row.scrollLeft = x;
    row.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
  });
}
pick($('cats'), d => Object.assign(state, { kind: d.kind, meal: '', q: '' }));
pick($('meals'), d => { state.meal = d.meal; });
$('clear').addEventListener('click', () => { state.q = ''; address(); render(); $('cats').querySelector('button').focus(); });
render();
$('cats').querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest', inline: 'center' });
})();
