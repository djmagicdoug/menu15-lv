/* Every card on Local Pros. Copy a block to add a pro, delete one to remove it.

   id        short name used in links and saved cards. Never change it once a card is up.
   sample    true shows a "Sample" tag, and the call, text and website buttons don't dial anything.
   license   { no, by } when the job needs one, or { none } when the law wants the card to say there isn't one.
             Nevada wants this on the ad itself, so it always shows on the front of the card.
   photo     a file in img/, with photoAlt describing it. Without one the card shows its icon.
   work      up to three work photos: [file, description].
   offer     the standing offer, if they want one: { headline, sub, details }. Stays up until it's changed.
   pin       this month's offer or announcement: { type: 'special' or 'announcement', headline, sub, details, starts, ends }.
             Dates look like '2027-02-14', and ends is the last day it shows. Samples can use 'thursday' or 'month',
             so they never run out.
   who       'New customers' when it's only for them. The app then adds "New customers only" and the small print by itself.
             Leave it out for everything else.
   limit     optional, in offer or pin: 'While supplies last', shown when there's no end date.
   look      how the card is drawn: layout (plain, center, band or photo), paper, ink and accent colors, serif lettering. */
window.LP_CATEGORIES = ['Home and repairs', 'Beauty and wellness', 'Pets', 'Auto', 'Lessons and tutoring', 'Events and photography', 'Business and money'];

window.LP_PROS = [
  {
    id: 'rolling-wrench', sample: true, name: 'Rolling Wrench', person: 'Marcus Reyes', trade: 'Mobile mechanic', category: 'Auto',
    area: 'Southwest and Spring Valley', hours: 'Mon to Sat, by appointment', phone: '(702) 555-0177', website: '',
    about: 'Oil changes, brakes and batteries done in your driveway. Fifteen years of shop experience, now coming to you.',
    services: ['Oil changes', 'Brakes', 'Batteries', 'Diagnostics'],
    license: { no: 'Garage registration 00000', by: 'Nevada DMV' },
    photo: 'rolling-wrench-mobile-mechanic.jpg', photoAlt: 'A car brake disc',
    work: [['rolling-wrench-mobile-mechanic.jpg', 'A car brake disc']],
    offer: { who: 'New customers', headline: '$15 off', sub: 'Your first brake job', details: 'Front or rear.' },
    pin: { type: 'announcement', headline: 'Now booking', sub: 'Weekday openings', details: 'New weekday appointments are open in the Southwest and Spring Valley.', starts: '2026-12-24', ends: 'month' },
    look: { layout: 'photo', paper: '#fff', ink: '#23292f', accent: '#8a3413', icon: 'wrench' },
  },
  {
    id: 'maya-torres-hair', sample: true, name: 'Maya Torres Hair', person: 'Maya Torres', trade: 'Suite stylist', category: 'Beauty and wellness',
    area: 'Summerlin', hours: 'Tue to Sat, 9 AM to 6 PM', phone: '(702) 555-0120', website: '',
    about: 'Lived-in color, precision cuts and curly hair care in a private suite. One client at a time, no rush.',
    services: ['Color', 'Cuts', 'Curly hair', 'Blowouts'],
    license: { no: 'License 00000', by: 'Nevada State Board of Cosmetology' },
    work: [['glow-up-studio.jpg', 'A stylist working on a client in a salon']],
    look: { layout: 'center', paper: '#fbe9ec', ink: '#5d2138', accent: '#96345a', icon: 'scissors', serif: true },
  },
  {
    id: 'handy-hank', sample: true, name: 'Handy Hank', person: 'Hank Morales', trade: 'Handyman', category: 'Home and repairs',
    area: 'Henderson and Green Valley', hours: 'Mon to Sat, 8 AM to 5 PM', phone: '(702) 555-0163', website: '',
    about: 'The to-do list fixer: drywall, doors, fixtures, mounting and small repairs. No job too small.',
    services: ['Repairs', 'Mounting', 'Drywall', 'Fixtures'],
    license: { none: 'Not a licensed contractor' },
    look: { layout: 'band', paper: '#fff', ink: '#23292f', accent: '#b1420f', icon: 'hammer' },
  },
  {
    id: 'desert-paws', sample: true, name: 'Desert Paws', person: 'Jen Alvarez', trade: 'Pet sitter and dog walker', category: 'Pets',
    area: 'Downtown and Arts District', hours: '7 days, 7 AM to 9 PM', phone: '(702) 555-0145', website: '',
    about: 'Daily walks, drop-in visits and overnight stays. Photo updates from every visit.',
    services: ['Dog walks', 'Drop-ins', 'Overnights', 'Cats too'],
    photo: 'paws-pantry.jpg', photoAlt: 'A small dog being combed',
    work: [['paws-pantry.jpg', 'A small dog being combed']],
    offer: { headline: 'Free meet and greet', who: 'New customers', sub: 'Before your first booking', details: 'Half an hour at your place, so your pet gets to know us first.' },
    look: { layout: 'photo', paper: '#fff8ea', ink: '#4d3310', accent: '#87500b', icon: 'paw' },
  },
  {
    id: 'golden-hour-photo', sample: true, name: 'Golden Hour Photo', person: 'Sam Lee', trade: 'Photographer', category: 'Events and photography',
    area: 'Valley-wide', hours: 'By appointment', phone: '(702) 555-0152', website: '',
    about: 'Portraits, families and small business shoots. Sunset sessions are the specialty.',
    services: ['Portraits', 'Families', 'Headshots', 'Small business'],
    pin: { type: 'special', headline: '5 extra photos', sub: 'With any family session', details: 'Book a family session this month and get five more edited photos.', starts: '2026-12-24', ends: 'month' },
    look: { layout: 'center', paper: '#231d2c', ink: '#fff', accent: '#f3b75c', icon: 'camera', serif: true },
  },
  {
    id: 'clean-slate', sample: true, name: 'Clean Slate', person: 'Rosa Diaz', trade: 'House cleaning', category: 'Home and repairs',
    area: 'Southwest', hours: 'Mon to Fri, 8 AM to 4 PM', phone: '(702) 555-0168', website: '',
    about: 'Weekly, every other week and move-out cleaning. Same cleaner every visit.',
    services: ['Weekly', 'Deep clean', 'Move-out'],
    pin: { type: 'special', headline: '$25 off', sub: 'Your first deep clean', who: 'New customers', details: 'Any size home.', starts: '2026-12-24', ends: 'month' },
    look: { layout: 'plain', paper: '#dff0ec', ink: '#164a45', accent: '#17655d', icon: 'spray' },
  },
  {
    id: 'mrs-bell-tutoring', sample: true, name: 'Mrs. Bell Tutoring', person: 'Joan Bell', trade: 'Math and reading tutor', category: 'Lessons and tutoring',
    area: 'Summerlin', hours: 'Mon to Thu, 3 to 7 PM', phone: '(702) 555-0104', website: '',
    about: 'Retired teacher helping grades 2 to 8 catch up or get ahead, at your kitchen table or the library.',
    services: ['Math', 'Reading', 'Homework help', 'Test prep'],
    pin: { type: 'announcement', headline: 'Spots open', sub: 'After school, grades 2 to 8', details: 'Three after-school spots are open, Monday to Thursday.', starts: '2026-12-24', ends: 'month' },
    look: { layout: 'band', paper: '#fdf9ec', ink: '#23324a', accent: '#2f5f8a', icon: 'book', serif: true },
  },
  {
    id: 'spark-electric', sample: true, name: 'Spark Electric', person: 'Dave Wilson', trade: 'Licensed electrician', category: 'Home and repairs',
    area: 'Valley-wide', hours: 'Mon to Fri, 7 AM to 5 PM', phone: '(702) 555-0193', website: '',
    about: 'Outlets, lighting, panels and EV chargers, with the price up front.',
    services: ['Lighting', 'Panels', 'EV chargers', 'Outlets'],
    license: { no: 'Contractor license 0000000', by: 'Nevada State Contractors Board' },
    look: { layout: 'band', paper: '#fff6cf', ink: '#2e2a14', accent: '#6b5600', icon: 'bolt' },
  },
  {
    id: 'brow-bar-by-kim', sample: true, name: 'Brow Bar by Kim', person: 'Kim Nguyen', trade: 'Brows and lashes', category: 'Beauty and wellness',
    area: 'Chinatown', hours: 'Wed to Sun, 10 AM to 7 PM', phone: '(702) 555-0174', website: '',
    about: 'Brow shaping, lamination, tinting and lash lifts in a calm private studio.',
    services: ['Brow lamination', 'Lash lift', 'Tinting', 'Waxing'],
    license: { no: 'License 00000', by: 'Nevada State Board of Cosmetology' },
    pin: { type: 'special', headline: 'Free brow tint', sub: 'With your first lamination', who: 'New customers', details: '', starts: '2026-12-24', ends: 'thursday' },
    look: { layout: 'center', paper: '#fff', ink: '#33262b', accent: '#8f4660', icon: 'eye', serif: true },
  },
  {
    id: 'fit-with-andre', sample: true, name: 'Fit with Andre', person: 'Andre Collins', trade: 'Personal trainer', category: 'Beauty and wellness',
    area: 'Henderson and Green Valley', hours: 'Mon to Fri, 5 AM to 8 PM', phone: '(702) 555-0131', website: '',
    about: 'Strength and mobility training for busy adults. In your home, a park or a private gym.',
    services: ['Strength', 'Mobility', 'Weight loss', 'Seniors'],
    work: [['iron-oasis-fitness.jpg', 'A rack of dumbbells']],
    offer: { headline: 'Free first session', sub: '45 minutes, no strings', who: 'New customers', details: 'At your place or a park nearby.' },
    look: { layout: 'plain', paper: '#1f3d5c', ink: '#fff', accent: '#ffd073', icon: 'weight' },
  },
  {
    id: 'six-string-luis', sample: true, name: 'Six String Luis', person: 'Luis Ortega', trade: 'Guitar lessons', category: 'Lessons and tutoring',
    area: 'Spring Valley', hours: 'Tue to Sat, afternoons', phone: '(702) 555-0107', website: '',
    about: 'Beginner and returning players, ages 8 and up. Learn on songs you already like.',
    services: ['Acoustic', 'Electric', 'Kids', 'Adults'],
    offer: { headline: 'Half off', sub: 'Your first lesson', who: 'New customers', details: 'Any age.' },
    look: { layout: 'plain', paper: '#e6b23c', ink: '#2b1d05', accent: '#4a2f00', icon: 'music' },
  },
  {
    id: 'sign-here-notary', sample: true, name: 'Sign Here Notary', person: 'Omar Haddad', trade: 'Mobile notary', category: 'Business and money',
    area: 'Henderson and Green Valley', hours: '7 days, 8 AM to 9 PM', phone: '(702) 555-0116', website: '',
    about: 'Comes to your home, office or hospital room. Evenings and weekends too.',
    services: ['Mobile visits', 'Loan papers', 'Same day'],
    license: { no: 'Commission 00-00000-0', by: 'Nevada Secretary of State' },
    look: { layout: 'plain', paper: '#e8edf4', ink: '#1f2d45', accent: '#2d4f86', icon: 'pen', serif: true },
  },
];
