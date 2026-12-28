/* Everything saved on this phone, grouped by where it came from. */
(() => {
const groups = document.getElementById('groups'), none = document.getElementById('none');
function render() {
  const s = NB.saved();
  groups.innerHTML = Object.entries(APP_SECTIONS).map(([k, n]) => { const l = s.filter(b => b.sec === k); return l.length ? `<section><h2>${n}</h2><ul class="list">${l.map(NB.row).join('')}</ul></section>` : ''; }).join('');
  none.hidden = !!s.length;
}
groups.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) NB.open(NB.get(b.dataset.id), b); });
NB.onclose = b => { render(); (groups.querySelector(`[data-id="${b.id}"]`) || document.getElementById('main')).focus(); };
addEventListener('pageshow', render);
document.addEventListener('here', render);
render();
})();
