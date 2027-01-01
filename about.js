/* A link to one part of "Be part of it", such as about#shops, opens that part. */
const openPart = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', openPart); openPart();

/* Our areas: tap a color or a name to light it up, and tap it again to clear. */
const areaMap = document.getElementById('areas-map'), areaSay = document.getElementById('area-say'), areaHint = areaSay.textContent;
const areaButtons = [...document.querySelectorAll('.areas li button')];
let areaOn = '';
const pickArea = id => {
  areaOn = id === areaOn ? '' : id;
  areaMap.classList.toggle('picked', !!areaOn);
  areaMap.querySelectorAll('.tint path').forEach(p => p.classList.toggle('on', p.dataset.area === areaOn));
  areaButtons.forEach(b => b.setAttribute('aria-pressed', b.dataset.area === areaOn));
  const b = areaButtons.find(b => b.dataset.area === areaOn);
  if (b) areaSay.replaceChildren(...[...b.querySelector('span').cloneNode(true).childNodes].map(n => n.nodeName === 'SMALL' ? n.textContent : n));
  else areaSay.textContent = areaHint;
};
areaMap.addEventListener('click', e => { const p = e.target.closest('.hit path'); if (p) pickArea(p.dataset.area); });
areaButtons.forEach(b => b.addEventListener('click', () => pickArea(b.dataset.area)));
