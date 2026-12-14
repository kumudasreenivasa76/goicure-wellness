export interface City {
  id: string;
  name: string;
  country: string;
}

export interface Country {
  id: string;
  name: string;
  cities: City[];
}

export const locations: Country[] = [
  {
    id: 'usa',
    name: 'United States',
    cities: [
      { id: 'sedona-az', name: 'Sedona, Arizona', country: 'United States' },
      { id: 'big-sur-ca', name: 'Big Sur, California', country: 'United States' },
      { id: 'malibu-ca', name: 'Malibu, California', country: 'United States' },
      { id: 'ojai-ca', name: 'Ojai, California', country: 'United States' },
      { id: 'santa-monica-ca', name: 'Santa Monica, California', country: 'United States' },
      { id: 'miami-fl', name: 'Miami, Florida', country: 'United States' },
      { id: 'key-west-fl', name: 'Key West, Florida', country: 'United States' },
      { id: 'aspen-co', name: 'Aspen, Colorado', country: 'United States' },
      { id: 'vail-co', name: 'Vail, Colorado', country: 'United States' },
      { id: 'new-york-ny', name: 'New York City, New York', country: 'United States' },
      { id: 'woodstock-ny', name: 'Woodstock, New York', country: 'United States' },
      { id: 'hawaii', name: 'Hawaii', country: 'United States' },
      { id: 'napa-valley-ca', name: 'Napa Valley, California', country: 'United States' }
    ]
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    cities: [
      { id: 'london', name: 'London', country: 'United Kingdom' },
      { id: 'cotswolds', name: 'Cotswolds', country: 'United Kingdom' },
      { id: 'bath', name: 'Bath', country: 'United Kingdom' },
      { id: 'lake-district', name: 'Lake District', country: 'United Kingdom' },
      { id: 'scottish-highlands', name: 'Scottish Highlands', country: 'United Kingdom' },
      { id: 'cornwall', name: 'Cornwall', country: 'United Kingdom' },
      { id: 'yorkshire', name: 'Yorkshire', country: 'United Kingdom' }
    ]
  },
  {
    id: 'india',
    name: 'India',
    cities: [
      { id: 'rishikesh', name: 'Rishikesh', country: 'India' },
      { id: 'kerala', name: 'Kerala', country: 'India' },
      { id: 'goa', name: 'Goa', country: 'India' },
      { id: 'mumbai', name: 'Mumbai', country: 'India' },
      { id: 'mysore', name: 'Mysore', country: 'India' },
      { id: 'dharamshala', name: 'Dharamshala', country: 'India' },
      { id: 'bangalore', name: 'Bangalore', country: 'India' },
      { id: 'varanasi', name: 'Varanasi', country: 'India' }
    ]
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    cities: [
      { id: 'bali-ubud', name: 'Ubud, Bali', country: 'Indonesia' },
      { id: 'bali-seminyak', name: 'Seminyak, Bali', country: 'Indonesia' },
      { id: 'bali-canggu', name: 'Canggu, Bali', country: 'Indonesia' },
      { id: 'bali-uluwatu', name: 'Uluwatu, Bali', country: 'Indonesia' },
      { id: 'lombok', name: 'Lombok', country: 'Indonesia' },
      { id: 'jakarta', name: 'Jakarta', country: 'Indonesia' }
    ]
  },
  {
    id: 'thailand',
    name: 'Thailand',
    cities: [
      { id: 'phuket', name: 'Phuket', country: 'Thailand' },
      { id: 'koh-samui', name: 'Koh Samui', country: 'Thailand' },
      { id: 'chiang-mai', name: 'Chiang Mai', country: 'Thailand' },
      { id: 'bangkok', name: 'Bangkok', country: 'Thailand' },
      { id: 'krabi', name: 'Krabi', country: 'Thailand' },
      { id: 'koh-phangan', name: 'Koh Phangan', country: 'Thailand' }
    ]
  },
  {
    id: 'mexico',
    name: 'Mexico',
    cities: [
      { id: 'tulum', name: 'Tulum', country: 'Mexico' },
      { id: 'playa-del-carmen', name: 'Playa del Carmen', country: 'Mexico' },
      { id: 'cabo-san-lucas', name: 'Cabo San Lucas', country: 'Mexico' },
      { id: 'puerto-vallarta', name: 'Puerto Vallarta', country: 'Mexico' },
      { id: 'sayulita', name: 'Sayulita', country: 'Mexico' },
      { id: 'oaxaca', name: 'Oaxaca', country: 'Mexico' }
    ]
  },
  {
    id: 'spain',
    name: 'Spain',
    cities: [
      { id: 'barcelona', name: 'Barcelona', country: 'Spain' },
      { id: 'ibiza', name: 'Ibiza', country: 'Spain' },
      { id: 'mallorca', name: 'Mallorca', country: 'Spain' },
      { id: 'madrid', name: 'Madrid', country: 'Spain' },
      { id: 'valencia', name: 'Valencia', country: 'Spain' },
      { id: 'seville', name: 'Seville', country: 'Spain' },
      { id: 'costa-del-sol', name: 'Costa del Sol', country: 'Spain' }
    ]
  },
  {
    id: 'italy',
    name: 'Italy',
    cities: [
      { id: 'tuscany', name: 'Tuscany', country: 'Italy' },
      { id: 'amalfi-coast', name: 'Amalfi Coast', country: 'Italy' },
      { id: 'rome', name: 'Rome', country: 'Italy' },
      { id: 'milan', name: 'Milan', country: 'Italy' },
      { id: 'lake-como', name: 'Lake Como', country: 'Italy' },
      { id: 'sicily', name: 'Sicily', country: 'Italy' },
      { id: 'sardinia', name: 'Sardinia', country: 'Italy' }
    ]
  },
  {
    id: 'france',
    name: 'France',
    cities: [
      { id: 'provence', name: 'Provence', country: 'France' },
      { id: 'paris', name: 'Paris', country: 'France' },
      { id: 'french-riviera', name: 'French Riviera', country: 'France' },
      { id: 'nice', name: 'Nice', country: 'France' },
      { id: 'bordeaux', name: 'Bordeaux', country: 'France' },
      { id: 'lyon', name: 'Lyon', country: 'France' }
    ]
  },
  {
    id: 'greece',
    name: 'Greece',
    cities: [
      { id: 'santorini', name: 'Santorini', country: 'Greece' },
      { id: 'mykonos', name: 'Mykonos', country: 'Greece' },
      { id: 'crete', name: 'Crete', country: 'Greece' },
      { id: 'athens', name: 'Athens', country: 'Greece' },
      { id: 'rhodes', name: 'Rhodes', country: 'Greece' }
    ]
  },
  {
    id: 'portugal',
    name: 'Portugal',
    cities: [
      { id: 'algarve', name: 'Algarve', country: 'Portugal' },
      { id: 'lisbon', name: 'Lisbon', country: 'Portugal' },
      { id: 'porto', name: 'Porto', country: 'Portugal' },
      { id: 'madeira', name: 'Madeira', country: 'Portugal' },
      { id: 'azores', name: 'Azores', country: 'Portugal' }
    ]
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    cities: [
      { id: 'swiss-alps', name: 'Swiss Alps', country: 'Switzerland' },
      { id: 'zurich', name: 'Zurich', country: 'Switzerland' },
      { id: 'geneva', name: 'Geneva', country: 'Switzerland' },
      { id: 'interlaken', name: 'Interlaken', country: 'Switzerland' },
      { id: 'zermatt', name: 'Zermatt', country: 'Switzerland' }
    ]
  },
  {
    id: 'austria',
    name: 'Austria',
    cities: [
      { id: 'vienna', name: 'Vienna', country: 'Austria' },
      { id: 'salzburg', name: 'Salzburg', country: 'Austria' },
      { id: 'innsbruck', name: 'Innsbruck', country: 'Austria' },
      { id: 'bad-gastein', name: 'Bad Gastein', country: 'Austria' }
    ]
  },
  {
    id: 'germany',
    name: 'Germany',
    cities: [
      { id: 'baden-baden', name: 'Baden-Baden', country: 'Germany' },
      { id: 'munich', name: 'Munich', country: 'Germany' },
      { id: 'berlin', name: 'Berlin', country: 'Germany' },
      { id: 'bavaria', name: 'Bavaria', country: 'Germany' },
      { id: 'black-forest', name: 'Black Forest', country: 'Germany' }
    ]
  },
  {
    id: 'iceland',
    name: 'Iceland',
    cities: [
      { id: 'reykjavik', name: 'Reykjavik', country: 'Iceland' },
      { id: 'blue-lagoon', name: 'Blue Lagoon', country: 'Iceland' },
      { id: 'akureyri', name: 'Akureyri', country: 'Iceland' },
      { id: 'vik', name: 'Vik', country: 'Iceland' }
    ]
  },
  {
    id: 'maldives',
    name: 'Maldives',
    cities: [
      { id: 'male', name: 'Male', country: 'Maldives' },
      { id: 'north-male-atoll', name: 'North Male Atoll', country: 'Maldives' },
      { id: 'south-male-atoll', name: 'South Male Atoll', country: 'Maldives' },
      { id: 'baa-atoll', name: 'Baa Atoll', country: 'Maldives' }
    ]
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    cities: [
      { id: 'colombo', name: 'Colombo', country: 'Sri Lanka' },
      { id: 'galle', name: 'Galle', country: 'Sri Lanka' },
      { id: 'kandy', name: 'Kandy', country: 'Sri Lanka' },
      { id: 'ella', name: 'Ella', country: 'Sri Lanka' }
    ]
  },
  {
    id: 'australia',
    name: 'Australia',
    cities: [
      { id: 'byron-bay', name: 'Byron Bay', country: 'Australia' },
      { id: 'sydney', name: 'Sydney', country: 'Australia' },
      { id: 'melbourne', name: 'Melbourne', country: 'Australia' },
      { id: 'gold-coast', name: 'Gold Coast', country: 'Australia' },
      { id: 'perth', name: 'Perth', country: 'Australia' }
    ]
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    cities: [
      { id: 'queenstown', name: 'Queenstown', country: 'New Zealand' },
      { id: 'auckland', name: 'Auckland', country: 'New Zealand' },
      { id: 'wellington', name: 'Wellington', country: 'New Zealand' },
      { id: 'christchurch', name: 'Christchurch', country: 'New Zealand' }
    ]
  },
  {
    id: 'costa-rica',
    name: 'Costa Rica',
    cities: [
      { id: 'nosara', name: 'Nosara', country: 'Costa Rica' },
      { id: 'santa-teresa', name: 'Santa Teresa', country: 'Costa Rica' },
      { id: 'uvita', name: 'Uvita', country: 'Costa Rica' },
      { id: 'san-jose-cr', name: 'San Jose', country: 'Costa Rica' },
      { id: 'tamarindo', name: 'Tamarindo', country: 'Costa Rica' }
    ]
  },
  {
    id: 'peru',
    name: 'Peru',
    cities: [
      { id: 'cusco', name: 'Cusco', country: 'Peru' },
      { id: 'sacred-valley', name: 'Sacred Valley', country: 'Peru' },
      { id: 'lima', name: 'Lima', country: 'Peru' },
      { id: 'iquitos', name: 'Iquitos', country: 'Peru' }
    ]
  },
  {
    id: 'brazil',
    name: 'Brazil',
    cities: [
      { id: 'rio-de-janeiro', name: 'Rio de Janeiro', country: 'Brazil' },
      { id: 'sao-paulo', name: 'São Paulo', country: 'Brazil' },
      { id: 'bahia', name: 'Bahia', country: 'Brazil' },
      { id: 'florianopolis', name: 'Florianópolis', country: 'Brazil' }
    ]
  },
  {
    id: 'morocco',
    name: 'Morocco',
    cities: [
      { id: 'marrakech', name: 'Marrakech', country: 'Morocco' },
      { id: 'essaouira', name: 'Essaouira', country: 'Morocco' },
      { id: 'fez', name: 'Fez', country: 'Morocco' },
      { id: 'casablanca', name: 'Casablanca', country: 'Morocco' }
    ]
  },
  {
    id: 'japan',
    name: 'Japan',
    cities: [
      { id: 'tokyo', name: 'Tokyo', country: 'Japan' },
      { id: 'kyoto', name: 'Kyoto', country: 'Japan' },
      { id: 'osaka', name: 'Osaka', country: 'Japan' },
      { id: 'okinawa', name: 'Okinawa', country: 'Japan' },
      { id: 'hakone', name: 'Hakone', country: 'Japan' }
    ]
  },
  {
    id: 'canada',
    name: 'Canada',
    cities: [
      { id: 'whistler', name: 'Whistler', country: 'Canada' },
      { id: 'banff', name: 'Banff', country: 'Canada' },
      { id: 'vancouver', name: 'Vancouver', country: 'Canada' },
      { id: 'toronto', name: 'Toronto', country: 'Canada' },
      { id: 'montreal', name: 'Montreal', country: 'Canada' }
    ]
  }
];
