import type {TripPageData} from '@/lib/trip-types'

export const safariTitleLines = ['6–10+ Day Tanzania Safari', '& Zanzibar Holiday'] as const
export const safariTitle = safariTitleLines.join(' ')
export const safariDays = 10
export const safariNights = 9
export const safariDuration = `${safariDays} days / ${safariNights} nights`
export const safariIntro = 'Start in Makuyuni Wildlife Park, then explore Tarangire, the Serengeti and Ngorongoro Crater. Fly from Arusha to Zanzibar for three nights on the coast, with time to relax on the beach and snorkel near Mnemba Island.'

const serengetiCamp = 'Serengeti Kati Kati Tented Camp'
const zanzibarHotel = 'Amani Bungalow'

export const safariItinerary = [
  {
    _key: 'arusha-makuyuni',
    title: 'Arrival in Arusha and Makuyuni Wildlife Park',
    locations: ['arusha', 'makuyuni'],
    image: {src: '/assets/field/guests-in-safari-vehicle.webp', alt: 'Guests and their guide inside a safari vehicle', objectPosition: '15% center'},
    description: 'Arrive in Arusha and head to Makuyuni Wildlife Park for your first game drive, depending on your arrival time.',
    details: [
      'Look for wildlife in the open grasslands before continuing to Maasai Eco Boma Lodge for the night.',
    ],
    activities: ['arrival', 'Game drive in Makuyuni'],
    meals: [],
    mealSummary: 'Confirmed in your quote.',
    overnightType: 'lodge',
    accommodationName: 'Maasai Eco Boma Lodge',
  },
  {
    _key: 'tarangire-karatu',
    title: 'Tarangire National Park and Karatu',
    locations: ['tarangire', 'karatu'],
    image: {src: '/assets/envato/tarangire-elephants.webp', alt: 'Elephants beside a tree in Tarangire National Park'},
    description: 'Drive about an hour to Tarangire National Park for a full-day game drive and a picnic lunch in the park.',
    details: [
      'Look for elephant herds, towering baobabs and the park’s many bird species.',
      'Continue to Karatu for an overnight stay at Tloma Lodge.',
    ],
    activities: ['full-day-game-drive', 'Picnic lunch'],
    meals: ['lunch'],
    mealSummary: 'Picnic lunch.',
    overnightType: 'lodge',
    accommodationName: 'Tloma Lodge',
  },
  {
    _key: 'karatu-serengeti',
    title: 'Karatu to the Serengeti',
    locations: ['central-serengeti'],
    image: {src: '/assets/envato/serengeti-elephants.webp', alt: 'An elephant herd resting in the shade in the Serengeti', objectPosition: 'center 70%'},
    description: 'Leave the lodge early with packed lunches and head for the open plains of Serengeti National Park.',
    details: [
      'Allow around eight to nine hours for the journey, including stops to look for wildlife along the way.',
      'Spend the night at Serengeti Kati Kati Tented Camp.',
    ],
    activities: ['scenic-drive', 'Wildlife viewing en route'],
    meals: ['lunch'],
    mealSummary: 'Packed lunch.',
    overnightType: 'tented-camp',
    accommodationName: serengetiCamp,
  },
  {
    _key: 'serengeti-game-drive',
    title: 'Full-day Serengeti game drive',
    locations: ['central-serengeti'],
    image: {src: '/assets/field/open-roof-game-drive.webp', alt: 'Guests looking out from an open-roof safari vehicle', objectPosition: 'center 60%'},
    description: 'Spend the day on a game drive looking for lions, leopards and cheetahs, as well as zebras, giraffes and warthogs.',
    details: [
      'Take a break for lunch, then make your way slowly back to Serengeti Kati Kati Tented Camp for the night.',
    ],
    activities: ['full-day-game-drive'],
    meals: ['lunch'],
    mealSummary: 'Lunch.',
    overnightType: 'tented-camp',
    accommodationName: serengetiCamp,
  },
  {
    _key: 'serengeti-sunset',
    title: 'Another day in the Serengeti',
    locations: ['central-serengeti'],
    image: {src: '/assets/field/picnic-stop.webp', alt: 'Safari guests sharing a picnic lunch at a shaded stop'},
    description: 'After breakfast, take your packed lunch into the Serengeti and look for wildlife you may have missed the previous day.',
    details: [
      'Take the drive at an easy pace and return to Serengeti Kati Kati Tented Camp in time for sunset.',
    ],
    activities: ['full-day-game-drive'],
    meals: ['breakfast', 'lunch'],
    mealSummary: 'Breakfast and packed lunch.',
    overnightType: 'tented-camp',
    accommodationName: serengetiCamp,
  },
  {
    _key: 'ngorongoro-arusha',
    title: 'Ngorongoro Crater and Arusha',
    locations: ['ngorongoro', 'arusha'],
    image: {src: '/assets/envato/ngorongoro-elephant.webp', alt: 'Young elephant in Ngorongoro Crater', objectPosition: '35% 75%'},
    description: 'After breakfast, leave camp around 7 a.m. with packed lunches and drive to Ngorongoro Crater for a game drive.',
    details: [
      'Continue to Arusha for an overnight stay at Ritzy Arcadia Cottages.',
    ],
    activities: ['Game drive in Ngorongoro Crater', 'scenic-drive'],
    meals: ['breakfast', 'lunch'],
    mealSummary: 'Breakfast and packed lunch.',
    overnightType: 'hotel',
    accommodationName: 'Ritzy Arcadia Cottages',
  },
  {
    _key: 'arusha-zanzibar-flight',
    title: 'Arusha to Zanzibar',
    locations: ['zanzibar-airport', 'zanzibar-north'],
    image: {src: '/assets/envato/zanzibar-channel-dhow.webp', alt: 'A traditional dhow sailing in the Zanzibar Channel', objectPosition: '65% 34%'},
    description: 'Transfer to the airport in Arusha for your included domestic flight to Zanzibar.',
    details: [
      'On arrival, transfer to Amani Bungalow and settle in for your beach stay.',
    ],
    activities: ['airport-transfer', 'domestic-flight'],
    meals: ['breakfast'],
    mealSummary: 'Bed and breakfast at Amani Bungalow.',
    overnightType: 'hotel',
    accommodationName: zanzibarHotel,
  },
  {
    _key: 'zanzibar-beach',
    title: 'Beach day in Zanzibar',
    locations: ['zanzibar-north'],
    image: {src: '/assets/envato/zanzibar-muyuni-beach.webp', alt: 'Turquoise waters at Muyuni Beach in Zanzibar'},
    description: 'Spend the day at your own pace, swimming, enjoying the sunshine and relaxing on the beach after the safari.',
    activities: ['beach-activity', 'free-time'],
    meals: ['breakfast'],
    mealSummary: 'Breakfast at the hotel.',
    overnightType: 'hotel',
    accommodationName: zanzibarHotel,
  },
  {
    _key: 'mnemba-sunset-cruise',
    title: 'Mnemba snorkelling and sunset cruise',
    locations: ['mnemba', 'zanzibar-north'],
    image: {src: '/assets/travel-styles/zanzibar-dhows.jpg', alt: 'Traditional dhows sailing off Zanzibar'},
    description: 'Take a boat trip to the waters around Mnemba Island for snorkelling and dolphin watching.',
    details: [
      'Return to the hotel before heading out for a sunset cruise. Your quote confirms the excursion schedule.',
    ],
    activities: ['Snorkelling near Mnemba', 'Dolphin watching', 'Sunset cruise'],
    meals: ['breakfast'],
    mealSummary: 'Breakfast at the hotel.',
    overnightType: 'hotel',
    accommodationName: zanzibarHotel,
  },
  {
    _key: 'zanzibar-departure',
    title: 'Depart Zanzibar',
    locations: ['zanzibar-airport'],
    description: 'Transfer from your hotel to Zanzibar airport for your onward flight.',
    activities: ['departure-transfer'],
    meals: [],
    mealSummary: 'Confirmed in your quote.',
    overnightType: 'no-overnight',
  },
] satisfies TripPageData['itinerary']

export const safariIncluded = [
  {title: 'Stays and meals', items: [
    {icon: 'tent', title: 'Accommodation', detail: 'All nine nights, from the mainland lodges and tented camp to Amani Bungalow in Zanzibar.'},
    {icon: 'utensils', title: 'Meals', detail: 'Meals as listed in the daily itinerary, including breakfast at the Zanzibar hotel.'},
    {icon: 'droplets', title: 'Drinking water', detail: 'Bottled mineral water in your safari vehicle.'},
  ]},
  {title: 'Getting around', items: [
    {icon: 'route', title: 'Safari transport', detail: 'A private 4×4 safari vehicle for the mainland game drives.'},
    {icon: 'route', title: 'Airport transfers', detail: 'Transfers to and from the airport as listed in your itinerary.'},
    {icon: 'ticket', title: 'Domestic flight', detail: 'The flight from Arusha to Zanzibar on Day 7.'},
  ]},
  {title: 'Park visits and fees', items: [
    {icon: 'ticket', title: 'Park fees', detail: 'Entry fees for the parks on your route.'},
    {icon: 'backpack', title: 'Activities', detail: 'The activities listed in your day-by-day itinerary.'},
    {icon: 'clipboard', title: 'Government taxes', detail: 'Government taxes on the included services.'},
  ]},
]

export const safariExcluded = [
  'International flights',
  'Travel insurance',
  'Guide tips',
  'Personal expenses',
  'Activities outside the itinerary',
]
