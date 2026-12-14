// What each destination is actually like: weather, access, what's nearby,
// local wellness traditions, rough costs, best seasons and sustainability.
// General guidance written for the sample retreats; prices are rough and change.

export interface Destination {
  slug: string;
  place: string;
  region: string;
  country: string;
  summary: string;
  seasons: { name: string; months: string; weather: string }[];
  bestTime: string;
  access: string[];
  nearby: string[];
  traditions: string[];
  costs: { item: string; price: string }[];
  sustainability: string[];
}

export const destinations: Destination[] = [
  {
    slug: 'ubud', place: 'Ubud', region: 'Bali', country: 'Indonesia',
    summary: 'A hill town of rice terraces, temples and yoga studios, cooler and greener than the coast.',
    seasons: [
      { name: 'Dry season', months: 'April to October', weather: 'Sunny days around 27 to 31°C, cooler evenings, little rain.' },
      { name: 'Wet season', months: 'November to March', weather: 'Warm and humid with heavy showers most afternoons. Quieter and greener.' },
    ],
    bestTime: 'May, June and September: dry weather without the July and August crowds.',
    access: ['Fly to Denpasar (DPS). Ubud is about 1 hour 30 minutes by car, longer in traffic.', 'No trains. Drivers and ride apps are the usual way around.', 'Many countries can get a visa on arrival; check before you fly.'],
    nearby: ['Campuhan ridge walk', 'Tegallalang rice terraces', 'Tirta Empul water temple', 'Sacred Monkey Forest'],
    traditions: ['Balinese massage, a firm oil massage using long strokes and pressure points', 'Jamu, a herbal drink made with turmeric and ginger', 'Melukat, a water blessing held at temple springs'],
    costs: [{ item: 'Meal at a local warung', price: '$3 to $8' }, { item: 'Airport car to Ubud', price: '$25 to $35' }, { item: 'One-hour massage', price: '$10 to $25' }],
    sustainability: ['Tourism puts pressure on Bali\'s water supply, so short showers help.', 'Bring a refillable bottle; most retreats offer filtered water.', 'Dress modestly and follow the signs at temples.'],
  },
  {
    slug: 'hardy', place: 'Hardy', region: 'Arkansas', country: 'United States',
    summary: 'A small river town in the Ozark foothills, with wooded hills and clear spring-fed water.',
    seasons: [
      { name: 'Spring', months: 'March to May', weather: 'Mild, roughly 10 to 24°C, with wildflowers and some rain.' },
      { name: 'Summer', months: 'June to August', weather: 'Hot and humid, often above 30°C. Good for river swimming.' },
      { name: 'Autumn', months: 'September to November', weather: 'Warm days, cool nights. Leaf colour usually peaks in late October.' },
      { name: 'Winter', months: 'December to February', weather: 'Cold, around 0 to 10°C, with occasional ice or snow.' },
    ],
    bestTime: 'April and May, or October for the autumn colour.',
    access: ['Fly to Little Rock (LIT), then about 2 hours 30 minutes by car. Memphis (MEM) is a similar distance.', 'There is no practical public transport, so plan on a car or the retreat shuttle.'],
    nearby: ['Canoeing and tubing on the Spring River', 'Mammoth Spring State Park', 'Hardy\'s old main street', 'Ozark Folk Center in Mountain View'],
    traditions: ['Spring-water bathing has a long history across Arkansas', 'Ozark folk music and craft, kept alive in nearby Mountain View'],
    costs: [{ item: 'Meal at a local restaurant', price: '$12 to $25' }, { item: 'Car hire per day', price: '$50 to $80' }, { item: 'Canoe hire for a day', price: '$40 to $60' }],
    sustainability: ['The Spring River is fed by cold springs; take all rubbish off the water with you.', 'Sharing the airport shuttle cuts the number of cars on the road.'],
  },
  {
    slug: 'grindelwald', place: 'Grindelwald', region: 'Bernese Oberland', country: 'Switzerland',
    summary: 'A mountain village under the north face of the Eiger, with well-marked walking paths in every direction.',
    seasons: [
      { name: 'Summer', months: 'June to September', weather: 'Around 10 to 22°C in the village. Paths are open; afternoon storms are common.' },
      { name: 'Autumn', months: 'October to November', weather: 'Cool and quiet. Some lifts close for maintenance.' },
      { name: 'Winter', months: 'December to March', weather: 'Snow, roughly −5 to 3°C. Ski season; quiet indoors.' },
      { name: 'Spring', months: 'April to May', weather: 'Snow melting, higher paths still closed, few visitors.' },
    ],
    bestTime: 'Late June to mid September for walking; January and February for snow and stillness.',
    access: ['Fly to Zurich (ZRH) or Geneva (GVA). Trains run to Grindelwald with a change at Interlaken, about 2 hours 30 minutes to 3 hours 30 minutes.', 'The village is easy to reach and get around without a car.'],
    nearby: ['First cliff walk and Bachalpsee lake', 'The Eiger Trail', 'Lauterbrunnen valley and its waterfalls', 'Jungfraujoch railway'],
    traditions: ['Kneipp-style cold-water paths, walked barefoot', 'Mountain herb teas and simple alpine food'],
    costs: [{ item: 'Restaurant main course', price: 'CHF 25 to 40' }, { item: 'Train from Zurich airport, one way', price: 'Roughly CHF 80 to 90 at full fare' }, { item: 'Cable car to First, return', price: 'Roughly CHF 60 to 70' }],
    sustainability: ['You can make the whole journey from the airport by train.', 'Swiss railways run largely on hydropower.', 'Stay on marked paths; alpine meadows recover slowly.'],
  },
  {
    slug: 'kovalam', place: 'Kovalam', region: 'Kerala', country: 'India',
    summary: 'A beach town on the south Kerala coast, known for Ayurveda centres set back from the sea.',
    seasons: [
      { name: 'Cool, dry season', months: 'December to February', weather: 'Warm and dry, about 23 to 32°C. The busiest time.' },
      { name: 'Hot season', months: 'March to May', weather: 'Hot and humid, often 33°C and above.' },
      { name: 'Monsoon', months: 'June to September', weather: 'Heavy rain and rough seas. Traditionally seen as a good time for Ayurveda treatment.' },
      { name: 'Second rains', months: 'October to November', weather: 'Showers, clearing through November.' },
    ],
    bestTime: 'December to February for weather; June to August for a quieter, treatment-focused stay.',
    access: ['Fly to Thiruvananthapuram (TRV), about 30 minutes away by car.', 'Most visitors need an e-visa, arranged online before travel.'],
    nearby: ['Lighthouse Beach', 'Padmanabhaswamy Temple in Thiruvananthapuram', 'Poovar backwaters by boat', 'Varkala cliffs, about 1 hour 30 minutes north'],
    traditions: ['Ayurveda, including panchakarma cleansing programmes', 'Abhyanga, a warm oil massage', 'Kalari massage, from Kerala\'s martial art'],
    costs: [{ item: 'Meal at a local restaurant', price: '$2 to $6' }, { item: 'Airport taxi', price: '$8 to $12' }, { item: 'Ayurvedic massage', price: '$15 to $30' }],
    sustainability: ['Swim only where lifeguards allow, especially in the monsoon.', 'Carry a refillable bottle; filtered water is widely available.', 'Choose centres with qualified Ayurvedic doctors on site.'],
  },
  {
    slug: 'saturnia', place: 'Saturnia', region: 'Tuscany', country: 'Italy',
    summary: 'A village in the quiet south of Tuscany, built around warm sulphur springs that run all year.',
    seasons: [
      { name: 'Spring', months: 'April to June', weather: 'Mild, about 12 to 24°C. Green hills and few crowds.' },
      { name: 'Summer', months: 'July to August', weather: 'Hot, often above 30°C. The pools are busiest.' },
      { name: 'Autumn', months: 'September to November', weather: 'Warm days and cool evenings; harvest season.' },
      { name: 'Winter', months: 'December to March', weather: 'Cool, about 3 to 12°C. The spring water stays at around 37°C.' },
    ],
    bestTime: 'April to June and September to October. Winter is good for warm water in cold air.',
    access: ['Fly to Rome Fiumicino (FCO), then about 2 hours by car.', 'There is no nearby station, so a car or shared transfer is needed.'],
    nearby: ['Cascate del Mulino, the free natural pools', 'Pitigliano, a town built on a tufa cliff', 'Etruscan tombs at Sovana', 'The coast at Monte Argentario'],
    traditions: ['Thermal bathing here goes back to Etruscan and Roman times', 'Mud and sulphur-water treatments', 'Long, unhurried meals'],
    costs: [{ item: 'Dinner at a trattoria', price: '€20 to €35' }, { item: 'Car hire per day', price: '€40 to €70' }, { item: 'Natural pools at Cascate del Mulino', price: 'Free' }],
    sustainability: ['Don\'t use soap or shampoo in the natural pools.', 'Go early or late to spread the pressure on the falls.', 'Sharing a transfer from Rome keeps cars off small roads.'],
  },
  {
    slug: 'el-chalten', place: 'El Chaltén', region: 'Santa Cruz', country: 'Argentina',
    summary: 'A small trekking village inside Los Glaciares National Park, at the foot of Mount Fitz Roy.',
    seasons: [
      { name: 'Summer', months: 'December to February', weather: 'Long days, about 5 to 18°C, and strong wind. The main walking season.' },
      { name: 'Shoulder months', months: 'October, November, March, April', weather: 'Cooler and quieter. Autumn colour in April.' },
      { name: 'Winter', months: 'May to September', weather: 'Cold and snowy. Many places close.' },
    ],
    bestTime: 'November to March. Weather changes fast in any month, so allow spare days.',
    access: ['Fly to El Calafate (FTE), usually via Buenos Aires, then about 3 hours by road.', 'Buses run several times a day in season.', 'Cash machines are limited; bring some pesos.'],
    nearby: ['Laguna de los Tres, below Fitz Roy', 'Laguna Torre', 'Lago del Desierto', 'Perito Moreno glacier, near El Calafate'],
    traditions: ['Sharing mate, a herbal tea passed round a group', 'Long days outdoors followed by simple, filling food'],
    costs: [{ item: 'Restaurant meal', price: '$15 to $30' }, { item: 'Bus from El Calafate, one way', price: 'Roughly $30 to $40' }, { item: 'Walking the main trails', price: 'Check current park fees' }],
    sustainability: ['The village sits inside a national park: carry out all rubbish and stay on trails.', 'Open fires are not allowed.', 'Refill bottles from streams only where rangers say the water is safe.'],
  },
];

export const destinationFor = (place: string) => destinations.find((d) => d.place === place);
