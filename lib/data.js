export const PHONE = '6282138770554', TEL = '+62 821 3877 0554';
export const MAIL = { Stay: 'reservation-seminyak@kanvazhotelbali.com', Table: 'reservation-seminyak@kanvazhotelbali.com', Spa: 'info-seminyak@kanvazhotelbali.com', Event: 'Sc-seminyak@kanvazhotelbali.com' };
export const MAP = 'https://maps.app.goo.gl/UMqyM2VRvKSjPZF5A';
export const rp = (k) => 'Rp ' + (k * 1000).toLocaleString('en-US');
export const NAV = [['resort', 'Resort'], ['rooms', 'Rooms'], ['eat', 'Eat'], ['wellness', 'Wellness'], ['week', 'The week']];
export const HERO = [
  { id: 'hero-cinema', alt: 'Rows of yellow striped deckchairs facing the rooftop cinema screen at sunset' },
  { id: 'hero-facade', alt: 'White stone entrance of Kanvaz Resort with sea-glass green doors' },
  { id: 'hero-night', alt: 'The long lagoon pool lit blue at night between the room wings' },
  { id: 'hero-roof', alt: 'Wooden walkway and palms on the rooftop' },
];
export const HOME = [
  { id: 'garden', img: 'home-garden', alt: 'The 110-metre lagoon pool running between palm gardens' },
  { id: 'terrace', img: 'home-terrace', alt: 'Sea-glass green terrace with marble tables and palms' },
  { id: 'dining room', img: 'home-dining', alt: 'The Terrace dining room under white beams' },
  { id: 'living room', img: 'home-living', alt: 'Tall living room with armchairs beside green doors' },
];
export const SERVICES = [['Airport transfer', 'Pick-up and drop-off.'], ['Scooter rental', 'For getting around on your own.'], ['Car with a driver', 'For days out across the island.'], ['Laundry', 'Done by the hotel.'], ['Trip planning', 'The team can plan your route and book transport for you.']];
const base = ['Shower', 'Hairdryer', 'Toiletries', 'Air conditioning', 'Safe', 'Wardrobe', 'Flat-screen TV', 'Desk', 'Wi-Fi', 'Baby cot on request'];
const std = [...base, 'Waffle bathrobe', 'Mini bar'], big = [...base, 'Bathtub', 'Bathrobe', 'Dining area', 'Sofa'];
export const ROOMS = [
  { id: 'premiere-sunshine', name: 'Premiere Sunshine', size: 34, floor: '3rd floor', bed: 'King or twin beds', text: 'On the third floor, with a furnished private balcony. Expect plenty of sunshine in the morning and cool light in the afternoon.', has: std },
  { id: 'premiere-balcony', name: 'Premiere Balcony', size: 34, floor: '2nd floor', bed: 'King or twin beds', text: 'A quiet room with large windows that let in soft sunlight, and a balcony made for sipping your morning Bali coffee.', has: std },
  { id: 'lagoon-pool', name: 'Lagoon Pool', size: 34, floor: '1st floor', bed: 'King or twin beds', text: 'Step from your own private terrace straight into the lagoon pool. A good choice if you plan to swim before breakfast.', has: std },
  { id: 'suite', name: 'Suite', size: 75, floor: '2nd floor', bed: 'King bed', text: 'A spacious living area and a balcony that looks over the lagoon pool, with a bathtub, a sofa and a dining area.', has: [...big, 'Mini bar'] },
  { id: 'lagoon-suite', name: 'Lagoon Suite', size: 75, floor: '1st floor', bed: 'King bed', text: 'The spacious way to stay on the lagoon level: a living area with a sofa, a dining area and a bathtub of your own.', has: [...big, 'Mini refrigerator'] },
];
export const EAT = [
  { id: 'terrace', name: 'The Terrace', text: 'Breakfast by the pool, satay for lunch, a burger after midnight: The Terrace never closes. Chef Gunawan learned from his parents’ warung, cooked on cruise ships and at Merah Putih, and now pairs Indonesian flavours with western classics.', facts: [['Open', '24 hours'], ['Breakfast', '7:00 to 10:30 am']], imgs: ['eat-room', 'eat-chef', 'eat-sate', 'eat-nasi'], alts: ['The Terrace restaurant with dark blue walls', 'Chefs plating a dish at The Terrace', 'Chicken satay on lemongrass sticks', 'Nasi goreng with egg and prawn crackers'], tabs: ['The room', 'The chef', 'Satay', 'Nasi goreng'] },
  { id: 'sky', name: 'Sky Reflection', text: 'Sunbeds and cocktails by day, the Seminyak skyline at sunset and the cinema at the weekend. Guests from outside the resort are welcome too, and the team can prepare a romantic table when you have something to celebrate.', facts: [['Open', '7 am to 10 pm'], ['Happy hour', '5 to 8 pm']], imgs: ['sky-sunset', 'sky-pool', 'sky-garden', 'sky-beds'], alts: ['Guests on the rooftop at sunset', 'Daybeds over the rooftop water', 'Rooftop garden seating with palms', 'Yellow sunbeds under white umbrellas'], tabs: ['Sunset', 'Daybeds', 'Garden', 'Sunbeds'] },
];
export const MENU = {
  Breakfast: [['Kanvaz breakfast', 'Eggs, sausage, baked beans, bacon or ham, mushroom, tomato', 115], ['Poached eggs and crushed avocado', 'Feta, toasted sourdough, roasted tomato', 100], ['Nasi goreng kampung', 'Home-style fried rice, sambal, egg, prawn crackers', 90], ['Bubur ayam', 'Rice porridge with poached chicken and fried shallots', 85], ['Dragon fruit smoothie bowl', 'Granola, banana, berries, chia', 95]],
  Indonesian: [['Nasi goreng komplit', 'Fried rice, egg, chicken skewers, grilled soy chicken', 155], ['Sate campur', 'Mixed Balinese satay, sambal matah', 105], ['Sate ayam bakar', 'Chicken satay, peanut sauce', 105], ['Tongseng kambing', 'Javanese spiced lamb curry', 160], ['Soto ayam', 'Chicken soup, vermicelli, boiled egg', 95]],
  Western: [['Classic beef burger', 'Cheese, egg, grilled sesame bun, fries', 175], ['Pan seared salmon fillet', 'Charred leeks and shaved radishes', 180], ['Fish and chips', 'Dill pickle, tartar sauce, lemon', 170], ['Pork ribs', 'Baby back ribs, young mango salad', 195], ['Risotto with mushrooms', 'Charred zucchini, pine nuts, truffle oil', 170]],
};
export const DRINKS = ['Red or white sangria', 'Pina Entera', 'Bali Harmony', 'Aperitivo', 'Aperol spritz', 'Classic margarita', 'Classic martini', 'Lychee martini', 'Daiquiri'];
export const SPA = [
  { name: 'Massage', img: 'spa-massage', alt: 'Hot stone massage by candlelight', line: 'Balinese, Swedish, Lomi Lomi and more', rows: [['Back and neck, 30 min', 350], ['Balinese, 60 min', 500], ['Balinese, 90 min', 600], ['Hot stone, 80 min', 600]] },
  { name: 'Signature rituals', img: 'spa-ritual', alt: 'Spa oils and aloe on blue batik cloth', line: 'Two hours built around an element', rows: [['Water: Lomi Lomi, scrub, bath', 800], ['Earth: hot stone, foot massage', 850], ['Fire: Thai herbal, scrub', 850]] },
  { name: 'For two', img: 'spa-couple', alt: 'Flower bath surrounded by candles', line: 'Massages for couples, side by side', rows: [['Balinese, 60 min', 950], ['Balinese, 90 min', 1100], ['Hot stone, 80 min', 1100], ['Thai herbal, 80 min', 1100]] },
  { name: 'Face and hair', img: 'spa-beauty', alt: 'Beauty institute chairs beside tall windows', line: 'A quick refresh after a day in the sun', rows: [['Traditional facial', 400], ['Make up', 400], ['Hair cut', 250], ['Beard shave', 200]] },
];
export const SPAMENU = {
  'Body massage': [['Back and neck', '30 / 60 min', '350 / 450'], ['Balinese', '60 / 90 min', '500 / 600'], ['Aromatherapy', '60 / 90 min', '500 / 600'], ['Swedish', '60 / 90 min', '500 / 600'], ['Lomi Lomi', '60 / 90 min', '500 / 600'], ['Four hands Lomi Lomi', '60 min', '750'], ['Hot stone', '80 min', '600'], ['Thai herbal', '80 min', '600'], ['Foot reflexology', '30 / 60 / 90 min', '350 / 450 / 550']],
  'For two': [['Balinese', '60 / 90 min', '950 / 1,100'], ['Aromatherapy', '60 / 90 min', '950 / 1,100'], ['Swedish', '60 / 90 min', '950 / 1,100'], ['Lomi Lomi', '60 / 90 min', '950 / 1,100'], ['Hot stone', '80 min', '1,100'], ['Thai herbal', '80 min', '1,100']],
  'Rituals and body': [['Water: Lomi Lomi, scrub, warm bath', '120 min', '800'], ['Earth: hot stone, foot reflexology', '120 min', '850'], ['Fire: Thai herbal, scrub', '120 min', '850'], ['Body scrub', '60 min', '400'], ['After sun wrap', '60 min', '400'], ['Papaya wrap', '60 min', '400']],
  'Hair and face': [['Beard shave', '', '200'], ['Hair wash', '', '200'], ['Hair wash and blow dry', '', '350'], ['Hair cut', '', '250'], ['Men cut and styling', '', '300'], ['Kid cut and styling', '', '300'], ['Ladies cut and blow dry', '', '450'], ['Hair cream', '', '350'], ['Hair do', '', '400'], ['Braiding, 2 to 5 braids', '', '200'], ['Braiding, many braids', '', '600'], ['Eyebrow trim', '', '200'], ['Make up', '', '400'], ['Traditional facial', '', '400']],
};
export const WEEK = [
  { d: 'Mon', day: 'Monday', name: 'Pilates', time: '10:30 to 11:30 am', where: 'Yoga room', img: 'week-pilates', text: 'An instructor guides you through exercises that improve posture and reduce stress.' },
  { d: 'Tue', day: 'Tuesday', name: 'Jamu workshop', time: '5:30 to 6:30 pm', where: 'The Terrace', img: 'week-jamu', text: 'Uncover the secrets of jamu, Indonesia’s traditional herbal medicine.' },
  { d: 'Wed', day: 'Wednesday', name: 'Tie dye', time: '3:00 to 4:00 pm', where: 'Atelier room', img: 'week-dye', text: 'Design and dye your own cloth in the bright studio upstairs.' },
  { d: 'Thu', day: 'Thursday', name: 'Canang sari class', time: '3:00 to 4:00 pm', where: 'With Balinese costume', img: 'week-canang', text: 'Make a canang sari offering, then have your photo taken in Balinese dress.' },
  { d: 'Fri', day: 'Friday', name: 'Rooftop cinema', time: '7:00 pm, free entry', where: 'Sky Reflection', img: 'week-cinema', text: 'Come for the sunset, stay for the movie, with popcorn and sweets.' },
  { d: 'Sat', day: 'Saturday', name: 'Rooftop cinema', time: '7:00 pm, free entry', where: 'Sky Reflection', img: 'hero-cinema', text: 'Comedy, adventure or romance: there is a film for every taste.' },
  { d: 'Sun', day: 'Sunday', name: 'Rooftop cinema', time: '7:00 pm, free entry', where: 'Sky Reflection', img: 'sky-sunset', text: 'One more film under the stars to close the weekend.' },
];
export const TOPICS = { Stay: ['room-lagoon-suite', 'Lagoon Suite bedroom'], Table: ['plan-table', 'Table set for dinner at The Terrace'], Spa: ['spa-couple', 'Flower bath surrounded by candles'], Event: ['plan-event', 'Long table set for a rooftop celebration'] };
export const SPACES = [
  { name: 'Loft 2', size: '66 m²', max: 25, set: { Boardroom: 12, Classroom: 8, Theatre: 25, 'Standing party': 65 } },
  { name: 'Rooftop', size: '700 m²', max: 60, set: { Theatre: 35, 'Standing party': 60, 'Long table': 30, 'Round tables': 28 } },
  { name: 'Atelier', size: '312 m²', max: 150, set: { 'U-shape': 60, Boardroom: 40, Classroom: 80, Theatre: 120, 'Standing party': 150 } },
];
