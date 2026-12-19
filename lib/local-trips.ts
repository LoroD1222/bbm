import type {Journey} from './journeys'
import type {TripType} from './trip-options'
import type {RelatedTrip, TripImage, TripPageData} from './trip-types'

type LocalDay = TripPageData['itinerary'][number]

type LocalTripInput = {
  title: string
  slug: string
  tripType: TripType
  badge?: string
  summary: string
  days: number
  nights: number
  startingPrice: number
  coverImage: TripImage
  atAGlance: string[]
  overview: string
  highlights: string[]
  itinerary: Omit<LocalDay, '_key'>[]
  gallery: TripImage[]
}

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

const priceRates = (price: number): TripPageData['seasonalRates'] => {
  const rounded = (value: number) => Math.round(value / 10) * 10
  return [
    {_key: 'green', season: 'low', months: ['apr', 'may'], priceForTwo: rounded(price * 1.1), priceForFour: price, priceForSixPlus: rounded(price * 0.9)},
    {_key: 'standard', season: 'high', months: months.filter((month) => !['apr', 'may', 'jul', 'aug', 'sep', 'dec'].includes(month)), priceForTwo: rounded(price * 1.25), priceForFour: rounded(price * 1.12), priceForSixPlus: price},
    {_key: 'peak', season: 'peak', months: ['jul', 'aug', 'sep', 'dec'], priceForTwo: rounded(price * 1.45), priceForFour: rounded(price * 1.28), priceForSixPlus: rounded(price * 1.14)},
  ]
}

const safariStayOptions: TripPageData['accommodationOptions'] = [
  {
    _key: 'classic', level: 'classic',
    image: {src: '/assets/bbm-drive/mobile-tented-camp.jpg', alt: 'BBM mobile tented safari camp'},
    description: 'Well-located tented camps or smaller lodges with ensuite facilities, welcoming hosts and sensible access to the day’s wildlife areas.',
    packageNote: 'Included in the sample price',
  },
  {
    _key: 'comfort', level: 'comfort',
    image: {src: '/assets/bbm-drive/lodge-twin-room.jpg', alt: 'Twin room in a Tanzania safari lodge'},
    description: 'Characterful lodges and permanent camps with spacious rooms, comfortable shared areas and attentive service after a full day outside.',
    packageNote: 'Comfort upgrade available',
  },
  {
    _key: 'luxury', level: 'luxury',
    image: {src: '/assets/bbm-drive/safari-camp-dining.jpg', alt: 'Open safari camp dining area overlooking the plains'},
    description: 'Intimate premium camps selected for privacy, excellent guiding, thoughtful dining and an immersive sense of place.',
    packageNote: 'Premium stay option available',
  },
]

const beachStayOptions: TripPageData['accommodationOptions'] = [
  {
    _key: 'classic', level: 'classic',
    image: {src: '/assets/bbm-drive/lodge-twin-room.jpg', alt: 'Comfortable twin room for a Tanzania journey'},
    description: 'A friendly coastal guesthouse or small beach hotel with breakfast, air conditioning and easy access to the shore.',
    packageNote: 'Included in the sample price',
  },
  {
    _key: 'comfort', level: 'comfort',
    image: {src: '/assets/envato/zanzibar-shore-aerial.webp', alt: 'Aerial view of boats and beachfront buildings in Zanzibar'},
    description: 'A polished beach resort with a pool, gardens and a choice of restaurants while keeping the island atmosphere personal.',
    packageNote: 'Comfort upgrade available',
  },
  {
    _key: 'luxury', level: 'luxury',
    image: {src: '/assets/envato/zanzibar-muyuni-beach.webp', alt: 'A wooden boat on the white sand at Muyuni Beach'},
    description: 'A private villa or boutique resort with generous space, attentive service and a quieter stretch of coast.',
    packageNote: 'Premium stay option available',
  },
]

const mountainStayOptions: TripPageData['accommodationOptions'] = [
  {
    _key: 'mountain', level: 'classic',
    image: {src: '/assets/envato/kilimanjaro-horombo.webp', alt: 'Trail from Horombo Huts on Mount Kilimanjaro'},
    description: 'Shared mountain huts on the Marangu Route, with a private BBM mountain team, warm meals and daily safety checks.',
    packageNote: 'Included during the climb',
  },
  {
    _key: 'hotel', level: 'comfort',
    image: {src: '/assets/bbm-drive/lodge-twin-room.jpg', alt: 'Comfortable twin room before a Tanzania trek'},
    description: 'A comfortable Arusha or Moshi hotel before and after the climb, with airport transfers and a detailed pre-trek briefing.',
    packageNote: 'Pre- and post-climb hotel upgrade available',
  },
]

const safariIncluded = ['private-4x4', 'professional-guide', 'airport-transfers', 'park-fees', 'concession-fees', 'full-board-meals', 'accommodation', 'unlimited-game-drives', 'bottled-water']
const standardExcluded = ['international-flights', 'visa-fees', 'travel-insurance', 'tips-gratuities', 'alcoholic-drinks', 'laundry']

function createTrip(input: LocalTripInput): TripPageData {
  const mountain = input.tripType === 'mountain-trekking'
  const beach = input.tripType === 'beach'
  return {
    _id: `local-${input.slug}`,
    title: input.title,
    slug: input.slug,
    tripType: input.tripType,
    badge: input.badge,
    coverImage: input.coverImage,
    summary: input.summary,
    days: input.days,
    nights: input.nights,
    startingPrice: input.startingPrice,
    atAGlance: input.atAGlance,
    overview: input.overview,
    highlights: input.highlights,
    itinerary: input.itinerary.map((day, index) => ({...day, _key: `day-${index + 1}`})),
    seasonalRates: priceRates(input.startingPrice),
    included: mountain ? ['professional-guide', 'airport-transfers', 'park-fees', 'full-board-meals', 'accommodation', 'bottled-water'] : safariIncluded,
    extraIncluded: mountain ? ['Licensed mountain crew', 'Rescue fees and emergency oxygen', 'Pre-climb gear check'] : beach ? ['Selected island transfers', 'Breakfast at the beach stay'] : [],
    excluded: standardExcluded,
    extraExcluded: mountain ? ['Personal climbing equipment'] : ['Optional activities not listed in the itinerary'],
    accommodationOptions: mountain ? mountainStayOptions : beach ? beachStayOptions : safariStayOptions,
    gallery: input.gallery,
    relatedTrips: [],
  }
}

export const localTrips: readonly TripPageData[] = [
  createTrip({
    title: '7 Days Great Migration Safari', slug: 'great-migration-safari', tripType: 'wildlife-safari', badge: 'best-seller',
    summary: 'A private northern Tanzania safari that follows the seasonal movement of the Serengeti herds while keeping Ngorongoro and Tarangire in the route.',
    days: 7, nights: 6, startingPrice: 2800,
    coverImage: {src: '/assets/envato/serengeti-migration-dawn.webp', alt: 'Wildebeest in the golden light of dawn'},
    atAGlance: ['private-4x4-safari', 'great-migration', 'serengeti', 'ngorongoro', 'tarangire'],
    overview: 'The Great Migration is a year-round movement rather than a single fixed event. This sample route combines Tarangire and Ngorongoro with enough time in the Serengeti for BBM to place you in the region that best fits your travel month—calving country in the south, the western corridor, or the northern river areas. The exact camp sequence is adjusted to current herd movement and road conditions.',
    highlights: ['Seasonally positioned Serengeti camps', 'Private 4×4 and dedicated driver-guide', 'Ngorongoro Crater descent', 'Dry-country wildlife in Tarangire'],
    itinerary: [
      {locations: ['arusha'], description: 'Meet the BBM team in Arusha for a private briefing, route review and time to recover from your flight.', activities: ['arrival', 'airport-transfer'], meals: ['dinner'], overnightType: 'hotel', accommodationName: 'Arusha hotel'},
      {locations: ['tarangire'], description: 'Drive to Tarangire for baobab country, elephant herds and an afternoon game drive along the life-giving river.', activities: ['scenic-drive', 'afternoon-game-drive', 'sundowner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Tarangire lodge or camp'},
      {locations: ['ngorongoro'], description: 'Cross the Rift Valley and descend into Ngorongoro Crater for a full day among grassland, marsh and woodland wildlife.', activities: ['full-day-game-drive', 'bush-lunch'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Ngorongoro highlands lodge'},
      {locations: ['central-serengeti'], description: 'Enter the Serengeti via the highlands and follow the changing landscape toward the central plains and granite kopjes.', activities: ['scenic-drive', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Central Serengeti camp'},
      {locations: ['migration-zone'], description: 'Spend a full day in the seasonal migration zone chosen for your month, with the route shaped around fresh tracking reports.', activities: ['full-day-game-drive', 'wildlife-photography'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Seasonal Serengeti camp'},
      {locations: ['migration-zone'], description: 'A second flexible migration day gives time to wait at crossings, explore quieter plains and follow predator activity around the herds.', activities: ['morning-game-drive', 'afternoon-game-drive', 'sundowner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Seasonal Serengeti camp'},
      {locations: ['arusha'], description: 'Take a final sunrise drive before your scheduled flight or road transfer back to Arusha for onward travel.', activities: ['morning-game-drive', 'domestic-flight', 'departure-transfer'], meals: ['breakfast', 'lunch'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/envato/serengeti-migration-dawn.webp', alt: 'Wildebeest in the golden light of dawn'}, {src: '/assets/envato/ngorongoro-lakeshore.webp', alt: 'Zebras and wildebeest beside the lake in Ngorongoro Crater'}, {src: '/assets/bbm-drive/bbm-game-drive-guest.jpg', alt: 'BBM guest photographing wildlife from a safari vehicle'}],
  }),
  createTrip({
    title: '7 Days Tanzania Family Safari', slug: 'tanzania-family-safari', tripType: 'family', badge: 'family-favourite',
    summary: 'A child-friendly northern circuit with shorter drives, flexible mornings and wildlife experiences designed for curious travellers of every age.',
    days: 7, nights: 6, startingPrice: 2400,
    coverImage: {src: '/assets/bbm-drive/bbm-guests-safari.jpg', alt: 'Family safari guests with their BBM vehicle in northern Tanzania'},
    atAGlance: ['family-friendly', 'private-guide', 'lake-manyara', 'ngorongoro', 'serengeti'],
    overview: 'This private family safari balances Tanzania’s headline wildlife with an easy pace. Drive times are broken up, lodges are chosen for family rooms or pools, and your guide adapts each day around energy levels. Children can learn tracks, bird calls and animal behaviour without turning the holiday into a classroom.',
    highlights: ['Private vehicle with flexible daily timing', 'Family-friendly stays and meal planning', 'Hands-on cultural and nature activities', 'Serengeti and Ngorongoro wildlife'],
    itinerary: [
      {locations: ['arusha'], description: 'Airport welcome and an easy first night in Arusha, with a family briefing and time to settle in.', activities: ['arrival', 'airport-transfer', 'free-time'], meals: ['dinner'], overnightType: 'hotel', accommodationName: 'Arusha family hotel'},
      {locations: ['lake-manyara'], description: 'A relaxed drive to Lake Manyara for forest wildlife, giraffe, elephant and colourful waterbirds.', activities: ['afternoon-game-drive', 'birdwatching'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Rift Valley lodge'},
      {locations: ['mto-wa-mbu'], description: 'Meet local makers and farmers in Mto wa Mbu before a short transfer to the cool Ngorongoro highlands.', activities: ['cultural-visit', 'scenic-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Karatu family lodge'},
      {locations: ['ngorongoro'], description: 'Descend into the crater with a picnic and a flexible game-viewing loop planned around the family’s pace.', activities: ['full-day-game-drive', 'bush-lunch'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Karatu family lodge'},
      {locations: ['central-serengeti'], description: 'Travel toward the Serengeti with wildlife stops along the way and arrive at camp before sunset.', activities: ['scenic-drive', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Family-friendly Serengeti camp'},
      {locations: ['central-serengeti'], description: 'Choose a full-day drive or split morning and afternoon outings, leaving midday free to rest at camp.', activities: ['morning-game-drive', 'afternoon-game-drive', 'free-time'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Family-friendly Serengeti camp'},
      {locations: ['arusha'], description: 'A final wildlife drive leads to the airstrip for the flight to Arusha and your onward connection.', activities: ['morning-game-drive', 'domestic-flight', 'departure-transfer'], meals: ['breakfast', 'lunch'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/bbm-drive/bbm-guests-safari.jpg', alt: 'BBM guests beside a branded safari vehicle'}, {src: '/assets/envato/lake-manyara-flamingos.webp', alt: 'Flamingos in flight over Lake Manyara'}, {src: '/assets/bbm-drive/lodge-twin-room.jpg', alt: 'Twin room at a Tanzania safari lodge'}],
  }),
  createTrip({
    title: '8 Days Romantic Tanzania Honeymoon', slug: 'romantic-tanzania-honeymoon', tripType: 'honeymoon',
    summary: 'An intimate safari and Zanzibar escape with private guiding, atmospheric camps and time set aside simply to enjoy the journey together.',
    days: 8, nights: 7, startingPrice: 3500,
    coverImage: {src: '/assets/bbm-drive/safari-camp-dining.jpg', alt: 'Romantic Tanzania safari camp dining terrace'},
    atAGlance: ['honeymoon', 'private-guide', 'luxury-lodges', 'serengeti', 'zanzibar'],
    overview: 'This honeymoon combines northern Tanzania’s wildlife with an Indian Ocean finish. The safari section favours private guiding, unrushed game drives and intimate stays; Zanzibar adds Stone Town atmosphere and a quiet beach. Every element can be adjusted around room style, privacy and the balance of activity to downtime.',
    highlights: ['Private safari vehicle and guide', 'Intimate camps with time for sundowners', 'Stone Town and Indian Ocean beach stay', 'Flexible room and celebration details'],
    itinerary: [
      {locations: ['arusha'], description: 'Private airport transfer to a garden hotel in Arusha, with a relaxed dinner and safari briefing.', activities: ['arrival', 'airport-transfer', 'free-time'], meals: ['dinner'], overnightType: 'hotel', accommodationName: 'Arusha boutique hotel'},
      {locations: ['tarangire'], description: 'Begin with elephants and baobabs in Tarangire, ending the day with a private sundowner.', activities: ['afternoon-game-drive', 'sundowner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Intimate Tarangire camp'},
      {locations: ['ngorongoro'], description: 'Descend into Ngorongoro Crater for a private game drive and picnic before a quiet highlands evening.', activities: ['full-day-game-drive', 'bush-lunch'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Ngorongoro highlands lodge'},
      {locations: ['central-serengeti'], description: 'Fly or drive to the Serengeti and settle into a small camp with views across the plains.', activities: ['scenic-drive', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti honeymoon camp'},
      {locations: ['central-serengeti'], description: 'A full wildlife day is shaped around your priorities, with a private bush meal or sundowner included.', activities: ['morning-game-drive', 'afternoon-game-drive', 'bush-dinner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti honeymoon camp'},
      {locations: ['stone-town'], description: 'Fly to Zanzibar and spend the afternoon among the lanes, carved doors and rooftop views of Stone Town.', activities: ['domestic-flight', 'cultural-visit'], meals: ['breakfast', 'dinner'], overnightType: 'hotel', accommodationName: 'Stone Town heritage hotel'},
      {locations: ['zanzibar-north'], description: 'Transfer to the coast for an unstructured day of swimming, spa time or an optional dhow sail.', activities: ['beach-activity', 'free-time'], meals: ['breakfast', 'dinner'], overnightType: 'beach-resort', accommodationName: 'Zanzibar beach resort'},
      {locations: ['zanzibar'], description: 'Enjoy a final ocean morning before your private transfer to Zanzibar airport.', activities: ['free-time', 'departure-transfer'], meals: ['breakfast'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/envato/zanzibar-channel-dhow.webp', alt: 'A dhow sailing in the Zanzibar Channel'}, {src: '/assets/bbm-drive/safari-camp-dining.jpg', alt: 'Private safari camp dining terrace'}, {src: '/assets/envato/ngorongoro-lakeshore.webp', alt: 'Zebras and wildebeest beside the lake in Ngorongoro Crater'}],
  }),
  createTrip({
    title: '6 Days Southern Tanzania Wilderness', slug: 'southern-tanzania-wilderness', tripType: 'wildlife-safari', badge: 'new',
    summary: 'A less-travelled southern circuit combining Mikumi, the Rufiji landscapes of Nyerere and the predator country of Ruaha.',
    days: 6, nights: 5, startingPrice: 2600,
    coverImage: {src: '/assets/envato/nyerere-waterhole-wildlife.webp', alt: 'Wildlife gathered by a waterhole in Nyerere'},
    atAGlance: ['private-guide', 'mikumi', 'nyerere', 'ruaha', 'walking-safari'],
    overview: 'Southern Tanzania offers larger landscapes, fewer vehicles and a broader mix of activities. This route links the accessible floodplains of Mikumi with a Rufiji River boat safari in Nyerere and the baobab valleys of Ruaha. Where flight schedules require it, BBM adjusts the order while preserving time in each ecosystem.',
    highlights: ['Mikumi’s open Mkata Floodplain', 'Boat safari on the Rufiji system', 'Remote Ruaha game drives', 'A quieter alternative to the northern circuit'],
    itinerary: [
      {locations: ['dar-es-salaam'], description: 'Meet your guide in Dar es Salaam and review the southern route before an early start the following morning.', activities: ['arrival', 'airport-transfer'], meals: ['dinner'], overnightType: 'hotel', accommodationName: 'Dar es Salaam hotel'},
      {locations: ['mikumi'], description: 'Travel to Mikumi and explore the open Mkata Floodplain on an afternoon game drive.', activities: ['scenic-drive', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Mikumi lodge'},
      {locations: ['nyerere'], description: 'Continue into the Nyerere ecosystem and end the day by boat among hippo, crocodile and river birds.', activities: ['scenic-drive', 'boat-safari'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Rufiji river camp'},
      {locations: ['nyerere'], description: 'Combine a morning game drive with a guided walk focused on tracks, plants and the details missed from a vehicle.', activities: ['morning-game-drive', 'walking-safari', 'sundowner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Rufiji river camp'},
      {locations: ['ruaha'], description: 'Fly to Ruaha and begin exploring the river valleys, baobab woodland and predator-rich plains.', activities: ['domestic-flight', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Ruaha wilderness camp'},
      {locations: ['ruaha'], description: 'Take a final sunrise drive before the scheduled flight to Dar es Salaam for onward travel.', activities: ['morning-game-drive', 'domestic-flight', 'departure-transfer'], meals: ['breakfast', 'lunch'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/envato/ruaha-elephants.webp', alt: 'Elephants walking through Ruaha bushland'}, {src: '/assets/bbm-drive/mobile-tented-camp.jpg', alt: 'Mobile tented safari camp'}, {src: '/assets/envato/mikumi-vulture.webp', alt: 'A vulture taking flight in Mikumi'}],
  }),
  createTrip({
    title: '10 Days Luxury Tanzania Signature Journey', slug: 'luxury-tanzania-signature', tripType: 'luxury', badge: 'luxury-pick',
    summary: 'A fly-and-drive signature journey linking northern Tanzania’s finest wildlife areas with private guiding and carefully chosen premium stays.',
    days: 10, nights: 9, startingPrice: 5200,
    coverImage: {src: '/assets/bbm-drive/safari-camp-dining.jpg', alt: 'Luxury Tanzania safari camp overlooking the wilderness'},
    atAGlance: ['luxury', 'private-4x4-safari', 'domestic-flights-included', 'serengeti', 'zanzibar'],
    overview: 'This sample journey uses well-timed flights, a private northern-circuit vehicle and intimate camps to make the most of ten days. It starts gently in Arusha, moves through Tarangire and Ngorongoro, spends three nights in the Serengeti and ends on Zanzibar. BBM tailors the final lodge list around privacy, food, guiding style and preferred room design.',
    highlights: ['Private guiding throughout the safari', 'Premium camps in contrasting landscapes', 'Domestic flights that reduce road time', 'A private beach finish on Zanzibar'],
    itinerary: [
      {locations: ['arusha'], description: 'VIP airport welcome and private transfer to a tranquil Arusha lodge.', activities: ['arrival', 'airport-transfer', 'free-time'], meals: ['dinner'], overnightType: 'lodge', accommodationName: 'Arusha luxury lodge'},
      {locations: ['tarangire'], description: 'Travel privately to Tarangire for an afternoon game drive and sunset drinks overlooking baobab country.', activities: ['afternoon-game-drive', 'sundowner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Tarangire premium camp'},
      {locations: ['tarangire'], description: 'Choose a private walking safari at dawn and a longer game drive around the river later in the day.', activities: ['walking-safari', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Tarangire premium camp'},
      {locations: ['ngorongoro'], description: 'Drive into the highlands and settle close to the crater rim for a quiet afternoon.', activities: ['scenic-drive', 'free-time'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Ngorongoro premium lodge'},
      {locations: ['ngorongoro'], description: 'Descend early into the crater before the busiest hours and enjoy a private picnic in the caldera.', activities: ['full-day-game-drive', 'bush-lunch'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Ngorongoro premium lodge'},
      {locations: ['central-serengeti'], description: 'Fly into the Serengeti and begin with a private game drive to a small, well-positioned camp.', activities: ['domestic-flight', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti luxury camp'},
      {locations: ['migration-zone'], description: 'A full day follows current wildlife movement, with flexible timing and a private bush meal.', activities: ['full-day-game-drive', 'bush-dinner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti luxury camp'},
      {locations: ['central-serengeti'], description: 'Choose another game-drive day or an optional balloon flight followed by a slower afternoon at camp.', activities: ['balloon-safari', 'afternoon-game-drive', 'free-time'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti luxury camp'},
      {locations: ['zanzibar-north'], description: 'Fly to Zanzibar and transfer privately to a secluded beach resort.', activities: ['domestic-flight', 'beach-activity'], meals: ['breakfast', 'dinner'], overnightType: 'beach-resort', accommodationName: 'Zanzibar luxury resort'},
      {locations: ['zanzibar'], description: 'A final ocean morning and private airport transfer close the journey.', activities: ['free-time', 'departure-transfer'], meals: ['breakfast'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/bbm-drive/safari-camp-dining.jpg', alt: 'Premium safari camp dining area'}, {src: '/assets/bbm-drive/lodge-dining-room.jpg', alt: 'Dining room in a Tanzania lodge'}, {src: '/assets/envato/zanzibar-channel-dhow.webp', alt: 'A dhow sailing in the Zanzibar Channel'}],
  }),
  createTrip({
    title: '5 Days Zanzibar Beach Escape', slug: 'zanzibar-beach-escape', tripType: 'beach',
    summary: 'A relaxed five-day island stay balancing Stone Town history, reef time and an unhurried stretch of Zanzibar coast.',
    days: 5, nights: 4, startingPrice: 890,
    coverImage: {src: '/assets/envato/zanzibar-muyuni-beach.webp', alt: 'A wooden boat on the white sand at Muyuni Beach'},
    atAGlance: ['zanzibar', 'beach-relaxation', 'snorkelling-diving', 'private-guide'],
    overview: 'Zanzibar works best when culture and coast are given their own time. This sample starts in Stone Town, crosses the island through spice country and finishes with two full coastal days. BBM can switch the beach region according to season, atmosphere and preferred activities.',
    highlights: ['Guided Stone Town walk', 'Spice-farm and island transfer', 'Flexible reef or dhow excursion', 'Two unhurried beach days'],
    itinerary: [
      {locations: ['stone-town'], description: 'Airport welcome and a guided introduction to Stone Town’s lanes, markets and waterfront.', activities: ['arrival', 'airport-transfer', 'cultural-visit'], meals: ['dinner'], overnightType: 'hotel', accommodationName: 'Stone Town heritage hotel'},
      {locations: ['jozani'], description: 'Travel through spice-growing country and visit Jozani Forest before continuing to the coast.', activities: ['cultural-visit', 'walking-safari', 'scenic-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'beach-resort', accommodationName: 'Zanzibar beach hotel'},
      {locations: ['zanzibar-north'], description: 'Choose a reef snorkelling trip, dhow sail or a completely free day by the water.', activities: ['snorkelling-diving', 'beach-activity', 'free-time'], meals: ['breakfast', 'dinner'], overnightType: 'beach-resort', accommodationName: 'Zanzibar beach hotel'},
      {locations: ['zanzibar-north'], description: 'Keep the day open for swimming and the resort, or add a local village or marine excursion.', activities: ['beach-activity', 'free-time', 'optional-extension'], meals: ['breakfast', 'dinner'], overnightType: 'beach-resort', accommodationName: 'Zanzibar beach hotel'},
      {locations: ['zanzibar'], description: 'A final morning beside the ocean before your private transfer to Zanzibar airport.', activities: ['free-time', 'departure-transfer'], meals: ['breakfast'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/envato/zanzibar-channel-dhow.webp', alt: 'A dhow sailing in the Zanzibar Channel'}, {src: '/assets/travel-styles/zanzibar-dhows.jpg', alt: 'Traditional dhows in Zanzibar'}, {src: '/assets/envato/zanzibar-muyuni-beach.webp', alt: 'A wooden boat on the white sand at Muyuni Beach'}],
  }),
  createTrip({
    title: '10 Days Serengeti & Zanzibar Escape', slug: 'serengeti-zanzibar-escape', tripType: 'safari-plus-beach',
    summary: 'A complete bush-and-beach route from Tarangire and Ngorongoro to the Serengeti plains and Zanzibar’s Indian Ocean shore.',
    days: 10, nights: 9, startingPrice: 3200,
    coverImage: {src: '/assets/envato/serengeti-river-crossing.webp', alt: 'Wildebeest and zebra crossing a river in the Serengeti'},
    atAGlance: ['private-4x4-safari', 'serengeti', 'ngorongoro', 'zanzibar', 'beach-relaxation'],
    overview: 'This route gives both halves of Tanzania room to breathe. A private northern safari moves through Tarangire, Ngorongoro and the Serengeti before a direct flight to Zanzibar. Stone Town adds history and food, while the beach stay leaves two clear days for the ocean or complete rest.',
    highlights: ['Three contrasting northern wildlife areas', 'Direct Serengeti-to-Zanzibar flight', 'Stone Town heritage walk', 'A two-night coastal finish'],
    itinerary: [
      {locations: ['arusha'], description: 'Arrive in Arusha for a private transfer, safari briefing and restful first evening.', activities: ['arrival', 'airport-transfer'], meals: ['dinner'], overnightType: 'hotel', accommodationName: 'Arusha hotel'},
      {locations: ['tarangire'], description: 'Begin in Tarangire with baobabs, elephant herds and an afternoon game drive.', activities: ['afternoon-game-drive', 'sundowner'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Tarangire lodge'},
      {locations: ['ngorongoro'], description: 'Travel into the highlands and descend into Ngorongoro Crater for a wildlife-rich day.', activities: ['full-day-game-drive', 'bush-lunch'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'lodge', accommodationName: 'Karatu lodge'},
      {locations: ['central-serengeti'], description: 'Enter the Serengeti, stopping at viewpoints and wildlife sightings along the way.', activities: ['scenic-drive', 'afternoon-game-drive'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti camp'},
      {locations: ['central-serengeti'], description: 'A complete Serengeti game-drive day follows predators, plains game and the seasonal herds.', activities: ['full-day-game-drive', 'wildlife-photography'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti camp'},
      {locations: ['central-serengeti'], description: 'Choose a second full day or split drives with a restful midday at camp.', activities: ['morning-game-drive', 'afternoon-game-drive', 'free-time'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'tented-camp', accommodationName: 'Serengeti camp'},
      {locations: ['stone-town'], description: 'Fly to Zanzibar and explore Stone Town with a local guide before dinner.', activities: ['domestic-flight', 'cultural-visit'], meals: ['breakfast', 'dinner'], overnightType: 'hotel', accommodationName: 'Stone Town hotel'},
      {locations: ['zanzibar-north'], description: 'Cross the island to the beach, with an optional spice-farm stop along the way.', activities: ['scenic-drive', 'beach-activity'], meals: ['breakfast', 'dinner'], overnightType: 'beach-resort', accommodationName: 'Zanzibar beach resort'},
      {locations: ['zanzibar-north'], description: 'A free beach day can include snorkelling, a dhow sail or simply time by the water.', activities: ['snorkelling-diving', 'free-time'], meals: ['breakfast', 'dinner'], overnightType: 'beach-resort', accommodationName: 'Zanzibar beach resort'},
      {locations: ['zanzibar'], description: 'Private transfer to Zanzibar airport after breakfast.', activities: ['departure-transfer'], meals: ['breakfast'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/envato/serengeti-migration-dawn.webp', alt: 'Wildebeest in the golden light of dawn'}, {src: '/assets/envato/ngorongoro-lakeshore.webp', alt: 'Zebras and wildebeest beside the lake in Ngorongoro Crater'}, {src: '/assets/envato/zanzibar-channel-dhow.webp', alt: 'A dhow sailing in the Zanzibar Channel'}],
  }),
  createTrip({
    title: '6 Days Kilimanjaro Marangu Route', slug: '6-days-marangu-route-climb', tripType: 'mountain-trekking',
    summary: 'A six-day Marangu Route climb using mountain huts, with a dedicated acclimatisation day and BBM’s local summit team.',
    days: 6, nights: 5, startingPrice: 1250,
    coverImage: {src: '/assets/travel-styles/kilimanjaro-trekkers.jpg', alt: 'Trekkers on the Marangu Route of Mount Kilimanjaro'},
    atAGlance: ['kilimanjaro', 'mountain-trekking', 'summit-attempt', 'private-guide', 'adventure'],
    overview: 'Marangu is Kilimanjaro’s only main route with hut accommodation. The trail uses the same side of the mountain for ascent and descent, moving from rainforest through moorland and alpine desert. This six-day version adds an acclimatisation walk from Horombo Hut rather than attempting the shorter five-day schedule.',
    highlights: ['Mountain-hut accommodation', 'Extra acclimatisation day at Horombo', 'Private BBM guide and support crew', 'Summit attempt via Gilman’s Point'],
    itinerary: [
      {locations: ['kilimanjaro'], description: 'Complete registration at Marangu Gate and climb through montane forest to Mandara Hut.', activities: ['mountain-hike'], meals: ['lunch', 'dinner'], overnightType: 'mountain-hut', accommodationName: 'Mandara Hut'},
      {locations: ['kilimanjaro'], description: 'Leave the forest for open moorland, with views toward Mawenzi and Kibo on the way to Horombo.', activities: ['mountain-hike'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'mountain-hut', accommodationName: 'Horombo Hut'},
      {locations: ['kilimanjaro'], description: 'Take an acclimatisation hike toward Zebra Rocks, returning lower to Horombo for rest and hydration.', activities: ['mountain-hike', 'free-time'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'mountain-hut', accommodationName: 'Horombo Hut'},
      {locations: ['kilimanjaro'], description: 'Cross the alpine saddle between Mawenzi and Kibo at a deliberately slow pace to reach Kibo Hut.', activities: ['mountain-hike'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'mountain-hut', accommodationName: 'Kibo Hut'},
      {locations: ['kilimanjaro'], description: 'Begin before midnight, climb through Gilman’s Point to Uhuru Peak when conditions allow, then descend to Horombo.', activities: ['summit-attempt', 'mountain-hike'], meals: ['breakfast', 'lunch', 'dinner'], overnightType: 'mountain-hut', accommodationName: 'Horombo Hut'},
      {locations: ['kilimanjaro'], description: 'Descend through the forest to Marangu Gate for certificates and the private transfer back to your hotel.', activities: ['mountain-hike', 'departure-transfer'], meals: ['breakfast', 'lunch'], overnightType: 'no-overnight'},
    ],
    gallery: [{src: '/assets/travel-styles/kilimanjaro-trekkers.jpg', alt: 'Trekkers climbing rocky ground on Kilimanjaro'}, {src: '/assets/envato/kilimanjaro-landscape.webp', alt: 'Snow-capped Kilimanjaro above the plains'}, {src: '/assets/envato/kilimanjaro-horombo.webp', alt: 'Trail from Horombo Huts on Mount Kilimanjaro'}],
  }),
] as const

const badgeLabel: Record<string, string> = {'best-seller': 'Best Seller', new: 'New', 'family-favourite': 'Family Favourite', 'luxury-pick': 'Luxury Pick'}

export function getLocalTrip(slug: string): TripPageData | null {
  const trip = localTrips.find((item) => item.slug === slug)
  if (!trip) return null

  const relatedTrips: RelatedTrip[] = localTrips
    .filter((item) => item.slug !== slug)
    .sort((left, right) => Number(right.tripType === trip.tripType) - Number(left.tripType === trip.tripType))
    .slice(0, 3)
    .map((item) => ({_id: item._id, title: item.title, slug: item.slug, tripType: item.tripType, coverImage: item.coverImage, days: item.days, nights: item.nights, startingPrice: item.startingPrice}))

  return {...trip, relatedTrips}
}

export function getLocalTripSlugs() {
  return localTrips.map(({slug}) => ({slug}))
}

export function getLocalJourneyList(): readonly Journey[] {
  return localTrips.map((trip) => ({
    slug: trip.slug,
    category: trip.tripType,
    tag: trip.badge ? badgeLabel[trip.badge] : undefined,
    duration: `${trip.days} Days / ${trip.nights} Nights`,
    title: trip.title,
    description: trip.summary,
    price: `${new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0}).format(trip.startingPrice)} USD`,
    image: trip.coverImage?.src,
  }))
}
