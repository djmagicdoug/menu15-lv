/* Brings the three sets of listings together: restaurants, Nearby's places and the Local Pros cards.
   Nearby comes from data/places.js and Local Pros from data/pros.js. */
(() => {
const near = u => u && !/^https?:/.test(u) ? 'img/nearby/' + u.replace(/^img\//, '') : u;
const nearby = window.NEARBY.map(b => ({ ...b, sec: 'nearby', logo: near(b.logo), photo: near(b.photo) }));
const pros = window.LP_PROS.map(p => {
  const deal = d => d && { type: d.type === 'announcement' ? 'news' : 'offer', title: d.headline, details: `${d.sub}. ${d.details}`.trim(), who: d.who, limit: d.limit, ends: d.ends };
  return { id: p.id, sec: 'pros', sample: p.sample, name: p.name, category: p.category, area: p.area, desc: p.trade, about: p.about, services: p.services, look: p.look, offer: deal(p.offer), pin: deal(p.pin) };
});
// Words people type that a listing doesn't use itself
const ALSO = { 'fade-factory': 'haircut hair barber', 'glow-up-studio': 'haircut hair salon', 'maya-torres-hair': 'haircut salon' };
window.APP = [...window.APP_MENUS, ...nearby, ...pros].map(b => {
  const [spot, ...city] = (b.address || '').split(', ');
  if (!b.cross && spot.includes(' & ')) b = { ...b, cross: spot, address: [spot.split(' & ')[0], ...city].join(', ') }; // samples that only list a corner
  return { ...b, also: ALSO[b.id] };
});
// Community stories and recipes, in the shape the lists and the search use
const line = s => s.lead || s.body[0].split('\n')[0];
window.COMMUNITY_KINDS = { team: 'Meet the Team', reading: 'Reading Room', pets: 'Pet Life', cooking: 'Home Cookin\u2019' };
window.APP_COMMUNITY = [
  ...(window.MENU15_STORIES || []).map(s => ({ id: s.id, sec: 'community', kind: s.category, name: s.title, who: s.name, by: s.byline, photo: s.photo, category: s.type, area: s.area, desc: line(s), highlights: s.tags, story: s })),
  ...(window.MENU15_RECIPES || []).map(r => ({ id: r.id, sec: 'community', kind: 'cooking', name: r.name, who: r.by, by: 'By ' + r.by, photo: r.photo, category: r.cat, desc: r.story, highlights: r.ingredients, recipe: r }))
];
// Apartment complexes that share the app. They stay out of the Menus and Nearby lists, the map and Saved
window.APP_APARTMENTS = (window.MENU15_APARTMENTS || []).map(b => ({ ...b, sec: 'apartments', category: 'Apartment complex' }));
window.APP_SECTIONS = { menus: 'Menus', nearby: 'Nearby', pros: 'Local Pros' };
})();
