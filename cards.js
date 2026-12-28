/* The cards: categories and the card that turns over. */
let category = '', query = ''; // query comes from the search on the home page
const pinColors = ['#2f8a4e', '#e4572e', '#17365d', '#e8ab22'];
const lookStyle = ({ look: l }) => `--paper:${l.paper};--ink2:${l.ink};--accent:${l.accent}${l.serif ? ';--face:Lora' : ''}`;
const isSaved = (id) => savedCards.get().includes(id);
/* The tag on a card is this month's special, or else the standing offer. */
const tagOf = (p) => PINS.find((d) => d.pro === p && d.type === 'special') || OFFERS.find((d) => d.pro === p);

const front = (p) => {
  const tag = tagOf(p), name = esc(p.name);
  return `<div class="bd">
    <div class="art">${p.photo ? `<img src="img/pros/${esc(p.photo)}" alt="${esc(p.photoAlt)}">` : icon(p.look.icon, 38)}</div>
    ${sampleTag(p)}
    <h2><button data-card="${p.id}">${name}</button></h2>
    <p class="trade">${esc(p.trade)}</p><p class="where">${esc(p.area)}</p>
    ${p.license ? `<p class="license">${esc(p.license.none || p.license.no)}</p>` : ''}
    ${tag ? `<p class="tag"><span class="sr">Special: </span>${esc(tag.headline)}</p>` : ''}</div>`;
};
const cardHtml = (p, i) => `<article class="card ${p.look.layout}" data-card="${p.id}" aria-label="${esc(p.name)}, ${esc(p.trade)}" style="--tilt:${TILT[i % 12]}deg;${lookStyle(p)}">
  ${pushpin(pinColors[i % 4])}${front(p)}
  <div class="ft">${reachLinks(p).map((l) => `<a class="ib ${l.k}" ${l.attrs} aria-label="${l.label} ${esc(p.name)}">${icon(l.k)}</a>`).join('')}
  <button class="ib sv" data-save="${p.id}" aria-pressed="${isSaved(p.id)}" aria-label="Save ${esc(p.name)}">${icon('mark')}</button></div></article>`;

const BOARD = daily(PROS);
const drawCards = () => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const list = BOARD.filter((p) => {
    const text = [p.name, p.person, p.trade, p.area, p.about, p.category, ...p.services, tagOf(p)?.headline, tagOf(p)?.sub].join(' ').toLowerCase();
    return (!category || p.category === category) && words.every((w) => text.includes(w));
  });
  $('#count').textContent = `${list.length} card${list.length === 1 ? '' : 's'}`;
  $('#board').innerHTML = list.map((p) => cardHtml(p, BOARD.indexOf(p))).join('') || '<p class="none">No card for that yet. Try another word, or check back next week.</p>';
};

const dealBox = (d) => `<div class="deal"><p class="till"><span>${esc(kindOf(d))}</span><span>${esc(until(d))}</span></p><p><b>${esc(d.headline)}</b> ${esc(d.sub)}</p>${d.who ? `<p class="newonly">${NEW_ONLY.line}</p>` : ''}${d.details ? `<p>${esc(d.details)}</p>` : ''}${d.who ? `<p class="print">${NEW_ONLY.print}</p>` : ''}</div>`;
const licenseText = ({ license: l }) => !l ? '' : `<dt>License</dt><dd>${l.none ? `${esc(l.none)}. Takes small jobs that don't need a permit.` : `${esc(l.no)}, given by the pro. You can check it with the ${esc(l.by)}.`}</dd>`;
const showBack = (id) => {
  const p = proById(id), deals = DEALS.filter((d) => d.pro === p), [call, text, web] = reachLinks(p);
  openSheet(`<div class="back" style="${lookStyle(p)}">${sampleTag(p)}<h2>${esc(p.name)}</h2><p class="sub">${esc(p.trade)}</p><p class="who">${esc(p.person)}, ${esc(p.phone)}</p><p class="intro">${esc(p.about)}</p>
    ${deals.map(dealBox).join('')}
    ${p.work ? `<div class="work">${p.work.slice(0, 3).map(([f, alt]) => `<img src="img/pros/${esc(f)}" alt="${esc(alt)}">`).join('')}</div>` : ''}
    <dl><dt>Services</dt><dd>${p.services.map(esc).join(', ')}</dd><dt>Serves</dt><dd>${esc(p.area)}</dd><dt>Hours</dt><dd>${esc(p.hours)}</dd>${licenseText(p)}</dl></div>
    <div class="low"><div class="acts"><a class="main" ${call.attrs}>Call ${esc(p.phone)}</a><a ${text.attrs}>Text</a>${web ? `<a ${web.attrs}>Website</a>` : ''}
    <button data-save="${p.id}" aria-pressed="${isSaved(p.id)}">${isSaved(p.id) ? 'Remove from Saved' : 'Save'}</button>
    <button data-share="${p.id}">${icon('share', 17)} Share</button></div>
    <p class="fine">Cards are paid listings from independent pros. SixCrd doesn't check licenses, so please ask before you hire.</p></div>`, 'cardsheet');
  history.replaceState(null, '', '#' + id);
};

/* Tapping a card: the same card grows to the middle of the screen, then flips, and the back is the pop-up.
   A tap or key press on the way skips straight to the back. Reduced motion skips it too. */
let flying = false;
const openCard = async (id, card) => {
  if (!proById(id) || flying) return;
  if (!card || calm || !card.showPopover) return showBack(id);
  flying = true;
  const from = card.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
  const copy = card.cloneNode(true);
  copy.classList.add('flying');
  copy.popover = 'manual';
  copy.inert = true;
  copy.removeAttribute('data-card');
  Object.assign(copy.style, { width: w + 'px', height: h + 'px', left: (innerWidth - w) / 2 + 'px', top: (innerHeight - h) / 2 + 'px' });
  $('#board').append(copy);
  copy.showPopover();
  card.style.visibility = 'hidden';
  const size = Math.min(Math.min(520, innerWidth - 24) / w, (innerHeight - 60) / h);
  const start = `perspective(1600px) translate(${from.left + from.width / 2 - innerWidth / 2}px,${from.top + from.height / 2 - innerHeight / 2}px) scale(1) rotateZ(${card.style.getPropertyValue('--tilt')}) rotateY(0deg)`;
  const big = (turn) => `perspective(1600px) translate(0px,0px) scale(${size}) rotateZ(0deg) rotateY(${turn}deg)`;
  const moves = copy.animate([
    { transform: start, easing: 'cubic-bezier(.2,.75,.25,1)' },
    { transform: big(0), offset: .44 },
    { transform: big(0), offset: .74, easing: 'ease-in' },
    { transform: big(90) },
  ], { duration: 1000, fill: 'forwards' });
  const skip = (e) => { e.preventDefault(); moves.finish(); };
  addEventListener('pointerdown', skip, { once: true });
  addEventListener('keydown', skip, { once: true });
  await moves.finished;
  removeEventListener('pointerdown', skip);
  removeEventListener('keydown', skip);
  copy.remove();
  card.style.visibility = '';
  flying = false;
  $('h2 button', card).focus({ preventScroll: true }); // where focus returns when the pop-up closes
  showBack(id);
  sheet.animate([{ transform: 'perspective(1600px) rotateY(-90deg)' }, { transform: 'perspective(1600px) rotateY(0deg)' }], { duration: 260, easing: 'ease-out' });
};
sheet.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));

const share = async (p) => {
  const data = { title: `${p.name}, ${p.trade}`, url: `${location.origin}${location.pathname}#${p.id}` };
  if (navigator.share) return navigator.share(data).catch(() => {});
  try { await navigator.clipboard.writeText(data.url); toast('Link copied.'); } catch { toast('Copy the address at the top of your browser to share this card.'); }
};

$('#categories').innerHTML = ['', ...LP_CATEGORIES].map((c) => `<button data-category="${esc(c)}" aria-pressed="${!c}">${esc(c || 'All')}</button>`).join('');
query = new URLSearchParams(location.search).get('q') || '';
document.addEventListener('click', (e) => {
  const t = e.target.closest('a,[data-save],[data-category],[data-keep],[data-share],[data-card]');
  if (!t || t.matches('a')) return;
  const d = t.dataset;
  if (d.save) {
    const on = isSaved(d.save);
    savedCards.set(on ? savedCards.get().filter((x) => x !== d.save) : [d.save, ...savedCards.get()]);
    $$(`[data-save="${d.save}"]`).forEach((b) => b.setAttribute('aria-pressed', !on));
    if (sheet.contains(t)) t.textContent = on ? 'Save' : 'Remove from Saved';
    toast(on ? 'Removed from Saved.' : 'Saved on this phone. Find it under More, then Saved.');
  } else if ('category' in d) {
    category = d.category;
    $$('[data-category]').forEach((b) => b.setAttribute('aria-pressed', b === t));
    drawCards();
  } else if (d.share) share(proById(d.share));
  else openCard(d.card, t.closest('.board .card'));
});

drawCards();
/* Links straight to a card (#handy-hank). */
const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (proById(id)) openCard(id); };
addEventListener('hashchange', fromHash);
fromHash();
