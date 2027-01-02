/* The Community form: share?kind=cooking opens it on Home Cookin'.
   It sends to server/community.js, which saves each one and emails it to us. */
(() => {
const { esc } = NB, $ = id => document.getElementById(id), KINDS = COMMUNITY_KINDS;
const CLOSED = []; // Sections not taking submissions right now, for example ['reading', 'pets']
const MAX_PHOTO = 25; // MB, before it's shrunk

// Each question: [name, label, options]. Options: lines (a tall box), note, hint, max, optional
const ABOUT_WRITER = ['about', 'A line or two about you', { lines: 2, max: 400, optional: true }];
const READING = {
  'Book recommendation': [
    ['title', 'Book title', {}], ['author', 'Author', {}],
    ['story', 'Why did you love it?', { lines: 7, note: 'No spoilers, please. A few short paragraphs is plenty.', max: 3000 }],
    ['goodfor', 'Who would enjoy it?', { optional: true, hint: 'Hikers, mystery fans, anyone new to town' }]
  ],
  'Short story': [['title', 'Title', {}], ['story', 'Your story', { lines: 12, note: 'Up to about 1,000 words.', max: 7000 }], ABOUT_WRITER],
  'Poem': [['title', 'Title', {}], ['story', 'Your poem', { lines: 10, note: 'We\u2019ll keep your line breaks.', max: 3000 }], ABOUT_WRITER]
};
const TEAM = {
  'Someone on our team': [['person', 'Their name', {}], ['job', 'What they do', { hint: 'Bartender' }], ['story', 'What makes them special?', { lines: 7, note: 'One real moment or habit says more than a list.', max: 3000 }]],
  'Something we do': [['title', 'What\u2019s it about?', { hint: 'How our smoked old fashioned is made' }], ['story', 'Tell us about it', { lines: 7, note: 'How it\u2019s done, who does it, and what most people don\u2019t know.', max: 3000 }]],
  'A customer': [['person', 'Their name', {}], ['how', 'Are they a regular or new?', { choices: ['Regular', 'New customer'] }], ['story', 'What\u2019s their story?', { lines: 7, max: 3000 }]]
};
const FORMS = {
  team: {
    guide: ['This section is for businesses with a paid listing in Menus, Nearby or Local Pros.', 'Introduce someone on your team, and what makes them good at what they do.', 'Or show us something interesting about your work: how a bartender builds a drink, or how a shop\u2019s buyer finds new styles.', 'Or spotlight a customer, whether they\u2019re a regular or brand new.', 'Ask them first. They should be happy to be featured.'],
    types: Object.keys(TEAM), questions: type => [
      ['business', 'Your business, as it\u2019s listed on Menu15', {}], ['listed', 'Where you\u2019re listed', { choices: ['Menus', 'Nearby', 'Local Pros'] }], ['role', 'Your role there', { hint: 'Owner, manager, stylist' }],
      ...TEAM[type]
    ],
    photo: ['A photo to go with it', 'One clear photo. If someone is in it, please get their OK.', false], link: 'Your website or Instagram.',
    mine: 'Anyone named or pictured is OK with being featured, and I have permission to share the words and photo.'
  },
  reading: {
    guide: ['Recommend a book you loved, or send a short story or poem you wrote.', 'Stories and poems need to be your own work.', 'Keep it friendly for all ages.'],
    types: Object.keys(READING), questions: type => READING[type],
    photo: ['A photo of you, or one that goes with it', 'Please use your own photo, not a picture from the internet.', false], link: 'Your website or Instagram, or a page about the book.',
    mine: 'The words and photo are mine, or I have permission to share them.'
  },
  pets: {
    guide: ['Introduce your pet, or tell us how you found each other.', 'Send one clear photo. Good light beats a fancy camera.', 'Leave out your address and phone number.'],
    types: ['Meet my pet', 'Adoption story'],
    questions: type => [
      ['pet', 'Your pet\u2019s name', {}], ['animal', 'What kind of pet?', { hint: 'Beagle mix, orange cat, tortoise' }],
      ['story', type === 'Adoption story' ? 'How did you find each other?' : 'What are they like?', { lines: 7, max: 3000 }],
      ['facts', 'A few fun facts', { lines: 3, note: 'Favorite toy, worst habit, best nap spot.', max: 600, optional: true }]
    ],
    photo: ['A photo of your pet', 'One clear photo.', true], link: 'Your pet\u2019s Instagram, or the rescue they came from.',
    mine: 'The words and photo are mine, or I have permission to share them.'
  },
  cooking: {
    guide: ['Share a dish you really make at home.', 'Give amounts for every ingredient, and steps a beginner could follow.', 'Write it in your own words, not copied from a book or website.', 'Use your own photo of the dish.'],
    questions: () => [
      ['title', 'Name of the dish', {}], ['meal', 'Meal', { choices: ['Breakfast', 'Lunch', 'Dinner', 'Snacks & Sweets'] }],
      ['story', 'The story behind it', { lines: 3, note: 'Who taught you, or when you make it.', max: 800 }],
      ['times', '', { row: [['prep_time', 'Prep time', '15 min'], ['cook_time', 'Cook time', '30 min'], ['serves', 'Serves', '6']] }],
      ['ingredients', 'Ingredients', { lines: 7, note: 'One on each line, with the amount.', hint: '2 cups shredded chicken\n1 tsp cumin', max: 2000 }],
      ['prep', 'Getting it ready', { lines: 5, note: 'Mixing, chopping, putting it together.', max: 2500 }],
      ['cooking', 'Cooking it', { lines: 4, note: 'Temperature, time and how you know it\u2019s done. Skip this if there\u2019s no cooking.', max: 2500, optional: true }],
      ['tip', 'Serving tip', { lines: 2, max: 400, optional: true }]
    ],
    photo: ['A photo of the dish', 'One clear photo you took.', true], link: 'Your Instagram or TikTok.',
    mine: 'The recipe is in my own words, and the photo is mine or I have permission to share it.'
  }
};

const asked = new URLSearchParams(location.search).get('kind');
let kind = Object.hasOwn(FORMS, asked || '') ? asked : '', type = '', photo = null, photoUrl = '';
const kept = {}; // what they typed, so changing sections doesn't lose it
const form = $('form');

function question([name, label, o]) {
  if (o.row) return `<div class="times">${o.row.map(([n, l, hint]) => `<div class="field"><label for="${n}">${l}</label><input id="${n}" name="${n}" maxlength="30" placeholder="${hint}" value="${esc(kept[n] || '')}"></div>`).join('')}</div>`;
  const must = o.optional ? '' : ' required', value = kept[name] || '', note = o.note ? `<p class="note" id="${name}-note">${o.note}</p>` : '', by = o.note ? ` aria-describedby="${name}-note"` : '', hint = o.hint ? ` placeholder="${esc(o.hint)}"` : '';
  const box = o.choices ? `<select id="${name}" name="${name}"${must}><option value="">Choose one</option>${o.choices.map(c => `<option${c === value ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select>`
    : o.lines ? `<textarea id="${name}" name="${name}" rows="${o.lines}" maxlength="${o.max}"${hint}${by}${must}>\n${esc(value)}</textarea>`
    : `<input id="${name}" name="${name}" maxlength="120" value="${esc(value)}"${hint}${by}${must}>`;
  return `<div class="field"><label for="${name}">${label}${o.optional ? ' (optional)' : ''}</label>${note}${box}</div>`;
}
function drawFields() {
  const f = FORMS[kind];
  const types = f.types ? `<fieldset><legend>What is it?</legend><div class="reservation-options">${f.types.map(t => `<label class="reservation-option"><input type="radio" name="type" value="${t}"${t === type ? ' checked' : ''}>${t}</label>`).join('')}</div></fieldset>` : '';
  $('fields').innerHTML = `<h2>${{ team: 'Your story', reading: 'Your pick or your writing', pets: 'Your pet', cooking: 'Your recipe' }[kind]}</h2>${types}${f.questions(type).map(question).join('')}`;
}
function draw() {
  $('kinds').innerHTML = Object.entries(KINDS).map(([k, name]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${esc(name)}</button>`).join('');
  const f = FORMS[kind], closed = CLOSED.includes(kind);
  $('guide').hidden = !f; form.hidden = !f || closed;
  if (!f) return;
  $('guide').innerHTML = closed ? `<h2>${esc(KINDS[kind])} is full for now</h2><p>We have plenty to read through. Please check back soon, or pick another section.</p>`
    : `<h2>${esc(KINDS[kind])}: what we look for</h2><ul>${f.guide.map(g => `<li>${g}</li>`).join('')}<li>We read everything, but we can\u2019t publish it all. We may trim or tidy what you send.</li></ul>`;
  type = f.types ? (f.types.includes(type) ? type : f.types[0]) : '';
  drawFields();
  const [label, note, must] = f.photo;
  $('photo-label').textContent = label + (must ? '' : ' (optional)'); $('photo-note').textContent = `${note} Up to ${MAX_PHOTO} MB.`; $('photo').required = must;
  $('link-note').textContent = f.link; $('mine').textContent = f.mine;
}

$('kinds').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.dataset.kind === kind) return;
  kind = b.dataset.kind; form.elements.mine.checked = false; // each section asks for a different promise
  history.replaceState(null, '', location.pathname + '?kind=' + kind); draw();
  $('kinds').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
});
form.addEventListener('input', e => { if (e.target.closest('#fields') && e.target.name !== 'type') kept[e.target.name] = e.target.value; });
$('fields').addEventListener('change', e => {
  if (e.target.name !== 'type') return;
  type = e.target.value; drawFields(); $('fields').querySelector('[name=type]:checked').focus({ preventScroll: true });
});
function clearPhoto() { URL.revokeObjectURL(photoUrl); photo = null; photoUrl = ''; $('photo-view').hidden = true; $('photo-view').removeAttribute('src'); }
// Photos are shrunk here before sending. That also drops hidden details, such as where it was taken.
async function shrink(file) {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' }), scale = Math.min(1, 2000 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.width * scale)); c.height = Math.max(1, Math.round(img.height * scale));
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise(done => c.toBlob(done, 'image/jpeg', .85));
  if (!blob) throw new Error('No picture');
  return blob;
}
let picking = 0;
$('photo').addEventListener('change', async () => {
  const file = $('photo').files[0], turn = ++picking; clearPhoto(); $('photo-error').textContent = '';
  if (!file) return;
  let wrong = file.size > MAX_PHOTO * 1e6 ? `That photo is over ${MAX_PHOTO} MB. Please choose a smaller one.` : '', blob;
  if (!wrong) { $('send').disabled = true; try { blob = await shrink(file); } catch { wrong = 'We couldn\u2019t open that as a photo. Please choose a JPG or PNG.'; } }
  if (turn !== picking) return; // they picked another one meanwhile
  $('send').disabled = false;
  if (wrong) { $('photo').value = ''; $('photo-error').textContent = wrong; return; }
  photo = blob; photoUrl = URL.createObjectURL(blob); $('photo-view').src = photoUrl; $('photo-view').hidden = false;
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  // A required box filled with only spaces is still empty
  const blank = [...form.querySelectorAll('input[required]:not([type=checkbox],[type=file]),textarea[required]')].find(x => !x.value.trim());
  if (blank) { blank.value = ''; blank.reportValidity(); return; }
  const data = new FormData(form);
  data.delete('photo'); if (photo) data.set('photo', photo, 'photo.jpg');
  data.set('kind', kind);
  $('send').disabled = true; $('send').textContent = 'Sending\u2026'; $('form-error').textContent = '';
  const wrong = await send(data);
  $('send').disabled = false; $('send').textContent = 'Send it in';
  if (wrong) { $('form-error').textContent = wrong; return; }
  $('start').hidden = true; $('thanks').hidden = false;
  $('thanks').innerHTML = `<h2>Thank you for sharing</h2><p>We read everything that comes in. We\u2019ll email you only if yours is chosen or we have a question.</p><div class="actions"><button type="button" id="again">Share something else</button><button type="button" class="secondary" id="back">Back to Community</button></div>`;
  $('thanks').focus({ preventScroll: true }); scrollTo(0, 0);
  $('back').addEventListener('click', () => { location.href = 'community?kind=' + kind; });
  $('again').addEventListener('click', () => {
    form.reset(); clearPhoto(); Object.keys(kept).forEach(k => delete kept[k]); kind = type = '';
    history.replaceState(null, '', location.pathname); $('thanks').hidden = true; $('start').hidden = false; draw();
    $('kinds').querySelector('button').focus();
  });
});
// Answers with nothing when it worked, or with what to tell them
async function send(data) {
  try {
    const res = await fetch('/api/community', { method: 'POST', body: data }), body = await res.json();
    return res.ok && body.ok ? '' : body.error || 'That didn\u2019t go through. Please try again.';
  } catch { return 'That didn\u2019t go through. Check your connection and try again. What you typed is still here.'; }
}
draw();
})();
