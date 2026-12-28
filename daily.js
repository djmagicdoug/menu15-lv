/* The daily shuffle, so no business is always on top. Everyone sees the same order all day; it changes at midnight in Las Vegas.
   In a list of 12, each business gets the first spot about once every 12 days, and the rest are mixed fresh each day. */
(() => {
const DAY = Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())) / 864e5;
// The same words always give the same number, so every phone works out the same order
function number(words) {
  let h = 2166136261;
  for (const c of words) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909);
  return (h ^ h >>> 16) >>> 0;
}
window.daily = (list, id = b => b.id) => {
  const n = list.length, mix = (items, seed) => items.map(b => [number(seed + ':' + id(b)), b]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  if (n < 2) return [...list];
  const round = n < 3 ? 0 : Math.floor(DAY / n), turns = mix(list, 'round ' + round);
  if (n > 2 && turns[0] === mix(list, 'round ' + (round - 1))[n - 1]) [turns[0], turns[1]] = [turns[1], turns[0]]; // never first two days in a row
  const first = turns[DAY % n];
  return [first, ...mix(list.filter(b => b !== first), 'day ' + DAY)];
};
})();
