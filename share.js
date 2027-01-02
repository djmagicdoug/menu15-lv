/* The Community form: share?kind=cooking opens it on Home Cookin'.
   DRAFT: nothing is sent yet. send() at the bottom is the one place to connect it. */
(() => {
const { esc } = NB, $ = id => document.getElementById(id), KINDS = COMMUNITY_KINDS;
const CLOSED = []; // Sections not taking submissions right now, for example ['reading', 'pets']
const MAX_PHOTO = 10; // MB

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
const FORMS = {
  team: {
    guide: ['Tell us about someone who works at a Las Vegas business: a server, a barber, a mechanic.', 'Share one real moment or habit that makes them good at what they do.', 'Ask them first. They should be happy to be featured.'],
    questions: () => [
      ['person', 'Their name', {}], ['job', 'What they do', { hint: 'Bartender' }], ['business', 'Where they work', {}],
      ['how', 'How do you know them?', { choices: ['I own or manage the place', 'We work together', 'I\u2019m a customer', 'This is me'] }],
      ['story', 'What makes them special?', { lines: 7, max: 3000 }]
    ],
    photo: ['A photo of them', 'One clear photo, with their OK.', false], link: 'The business\u2019s website or Instagram.',
    mine: 'The person I\u2019m writing about is OK with being featured, and I have permission to share the words and photo.'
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
let kind = Object.hasOwn(FORMS, asked || '') ? asked : '', type = '', photoUrl = '';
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
  $('fields').innerHTML = `<h2>${{ team: 'About them', reading: 'Your pick or your writing', pets: 'Your pet', cooking: 'Your recipe' }[kind]}</h2>${types}${f.questions(type).map(question).join('')}`;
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
function clearPhoto() { URL.revokeObjectURL(photoUrl); photoUrl = ''; $('photo-view').hidden = true; $('photo-view').removeAttribute('src'); }
$('photo').addEventListener('change', () => {
  const file = $('photo').files[0]; clearPhoto(); $('photo-error').textContent = '';
  if (!file) return;
  const wrong = !file.type.startsWith('image/') ? 'That file isn\u2019t a photo. Please choose a picture.' : file.size > MAX_PHOTO * 1e6 ? `That photo is over ${MAX_PHOTO} MB. Please choose a smaller one.` : '';
  if (wrong) { $('photo').value = ''; $('photo-error').textContent = wrong; return; }
  photoUrl = URL.createObjectURL(file); $('photo-view').src = photoUrl; $('photo-view').hidden = false;
});
$('photo-view').addEventListener('error', () => { $('photo-view').hidden = true; }); // some phones' photo formats can't be shown here

form.addEventListener('submit', async e => {
  e.preventDefault();
  // A required box filled with only spaces is still empty
  const blank = [...form.querySelectorAll('input[required]:not([type=checkbox],[type=file]),textarea[required]')].find(x => !x.value.trim());
  if (blank) { blank.value = ''; blank.reportValidity(); return; }
  await send(new FormData(form));
  $('start').hidden = true; $('thanks').hidden = false;
  $('thanks').innerHTML = `<h2>Thank you for sharing</h2><p>We read everything that comes in. We\u2019ll email you only if yours is chosen or we have a question.</p><p><b>This is a draft page, so nothing was sent.</b></p><div class="actions"><button type="button" id="again">Share something else</button><button type="button" class="secondary" id="back">Back to Community</button></div>`;
  $('thanks').focus({ preventScroll: true }); scrollTo(0, 0);
  $('back').addEventListener('click', () => { location.href = 'community?kind=' + kind; });
  $('again').addEventListener('click', () => {
    form.reset(); clearPhoto(); Object.keys(kept).forEach(k => delete kept[k]); kind = type = '';
    history.replaceState(null, '', location.pathname); $('thanks').hidden = true; $('start').hidden = false; draw();
    $('kinds').querySelector('button').focus();
  });
});
async function send(data) {} // Connect the form here. Until then, keep the draft notes on the page and in the thank-you.
draw();
})();
