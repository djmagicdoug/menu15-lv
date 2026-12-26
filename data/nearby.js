/* Menu15 Nearby businesses. Demo data for now.
   "logo" (square, SVG or PNG) is shown on the outside, in lists and on the map; "photo" is the hero image once a listing is open.
   Optional "gallery": up to 10 photo URLs (shown on the gallery page; falls back to "photo").
   Optional "menu": sections of [name, price text, description] for a services or price list. */
window.MENU15_NEARBY = [
 {
  "id": "fade-factory",
  "menu": [{"title": "Cuts", "items": [["Classic Cut", "$30", "Clipper and scissor cut, hot towel finish"], ["Skin Fade", "$35", "Bald or skin fade, line up included"], ["Kids Cut (12 and under)", "$22", ""], ["Senior Cut", "$22", "65 and up"]]}, {"title": "Beard & Extras", "items": [["Beard Trim & Line Up", "$15", ""], ["Hot Towel Shave", "$30", "Straight razor, warm lather, hot towels"], ["Cut & Beard", "$45", "Any cut plus a full beard trim"], ["Design / Part", "$5 and up", ""]]}],
  "updated": "2026-12-13",
  "joined": "2026-10-01",
  "name": "Fade Factory Barbershop",
  "category": "Personal Care",
  "area": "Downtown/Arts District",
  "desc": "Fades · Beard Trims · Classic Cuts",
  "logo": "/img/samples/logos/fade-factory.svg",
  "photo": "https://cmsphoto.ww-cdn.com/superstatic/4251318/art/grande/98716708-68905923.jpg?v=1794803498",
  "lat": 36.1580315,
  "lng": -115.1384961,
  "phone": "+17025550123",
  "website": "https://example.com/",
  "address": "1100 E Charleston Blvd, Las Vegas, NV 89104",
  "hours": {
   "mon": null,
   "tue": "09:00-18:00",
   "wed": "09:00-18:00",
   "thu": "09:00-18:00",
   "fri": "09:00-18:00",
   "sat": "09:00-17:00",
   "sun": null
  },
  "buttons": [
   {
    "label": "Book a Cut",
    "url": "https://example.com/book"
   },
   {
    "label": "See Our Work",
    "url": "https://instagram.com/"
   }
  ],
  "offer": null,
  "about": "Downtown barbershop known for sharp fades, beard work and classic cuts. A laid-back shop where the music is good and the conversation is better.",
  "highlights": [
   "Fades, tapers and classic cuts",
   "Hot towel beard trims",
   "Kids' cuts welcome",
   "Walk-ins until 6 PM weekdays"
  ]
 },
 {
  "id": "fashion-police",
  "joined": "2026-12-12",
  "name": "The Fashion Police",
  "category": "Shopping",
  "area": "Downtown/Arts District",
  "desc": "Men's · Women's · Accessories",
  "logo": "/img/samples/logos/fashion-police.svg",
  "photo": "https://cmsphoto.ww-cdn.com/superstatic/4251318/art/grande/98761410-68946258.jpg?v=1795185268",
  "lat": 36.1607825,
  "lng": -115.1459457,
  "phone": "+17025550123",
  "website": "https://example.com/",
  "address": "801 S Las Vegas Blvd, Las Vegas, NV",
  "hours": {
   "mon": "11:00-19:00",
   "tue": "11:00-19:00",
   "wed": "11:00-19:00",
   "thu": "11:00-19:00",
   "fri": "11:00-20:00",
   "sat": "11:00-20:00",
   "sun": "11:00-18:00"
  },
  "buttons": [
   {
    "label": "New Arrivals",
    "url": "https://example.com/new-arrivals"
   },
   {
    "label": "Shop Now",
    "url": "https://example.com/shop"
   }
  ],
  "offer": null,
  "about": "Downtown boutique for men's and women's fashion, mixing everyday staples with statement pieces. New styles arrive every week, and the team is happy to help you put a look together.",
  "highlights": [
   "Men's and women's collections",
   "New arrivals every week",
   "Curated accessories, bags and jewelry",
   "Personal styling help at no charge"
  ]
 },
 {
  "id": "paws-suds",
  "menu": [{"title": "Grooming", "items": [["Bath & Brush (small)", "$45", "Under 25 lbs, includes nails and ears"], ["Bath & Brush (large)", "$65", "25 lbs and up"], ["Full Groom (small)", "$65", "Bath, haircut and style"], ["Full Groom (large)", "$90 and up", "Price depends on coat and size"]]}, {"title": "Add-ons", "items": [["Nail Trim", "$15", "Walk-ins welcome"], ["Teeth Brushing", "$10", ""], ["De-shed Treatment", "$20 and up", ""], ["Blueberry Facial", "$10", ""]]}],
  "updated": "2026-12-10",
  "joined": "2026-10-03",
  "name": "Paws & Suds Dog Grooming",
  "category": "Pet Services",
  "area": "Henderson/Green Valley",
  "desc": "Grooming · Baths · Nail Trims",
  "logo": "/img/samples/logos/paws-suds.svg",
  "photo": "https://menucrd-images.sixcrd.com/menucrd/nearby/paws-suds-dog-grooming.jpg",
  "lat": 35.9991123,
  "lng": -115.1063224,
  "phone": "+17025550123",
  "website": "https://example.com/",
  "address": "10575 S Eastern Ave, Henderson, NV 89052",
  "hours": {
   "mon": "08:00-17:00",
   "tue": "08:00-17:00",
   "wed": "08:00-17:00",
   "thu": "08:00-17:00",
   "fri": "08:00-17:00",
   "sat": "08:00-17:00",
   "sun": null
  },
  "buttons": [
   {
    "label": "Book a Groom",
    "url": "https://example.com/book"
   },
   {
    "label": "See Pricing",
    "url": "https://example.com/pricing"
   }
  ],
  "offer": {"title": "$10 off your first full groom", "details": "Give the code when you book.", "code": "PAWS702", "limited": true, "who": "New customers"},
  "about": "Gentle, full-service dog grooming in Henderson. We offer baths, haircuts, nail trims and teeth brushing, all done by certified groomers.",
  "highlights": [
   "Full-service grooming",
   "Baths and haircuts",
   "Nail trims",
   "Teeth brushing",
   "Puppy first-groom packages"
  ]
 },
 {
  "id": "book-store",
  "joined": "2026-10-04",
  "name": "The Book Store",
  "category": "Shopping",
  "area": "Downtown/Arts District",
  "desc": "New Books · Used Books · Local Authors",
  "logo": "/img/samples/logos/book-store.svg",
  "photo": "https://menucrd-images.sixcrd.com/menucrd/nearby/the-book-store.jpg",
  "lat": 36.1612596,
  "lng": -115.1469737,
  "phone": "+17025550123",
  "website": "https://example.com/",
  "address": "801 S 4th St, Las Vegas, NV",
  "hours": {
   "mon": "10:00-20:00",
   "tue": "10:00-20:00",
   "wed": "10:00-20:00",
   "thu": "10:00-20:00",
   "fri": "10:00-22:00",
   "sat": "10:00-22:00",
   "sun": "10:00-18:00"
  },
  "buttons": [
   {
    "label": "Join the Book Club",
    "url": "https://example.com/book-club"
   },
   {
    "label": "Sell Us Your Books",
    "url": "https://example.com/sell-books"
   }
  ],
  "offer": null,
  "about": "Independent new and used bookstore in the Arts District with a reading nook and a local authors shelf. Browse everything from mysteries to poetry.",
  "highlights": [
   "New and used books, bought and sold daily",
   "Local Las Vegas authors shelf",
   "Monthly book club, open to everyone",
   "Special orders usually in 3 to 5 days"
  ]
 },
 {
  "id": "vegas-vintage-hats",
  "menu": [{"title": "Hats", "items": [["Wool Fedora", "$65 and up", "Classic and wide brims, many colors"], ["Straw Panama", "$55 and up", "Hand-woven, summer weight"], ["Newsboy Cap", "$38", ""], ["Vintage Find", "$40 to $150", "One-of-a-kind pieces, rotating stock"]]}, {"title": "Services", "items": [["Hat Steam & Shape", "$15", "Reshape and refresh any felt hat"], ["Custom Band", "$25 and up", "Leather, ribbon or feather"], ["Sizing Insert", "$5", ""]]}],
  "updated": "2026-12-10",
  "joined": "2026-10-05",
  "name": "Vegas Vintage Hats",
  "category": "Shopping",
  "area": "Southwest",
  "desc": "Fedoras · Western · Custom fitting",
  "logo": "/img/samples/logos/vegas-vintage-hats.svg",
  "photo": "/img/samples/vegas-vintage-hats.jpg",
  "lat": 36.059,
  "lng": -115.2752,
  "phone": "+17025550920",
  "website": "https://example.com/",
  "address": "Durango Dr & Warm Springs Rd, Las Vegas",
  "hours": {
   "mon": "10:00-19:00",
   "tue": "10:00-19:00",
   "wed": "10:00-19:00",
   "thu": "10:00-19:00",
   "fri": "10:00-20:00",
   "sat": "10:00-20:00",
   "sun": "11:00-17:00"
  },
  "buttons": [
   {
    "label": "Shop online",
    "url": "https://example.com/"
   },
   {
    "label": "Instagram",
    "url": "https://instagram.com/"
   }
  ],
  "offer": {"title": "10% off any hat", "code": "HATS702"},
  "about": "Felt and straw hats with in-store shaping and fitting.",
  "highlights": [
   "Custom shaping while you wait",
   "Western and fedora styles",
   "Gift cards"
  ]
 },
 {
  "id": "glow-up-studio",
  "joined": "2026-12-12",
  "name": "Glow Up Studio",
  "category": "Personal Care",
  "area": "Southwest",
  "desc": "Cuts · Color · Blowouts",
  "logo": "/img/samples/logos/glow-up-studio.svg",
  "photo": "/img/samples/glow-up-studio.webp",
  "lat": 36.0546,
  "lng": -115.2822,
  "phone": "+17025550324",
  "website": "https://example.com/",
  "address": "Warm Springs Rd & Cimarron Rd, Las Vegas",
  "hours": {
   "mon": "10:00-19:00",
   "tue": "10:00-19:00",
   "wed": "10:00-19:00",
   "thu": "10:00-19:00",
   "fri": "10:00-20:00",
   "sat": "10:00-20:00",
   "sun": "11:00-17:00"
  },
  "buttons": [
   {
    "label": "Book online",
    "url": "https://example.com/"
   },
   {
    "label": "Instagram",
    "url": "https://instagram.com/"
   }
  ],
  "offer": null,
  "about": "Neighborhood salon for cuts, color, and blowouts.",
  "highlights": [
   "Walk-ins welcome weekdays",
   "Kids cuts",
   "Bridal styling"
  ]
 },
 {
  "id": "iron-oasis",
  "menu": [{"title": "Memberships", "items": [["Day Pass", "$15", ""], ["Monthly", "$45", "Open gym, no contract"], ["Monthly + Classes", "$75", "Unlimited group classes"], ["Annual", "$450", "Two months free"]]}, {"title": "Training", "items": [["Personal Training (1 session)", "$65", "60 minutes"], ["Training 5-Pack", "$300", ""], ["Small Group Training", "$25", "Up to 4 people"]]}],
  "updated": "2026-12-11",
  "joined": "2026-10-07",
  "name": "Iron Oasis Fitness",
  "category": "Fitness",
  "area": "Southwest",
  "desc": "Strength · Classes · 24/7 members",
  "logo": "/img/samples/logos/iron-oasis.svg",
  "photo": "/img/samples/iron-oasis-fitness.jpg",
  "lat": 36.0602,
  "lng": -115.2798,
  "phone": "+17025550982",
  "website": "https://example.com/",
  "address": "Durango Dr & Robindale Rd, Las Vegas",
  "hours": {
   "mon": "05:00-21:00",
   "tue": "05:00-21:00",
   "wed": "05:00-21:00",
   "thu": "05:00-21:00",
   "fri": "05:00-20:00",
   "sat": "07:00-17:00",
   "sun": "07:00-15:00"
  },
  "buttons": [
   {
    "label": "Free day pass",
    "url": "https://example.com/"
   },
   {
    "label": "Class schedule",
    "url": "https://instagram.com/"
   }
  ],
  "offer": {"title": "Free day pass", "code": "IRON702", "limited": true},
  "about": "Strength gym with coached classes and open gym hours.",
  "highlights": [
   "Coached small-group classes",
   "Free first visit",
   "Showers and lockers"
  ]
 },
 {
  "id": "fresh-press",
  "menu": [{"title": "Dry Cleaning", "items": [["Shirt (laundered & pressed)", "$4", ""], ["Pants or Skirt", "$8", ""], ["Suit (2 piece)", "$18", ""], ["Dress", "$15 and up", ""], ["Coat", "$20 and up", ""]]}, {"title": "Alterations", "items": [["Hem Pants", "$15", ""], ["Take In / Let Out", "$20 and up", ""], ["Zipper Replacement", "$18 and up", ""], ["Comforter", "$30", ""]]}],
  "updated": "2026-12-12",
  "joined": "2026-10-08",
  "name": "Fresh Press Cleaners",
  "category": "Services",
  "area": "Southwest",
  "desc": "Dry cleaning · Alterations · Same day",
  "logo": "/img/samples/logos/fresh-press.svg",
  "photo": "/img/samples/fresh-press-cleaners.jpg",
  "lat": 36.0528,
  "lng": -115.2763,
  "phone": "+17025550333",
  "website": "https://example.com/",
  "address": "Warm Springs Rd & Buffalo Dr, Las Vegas",
  "hours": {
   "mon": "07:00-18:00",
   "tue": "07:00-18:00",
   "wed": "07:00-18:00",
   "thu": "07:00-18:00",
   "fri": "07:00-18:00",
   "sat": "08:00-16:00",
   "sun": null
  },
  "buttons": [
   {
    "label": "Pickup and delivery",
    "url": "https://example.com/"
   },
   {
    "label": "Prices",
    "url": "https://instagram.com/"
   }
  ],
  "offer": null,
  "about": "Dry cleaning, laundry, and alterations with same-day service.",
  "highlights": [
   "Same-day before 10 AM",
   "Alterations on site",
   "Eco-friendly cleaning"
  ]
 },
 {
  "id": "ember-oak",
  "joined": "2026-10-09",
  "name": "Ember & Oak Candle Co.",
  "category": "Shopping",
  "area": "Downtown/Arts District",
  "desc": "Candles · Gifts · Workshops",
  "logo": "/img/samples/logos/ember-oak.svg",
  "photo": "/img/samples/ember-oak-candle-co.jpg",
  "lat": 36.1622,
  "lng": -115.1502,
  "phone": "+17025550449",
  "website": "https://example.com/",
  "address": "Main St & Colorado Ave, Las Vegas",
  "hours": {
   "mon": "10:00-19:00",
   "tue": "10:00-19:00",
   "wed": "10:00-19:00",
   "thu": "10:00-19:00",
   "fri": "10:00-20:00",
   "sat": "10:00-20:00",
   "sun": "11:00-17:00"
  },
  "buttons": [
   {
    "label": "Book a workshop",
    "url": "https://example.com/"
   },
   {
    "label": "Shop online",
    "url": "https://instagram.com/"
   }
  ],
  "offer": null,
  "about": "Hand-poured candles and pour-your-own workshops.",
  "highlights": [
   "Pour-your-own workshops",
   "Local gift shop",
   "Private parties"
  ]
 },
 {
  "id": "paws-pantry",
  "joined": "2026-10-01",
  "name": "Paws Pantry",
  "category": "Pet Services",
  "area": "Henderson/Green Valley",
  "desc": "Pet food · Treats · Self-wash",
  "logo": "/img/samples/logos/paws-pantry.svg",
  "photo": "/img/samples/paws-pantry.jpg",
  "lat": 36.0122,
  "lng": -115.0968,
  "phone": "+17025550663",
  "website": "https://example.com/",
  "address": "Eastern Ave & Horizon Ridge Pkwy, Henderson",
  "hours": {
   "mon": "10:00-19:00",
   "tue": "10:00-19:00",
   "wed": "10:00-19:00",
   "thu": "10:00-19:00",
   "fri": "10:00-20:00",
   "sat": "10:00-20:00",
   "sun": "11:00-17:00"
  },
  "buttons": [
   {
    "label": "Book a wash",
    "url": "https://example.com/"
   },
   {
    "label": "Shop online",
    "url": "https://instagram.com/"
   }
  ],
  "offer": null,
  "about": "Natural pet food, treats, and a self-wash station.",
  "highlights": [
   "Self-wash station",
   "Raw and natural food",
   "Treat bar"
  ]
 },
 {
  "id": "highlands-nails",
  "joined": "2026-10-02",
  "name": "Highlands Nail Lounge",
  "category": "Personal Care",
  "area": "Southern Highlands",
  "desc": "Manicures · Pedicures · Gel",
  "logo": "/img/samples/logos/highlands-nails.svg",
  "photo": "",
  "lat": 35.9989,
  "lng": -115.2041,
  "phone": "+17025550129",
  "website": "https://example.com/",
  "address": "Southern Highlands Pkwy & Cactus Ave, Las Vegas",
  "hours": {
   "mon": "10:00-19:00",
   "tue": "10:00-19:00",
   "wed": "10:00-19:00",
   "thu": "10:00-19:00",
   "fri": "10:00-20:00",
   "sat": "10:00-20:00",
   "sun": "11:00-17:00"
  },
  "buttons": [
   {
    "label": "Book online",
    "url": "https://example.com/"
   },
   {
    "label": "Instagram",
    "url": "https://instagram.com/"
   }
  ],
  "offer": null,
  "about": "Calm nail lounge with gel, dip, and spa pedicures.",
  "highlights": [
   "Spa pedicure chairs",
   "Gel and dip",
   "Walk-ins welcome"
  ]
 },
 {
  "id": "valley-key",
  "joined": "2026-10-03",
  "name": "Valley Key & Lock",
  "category": "Services",
  "area": "Henderson/Green Valley",
  "desc": "Keys · Locks · Car keys",
  "logo": "/img/samples/logos/valley-key.svg",
  "photo": "",
  "lat": 36.0092,
  "lng": -115.1021,
  "phone": "+17025550652",
  "website": "https://example.com/",
  "address": "Green Valley Pkwy & Sunset Rd, Henderson",
  "hours": {
   "mon": "07:00-18:00",
   "tue": "07:00-18:00",
   "wed": "07:00-18:00",
   "thu": "07:00-18:00",
   "fri": "07:00-18:00",
   "sat": "08:00-16:00",
   "sun": null
  },
  "buttons": [
   {
    "label": "Get a quote",
    "url": "https://example.com/"
   },
   {
    "label": "Reviews",
    "url": "https://instagram.com/"
   }
  ],
  "offer": null,
  "about": "Key cutting, lock changes, and car key programming.",
  "highlights": [
   "Car key programming",
   "Mobile service",
   "Same-day rekeys"
  ]
 }
];
