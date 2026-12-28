/* The street look, from Menu15: drawn storefronts, the offers cart, business logos,
   opening hours in Las Vegas time and the Open/Closed door sign. Taken from m15-street.js in the Menu15 site. */
window.Street = (() => {
const RED = '#C8553D', TEAL = '#1F7A8C', GREEN = '#2F5D50', PLUM = '#6B4A73', NAVY = '#142F50', GOLD = '#E9B44C', INK = '#23303A';
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

/* ---------- Las Vegas time and opening hours ---------- */
const DAYS = ['sun','mon','tue','wed','thu','fri','sat'];
const DAYNAME = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function vegas() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { d: DAYS.indexOf(p.weekday.toLowerCase()), h: +p.hour + p.minute / 60 };
}
const num = t => { const [h, m] = t.split(':'); return +h + m / 60; };
const clock = h => { h = h % 24; const m = Math.round((h % 1) * 60), H = Math.floor(h); return (H % 12 || 12) + (m ? ':' + String(m).padStart(2, '0') : '') + (H < 12 ? ' AM' : ' PM'); };
function range(b, d) { const t = b.hours[DAYS[d]]; if (!t) return null; let [a, z] = t.split('-').map(num); if (z <= a) z += 24; return [a, z]; }
// wait is how many hours until the door opens: 0 when it's open now
function status(b) {
  const { d, h } = vegas(), today = range(b, d), prev = range(b, (d + 6) % 7);
  if (prev && prev[1] > 24 && h < prev[1] - 24) return { open: true, wait: 0, text: 'Open until ' + clock(prev[1]) };
  if (today && h >= today[0] && h < today[1]) return { open: true, wait: 0, text: 'Open until ' + clock(today[1]) };
  if (today && h < today[0]) return { open: false, wait: today[0] - h, text: 'Closed, opens ' + clock(today[0]) };
  for (let i = 1; i < 8; i++) { const r = range(b, (d + i) % 7); if (r) return { open: false, wait: i * 24 + r[0] - h, text: 'Closed, opens ' + (i === 1 ? 'tomorrow' : DAYNAME[(d + i) % 7]) + ' ' + clock(r[0]) }; }
  return { open: false, wait: Infinity, text: 'Closed' };
}

/* ---------- drawing ---------- */
const dark = (c, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
let uid = 0;
const lamp = (x, y) => `<path d="M${x} 100V${y}" stroke="#E9C987" stroke-width="1.5"/><path d="M${x - 8} ${y + 7}a8 8 0 0 1 16 0z" fill="#F3D79A"/><circle cx="${x}" cy="${y + 9}" r="3" fill="#FFF3CF"/>`;
  // Rooms seen through tinted glass: warm light, soft shapes, a reflection across the pane
const ART = {
  plate: `${lamp(38, 130)}${lamp(64, 126)}${lamp(90, 130)}<g fill="#33454F"><rect x="20" y="184" width="36" height="4"/><rect x="36" y="188" width="4" height="30"/><rect x="72" y="184" width="36" height="4"/><rect x="88" y="188" width="4" height="30"/><path d="M22 218v-24h4v24zM102 218v-24h4v24z"/><circle cx="48" cy="164" r="6"/><path d="M39 184v-6a9 9 0 0 1 18 0v6z"/><circle cx="80" cy="166" r="6"/><path d="M71 184v-5a9 9 0 0 1 18 0v5z"/></g>`,
  goods: `${lamp(40, 128)}${lamp(88, 128)}<g fill="#33454F"><rect x="20" y="164" width="88" height="3"/><rect x="26" y="148" width="12" height="16"/><rect x="42" y="153" width="9" height="11"/><circle cx="64" cy="157" r="7"/><rect x="78" y="146" width="9" height="18"/><rect x="91" y="152" width="13" height="12"/><path d="M50 218v-26h58v26z"/><circle cx="34" cy="184" r="6"/><path d="M25 218v-16a9 9 0 0 1 18 0v16z"/></g>`,
  cards: `${lamp(64, 112)}<rect x="20" y="128" width="88" height="80" fill="#C79A64" stroke="#7A5230" stroke-width="4"/><g stroke="#00000022"><path d="m30 140 26-2 1 18-26 2z" fill="#fff"/><path d="m66 138 28 2-1 18-28-2z" fill="#FBE9EC"/><path d="m31 168 27 1-1 18-27-1z" fill="#FFF0B8"/><path d="m67 170 27-2 1 18-27 2z" fill="#1F3D5C"/></g><g fill="#C25440"><circle cx="43" cy="139" r="3"/><circle cx="80" cy="139" r="3"/><circle cx="45" cy="169" r="3"/><circle cx="81" cy="169" r="3"/></g>`,
  hall: `${lamp(64, 124)}<g fill="#33454F">${[30, 52, 76, 98].map((x, i) => `<circle cx="${x}" cy="${174 + (i % 2) * 5}" r="7"/><path d="M${x - 10} 218v-${28 - (i % 2) * 5}a10 10 0 0 1 20 0v${28 - (i % 2) * 5}z"/>`).join('')}</g>`
};
function signLines(name, w) {
  if (w > 300) return [name];
  w = name.split(' ');
  if (name.length <= 12 || w.length < 2) return [name];
  let best = 1, gap = 99;
  for (let i = 1; i < w.length; i++) { const g = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (g < gap) { gap = g; best = i; } }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
}
// w is the drawing's width: 180 is a narrow shop, anything wider gets a longer window, and very wide shops a middle door
function store({ name, look, art = 'goods', plate = '', roof = 0, closed = false, size, logo: badge, w = 180 }) {
  const [wall, sign, aw] = look, edge = dark(wall, .84), mid = w / 2, r = Math.min(58, w * .32);
  const top = [`<rect x="-3" y="6" width="${w + 6}" height="12" fill="${edge}"/>`, `<path d="M0 18V8h${mid - 36}V0h72v8h${mid - 36}v10z" fill="${edge}"/>`, `<path d="M0 18V10h${mid - r}Q${mid}-14 ${mid + r} 10h${mid - r}v8z" fill="${edge}"/>`][roof % 3];
  const lines = signLines(name, w), max = Math.max(...lines.map(l => l.length)), fs = size || Math.min(lines.length > 1 ? 22 : 30, 220 / max);
  const text = lines.map((l, i) => `<text x="${mid}" y="${lines.length > 1 ? 47 + i * 20 : 58}" text-anchor="middle" style="font-family:var(--sign);font-weight:var(--sw)" font-size="${fs.toFixed(1)}" fill="#fff">${esc(l)}</text>`).join('');
  const n = w === 180 ? 8 : Math.round((w - 12) / 42) * 2 + 1, sw = w === 180 ? 21 : (w - 12) / n;
  const awn = [...Array(n)].map((_, i) => { const c = i % 2 ? '#ffffff' : aw, x = +(6 + i * sw).toFixed(2), h = +(sw / 2).toFixed(2), W = +sw.toFixed(2); return `<path d="M${x} 88h${W}v22a${h} ${h} 0 0 1-${W} 0z" fill="${c}"/><path d="M${x} 102h${W}v8a${h} ${h} 0 0 1-${W} 0z" fill="${dark(c, .88)}"/>`; }).join('');
  const pane = (x, pw) => {
    const id = 'w' + (++uid), k = Math.max(1, Math.round(pw / 104)), step = pw / k;
    const blinds = closed ? [0,1,2,3,4,5].map(i => `<rect x="${x + 2}" y="${122 + i * 9}" width="${pw - 4}" height="6" fill="#EAF0F2" opacity=".85"/>`).join('') : '';
    const rooms = [...Array(k)].map((_, i) => { const c = x + step * (i + .5); return `<g transform="${i % 2 ? `translate(${c + 64} 0) scale(-1 1)` : `translate(${c - 64} 0)`}">${ART[art]}</g>`; }).join('');
    const glare = [...Array(k)].map((_, i) => `<path transform="translate(${x + step * (i + .5) - 64} 0)" d="M30 218L78 102h16L46 218zM58 218l48-116h6L64 218z" fill="#DDF0F4" opacity=".2"/>`).join('');
    const bars = [...Array(k - 1)].map((_, i) => `<path d="M${x + step * (i + 1)} 102v116" stroke="${INK}" stroke-width="2.5"/>`).join('');
    return `<clipPath id="${id}"><rect x="${x}" y="102" width="${pw}" height="116"/></clipPath><rect x="${x}" y="102" width="${pw}" height="116" fill="${closed ? '#40525D' : '#6E6A58'}"/><g clip-path="url(#${id})">${closed ? '' : `<rect x="${x}" y="102" width="${pw}" height="70" fill="#8F8259"/>`}<g${closed ? ' opacity=".35"' : ''}>${rooms}</g>${blinds}${glare}${bars}${badge ? `<image href="${badge}" x="${x + pw / 2 - 31}" y="130" width="62" height="62"/>` : ''}</g><rect x="${x}" y="102" width="${pw}" height="116" fill="none" stroke="${INK}" stroke-width="3"/>`;
  };
  const middle = w > 700, dx = middle ? mid - 27 : w - 58;
  const panes = middle ? pane(14, dx - 24) + pane(dx + 54, w - 24 - dx - 54) : pane(14, dx - 22);
  const doorArt = `<rect x="${dx}" y="102" width="44" height="138" fill="${dark(aw, .78)}"/><rect x="${dx + 7}" y="118" width="30" height="58" fill="${closed ? '#8FA3AC' : '#FBE7B2'}"/><circle cx="${dx + 8}" cy="192" r="3" fill="#FFD98A"/>`;
  return `<svg viewBox="0 0 ${w} 240" aria-hidden="true"><rect y="16" width="${w}" height="224" fill="${wall}"/><rect x="${w - 10}" y="16" width="10" height="224" fill="${edge}"/>${top}
<rect x="10" y="26" width="${w - 20}" height="54" rx="4" fill="${sign}"/><rect x="10" y="75" width="${w - 20}" height="5" rx="2" fill="${dark(sign, .8)}"/>${text}
${panes}${doorArt}<rect y="230" width="${w}" height="10" fill="${dark(wall, .7)}"/>${awn}${plate ? note(19, 192, plate) : ''}</svg>`;
}
const note = (x, y, t) => `<rect x="${x}" y="${y}" width="${t.length * 6.3 + 12}" height="20" rx="4" fill="#fff"/><text x="${x + 6}" y="${y + 14}" font-family="Lato,sans-serif" font-weight="700" font-size="12" fill="${INK}">${esc(t)}</text>`;
const mini = ({ look: [w, s, a], logo }) => logo ? `<img src="${logo}" alt="" width="40" height="40">` : `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="4" width="28" height="28" fill="${w}"/><rect x="2" y="4" width="28" height="7" fill="${s}"/><rect x="6" y="18" width="12" height="9" fill="#FBE7B2"/><rect x="21" y="18" width="6" height="14" fill="${dark(a, .8)}"/>${[0,1,2,3,4].map(i => `<path d="M${1 + i * 6} 11h6v4a3 3 0 0 1-6 0z" fill="${i % 2 ? '#fff' : a}"/>`).join('')}</svg>`;
const hills = `<svg class="hills" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 300V120L150 40 300 120 480 0 680 130 860 50 1040 130 1200 70V300z" fill="#A9CBD6"/><path d="M0 300V190L240 100 430 190 640 90 880 190 1200 110V300z" fill="#8DB6C5"/></svg>`;
// Little treats that stand for the offers: a coffee, cookies, a present and flowers, each drawn standing on y = 0
const TREAT = {
  coffee: '<path d="M-13-34h26l-4 34H-9z" fill="#fff"/><path d="M-12-24h24l-1.6 12h-20.8z" fill="#176B87"/><rect x="-15" y="-40" width="30" height="7" rx="3" fill="#23303A"/>',
  cookies: '<g fill="#C98A4B" stroke="#9A6430" stroke-width="1.5"><rect x="-17" y="-9" width="34" height="9" rx="4.5"/><rect x="-15" y="-18" width="34" height="9" rx="4.5"/><rect x="-18" y="-27" width="34" height="9" rx="4.5"/></g><g fill="#5B3A1E"><circle cx="-8" cy="-23" r="1.8"/><circle cx="6" cy="-22" r="1.8"/><circle cx="1" cy="-13" r="1.8"/><circle cx="-6" cy="-4" r="1.8"/><circle cx="9" cy="-5" r="1.8"/></g>',
  gift: '<rect x="-18" y="-28" width="36" height="28" fill="#5C4A72"/><rect x="-21" y="-34" width="42" height="9" fill="#735E8C"/><rect x="-4" y="-34" width="8" height="34" fill="#E9B44C"/><path d="M0-34c-5-13-18-10-14-3 3 4 10 3 14 3zM0-34c5-13 18-10 14-3-3 4-10 3-14 3z" fill="none" stroke="#E9B44C" stroke-width="4"/>',
  flowers: '<g stroke="#2F5D50" stroke-width="3" fill="none"><path d="M0-18v-22M-3-18-11-34M3-18 12-33"/></g><circle cx="0" cy="-44" r="8" fill="#E9B44C"/><circle cx="-13" cy="-37" r="7" fill="#D98C7A"/><circle cx="14" cy="-36" r="7" fill="#fff"/><g fill="#23303A"><circle cx="0" cy="-44" r="2.5"/><circle cx="-13" cy="-37" r="2"/><circle cx="14" cy="-36" r="2"/></g><path d="M-14-20h28L10 0h-20z" fill="#B4442F"/>'
};
const treat = (k, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${TREAT[k]}</g>`;
// The offers cart, as wide and as tall as a shop of the same width
function cartArt(w, plate) {
  const n = Math.round((w - 12) / 64) * 2 + 1, sw = (w - 12) / n, inset = 24, tw = (w - 12 - inset * 2) / n, f = v => +v.toFixed(2);
  const awn = [...Array(n)].map((_, i) => { const c = i % 2 ? '#ffffff' : '#C25440', x = 6 + i * sw, t = 6 + inset + i * tw; return `<path d="M${f(t)} 4h${f(tw)}L${f(x + sw)} 44H${f(x)}z" fill="${c}"/><path d="M${f(x)} 44h${f(sw)}v6a${f(sw / 2)} ${f(sw / 2)} 0 0 1-${f(sw)} 0z" fill="${i % 2 ? '#DFE3E4' : dark(c, .86)}"/>`; }).join('');
  const k = Math.max(4, Math.round((w - 60) / 78)), kinds = ['coffee', 'cookies', 'flowers', 'gift'], gap = (w - 60) / k;
  const goods = [...Array(k)].map((_, i) => treat(kinds[i % 4], f(30 + gap * (i + .5)), 134, 1.15)).join('');
  const wheels = [62, w - 62].map(x => `<circle cx="${x}" cy="212" r="24" fill="#F6E3C5" stroke="${INK}" stroke-width="6"/><path d="M${x} 191v42M${x - 21} 212h42M${x - 15} 197l30 30M${x - 15} 227l30-30" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="212" r="6" fill="#B4442F"/>`).join('');
  const pw = plate.length * 6.3 + 12;
  return `<svg viewBox="0 0 ${w} 240" aria-hidden="true"><ellipse cx="${w / 2}" cy="237" rx="${w / 2 - 14}" ry="5" fill="${INK}" opacity=".2"/><rect x="20" y="50" width="7" height="90" fill="#7A5230"/><rect x="${w - 27}" y="50" width="7" height="90" fill="#7A5230"/>${goods}
<rect x="6" y="132" width="${w - 12}" height="10" rx="3" fill="#7A5230"/><rect x="14" y="142" width="${w - 28}" height="66" fill="#E9B44C"/><rect x="14" y="198" width="${w - 28}" height="10" fill="#C99536"/><rect x="28" y="149" width="${w - 56}" height="40" rx="4" fill="#B4442F"/><text x="${w / 2}" y="176" text-anchor="middle" font-size="20" fill="#fff" style="font-family:var(--sign);font-weight:var(--sw)">${w > 500 ? 'Specials and announcements' : 'Specials &amp; announcements'}</text>
${wheels}${note(f(w / 2 - pw / 2), 204, plate)}${awn}</svg>`;
}

// Wall, sign and awning colors. A business can set its own with "colors": ["#wall", "#sign", "#awning"].
const LOOKS = [['#F6E3C5', RED, TEAL], [GOLD, GREEN, NAVY], ['#7FA58B', NAVY, RED], ['#D98C7A', PLUM, RED], ['#CFE0E3', TEAL, RED], [GOLD, TEAL, GREEN]];
const look = b => b.colors || LOOKS[[...b.id].reduce((n, c) => n + c.charCodeAt(0), 0) % LOOKS.length];

/* ---------- a business, outside and inside ---------- */
// Outside: the logo, or a tiny storefront until there is one
const initials = n => n.replace(/[^\w ]/g, '').split(' ').slice(0, 2).map(w => w[0]).join('');
const badge = b => b.sec === 'pros' ? `<span class="lg ini" aria-hidden="true" style="background:${b.look.paper};color:${b.look.accent}">${esc(initials(b.name))}</span>` : b.logo ? `<img class="lg" src="${esc(b.logo)}" alt="" width="64" height="64" loading="lazy">` : `<span class="lg">${mini({ look: look(b) })}</span>`;
// Inside: the hero photo under the awning with the logo on it, or a drawn storefront until there is a photo
function drawn(b) {
  const open = status(b).open;
  return `<div class="front drawn">${store({ name: b.name, look: look(b), logo: b.logo ? esc(b.logo) : '', art: b.sec === 'menus' ? 'plate' : 'goods', closed: !open, plate: open ? 'Open' : 'Closed', roof: b.name.length })}</div>`;
}
function front(b) {
  if (!b.photo) return drawn(b);
  const c = look(b)[1], img = `<img class="photo" src="${esc(b.photo)}" alt="${esc(b.name)}">`;
  return `<div class="front" style="--c:${c};--d:${dark(c, .86)}"><div class="awn" aria-hidden="true"></div>${img}${b.logo ? `<img class="badge" src="${esc(b.logo)}" alt="${esc(b.name)} logo">` : ''}</div>`;
}
const tag = b => { const s = status(b); return `<span class="st ${s.open ? 'on' : 'off'}"><b>${s.open ? 'Open' : 'Closed'}</b>${esc(rest(s))}</span>`; };
const rest = s => s.text.replace(/^(Open|Closed),? ?/, '');
// The Open/Closed sign on the shop door. Tap it for the whole week.
function door(b) {
  const { d } = vegas(), s = status(b), w = rest(s);
  return `<details class="door ${s.open ? 'on' : 'off'}"><summary><svg viewBox="0 0 104 58" width="104" height="58" aria-hidden="true" focusable="false"><path d="M22 23 52 5 82 23" fill="none" stroke="#5B6770" stroke-width="2"/><circle cx="52" cy="5" r="4" fill="#5B6770"/></svg><b class="plate">${s.open ? 'Open' : 'Closed'}</b><span class="when"><b>${esc(w ? w[0].toUpperCase() + w.slice(1) : 'Closed this week')}</b><u>Hours this week</u></span><svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></summary><dl>${[1, 2, 3, 4, 5, 6, 0].map(i => { const r = range(b, i), n = i === d ? ' class="now"' : ''; return `<dt${n}>${DAYNAME[i]}${i === d ? ', today' : ''}</dt><dd${n}>${r ? clock(r[0]) + ' to ' + clock(r[1]) : 'Closed'}</dd>`; }).join('')}</dl></details>`;
}
const price = p => typeof p === 'number' ? '$' + p : p;
const dishes = b => (b.menu || []).map(s => s.items[0]).filter(Boolean).slice(0, 3).map(i => `<span class="dish"><span>${esc(i[0])}</span><i aria-hidden="true"></i><b>${esc(price(i[1]))}</b></span>`).join('');

/* ---------- home page ---------- */
// Each spot is drawn twice, for phones and for laptops, so signs and doors keep their size; the stylesheet shows one
const spot = (href, label, wide, art) => `<li${wide ? ' class="wide"' : ''}><a class="shop" href="${href}" aria-label="${esc(label)}"><span class="ph">${art(wide ? 374 : 180)}</span><span class="lp">${art(wide ? 960 : 468)}</span></a></li>`;
function street(all, offers) {
  const open = sec => { const n = all.filter(b => b.sec === sec && status(b).open).length; return n ? n + ' open now' : 'Closed now'; };
  const shop = (href, label, wide, o) => spot(href, label, wide, w => store({ ...o, size: 20, w }));
  return `<ul class="shops">${shop('menus', 'Menus, restaurants', true, { name: 'Menus', look: ['#F6E3C5', RED, RED], art: 'plate', plate: open('menus') })}${shop('nearby', 'Nearby, shops and services', false, { name: 'Nearby', look: ['#CFE0E3', TEAL, NAVY], art: 'goods', plate: open('nearby') })}${shop('pros', 'Local Pros, people who come to you', false, { name: 'Local Pros', look: ['#7FA58B', GREEN, GREEN], art: 'cards', plate: all.filter(b => b.sec === 'pros').length + ' cards', roof: 2 })}${shop('community', 'Community stories', false, { name: 'Community', look: ['#EBD3A6', NAVY, GOLD], art: 'hall', plate: 'Join in', roof: 1 })}${shop('plans', 'Make Plans', false, { name: 'Make plans', look: ['#D98C7A', PLUM, PLUM], art: 'plate', plate: 'Share it' })}${spot('offers', `Specials and announcements for locals, ${offers}`, true, w => cartArt(w, offers + ' up now'))}</ul>`;
}
return { status, badge, front, drawn, tag, door, dishes, street, hills };
})();
