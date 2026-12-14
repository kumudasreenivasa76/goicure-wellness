export const countries = [
  { code: 'US', name: 'United States' },
  { code: 'IN', name: 'India' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'TH', name: 'Thailand' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'MX', name: 'Mexico' },
  { code: 'CR', name: 'Costa Rica' },
  { code: 'ES', name: 'Spain' },
  { code: 'IT', name: 'Italy' },
  { code: 'FR', name: 'France' },
  { code: 'PT', name: 'Portugal' },
  { code: 'GR', name: 'Greece' },
  { code: 'TR', name: 'Turkey' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'JP', name: 'Japan' },
  { code: 'SG', name: 'Singapore' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'LK', name: 'Sri Lanka' },
  { code: 'NP', name: 'Nepal' },
  { code: 'BT', name: 'Bhutan' },
  { code: 'MV', name: 'Maldives' },
  { code: 'MU', name: 'Mauritius' },
  { code: 'SC', name: 'Seychelles' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'FJ', name: 'Fiji' },
  { code: 'BR', name: 'Brazil' },
  { code: 'AR', name: 'Argentina' },
  { code: 'CL', name: 'Chile' },
  { code: 'PE', name: 'Peru' },
  { code: 'EC', name: 'Ecuador' },
  { code: 'CO', name: 'Colombia' },
  { code: 'JM', name: 'Jamaica' },
  { code: 'BB', name: 'Barbados' },
  { code: 'LC', name: 'Saint Lucia' },
  { code: 'IS', name: 'Iceland' },
  { code: 'NO', name: 'Norway' },
  { code: 'SE', name: 'Sweden' },
  { code: 'FI', name: 'Finland' },
  { code: 'DK', name: 'Denmark' },
  { code: 'CH', name: 'Switzerland' },
  { code: 'AT', name: 'Austria' },
  { code: 'DE', name: 'Germany' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'BE', name: 'Belgium' },
  { code: 'IE', name: 'Ireland' },
  { code: 'PH', name: 'Philippines' },
  { code: 'VN', name: 'Vietnam' },
  { code: 'KH', name: 'Cambodia' },
  { code: 'LA', name: 'Laos' },
  { code: 'MM', name: 'Myanmar' },
  { code: 'CN', name: 'China' },
  { code: 'KR', name: 'South Korea' },
  { code: 'TW', name: 'Taiwan' },
  { code: 'HK', name: 'Hong Kong' },
  { code: 'MO', name: 'Macau' },
].sort((a, b) => a.name.localeCompare(b.name));

export const statesByCountry: Record<string, string[]> = {
  US: [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
    'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
    'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
    'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
    'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming'
  ],
  IN: [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
    'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim',
    'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
    'West Bengal', 'Delhi', 'Puducherry', 'Jammu and Kashmir', 'Ladakh'
  ],
  CA: [
    'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick',
    'Newfoundland and Labrador', 'Northwest Territories', 'Nova Scotia',
    'Nunavut', 'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan',
    'Yukon'
  ],
  AU: [
    'New South Wales', 'Queensland', 'South Australia', 'Tasmania',
    'Victoria', 'Western Australia', 'Australian Capital Territory',
    'Northern Territory'
  ],
  GB: [
    'England', 'Scotland', 'Wales', 'Northern Ireland'
  ],
  TH: [
    'Bangkok', 'Chiang Mai', 'Phuket', 'Krabi', 'Koh Samui', 'Pattaya',
    'Hua Hin', 'Chiang Rai', 'Ayutthaya', 'Sukhothai'
  ],
  ID: [
    'Bali', 'Jakarta', 'Java', 'Sumatra', 'Sulawesi', 'Kalimantan',
    'Lombok', 'Gili Islands', 'Yogyakarta', 'Bandung'
  ],
  MX: [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche',
    'Chiapas', 'Chihuahua', 'Coahuila', 'Colima', 'Durango', 'Guanajuato',
    'Guerrero', 'Hidalgo', 'Jalisco', 'Mexico', 'Michoacán', 'Morelos',
    'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro',
    'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco',
    'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'
  ],
  ES: [
    'Andalusia', 'Aragon', 'Asturias', 'Balearic Islands', 'Basque Country',
    'Canary Islands', 'Cantabria', 'Castile and León', 'Castilla-La Mancha',
    'Catalonia', 'Extremadura', 'Galicia', 'La Rioja', 'Madrid', 'Murcia',
    'Navarre', 'Valencia'
  ],
  IT: [
    'Abruzzo', 'Aosta Valley', 'Apulia', 'Basilicata', 'Calabria',
    'Campania', 'Emilia-Romagna', 'Friuli-Venezia Giulia', 'Lazio',
    'Liguria', 'Lombardy', 'Marche', 'Molise', 'Piedmont', 'Sardinia',
    'Sicily', 'Trentino-Alto Adige', 'Tuscany', 'Umbria', 'Veneto'
  ],
  FR: [
    'Île-de-France', 'Provence-Alpes-Côte d\'Azur', 'Auvergne-Rhône-Alpes',
    'Nouvelle-Aquitaine', 'Occitanie', 'Hauts-de-France', 'Brittany',
    'Normandy', 'Grand Est', 'Pays de la Loire', 'Centre-Val de Loire',
    'Burgundy-Franche-Comté', 'Corsica'
  ],
  DE: [
    'Baden-Württemberg', 'Bavaria', 'Berlin', 'Brandenburg', 'Bremen',
    'Hamburg', 'Hesse', 'Lower Saxony', 'Mecklenburg-Vorpommern',
    'North Rhine-Westphalia', 'Rhineland-Palatinate', 'Saarland',
    'Saxony', 'Saxony-Anhalt', 'Schleswig-Holstein', 'Thuringia'
  ],
  BR: [
    'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará',
    'Distrito Federal', 'Espírito Santo', 'Goiás', 'Maranhão',
    'Mato Grosso', 'Mato Grosso do Sul', 'Minas Gerais', 'Pará',
    'Paraíba', 'Paraná', 'Pernambuco', 'Piauí', 'Rio de Janeiro',
    'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia', 'Roraima',
    'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins'
  ],
  AE: [
    'Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain',
    'Ras Al Khaimah', 'Fujairah'
  ],
  NZ: [
    'Auckland', 'Bay of Plenty', 'Canterbury', 'Gisborne', 'Hawke\'s Bay',
    'Manawatu-Wanganui', 'Marlborough', 'Nelson', 'Northland', 'Otago',
    'Southland', 'Taranaki', 'Tasman', 'Waikato', 'Wellington',
    'West Coast'
  ]
};

export const citiesByState: Record<string, Record<string, string[]>> = {
  US: {
    'California': [
      'Los Angeles', 'San Francisco', 'San Diego', 'San Jose', 'Sacramento',
      'Oakland', 'Santa Barbara', 'Napa', 'Carmel', 'Big Sur', 'Malibu',
      'Monterey', 'Sedona', 'Palm Springs'
    ],
    'Arizona': [
      'Phoenix', 'Tucson', 'Sedona', 'Scottsdale', 'Flagstaff', 'Tempe'
    ],
    'Colorado': [
      'Denver', 'Boulder', 'Colorado Springs', 'Aspen', 'Vail', 'Telluride',
      'Breckenridge', 'Steamboat Springs'
    ],
    'Florida': [
      'Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Key West', 'Fort Lauderdale',
      'Naples', 'Sarasota', 'Palm Beach'
    ],
    'Hawaii': [
      'Honolulu', 'Maui', 'Kauai', 'Big Island', 'Kona', 'Hilo', 'Lahaina'
    ],
    'New York': [
      'New York City', 'Buffalo', 'Rochester', 'Syracuse', 'Albany',
      'Woodstock', 'Hudson Valley', 'Hamptons'
    ],
    'Texas': [
      'Austin', 'Houston', 'Dallas', 'San Antonio', 'Fort Worth', 'El Paso'
    ]
  },
  IN: {
    'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda', 'Anjuna', 'Arambol'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Alappuzha', 'Kollam', 'Munnar', 'Wayanad'],
    'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Coorg', 'Hampi'],
    'Maharashtra': ['Mumbai', 'Pune', 'Lonavala', 'Mahabaleshwar', 'Nashik', 'Aurangabad'],
    'Rajasthan': ['Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Pushkar', 'Mount Abu'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Pondicherry', 'Ooty', 'Kodaikanal'],
    'Uttarakhand': ['Rishikesh', 'Haridwar', 'Dehradun', 'Nainital', 'Mussoorie'],
    'Himachal Pradesh': ['Shimla', 'Manali', 'Dharamshala', 'Kasauli', 'Dalhousie']
  },
  TH: {
    'Bangkok': ['Bangkok'],
    'Chiang Mai': ['Chiang Mai'],
    'Phuket': ['Phuket Town', 'Patong', 'Kata', 'Karon', 'Kamala'],
    'Krabi': ['Krabi Town', 'Ao Nang', 'Railay'],
    'Koh Samui': ['Chaweng', 'Lamai', 'Bophut', 'Maenam']
  },
  ID: {
    'Bali': ['Ubud', 'Seminyak', 'Canggu', 'Sanur', 'Nusa Dua', 'Uluwatu', 'Amed'],
    'Lombok': ['Senggigi', 'Kuta', 'Gili Trawangan'],
    'Yogyakarta': ['Yogyakarta']
  },
  MX: {
    'Quintana Roo': ['Cancún', 'Playa del Carmen', 'Tulum', 'Cozumel', 'Isla Mujeres'],
    'Baja California Sur': ['Cabo San Lucas', 'La Paz', 'Todos Santos'],
    'Jalisco': ['Puerto Vallarta', 'Guadalajara'],
    'Oaxaca': ['Oaxaca City', 'Puerto Escondido', 'Huatulco']
  }
};
