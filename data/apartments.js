/* Apartment complexes that share Menu15 with their residents. This is the only file to edit to add, change or remove one.
   Copy a block, change the details, and give it its own id (small letters and dashes).

   sample     true shows the "Sample" tag, and Call doesn't go anywhere. Leave it out for a real complex.
   desc       One short line, shown under the name.
   photo      The big picture, about 960 by 720. The outside of the building works best.
   gallery    Optional: up to 10 photos, such as the pool, the gym or a living room. Start with the big picture.
   lat, lng   Where Directions goes. In Google Maps, right-click the building to copy them.
   amenities  About six short ones.
   about      Two or three sentences.
   buttons    Optional: up to two, each with a label and a url, such as the complex's website. */
window.MENU15_APARTMENTS = [
  {
    id: "copper-wren",
    sample: true,
    name: "Copper Wren Apartments",
    area: "Southwest",
    desc: "Roomy brick buildings with a balcony for every home",
    photo: "img/apartments/copper-wren.jpg",
    gallery: ["img/apartments/copper-wren.jpg", "img/apartments/copper-wren-living-room.jpg", "img/apartments/copper-wren-gym.jpg"],
    address: "Durango Dr & Sunset Rd, Las Vegas, NV 89113",
    lat: 36.0715,
    lng: -115.2795,
    phone: "+17025550123",
    amenities: ["24-hour gym", "Swimming pool", "Private balconies", "Covered parking", "Dog park", "Package lockers"],
    buttons: [{ label: "Visit Website", url: "https://example.com/copper-wren" }, { label: "View Units", url: "https://example.com/copper-wren/available" }],
    about: "One, two and three bedroom homes in the Southwest, close to groceries, coffee and the 215. Balconies look out over the lawn, and the gym never closes."
  },
  {
    id: "larkspur-court",
    sample: true,
    name: "Larkspur Court",
    area: "Henderson/Green Valley",
    desc: "Garden apartments around a long, shady pool",
    photo: "img/apartments/larkspur-court.jpg",
    gallery: ["img/apartments/larkspur-court.jpg", "img/apartments/larkspur-court-pool.jpg", "img/apartments/larkspur-court-living-room.jpg"],
    address: "Eastern Ave & Horizon Ridge Pkwy, Henderson, NV 89052",
    lat: 36.0105,
    lng: -115.0995,
    phone: "+17025550123",
    amenities: ["Olympic-size pool", "Garden walking paths", "Gym", "Clubhouse", "Grill and picnic area", "Gated entry"],
    buttons: [{ label: "Visit Website", url: "https://example.com/larkspur-court" }, { label: "View Units", url: "https://example.com/larkspur-court/available" }],
    about: "A quiet, green complex in Henderson. The buildings wrap around the pool and gardens, and the clubhouse is open to every resident."
  },
  {
    id: "marigold-flats",
    sample: true,
    name: "Marigold Flats",
    area: "Southern Highlands",
    desc: "Bright, modern apartments made for working from home",
    photo: "img/apartments/marigold-flats.jpg",
    gallery: ["img/apartments/marigold-flats.jpg", "img/apartments/marigold-flats-living-room.jpg", "img/apartments/marigold-flats-kitchen.jpg"],
    address: "Southern Highlands Pkwy & Cactus Ave, Las Vegas, NV 89141",
    lat: 35.9989,
    lng: -115.2041,
    phone: "+17025550123",
    amenities: ["Shared work space", "Fast Wi-Fi", "Swimming pool", "Yoga studio", "Electric car charging", "Pets welcome"],
    buttons: [{ label: "Visit Website", url: "https://example.com/marigold-flats" }, { label: "View Units", url: "https://example.com/marigold-flats/available" }],
    about: "Studios and one bedroom homes with full kitchens and big windows. Residents share a work space, a small yoga studio and a pool deck."
  },
  {
    id: "paper-lantern-lofts",
    sample: true,
    name: "Paper Lantern Lofts",
    area: "Downtown/Arts District",
    desc: "City lofts a short walk from galleries and dinner",
    photo: "img/apartments/paper-lantern-lofts.jpg",
    gallery: ["img/apartments/paper-lantern-lofts.jpg", "img/apartments/paper-lantern-lofts-living-room.jpg", "img/apartments/paper-lantern-lofts-dining-room.jpg"],
    address: "Main St & California Ave, Las Vegas, NV 89104",
    lat: 36.159,
    lng: -115.153,
    phone: "+17025550123",
    amenities: ["Rooftop deck", "Gym", "Bike storage", "Garage parking", "Laundry in every home", "Elevator"],
    buttons: [{ label: "Visit Website", url: "https://example.com/paper-lantern-lofts" }, { label: "View Units", url: "https://example.com/paper-lantern-lofts/available" }],
    about: "High ceilings, big windows and exposed brick in the Arts District. Leave the car in the garage and walk to coffee, art and live music."
  }
];
