import heroImage from '@/assets/hero-wellness.jpg';
import retreatYoga from '@/assets/retreat-yoga.jpg';
import retreatLuxury from '@/assets/retreat-luxury.jpg';
import retreatMindfulness from '@/assets/retreat-mindfulness.jpg';
import retreatSpa from '@/assets/retreat-spa.jpg';
import retreatMountain from '@/assets/retreat-mountain.jpg';
import retreatThermal from '@/assets/retreat-thermal.jpg';
import retreatAyurveda from '@/assets/retreat-ayurveda.jpg';
import retreatDetox from '@/assets/retreat-detox.jpg';
import retreatWomens from '@/assets/retreat-womens.jpg';
import retreatDiningHall from '@/assets/retreat-dining-hall.jpg';
import testimonialSarah from '@/assets/testimonial-sarah.jpg';
import testimonialMichael from '@/assets/testimonial-michael.jpg';
import testimonialEmma from '@/assets/testimonial-emma.jpg';

// Sample retreats. Each one has its own page at /retreat/<id>.

export interface RetreatDate { start: string; end: string; placesLeft: number }
export interface RetreatRoom { name: string; detail: string; price: number; placesLeft: number }
export interface RetreatPerson { name: string; role: string; photo: string; bio: string; credentials: string[] }
export interface RetreatReview { author: string; rating: number; date: string; text: string }

export interface RetreatDetails {
  id: number;
  title: string;
  tagline: string;
  category: string;
  level: string;
  languages: string[];
  place: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  gettingThere: string[];
  nights: number;
  groupSize: number;
  verified: boolean;
  instantBooking: boolean;
  deposit: number;
  rating: number;
  images: string[];
  overview: string[];
  highlights: string[];
  host: { name: string; since: number; about: string; replyTime: string };
  team: RetreatPerson[];
  schedule: { title: string; sessions: [string, string][] }[];
  dates: RetreatDate[];
  rooms: RetreatRoom[];
  meals: { style: string; served: string[]; diets: string[]; note: string };
  included: string[];
  notIncluded: string[];
  addOns: { name: string; price: number }[];
  reviews: RetreatReview[];
  cancellation: string[];
  faqs: [string, string][];
}

const inDays = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const dates = (nights: number, ...starts: [number, number][]): RetreatDate[] =>
  starts.map(([offset, placesLeft]) => ({ start: inDays(offset), end: inDays(offset + nights), placesLeft }));

const maya: RetreatPerson = { name: 'Dr. Maya Chen', role: 'Lead teacher', photo: testimonialEmma, bio: 'Has led small-group retreats for over twenty years, with a focus on rest and recovery.', credentials: ['RYT-500', 'Ayurvedic practitioner'] };
const sarah: RetreatPerson = { name: 'Sarah Williams', role: 'Yoga teacher', photo: testimonialSarah, bio: 'Teaches slow, steady classes that suit beginners as well as regular practitioners.', credentials: ['E-RYT 500', 'Yin yoga'] };
const michael: RetreatPerson = { name: 'Michael Torres', role: 'Meditation and sound', photo: testimonialMichael, bio: 'Leads the evening sittings and sound sessions.', credentials: ['Meditation teacher', 'Sound practitioner'] };

const arrivalDay: [string, string][] = [['14:00', 'Check-in'], ['16:00', 'Welcome and tour'], ['17:30', 'Gentle evening class'], ['19:00', 'Dinner']];
const fullDay: [string, string][] = [['07:00', 'Morning meditation'], ['08:00', 'Yoga class'], ['09:30', 'Breakfast'], ['11:00', 'Workshop or free time'], ['13:00', 'Lunch'], ['16:30', 'Afternoon session'], ['19:00', 'Dinner']];
const leavingDay: [string, string][] = [['07:30', 'Closing class'], ['09:00', 'Breakfast'], ['10:30', 'Closing circle'], ['11:00', 'Check-out']];
const schedule = [
  { title: 'Arrival day', sessions: arrivalDay },
  { title: 'A full day', sessions: fullDay },
  { title: 'Leaving day', sessions: leavingDay },
];

const cancellation = [
  'Free cancellation up to 30 days before the start date.',
  'Between 30 and 15 days before: half of what you paid is refunded.',
  'Within 14 days of the start date: no refund, but you can move to another date once for free.',
];

const baseFaqs: [string, string][] = [
  ['Do I need experience?', 'No. Classes are taught with options for beginners and for people who practise regularly.'],
  ['What should I bring?', 'Comfortable clothes, walking shoes, a refillable water bottle and any medication you need. Mats and props are provided.'],
  ['Can I come on my own?', 'Yes. Around half of the guests come alone, and shared rooms are matched by gender unless you book together.'],
  ['Is there Wi-Fi?', 'Yes, in the main building. Bedrooms and practice spaces are kept phone-free.'],
];

const reviews = (...items: [string, number, string, string][]): RetreatReview[] =>
  items.map(([author, rating, date, text]) => ({ author, rating, date, text }));

export const retreatDetails: RetreatDetails[] = [
  {
    id: 1,
    title: 'Three-Day Rest and Reset Yoga Retreat',
    tagline: 'A long weekend of gentle yoga, breathwork and good sleep in the Ozark hills.',
    category: 'Yoga Retreats', level: 'All levels', languages: ['English'],
    place: 'Hardy', region: 'Arkansas', country: 'United States', lat: 36.3159, lon: -91.4826,
    gettingThere: ['Nearest airport: Little Rock (LIT), about 2 hours 30 minutes by car.', 'A shared shuttle from the airport can be added when you book.', 'Free parking on site.'],
    nights: 2, groupSize: 14, verified: true, instantBooking: true, deposit: 150, rating: 4.9,
    images: [heroImage, retreatYoga, retreatMindfulness, retreatSpa, retreatDiningHall],
    overview: [
      'This is a short, quiet retreat for people who are tired. The days are built around two unhurried yoga classes, a breathwork session and plenty of time outdoors.',
      'The group is kept to fourteen so the teachers can get to know everyone. You are free to skip any session and rest instead.',
    ],
    highlights: ['Two yoga classes a day', 'Breathwork and guided rest', 'Forest walks', 'Sauna and pool', 'Group of 14 at most'],
    host: { name: 'Serenity Hills Retreat Center', since: 2016, about: 'A family-run centre on forty acres of woodland beside the Spring River.', replyTime: 'Usually replies within a day' },
    team: [maya, sarah, michael], schedule,
    dates: dates(2, [18, 6], [46, 11], [74, 14]),
    rooms: [
      { name: 'Shared twin room', detail: 'Two single beds, shared bathroom', price: 498, placesLeft: 6 },
      { name: 'Private room', detail: 'Queen bed, own bathroom', price: 638, placesLeft: 4 },
      { name: 'Garden cabin', detail: 'King bed, own bathroom, porch', price: 790, placesLeft: 2 },
    ],
    meals: { style: 'Vegetarian', served: ['Breakfast', 'Lunch', 'Dinner'], diets: ['Vegan', 'Gluten-free', 'Dairy-free'], note: 'Tell us about allergies when you book and the kitchen will plan for them.' },
    included: ['2 nights in the room you choose', 'All meals, tea and fruit', 'All classes and sessions', 'Use of the sauna and pool', 'Yoga mats and props'],
    notIncluded: ['Travel to the retreat', 'Airport shuttle (optional extra)', 'Massage and private sessions', 'Travel insurance'],
    addOns: [{ name: 'Airport shuttle, each way', price: 45 }, { name: '60-minute massage', price: 95 }, { name: 'Extra night before or after', price: 120 }],
    reviews: reviews(['Emma J.', 5, 'October 2026', 'Exactly the rest I needed. Nobody minded when I slept through a morning class.'], ['David K.', 5, 'September 2026', 'Small group, kind teachers, very good food.'], ['Lisa M.', 4, 'August 2026', 'Lovely place. The shared bathroom was a short walk from our room, which is worth knowing.']),
    cancellation, faqs: [...baseFaqs, ['Is the airport shuttle included?', 'No, it is an optional extra. Add it when you book, at least 48 hours before you arrive.']],
  },
  {
    id: 2,
    title: 'Seven Days of Yoga and Rice-Field Walks in Ubud',
    tagline: 'Two classes a day, Balinese food and free afternoons in the hills above Ubud.',
    category: 'Yoga Retreats', level: 'All levels', languages: ['English', 'Indonesian'],
    place: 'Ubud', region: 'Bali', country: 'Indonesia', lat: -8.5069, lon: 115.2625,
    gettingThere: ['Nearest airport: Denpasar (DPS), about 1 hour 30 minutes by car.', 'Airport pickup is included on the start date.', 'Ubud town centre is 10 minutes away by the free shuttle.'],
    nights: 6, groupSize: 16, verified: true, instantBooking: true, deposit: 300, rating: 4.8,
    images: [retreatYoga, retreatLuxury, heroImage, retreatSpa, retreatDiningHall],
    overview: [
      'A week in a small retreat centre surrounded by rice fields. Mornings start with a stronger class and afternoons end with a slow one, with the middle of the day left free.',
      'Two outings are part of the week: a sunrise walk along the Campuhan ridge and a visit to a water temple.',
    ],
    highlights: ['Open-air yoga hall', 'Airport pickup included', 'Two guided outings', 'One Balinese massage', 'Pool'],
    host: { name: 'Ananda Wellness', since: 2014, about: 'A retreat centre run by a Balinese family and a small team of visiting teachers.', replyTime: 'Usually replies within a few hours' },
    team: [sarah, michael], schedule,
    dates: dates(6, [29, 4], [57, 9], [92, 16]),
    rooms: [
      { name: 'Twin room', detail: 'Two single beds, own bathroom', price: 1225, placesLeft: 5 },
      { name: 'Private room', detail: 'Queen bed, own bathroom, garden view', price: 1490, placesLeft: 3 },
      { name: 'Rice-field villa', detail: 'King bed, outdoor bath, terrace', price: 1950, placesLeft: 1 },
    ],
    meals: { style: 'Vegetarian Balinese', served: ['Breakfast', 'Lunch', 'Dinner'], diets: ['Vegan', 'Gluten-free'], note: 'Fish can be added at dinner on request.' },
    included: ['6 nights in the room you choose', 'Three meals a day', 'Two yoga classes daily', 'Airport pickup from Denpasar', 'One massage', 'Two guided outings'],
    notIncluded: ['Flights', 'Visa on arrival', 'Airport drop-off (optional extra)', 'Travel insurance'],
    addOns: [{ name: 'Airport drop-off', price: 35 }, { name: 'Extra massage', price: 30 }, { name: 'Cooking class', price: 40 }],
    reviews: reviews(['Priya N.', 5, 'November 2026', 'The yoga hall looks straight over the fields. The team could not have been kinder.'], ['Tom R.', 5, 'October 2026', 'Well organised from pickup to drop-off.'], ['Hannah M.', 4, 'September 2026', 'Great week. Bring mosquito repellent for the evenings.']),
    cancellation, faqs: baseFaqs,
  },
  {
    id: 3,
    title: 'Five-Day Silent Meditation Retreat in the Alps',
    tagline: 'Guided sittings, walking practice and silence in a mountain lodge.',
    category: 'Meditation & Mindfulness', level: 'Some experience helps', languages: ['English', 'German'],
    place: 'Grindelwald', region: 'Bernese Oberland', country: 'Switzerland', lat: 46.6242, lon: 8.0414,
    gettingThere: ['Nearest airports: Zurich (ZRH) and Geneva (GVA), about 2 hours 30 minutes by train.', 'Grindelwald station is a 10-minute walk from the lodge. We can collect your bags.', 'Parking is limited; coming by train is easier.'],
    nights: 4, groupSize: 20, verified: true, instantBooking: false, deposit: 250, rating: 4.9,
    images: [retreatMountain, retreatMindfulness, heroImage, retreatDiningHall, retreatThermal],
    overview: [
      'Four nights of silence with a clear daily rhythm: sitting, walking, eating and resting. Teachers give short talks each evening and offer one-to-one meetings.',
      'Silence starts after the first dinner and ends at breakfast on the last day. Phones are handed in on arrival and returned when you leave.',
    ],
    highlights: ['Silence from the first evening', 'Daily one-to-one meetings', 'Mountain walking practice', 'Single rooms available'],
    host: { name: 'Alpine Stillness', since: 2011, about: 'A meditation lodge at 1,050 metres with views of the Eiger.', replyTime: 'Usually replies within two days' },
    team: [michael, maya], schedule,
    dates: dates(4, [35, 8], [70, 20]),
    rooms: [
      { name: 'Shared room', detail: 'Up to three guests, shared bathroom', price: 890, placesLeft: 6 },
      { name: 'Single room', detail: 'Single bed, shared bathroom', price: 1120, placesLeft: 5 },
      { name: 'Single room with bathroom', detail: 'Single bed, own bathroom, balcony', price: 1380, placesLeft: 2 },
    ],
    meals: { style: 'Vegetarian', served: ['Breakfast', 'Lunch', 'Light supper'], diets: ['Vegan', 'Gluten-free'], note: 'Meals are eaten in silence.' },
    included: ['4 nights in the room you choose', 'All meals', 'All sittings, talks and meetings', 'Cushions, benches and blankets'],
    notIncluded: ['Travel to Grindelwald', 'Travel insurance', 'Donations to the teachers (optional)'],
    addOns: [{ name: 'Extra night after the retreat', price: 140 }],
    reviews: reviews(['Jonas B.', 5, 'September 2026', 'Clear teaching and a very well run house.'], ['Claire D.', 5, 'July 2026', 'My first silent retreat. The daily meetings made it manageable.'], ['Sam P.', 4, 'June 2026', 'Hard work but worth it. The shared rooms are small.']),
    cancellation, faqs: [...baseFaqs.slice(1), ['Is this suitable for a first retreat?', 'Yes, if you have meditated a little before. Tell us when you book and a teacher will check in with you more often.']],
  },
  {
    id: 4,
    title: 'Ten-Day Ayurveda Programme in Kerala',
    tagline: 'A doctor-led programme with daily treatments, simple food and rest.',
    category: 'Ayurveda & Holistic', level: 'All levels', languages: ['English', 'Malayalam', 'Hindi'],
    place: 'Kovalam', region: 'Kerala', country: 'India', lat: 8.4004, lon: 76.9787,
    gettingThere: ['Nearest airport: Thiruvananthapuram (TRV), about 30 minutes by car.', 'Airport pickup and drop-off are included.', 'The beach is a 5-minute walk.'],
    nights: 9, groupSize: 12, verified: true, instantBooking: false, deposit: 400, rating: 4.8,
    images: [retreatAyurveda, retreatDetox, retreatSpa, retreatDiningHall, heroImage],
    overview: [
      'The programme starts with a consultation with an Ayurvedic doctor, who sets your treatments and meals for the stay. Expect two treatments most days, a gentle yoga class and a lot of free time.',
      'This is a health programme rather than a holiday: coffee, alcohol and sunbathing are discouraged while you are here.',
    ],
    highlights: ['Consultation with a doctor', 'Two treatments most days', 'Meals planned for you', 'Airport transfers included'],
    host: { name: 'Kovalam Ayurveda House', since: 2008, about: 'A small Ayurveda centre with its own doctors, therapists and kitchen garden.', replyTime: 'Usually replies within a day' },
    team: [maya, sarah], schedule,
    dates: dates(9, [24, 3], [60, 8], [101, 12]),
    rooms: [
      { name: 'Garden room', detail: 'Queen bed, own bathroom', price: 1680, placesLeft: 4 },
      { name: 'Sea-view room', detail: 'King bed, own bathroom, balcony', price: 2150, placesLeft: 2 },
    ],
    meals: { style: 'Ayurvedic vegetarian', served: ['Breakfast', 'Lunch', 'Dinner'], diets: ['Vegan', 'Gluten-free'], note: 'Meals follow the plan set by your doctor.' },
    included: ['9 nights in the room you choose', 'Doctor consultations', 'Daily treatments', 'All meals and herbal drinks', 'Daily yoga class', 'Airport transfers'],
    notIncluded: ['Flights and visa', 'Medicines to take home', 'Travel insurance'],
    addOns: [{ name: 'Extra consultation after you return home (video call)', price: 60 }],
    reviews: reviews(['Anita S.', 5, 'November 2026', 'Thorough, kind and properly medical.'], ['Mark L.', 4, 'October 2026', 'I felt much better by day six. The food is plain, as promised.'], ['Julia F.', 5, 'August 2026', 'The therapists were excellent.']),
    cancellation, faqs: [...baseFaqs, ['Can I come with a medical condition?', 'Usually yes, but tell us first. The doctor will let you know whether the programme is right for you before you pay.']],
  },
  {
    id: 5,
    title: 'Weekend Hot Springs and Spa Retreat',
    tagline: 'Two nights of thermal pools, massage and quiet in the Tuscan hills.',
    category: 'Spa & Wellness', level: 'All levels', languages: ['English', 'Italian'],
    place: 'Saturnia', region: 'Tuscany', country: 'Italy', lat: 42.6481, lon: 11.5126,
    gettingThere: ['Nearest airport: Rome Fiumicino (FCO), about 2 hours by car.', 'There is no direct train. A car, or our shared transfer from Rome, is the easiest way.', 'Free parking on site.'],
    nights: 2, groupSize: 18, verified: true, instantBooking: true, deposit: 200, rating: 4.7,
    images: [retreatThermal, retreatSpa, retreatLuxury, retreatDiningHall, retreatWomens],
    overview: [
      'A simple weekend: warm spring water, one massage each, a morning stretch class and long meals. There is no fixed programme beyond that.',
      'It suits couples and friends travelling together as well as people coming alone.',
    ],
    highlights: ['Thermal pools open day and night', 'One massage each', 'Good for couples', 'Tuscan cooking'],
    host: { name: 'Terme della Valle', since: 2012, about: 'A stone farmhouse with its own spring-fed pools.', replyTime: 'Usually replies within a day' },
    team: [sarah], schedule,
    dates: dates(2, [11, 5], [25, 10], [39, 18]),
    rooms: [
      { name: 'Double room', detail: 'Double bed, own bathroom. Price per person', price: 540, placesLeft: 6 },
      { name: 'Suite', detail: 'King bed, sitting room, terrace. Price per person', price: 720, placesLeft: 2 },
    ],
    meals: { style: 'Tuscan, with vegetarian options', served: ['Breakfast', 'Dinner'], diets: ['Vegetarian', 'Gluten-free'], note: 'Lunch is not included; the café by the pools is open all day.' },
    included: ['2 nights in the room you choose', 'Breakfast and dinner', 'One 50-minute massage', 'Use of the thermal pools', 'Morning stretch class'],
    notIncluded: ['Lunch and drinks', 'Transfer from Rome (optional extra)', 'Extra treatments'],
    addOns: [{ name: 'Shared transfer from Rome, each way', price: 60 }, { name: 'Extra massage', price: 85 }],
    reviews: reviews(['Giulia R.', 5, 'October 2026', 'The pools at night are wonderful.'], ['Peter H.', 4, 'September 2026', 'Relaxing. You do need a car.'], ['Marta V.', 5, 'June 2026', 'Came with my sister and we both want to go back.']),
    cancellation, faqs: baseFaqs,
  },
  {
    id: 6,
    title: 'Six-Day Hiking and Yoga Week in Patagonia',
    tagline: 'Guided day hikes, evening yoga and a warm lodge to come back to.',
    category: 'Nature & Adventure', level: 'Good fitness needed', languages: ['English', 'Spanish'],
    place: 'El Chaltén', region: 'Santa Cruz', country: 'Argentina', lat: -49.3315, lon: -72.8863,
    gettingThere: ['Nearest airport: El Calafate (FTE), about 3 hours by road.', 'A shared transfer from El Calafate is included on the start and end dates.', 'Weather can delay flights; arriving a day early is sensible.'],
    nights: 5, groupSize: 10, verified: true, instantBooking: false, deposit: 350, rating: 4.9,
    images: [retreatMountain, heroImage, retreatYoga, retreatDiningHall, retreatMindfulness],
    overview: [
      'Four guided hikes of between 12 and 22 kilometres, including the walk to Laguna de los Tres below Mount Fitz Roy. Each day ends with a slow yoga class to stretch out.',
      'You need to be comfortable walking six to eight hours on uneven ground. The guides adjust the route when the weather turns.',
    ],
    highlights: ['Four guided hikes', 'Certified mountain guides', 'Evening yoga', 'Group of 10 at most', 'Transfers included'],
    host: { name: 'Fitz Roy Lodge', since: 2015, about: 'A ten-room lodge run by local mountain guides.', replyTime: 'Usually replies within two days' },
    team: [sarah, michael], schedule,
    dates: dates(5, [40, 3], [68, 7], [96, 10]),
    rooms: [
      { name: 'Twin room', detail: 'Two single beds, own bathroom', price: 1640, placesLeft: 4 },
      { name: 'Private room', detail: 'Queen bed, own bathroom, mountain view', price: 1980, placesLeft: 2 },
    ],
    meals: { style: 'Hearty home cooking', served: ['Breakfast', 'Packed lunch', 'Dinner'], diets: ['Vegetarian', 'Vegan', 'Gluten-free'], note: 'Packed lunches are provided on hiking days.' },
    included: ['5 nights in the room you choose', 'All meals', 'Four guided hikes', 'Daily yoga class', 'Transfers from El Calafate', 'National park fees'],
    notIncluded: ['Flights', 'Hiking boots and waterproofs', 'Travel insurance (required)'],
    addOns: [{ name: 'Walking poles for the week', price: 25 }, { name: 'Extra night before the retreat', price: 110 }],
    reviews: reviews(['Lucas M.', 5, 'March 2026', 'The guides were superb and the yoga saved my legs.'], ['Ines C.', 5, 'February 2026', 'Hard days, great company.'], ['Rob T.', 4, 'January 2026', 'We lost one hike to wind, which nobody can help.']),
    cancellation, faqs: [...baseFaqs.slice(1), ['How fit do I need to be?', 'You should be able to walk for six to eight hours with a day pack. If you are unsure, message the host before booking.']],
  },
];

/** Every id gets a retreat, so old links such as /retreat/12 still open a page. */
export const getRetreatDetails = (id: string | undefined): RetreatDetails => {
  const number = Math.abs(parseInt(id ?? '1', 10)) || 1;
  return retreatDetails.find((r) => r.id === number) ?? retreatDetails[(number - 1) % retreatDetails.length];
};
