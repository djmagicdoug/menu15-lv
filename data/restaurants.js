/* Menu15 Las Vegas restaurants. "photos" (optional, up to 5) feeds the full-screen photo viewer; "photo" is the hero image shown once a listing is open. "logo" (square, SVG or PNG) is shown on the outside, in lists and on the map. Optional "gallery" holds up to 10 ; "updated" is the menu date; "joined" drives the 30-day New tag. Demo data for now: 4 Menu15 demo restaurants plus 6 samples. */
window.MENU15_RESTAURANTS = [
 {
  "id": "local-kitchen",
  "name": "The Local Kitchen",
  "cuisine": "Italian",
  "area": "Southwest",
  "tier": "$$",
  "logo": "/img/samples/logos/local-kitchen.svg",
  "photo": "https://images.sixcrd.com/images/green-chile-enchiladas.jpg",
  "joined": "2026-12-15",
  "updated": "2026-12-18",
  "photos": ["https://images.sixcrd.com/images/green-chile-enchiladas.jpg", "https://images.sixcrd.com/images/bbq-pulled-pork.jpg", "/img/samples/slice-house-pizza.jpg", "https://images.sixcrd.com/images/blueberry-lemon-pound-cake.jpg", "/img/samples/taqueria-luna.jpg"],
  "phone": "+17025550101",
  "address": "Warm Springs Rd & Durango Dr, Las Vegas, NV 89113",
  "lat": 36.0562,
  "lng": -115.2781,
  "hours": {
   "mon": "11:00-22:00",
   "tue": "11:00-22:00",
   "wed": "11:00-22:00",
   "thu": "11:00-22:00",
   "fri": "11:00-01:00",
   "sat": "11:00-01:00",
   "sun": "11:00-22:00"
  },
  "happy": "Mon to Fri, 3 to 6 PM",
  "perk": {"title": "Free cannoli with any entrée", "details": "Monday to Wednesday.", "code": "LOCAL702"},
  "about": "A neighborhood kitchen serving handmade pasta, wood-fired favorites, and comforting classics. Join us for a casual dinner, takeout on busy nights, or a relaxed evening on our dog-friendly patio.",
  "website": "https://example.com/menu",
  "buttons": [
   {
    "label": "Order Online",
    "url": "https://www.doordash.com/"
   },
   {
    "label": "Reservations",
    "url": "https://www.opentable.com/"
   }
  ],
  "cross": "Warm Springs & Durango",
  "services": [
   "Dine-in",
   "Pickup",
   "Delivery",
   "Catering"
  ],
  "amenities": [
   "Patio seating",
   "Free parking",
   "Family-friendly",
   "Dog-friendly patio",
   "Live music"
  ],
  "reviews": "https://www.google.com/maps/",
  "menu": [
   {
    "title": "Antipasti",
    "items": [
     [
      "Bruschetta",
      11,
      "Toasted bread, tomatoes, basil, garlic",
      "Vegan"
     ],
     [
      "Burrata",
      16,
      "Burrata, heirloom tomatoes, basil oil",
      "Vegetarian"
     ],
     [
      "Calamari Fritti",
      17,
      "Fried calamari, lemon, marinara"
     ],
     [
      "Arancini",
      13,
      "Risotto balls, mozzarella, tomato sauce",
      "Vegetarian"
     ],
     [
      "Caesar Salad",
      12,
      "Romaine, Parmesan, anchovy dressing, croutons"
     ],
     [
      "Minestrone",
      10,
      "Vegetable broth, beans, pasta, seasonal vegetables",
      "Vegan"
     ]
    ]
   },
   {
    "title": "Pasta & Pizza",
    "items": [
     [
      "Spaghetti Bolognese",
      23,
      "Beef and pork ragù, tomato, Parmesan"
     ],
     [
      "Fettuccine Alfredo",
      21,
      "Egg pasta, cream, Parmesan",
      "Vegetarian"
     ],
     [
      "Penne Arrabbiata",
      20,
      "Tomato, garlic, red pepper flakes",
      "Vegan"
     ],
     [
      "Mushroom Ravioli",
      24,
      "Ricotta-filled pasta, mushrooms, sage butter",
      "Vegetarian"
     ],
     [
      "Margherita Pizza",
      19,
      "Tomato, mozzarella, basil",
      "Vegetarian"
     ],
     [
      "Sausage & Peppers Pizza",
      22,
      "Italian sausage, peppers, mozzarella"
     ]
    ]
   },
   {
    "title": "Entrées & Sweets",
    "items": [
     [
      "Chicken Piccata",
      26,
      "Chicken breast, lemon-caper butter, potatoes"
     ],
     [
      "Eggplant Parmesan",
      23,
      "Breaded eggplant, marinara, mozzarella",
      "Vegetarian"
     ],
     [
      "Salmon al Limone",
      29,
      "Salmon, lemon, roasted asparagus",
      "Gluten-Free"
     ],
     [
      "Tiramisu",
      11,
      "Espresso-soaked ladyfingers, mascarpone",
      "Vegetarian"
     ],
     [
      "Panna Cotta",
      10,
      "Vanilla cream, berry compote",
      "Vegetarian",
      "Gluten-Free"
     ],
     [
      "Cannoli",
      10,
      "Crisp pastry shells, sweet ricotta, chocolate",
      "Vegetarian"
     ]
    ]
   }
  ]
 },
 {
  "id": "saguaro-table",
  "name": "Saguaro Table",
  "cuisine": "Mexican",
  "area": "South Las Vegas",
  "tier": "$$",
  "logo": "/img/samples/logos/saguaro-table.svg",
  "photo": "https://images.sixcrd.com/images/chickpea-power-bowl.jpg",
  "joined": "2026-10-01",
  "updated": "2026-12-11",
  "photos": ["https://images.sixcrd.com/images/chickpea-power-bowl.jpg", "/img/samples/desert-bloom-juice-bar.jpg", "https://images.sixcrd.com/images/green-chile-enchiladas.jpg", "/img/samples/sunny-day-coffee.jpg"],
  "phone": "+17025550102",
  "address": "87 Japonica Ave, Las Vegas, NV 89183",
  "lat": 35.9797597,
  "lng": -115.1688127,
  "hours": {
   "mon": "11:00-22:00",
   "tue": "11:00-22:00",
   "wed": "11:00-22:00",
   "thu": "11:00-22:00",
   "fri": "11:00-22:00",
   "sat": "11:00-22:00",
   "sun": "11:00-22:00"
  },
  "happy": "Monday to Friday, 3 to 6 PM",
  "buttons": [
   {
    "label": "Order Online",
    "url": "https://www.doordash.com/"
   },
   {
    "label": "Reservations",
    "url": "https://www.opentable.com/"
   }
  ],
  "cross": "Las Vegas Blvd & Silverado Ranch Blvd",
  "services": [
   "Dine-in",
   "Pickup",
   "Delivery"
  ],
  "amenities": [
   "Outdoor seating",
   "Full bar",
   "Free parking",
   "Family-friendly"
  ],
  "menu": [
   {
    "title": "Starters",
    "items": [
     [
      "Chips & Salsa",
      8,
      "House salsa, tortilla chips"
     ],
     [
      "Street Corn",
      9,
      "Lime, cotija, chile"
     ]
    ]
   },
   {
    "title": "Tacos & Bowls",
    "items": [
     [
      "Chicken Tacos",
      14,
      "Grilled chicken, onion, cilantro"
     ],
     [
      "Carnitas Bowl",
      16,
      "Rice, beans, slow-cooked pork"
     ]
    ]
   },
   {
    "title": "Desserts",
    "items": [
     [
      "Churros",
      8,
      "Cinnamon sugar"
     ],
     [
      "Flan",
      9,
      "Caramel custard"
     ]
    ]
   }
  ]
 },
 {
  "id": "morning-table",
  "name": "Morning Table",
  "cuisine": "Cafe",
  "area": "West Henderson",
  "tier": "$",
  "logo": "/img/samples/logos/morning-table.svg",
  "photo": "https://images.sixcrd.com/images/protein-pancakes.jpg",
  "joined": "2026-09-15",
  "updated": "2026-12-02",
  "photos": ["https://images.sixcrd.com/images/protein-pancakes.jpg", "/img/samples/sunny-day-coffee.jpg", "/img/samples/golden-spoon-bakery.jpg", "https://images.sixcrd.com/images/blueberry-lemon-pound-cake.jpg", "/img/samples/desert-bloom-juice-bar.jpg"],
  "phone": "+17025550103",
  "address": "3610 Sunridge Hts Pkwy, Ste 100, Henderson, NV 89052",
  "lat": 35.9778355,
  "lng": -115.1486076,
  "hours": {
   "mon": "07:00-15:00",
   "tue": "07:00-15:00",
   "wed": "07:00-15:00",
   "thu": "07:00-15:00",
   "fri": "07:00-15:00",
   "sat": "07:00-15:00",
   "sun": "07:00-15:00"
  },
  "buttons": [
   {
    "label": "Order Ahead",
    "url": "https://www.doordash.com/"
   },
   {
    "label": "Instagram",
    "url": "https://www.instagram.com/"
   }
  ],
  "cross": "Sunridge Heights Pkwy & Eastern Ave",
  "services": [
   "Dine-in",
   "Pickup"
  ],
  "amenities": [
   "Free Wi-Fi",
   "Outdoor seating",
   "Free parking",
   "Wheelchair accessible"
  ],
  "menu": [
   {
    "title": "Breakfast",
    "items": [
     [
      "Avocado Toast",
      12,
      "Sourdough, avocado, lemon"
     ],
     [
      "Breakfast Sandwich",
      11,
      "Egg, cheddar, brioche"
     ]
    ]
   },
   {
    "title": "Lunch",
    "items": [
     [
      "Turkey Sandwich",
      14,
      "Turkey, greens, mustard"
     ],
     [
      "Garden Salad",
      12,
      "Seasonal greens, vinaigrette"
     ]
    ]
   },
   {
    "title": "Coffee & Sweets",
    "items": [
     [
      "Latte",
      5,
      "Espresso, steamed milk"
     ],
     [
      "Blueberry Muffin",
      4,
      "Baked in house"
     ]
    ]
   }
  ]
 },
 {
  "id": "juniper-grill",
  "name": "Juniper Grill",
  "cuisine": "American",
  "area": "Southern Highlands",
  "tier": "$$",
  "logo": "/img/samples/logos/juniper-grill.svg",
  "photo": "https://images.sixcrd.com/images/bbq-pulled-pork.jpg",
  "joined": "2026-09-01",
  "updated": "2026-11-20",
  "photos": ["https://images.sixcrd.com/images/bbq-pulled-pork.jpg", "https://images.sixcrd.com/images/chickpea-power-bowl.jpg", "/img/samples/taqueria-luna.jpg"],
  "phone": "+17025550104",
  "address": "10550 Southern Highlands Pkwy, Las Vegas, NV 89141",
  "lat": 35.9974346,
  "lng": -115.2056997,
  "hours": {
   "mon": "11:00-21:00",
   "tue": "11:00-21:00",
   "wed": "11:00-21:00",
   "thu": "11:00-21:00",
   "fri": "11:00-23:00",
   "sat": "11:00-23:00",
   "sun": "11:00-21:00"
  },
  "happy": "Daily, 3 to 5 PM",
  "buttons": [
   {
    "label": "Order Online",
    "url": "https://www.doordash.com/"
   },
   {
    "label": "Reservations",
    "url": "https://www.opentable.com/"
   }
  ],
  "cross": "Southern Highlands Pkwy & Cactus Ave",
  "services": [
   "Dine-in",
   "Pickup",
   "Delivery"
  ],
  "amenities": [
   "Patio seating",
   "Full bar",
   "Free parking",
   "TVs for sports"
  ],
  "menu": [
   {
    "title": "Starters",
    "items": [
     [
      "Crispy Chicken Wings",
      14,
      "Choice of buffalo or barbecue sauce"
     ],
     [
      "Loaded Fries",
      12,
      "Cheddar, bacon, green onions, ranch"
     ],
     [
      "Grilled Street Corn",
      9,
      "Butter, Parmesan, smoked paprika"
     ],
     [
      "House Salad",
      10,
      "Mixed greens, cucumber, tomatoes",
      "Vegetarian"
     ]
    ]
   },
   {
    "title": "Burgers & Sandwiches",
    "items": [
     [
      "Juniper Burger",
      17,
      "Beef patty, cheddar, lettuce, house sauce"
     ],
     [
      "Smokehouse Burger",
      19,
      "Bacon, smoked cheddar, barbecue sauce"
     ],
     [
      "Pulled Pork Sandwich",
      16,
      "Slow-cooked pork, coleslaw, brioche"
     ],
     [
      "Grilled Chicken Sandwich",
      16,
      "Chicken breast, avocado, garlic aioli"
     ]
    ]
   },
   {
    "title": "Entrées",
    "items": [
     [
      "Grilled Salmon",
      26,
      "Seasonal vegetables, roasted potatoes"
     ],
     [
      "New York Strip",
      32,
      "Garlic butter, mashed potatoes"
     ],
     [
      "Barbecue Ribs",
      28,
      "Slow-cooked ribs, fries, coleslaw"
     ],
     [
      "Roasted Vegetable Bowl",
      17,
      "Seasonal vegetables, rice, herb dressing",
      "Vegan"
     ]
    ]
   }
  ]
 },
 {
  "id": "golden-spoon",
  "name": "Golden Spoon Bakery",
  "cuisine": "Bakery",
  "area": "Green Valley",
  "tier": "$",
  "logo": "/img/samples/logos/golden-spoon.svg",
  "photo": "/img/samples/golden-spoon-bakery.jpg",
  "joined": "2026-10-12",
  "phone": "+17025550110",
  "address": "Eastern Ave & Horizon Ridge Pkwy, Henderson",
  "lat": 36.0105,
  "lng": -115.0995,
  "hours": {
   "mon": "07:00-15:00",
   "tue": "07:00-15:00",
   "wed": "07:00-15:00",
   "thu": "07:00-15:00",
   "fri": "07:00-15:00",
   "sat": "08:00-15:00",
   "sun": "08:00-14:00"
  },
  "happy": "",
  "perk": {"title": "Free cookie with any coffee", "details": "Before 10 AM.", "code": "GOLDEN702"},
  "about": "Layer cakes, tarts, and fresh pastries made every morning.",
  "website": "https://example.com/",
  "buttons": [
   {
    "label": "Order ahead",
    "url": "https://example.com/order"
   }
  ]
 },
 {
  "id": "sunny-day",
  "name": "Sunny Day Coffee Co.",
  "cuisine": "Coffee",
  "area": "Southwest",
  "tier": "$",
  "logo": "/img/samples/logos/sunny-day.svg",
  "photo": "/img/samples/sunny-day-coffee.jpg",
  "joined": "2026-10-20",
  "phone": "+17025550101",
  "address": "Rainbow Blvd & Warm Springs Rd, Las Vegas",
  "lat": 36.0566,
  "lng": -115.243,
  "hours": {
   "mon": "07:00-15:00",
   "tue": "07:00-15:00",
   "wed": "07:00-15:00",
   "thu": "07:00-15:00",
   "fri": "07:00-15:00",
   "sat": "08:00-15:00",
   "sun": "08:00-14:00"
  },
  "happy": "",
  "perk": {"title": "Second latte half off", "details": "Weekday mornings.", "code": "SUNNY702"},
  "about": "Espresso drinks, drip coffee, and pastries in a sunny corner shop.",
  "website": "https://example.com/",
  "buttons": [
   {
    "label": "Menu",
    "url": "https://example.com/menu"
   }
  ]
 },
 {
  "id": "slice-house",
  "name": "Slice House Pizza",
  "cuisine": "Pizza",
  "area": "Southwest",
  "tier": "$",
  "logo": "/img/samples/logos/slice-house.svg",
  "photo": "/img/samples/slice-house-pizza.jpg",
  "joined": "2026-11-02",
  "phone": "+17025550144",
  "address": "Durango Dr & Sunset Rd, Las Vegas",
  "lat": 36.0715,
  "lng": -115.2795,
  "hours": {
   "mon": "11:00-22:00",
   "tue": "11:00-22:00",
   "wed": "11:00-22:00",
   "thu": "11:00-22:00",
   "fri": "11:00-23:00",
   "sat": "11:00-23:00",
   "sun": "11:00-21:00"
  },
  "happy": "Every day, 3 to 5 PM",
  "perk": {"title": "Free garlic knots with any large pizza", "code": "SLICE702"},
  "about": "New York style pies by the slice or whole.",
  "website": "https://example.com/",
  "buttons": [
   {
    "label": "Order online",
    "url": "https://example.com/order"
   }
  ]
 },
 {
  "id": "taqueria-luna",
  "name": "Taqueria Luna",
  "cuisine": "Mexican",
  "area": "Downtown",
  "tier": "$",
  "logo": "/img/samples/logos/taqueria-luna.svg",
  "photo": "/img/samples/taqueria-luna.jpg",
  "joined": "2026-12-08",
  "phone": "+17025550172",
  "address": "Fremont St & 8th St, Las Vegas",
  "lat": 36.1665,
  "lng": -115.1385,
  "hours": {
   "mon": "11:00-22:00",
   "tue": "11:00-22:00",
   "wed": "11:00-22:00",
   "thu": "11:00-22:00",
   "fri": "11:00-23:00",
   "sat": "11:00-23:00",
   "sun": "11:00-21:00"
  },
  "happy": "Monday to Friday, 4 to 6 PM",
  "perk": {"title": "Chips and salsa on the house with two tacos", "code": "LUNA702", "limited": true, "ends": "2027-01-31"},
  "about": "Street tacos, aguas frescas, and late-night bites downtown.",
  "website": "https://example.com/",
  "buttons": [
   {
    "label": "Menu",
    "url": "https://example.com/menu"
   }
  ]
 },
 {
  "id": "desert-bloom",
  "name": "Desert Bloom Juice Bar",
  "cuisine": "Juice and Bowls",
  "area": "Arts District",
  "tier": "$$",
  "logo": "/img/samples/logos/desert-bloom.svg",
  "photo": "/img/samples/desert-bloom-juice-bar.jpg",
  "joined": "2026-11-10",
  "phone": "+17025550188",
  "address": "Main St & California Ave, Las Vegas",
  "lat": 36.159,
  "lng": -115.153,
  "hours": {
   "mon": "07:00-15:00",
   "tue": "07:00-15:00",
   "wed": "07:00-15:00",
   "thu": "07:00-15:00",
   "fri": "07:00-15:00",
   "sat": "08:00-15:00",
   "sun": "08:00-14:00"
  },
  "happy": "",
  "perk": {"title": "Free wellness shot with any bowl", "code": "DESERT702"},
  "about": "Cold-pressed juices, smoothie bowls, and light lunches.",
  "website": "https://example.com/",
  "buttons": [
   {
    "label": "Order ahead",
    "url": "https://example.com/order"
   }
  ]
 },
 {
  "id": "dragon-noodle",
  "name": "Dragon Noodle House",
  "cuisine": "Chinese",
  "area": "Chinatown",
  "tier": "$$",
  "logo": "/img/samples/logos/dragon-noodle.svg",
  "photo": "",
  "joined": "2026-11-18",
  "phone": "+17025550199",
  "address": "Spring Mountain Rd & Jones Blvd, Las Vegas",
  "lat": 36.126,
  "lng": -115.224,
  "hours": {
   "mon": "11:00-22:00",
   "tue": "11:00-22:00",
   "wed": "11:00-22:00",
   "thu": "11:00-22:00",
   "fri": "11:00-23:00",
   "sat": "11:00-23:00",
   "sun": "11:00-21:00"
  },
  "happy": "Sunday to Thursday, 9 to 11 PM",
  "perk": {"title": "Free dumplings with two entrees", "code": "DRAGON702"},
  "about": "Hand-pulled noodles and soup dumplings, open late.",
  "website": "https://example.com/",
  "buttons": [
   {
    "label": "Order online",
    "url": "https://example.com/order"
   }
  ]
 }
];
