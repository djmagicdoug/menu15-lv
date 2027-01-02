/* Receives the Community form (share.html). Each submission is saved in a private R2 bucket,
   then emailed with its photo attached. Nothing here publishes anything.
   Everything else on the site is served as plain files. Settings are in wrangler.jsonc. */
const SECTIONS = {
  team: { name: 'Meet the Team', need: ['type', 'business', 'listed', 'role', 'story'], needFor: { 'Someone on our team': ['person', 'job'], 'How we do it': ['person', 'job', 'title'], 'A favorite customer': ['person', 'how'] } },
  reading: { name: 'Reading Room', need: ['title', 'story'], needFor: { 'A book I wrote': [], 'My short story': [], 'My poem': [], 'A book I recommend': ['author'] },
    most: { 'A book I wrote': [150, 'words'], 'My short story': [750, 'words'], 'My poem': [40, 'lines'], 'A book I recommend': [150, 'words'] } },
  pets: { name: 'Pet Life', need: ['type', 'pet', 'animal', 'story'], photo: true },
  cooking: { name: 'Home Cookin\u2019', need: ['title', 'meal', 'story', 'ingredients', 'prep'], photo: true }
};
// Every question the form can ask: [label in the email, longest answer]. Keep in step with share.js
const ANSWERS = {
  type: ['Type', 40], title: ['Title', 120], author: ['Author', 120], business: ['Business (check that it has a paid listing)', 120], listed: ['Listed in', 20], role: ['Sender\u2019s role there', 120], person: ['Who it\u2019s about', 120], job: ['What they do', 120], how: ['Regular or new', 20],
  pet: ['Pet\u2019s name', 120], animal: ['Kind of pet', 120], meal: ['Meal', 40], prep_time: ['Prep time', 30], cook_time: ['Cook time', 30], serves: ['Serves', 30],
  story: ['Story', 7000], goodfor: ['Who would enjoy it', 120], about: ['About the writer', 400], facts: ['Fun facts', 600],
  ingredients: ['Ingredients', 2000], prep: ['Getting it ready', 2500], cooking: ['Cooking it', 2500], tip: ['Serving tip', 400],
  name: ['Name to show', 80], email: ['Email (private)', 120], area: ['Part of town', 60], link: ['Link', 300]
};
const MAX_PHOTO = 5e6, MAX_BODY = 6e6;
const reply = (status, error) => Response.json(error ? { error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store' } });
const AGAIN = 'Something went wrong on our side. Please try again in a few minutes.';

async function receive(request, env) {
  const url = new URL(request.url);
  if (request.method !== 'POST') return reply(405, 'This address only takes the form.');
  if (request.headers.get('Origin') !== url.origin) return reply(403, 'Please send this from the Menu15 page.');
  if (!(Number(request.headers.get('Content-Length')) <= MAX_BODY)) return reply(413, 'That\u2019s too large to send. Please choose a smaller photo.');
  const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
  if (!success) return reply(429, 'That\u2019s a lot at once. Please wait a minute and try again.');

  let form;
  try { form = await request.formData(); } catch { return reply(400, 'We couldn\u2019t read that. Please try again.'); }
  if (form.get('website')) return reply(200); // a hidden box only robots fill in
  const kind = form.get('kind'), section = Object.hasOwn(SECTIONS, kind) ? SECTIONS[kind] : null;
  if (!section) return reply(400, 'Please pick a section.');

  const answers = {};
  for (const [key, [label, max]] of Object.entries(ANSWERS)) {
    const value = form.get(key);
    if (typeof value !== 'string' || !value.trim()) continue;
    const text = value.replace(/\r\n/g, '\n').trim();
    if (text.length > max) return reply(400, `\u201c${label}\u201d is too long. Please shorten it.`);
    answers[key] = text;
  }
  if (section.needFor && !Object.hasOwn(section.needFor, answers.type || '')) return reply(400, 'Please pick what it is.');
  const extra = section.needFor ? section.needFor[answers.type] : [];
  const missing = [...section.need, ...extra, 'name', 'email'].find(k => !answers[k]);
  if (missing) return reply(400, `Please fill in \u201c${ANSWERS[missing][0]}\u201d.`);
  const [most, unit] = section.most?.[answers.type] || [];
  if (most && (answers.story.match(unit === 'words' ? /\S+/g : /^.*\S.*$/gm) || []).length > most) return reply(400, `Please shorten your writing to ${most} ${unit}.`);
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(answers.email)) return reply(400, 'Please check your email address.');
  if (answers.link && !/^https?:\/\//i.test(answers.link)) return reply(400, 'The link should start with https://');
  if (!form.get('reviewed') || !form.get('mine')) return reply(400, 'Please check both boxes before you send.');

  // The page turns every photo into a JPEG before sending, so that's all we take
  const file = form.get('photo');
  let photo = null;
  if (file && typeof file !== 'string' && file.size) {
    if (file.size > MAX_PHOTO) return reply(413, 'That photo is too large. Please choose a smaller one.');
    photo = new Uint8Array(await file.arrayBuffer());
    if (photo[0] !== 0xff || photo[1] !== 0xd8 || photo[2] !== 0xff) return reply(400, 'We couldn\u2019t read that photo. Please try another one.');
  }
  if (section.photo && !photo) return reply(400, 'Please add a photo.');

  const sent = new Date().toISOString(), id = `${sent.slice(0, 10)}-${crypto.randomUUID().slice(0, 8)}`, folder = `${kind}/${id}`;
  try {
    if (photo) await env.SUBMISSIONS.put(`${folder}/photo.jpg`, photo, { httpMetadata: { contentType: 'image/jpeg' } });
    await env.SUBMISSIONS.put(`${folder}/submission.json`, JSON.stringify({ id, kind, sent, photo: !!photo, answers }, null, 2), { httpMetadata: { contentType: 'application/json' } });
  } catch (err) { console.error('Community submission not saved', err); return reply(500, AGAIN); }

  const what = (answers.title || answers.pet || answers.person).replace(/\s+/g, ' ');
  const text = [`New for ${section.name}. Nothing is on Menu15 until you approve it.`, ...Object.entries(answers).map(([k, v]) => `${ANSWERS[k][0]}:\n${v}`), photo ? 'The photo is attached.' : 'No photo was sent.', `Replying to this email writes to the person who sent it.\nSaved as ${folder}`].join('\n\n');
  try {
    await env.EMAIL.send({
      to: env.NOTIFY_TO, from: { email: env.NOTIFY_FROM, name: 'Menu15 Community' }, replyTo: answers.email,
      subject: `${env.TEST ? '[Test] ' : ''}${section.name}: ${what}`, text,
      ...(photo && { attachments: [{ content: photo.buffer, filename: `${id}.jpg`, type: 'image/jpeg', disposition: 'attachment' }] })
    });
  } catch (err) { // it's saved, so the sender is done; the marker shows which ones need a look
    console.error('Community email not sent', folder, err.code, err.message);
    await env.SUBMISSIONS.put(`not-emailed/${kind}-${id}`, `${err.code || ''} ${err.message}`).catch(() => {});
  }
  return reply(200);
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/community') return env.ASSETS.fetch(request);
    try { return await receive(request, env); } catch (err) { console.error('Community form failed', err); return reply(500, AGAIN); }
  }
};
