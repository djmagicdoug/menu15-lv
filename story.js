/* One community story or recipe on its own page, so it can be read in peace and shared: story?id=last-table */
(() => {
const { esc } = NB, $ = id => document.getElementById(id), kinds = COMMUNITY_KINDS;
const b = APP_COMMUNITY.find(x => x.id === new URLSearchParams(location.search).get('id'));
const back = kind => `<a class="back" href="community${kind ? '?kind=' + kind : ''}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg>${kind ? kinds[kind] : 'Community'}</a>`;
if (!b) { $('story').innerHTML = `${back()}<h1>We can\u2019t find that story</h1><p>It may have been taken down. The rest are in Community.</p>`; return; }

const lines = list => `<ul>${list.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
const paragraphs = body => body.map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
const link = (url, label) => /^https?:/.test(url || '') ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="sr"> (opens in a new tab)</span></a>` : '';
const minutes = s => Math.max(1, Math.ceil(s.body.join(' ').split(/\s+/).length / 200)) + ' min read';

function story(s) {
  return `${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ''}${paragraphs(s.body)}${s.quote ? `<blockquote>\u201c${esc(s.quote)}\u201d</blockquote>` : ''}${s.sections.map(x => `<h2>${esc(x.title)}</h2><p>${esc(x.text)}</p>`).join('')}${(s.links || []).map(l => link(l.url, l.label)).join('')}`;
}
function recipe(r) {
  return `${r.story ? `<p class="lead">${esc(r.story)}</p>` : ''}<h2>Ingredients</h2>${lines(r.ingredients)}${r.extra ? `<h3>${esc(r.extra.title)}</h3>${lines(r.extra.items)}` : ''}<h2>Preparation</h2><p>${esc(r.prep)}</p><h2>Cooking</h2><p>${esc(r.cooking)}</p>${r.tip ? `<h2>Serving tip</h2><p>${esc(r.tip)}</p>` : ''}${link(r.instagram, 'Instagram')}${link(r.tiktok, 'TikTok')}`;
}
const s = b.story, facts = s ? [s.area, ...s.tags, ...(b.kind === 'reading' ? [minutes(s)] : [])] : b.recipe.times;
document.title = `${b.name} | Menu15 Community`;
$('story').innerHTML = `${back(b.kind)}${b.photo ? `<img class="hero" src="${esc(b.photo)}" alt="">` : ''}<p class="kind">${esc(b.category)}</p><h1>${esc(b.name)}</h1>
<div class="by">${NB.face({ ...b, photo: '' })}<span><b>${esc(b.by)}</b><small>${esc(facts.filter(Boolean).join(', '))}</small></span></div>
${s ? story(s) : recipe(b.recipe)}<button type="button" class="btn solid" id="share">Share this ${s ? 'story' : 'recipe'}</button>
<p class="fine">${s ? 'This is a sample. The people and stories in it are made up.' : 'Recipes come from community members and aren\u2019t tested by Menu15. Check ingredients for allergens.'}</p>`;
const hero = document.querySelector('.hero');
if (hero) { const gone = () => hero.remove(); hero.addEventListener('error', gone); if (hero.complete && !hero.naturalWidth) gone(); }

$('share').addEventListener('click', async () => {
  const url = location.href.split('#')[0];
  if (navigator.share) { try { return await navigator.share({ title: b.name, url }); } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); NB.toast('Link copied. Paste it into a message.'); } catch { NB.toast('Copy the link from the top of your browser to share this.'); }
});
const more = APP_COMMUNITY.filter(x => x.kind === b.kind && x !== b).slice(0, 2);
$('more').hidden = !more.length; $('more-h').textContent = 'More from ' + kinds[b.kind]; $('more-list').innerHTML = more.map(NB.row).join('');
})();
