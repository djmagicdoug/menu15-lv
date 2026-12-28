/* Shared by every page: dates, offers, your location, the open listing and small messages. */
(() => {
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const S = window.Street, PLACES = window.APP;

/* ---------- dates, always in Las Vegas time and written as 2027-02-14 ---------- */
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const plusDays = (iso, n) => new Date(Date.parse(iso + 'T12:00Z') + n * 864e5).toISOString().slice(0, 10);
const pretty = iso => new Date(iso + 'T12:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric' });
function lastDay(ends) {
  if (ends === 'thursday') return plusDays(TODAY, (4 - new Date(TODAY + 'T12:00Z').getUTCDay() + 7) % 7);
  if (ends === 'month') { const [y, m] = plusDays(TODAY, 7).split('-').map(Number); return new Date(Date.UTC(y, m, 0, 12)).toISOString().slice(0, 10); } // in the last week, the end of next month
  return ends;
}
PLACES.forEach(b => {
  if (b.pin) { b.pin = { ...b.pin, ends: lastDay(b.pin.ends) }; if (b.pin.ends < TODAY) b.pin = null; }
  if (b.offer && b.offer.ends && b.offer.ends < TODAY) b.offer = null;
  b.isNew = b.joined && b.joined >= plusDays(TODAY, -30);
});

/* ---------- pieces ---------- */
const sample = b => b.sample ? '<span class="sample">Sample</span>' : '';
// The line above every offer: special or announcement, then when it ends if it does (or a limit such as "While supplies last")
const kind = o => o.type === 'news' ? 'Announcement' : 'Special';
const until = o => !o.ends ? o.limit || '' : o.ends === TODAY ? 'Last day today' : 'Until ' + pretty(o.ends);
function offerBox(o) {
  if (!o) return '';
  return `<div class="coupon"><div class="k"><span>${esc(kind(o))}</span><span>${esc(until(o))}</span></div><strong>${esc(o.title)}</strong>${o.who ? `<p class="newonly">${NEW_ONLY.line}</p>` : ''}${o.details ? `<p>${esc(o.details)}</p>` : ''}${o.code ? `<div class="c"><span>Give this code</span><b>${esc(o.code)}</b></div>` : ''}${o.who ? `<p class="print">${NEW_ONLY.print}</p>` : ''}</div>`;
}
const ICON = { save: '<path d="M6 3h12v18l-6-4.500L6 21z"/>', close: '<path d="M5 5l14 14M19 5 5 19"/>' };
const icon = (n, s = 18) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;

/* ---------- one place in a list ---------- */
// A story's picture is its author, pet or dish; initials stand in when there's no picture
const face = b => `<span class="lg ini ${b.kind}" aria-hidden="true">${esc(b.who.split(' ').slice(0, 2).map(w => w[0]).join(''))}${b.photo ? `<img src="${esc(b.photo)}" alt="" loading="lazy">` : ''}</span>`;
const storyRow = b => `<li><a class="item" href="story?id=${b.id}">${face(b)}<span class="bd"><span class="hd"><b>${esc(b.name)}</b></span><span class="meta">${esc(b.by)}</span><span class="st go">${esc(b.category)}</span><span class="txt two">${esc(b.desc)}</span></span></a></li>`;
const homeRow = b => `<li><button type="button" class="item" data-id="${b.id}"><img class="lg" src="${esc(b.photo)}" alt="" width="56" height="56" loading="lazy"><span class="bd"><span class="hd"><b>${esc(b.name)}</b>${sample(b)}</span><span class="meta">${esc(b.category)}, ${esc(b.area)}${distance(b) && ', ' + distance(b)}</span><span class="txt">${esc(b.desc)}</span></span></button></li>`;
document.addEventListener('error', e => { if (e.target.matches && e.target.matches('.ini img')) e.target.remove(); }, true);
function row(b) {
  if (b.sec === 'community') return storyRow(b);
  if (b.sec === 'apartments') return homeRow(b);
  const deal = b.pin || b.offer;
  const [a, z] = b.sec === 'pros' ? [`<a class="item" href="pros#${b.id}">`, '</a>'] : [`<button type="button" class="item" data-id="${b.id}">`, '</button>'];
  return `<li>${a}${S.badge(b)}<span class="bd"><span class="hd"><b>${esc(b.name)}</b>${b.isNew ? '<span class="new">New</span>' : ''}${sample(b)}</span><span class="meta">${esc(b.category)}, ${esc(b.area)}${distance(b) && ', ' + distance(b)}</span>${b.sec === 'pros' ? '<span class="st go">Comes to you</span>' : S.tag(b)}${S.dishes(b) || `<span class="txt">${esc(b.desc)}</span>`}${deal ? `<span class="pk">${kind(deal)}: ${esc(deal.title)}${deal.who ? ', new customers only' : ''}</span>` : ''}</span>${z}</li>`;
}

/* ---------- saved places: ids kept on this phone, newest first ---------- */
const SAVED = 'oneapp-places';
let saved = [];
try { saved = JSON.parse(localStorage.getItem(SAVED)) || []; } catch {}
function toggleSave(b) {
  const on = !saved.includes(b.id);
  saved = on ? [b.id, ...saved] : saved.filter(id => id !== b.id);
  let kept = true;
  try { localStorage.setItem(SAVED, JSON.stringify(saved)); } catch { kept = false; }
  toast(!on ? 'Removed from Saved.' : kept ? 'Saved on this phone. Find it under More, then Saved.' : 'Saved until you close this page. This browser won\u2019t keep it longer.');
  return on;
}
const saveButton = b => { const on = saved.includes(b.id); return `<button type="button" class="save" aria-pressed="${on}" aria-label="Save ${esc(b.name)}">${icon('save', 20)}<span>${on ? 'Saved' : 'Save'}</span></button>`; };

/* ---------- your location: asked for only when someone taps, kept on this phone, never sent anywhere ---------- */
const KEY = 'oneapp-here', MAX = 20 * 60e3;
const Here = {
  miles(a, b) {
    const t = Math.PI / 180, dl = (b.lat - a.lat) * t, dg = (b.lng - a.lng) * t;
    const x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * t) * Math.cos(b.lat * t) * Math.sin(dg / 2) ** 2;
    return 2 * 3958.8 * Math.asin(Math.sqrt(x));
  },
  label: d => d < .1 ? 'Right here' : (d < 10 ? d.toFixed(1) : Math.round(d)) + ' mi',
  saved() { try { const v = JSON.parse(sessionStorage.getItem(KEY)); return v && Date.now() - v.t < MAX ? v : null; } catch { return null; } },
  ask() {
    const old = this.saved();
    if (old) return Promise.resolve(old);
    return new Promise((ok, no) => {
      if (!navigator.geolocation) return no();
      navigator.geolocation.getCurrentPosition(p => {
        const v = { lat: p.coords.latitude, lng: p.coords.longitude, t: Date.now() };
        try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch {}
        ok(v);
      }, no, { maximumAge: 6e5, timeout: 15e3 });
    });
  }
};

// Distances show everywhere once we know where someone is: from earlier in this visit, or right away if they already allow it
let here = Here.saved();
function setHere(p) { here = p; document.body.classList.toggle('located', !!p); document.dispatchEvent(new Event('here')); }
document.body.classList.toggle('located', !!here);
if (!here && navigator.permissions) navigator.permissions.query({ name: 'geolocation' }).then(s => { if (s.state === 'granted') Here.ask().then(setHere, () => {}); }, () => {});
const distance = b => !here || !b.lat || b.sec === 'pros' ? '' : Here.label(Here.miles(here, b));
document.addEventListener('click', async e => {
  if (!e.target.closest('[data-far]')) return;
  try { setHere(await Here.ask()); } catch { toast('We couldn\u2019t find where you are. Check that location is allowed for this site.'); }
});

/* ---------- small messages ---------- */
const toastBox = document.createElement('div');
toastBox.className = 'toast'; toastBox.setAttribute('role', 'status');
document.body.append(toastBox);
let toastTimer;
function toast(text) {
  (document.querySelector('dialog[open]') || document.body).append(toastBox); // stays visible above an open listing
  toastBox.textContent = text; toastBox.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastBox.classList.remove('on'); toastBox.textContent = ''; }, 4000);
}

/* ---------- the open listing ---------- */
const pop = document.createElement('dialog');
pop.className = 'pop'; pop.setAttribute('aria-labelledby', 'p-name');
document.body.append(pop);
let opener = null, current = null;

function prices(b) {
  if (!b.menu || !b.menu.length) return b.sec === 'menus' ? '<section class="svc"><h3>Menu</h3><p class="soon">The full menu is coming soon.</p></section>' : '';
  const label = b.sec === 'menus' ? 'Menu' : b.category === 'Shopping' ? 'Products and prices' : 'Services and prices', many = b.menu.length > 1;
  const tabs = many ? `<div class="stabs" role="tablist" aria-label="${label}">${b.menu.map((s, k) => `<button type="button" role="tab" id="st-${k}" aria-controls="sp-${k}" aria-selected="${!k}" tabindex="${k ? -1 : 0}" data-st="${k}">${esc(s.title)}</button>`).join('')}</div>` : '';
  const lists = b.menu.map((s, k) => `<div id="sp-${k}" class="spanel"${many ? ` role="tabpanel" aria-labelledby="st-${k}"` : ''}${k ? ' hidden' : ''}><ul>${s.items.map(([n, p, d]) => `<li><div class="line"><span>${esc(n)}</span><i aria-hidden="true"></i><b>${esc(p)}</b></div>${d ? `<small>${esc(d)}</small>` : ''}</li>`).join('')}</ul></div>`).join('');
  return `<section class="svc"><h3>${label}</h3>${tabs}${lists}${b.updated ? `<p class="fine">Prices updated ${pretty(b.updated)}. Confirm with the business.</p>` : ''}</section>`;
}
const out = ' target="_blank" rel="noopener noreferrer"', newTab = '<span class="sr"> (opens in a new tab)</span>';
const far = b => distance(b) ? distance(b) + (distance(b) === 'Right here' ? '' : ' from you') : '<button type="button" class="far" data-far>How far?</button>';
document.addEventListener('here', () => { const d = pop.querySelector('.dist'); if (d) d.innerHTML = far(current); });
function open(b, from) {
  opener = from || null; current = b;
  const home = b.sec === 'apartments', call = home ? 'Call ' + b.phone.replace(/^\+1(\d{3})(\d{3})/, '($1)\u00a0$2\u2011') : 'Call';
  const fake = b.sample ? ' data-sample' : '';
  pop.innerHTML = `<button type="button" class="x" aria-label="Close">${icon('close')}</button><div class="pfr">${S.front(b)}</div>
<div class="pb"><div class="nm"><div><h2 id="p-name">${esc(b.name)}</h2><p class="addr">${esc(b.address)} <span class="dist" role="status">${far(b)}</span></p></div>${home ? '' : saveButton(b)}</div>
<p class="ds">${b.sec === 'menus' ? '' : `<b>${esc(b.category)}</b> `}${esc(b.desc)} ${sample(b)}</p>
${home ? '' : S.door(b)}${b.happy ? `<p><b>Happy hour:</b> ${esc(b.happy)}</p>` : ''}
${prices(b)}
<div class="b2"><a class="btn solid" href="https://www.google.com/maps/dir/?api=1&amp;destination=${b.lat},${b.lng}"${out}>Directions${newTab}</a><a class="btn" href="tel:${esc(b.phone)}"${fake} aria-label="${esc(call)}, ${esc(b.name)}">${esc(call)}</a>${(b.buttons || []).slice(0, 2).map(x => `<a class="btn" href="${esc(x.url)}"${out}${fake}>${esc(x.label)}${b.sample ? '' : newTab}</a>`).join('')}${b.sec === 'menus' ? `<a class="btn${(b.buttons || []).length === 1 ? '' : ' all'}" href="plans?venue=${encodeURIComponent(b.name)}&amp;cross=${encodeURIComponent(b.address)}&amp;link=${encodeURIComponent(new URL('menus?open=' + b.id, location))}">Make plans here</a>` : ''}</div>
${offerBox(b.pin)}${offerBox(b.offer)}
${b.cross ? `<section><h3>Cross streets</h3><p>${esc(b.cross)}</p></section>` : ''}
${b.amenities ? `<section><h3>Amenities</h3><ul class="amen">${b.amenities.map(a => `<li>${esc(a)}</li>`).join('')}</ul></section>` : ''}
${b.about || b.highlights ? `<section><h3>About</h3>${b.about ? `<p>${esc(b.about)}</p>` : ''}${b.highlights ? `<ul class="hl">${b.highlights.slice(0, 5).map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}</section>` : ''}
${b.gallery && b.gallery.length > 1 ? `<h3>Photos</h3><ul class="gal" tabindex="0" aria-label="Photos of ${esc(b.name)}">${b.gallery.slice(0, 10).map((g, i) => `<li><img src="${esc(g)}" alt="${esc(b.name)}, photo ${i + 1}" loading="lazy"></li>`).join('')}</ul>` : ''}</div>`;
  const ph = pop.querySelector('.photo');
  if (ph) ph.addEventListener('error', () => { if (home) ph.remove(); else ph.closest('.pfr').innerHTML = S.drawn(b); });
  pop.showModal(); pop.scrollTop = 0; pop.querySelector('.x').focus();
}
function pickTab(k) {
  pop.querySelectorAll('[data-st]').forEach((t, j) => { t.setAttribute('aria-selected', j === k); t.tabIndex = j === k ? 0 : -1; if (j === k) t.focus(); });
  pop.querySelectorAll('.spanel').forEach((p, j) => { p.hidden = j !== k; });
}
pop.addEventListener('click', e => {
  if (e.target === pop || e.target.closest('.x')) return pop.close();
  const s = e.target.closest('.save');
  if (s) { const on = toggleSave(current); s.setAttribute('aria-pressed', on); s.querySelector('span').textContent = on ? 'Saved' : 'Save'; return; }
  if (e.target.closest('[data-sample]')) { e.preventDefault(); return toast(`This is a sample ${current.sec === 'apartments' ? 'community' : 'business'}, so this button doesn\u2019t go anywhere yet.`); }
  const t = e.target.closest('[data-st]'); if (t) pickTab(+t.dataset.st);
});
pop.addEventListener('keydown', e => {
  const t = e.target.closest('[data-st]'), step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!t || !step) return;
  const n = pop.querySelectorAll('[data-st]').length; e.preventDefault(); pickTab((+t.dataset.st + step + n) % n);
});
pop.addEventListener('close', () => { document.body.append(toastBox); pop.innerHTML = ''; if (NB.onclose) NB.onclose(current); const back = opener && (opener.isConnected ? opener : document.querySelector(`[data-id="${opener.dataset.id}"]`)); if (back) back.focus(); });

window.NB = { esc, sample, row, face, saved: () => { let cards = []; try { cards = JSON.parse(localStorage.getItem('oneapp-pros')) || []; } catch {} return [...saved, ...cards].map(id => PLACES.find(b => b.id === id)).filter(Boolean); }, offerBox, Here, distance, toast, open, PLACES, setHere, get: id => [...PLACES, ...APP_APARTMENTS].find(b => b.id === id),
  pins: () => PLACES.filter(b => b.pin).sort((a, b) => a.pin.ends < b.pin.ends ? -1 : a.pin.ends > b.pin.ends ? 1 : 0),
  offers: () => PLACES.filter(b => b.offer),
  categories: list => [...new Set(list.map(b => b.category))],
  find: (q, list) => { const words = q.toLowerCase().split(/\s+/).filter(w => w && !['a', 'an', 'the', 'for'].includes(w)); return list.filter(b => { b.text ||= ' ' + [b.name, b.also, b.category, b.area, b.desc, b.about, APP_SECTIONS[b.sec], ...(b.highlights || []), ...(b.services || []), ...(b.amenities || []), ...(b.menu || []).flatMap(m => [m.title, ...m.items.map(i => i[0])]), b.offer && b.offer.title, b.pin && b.pin.title].join(' ').toLowerCase().replace(/[^\w$%]+/g, ' '); return words.every(w => b.text.includes(' ' + w)); }); } };
})();
