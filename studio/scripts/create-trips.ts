import {getCliClient} from 'sanity/cli'

type Day = {
  locations: string[]
  description: string
  activities: string[]
  meals: string[]
  overnightType: string
  accommodationName?: string
}

type TripInput = {
  title: string
  slug: string
  tripType: 'mountain-trekking' | 'wildlife-safari'
  badge?: string
  summary: string
  days: number
  nights: number
  startingPrice: number
  atAGlance: string[]
  overview: string
  highlights: string[]
  itinerary: Day[]
  included?: string[]
  excluded?: string[]
  extraIncluded: string[]
  extraExcluded: string[]
}

const client = getCliClient({apiVersion: '2026-08-10'})

const safariIncluded = [
  'private-4x4',
  'professional-guide',
  'airport-transfers',
  'park-fees',
  'concession-fees',
  'full-board-meals',
  'accommodation',
  'unlimited-game-drives',
  'bottled-water',
]

const standardExcluded = [
  'international-flights',
  'visa-fees',
  'travel-insurance',
  'tips-gratuities',
  'alcoholic-drinks',
  'laundry',
]

const allMonths = [
  'jan',
  'feb',
  'mar',
  'apr',
  'may',
  'jun',
  'jul',
  'aug',
  'sep',
  'oct',
  'nov',
  'dec',
]

const day = (input: Day, index: number) => ({
  _type: 'itineraryDay',
  _key: `day-${index + 1}`,
  ...input,
})

const rates = (price: number) => {
  const round = (value: number) => Math.round(value / 10) * 10

  return [
    {
      _type: 'seasonalRate',
      _key: 'low',
      season: 'low',
      months: ['apr', 'may'],
      priceForTwo: round(price * 1.1),
      priceForFour: price,
      priceForSixPlus: round(price * 0.88),
    },
    {
      _type: 'seasonalRate',
      _key: 'high',
      season: 'high',
      months: allMonths.filter(
        (month) => !['apr', 'may', 'jul', 'aug', 'sep', 'dec'].includes(month),
      ),
      priceForTwo: round(price * 1.25),
      priceForFour: round(price * 1.12),
      priceForSixPlus: round(price),
    },
    {
      _type: 'seasonalRate',
      _key: 'peak',
      season: 'peak',
      months: ['jul', 'aug', 'sep', 'dec'],
      priceForTwo: round(price * 1.45),
      priceForFour: round(price * 1.28),
      priceForSixPlus: round(price * 1.14),
    },
  ]
}

const safariStayOptions = [
  {
    _type: 'accommodationOption',
    _key: 'classic',
    level: 'classic',
    description:
      'Practical tented camps and smaller lodges with ensuite facilities, attentive hosts, and a location chosen to keep transfer time sensible.',
    packageNote: 'Included in the standard itinerary',
  },
  {
    _type: 'accommodationOption',
    _key: 'comfort',
    level: 'comfort',
    description:
      'Characterful lodges and well-appointed camps with larger rooms, inviting shared spaces, and reliable service after a full day in the parks.',
    packageNote: 'Comfort upgrade available on request',
  },
  {
    _type: 'accommodationOption',
    _key: 'luxury',
    level: 'luxury',
    description:
      'Intimate premium camps or lodges selected for privacy, thoughtful dining, and generous space between game drives.',
    packageNote: 'Premium stay option available',
  },
]

const mountainStayOptions = [
  {
    _type: 'accommodationOption',
    _key: 'classic',
    level: 'classic',
    description:
      'Well-maintained mountain tents, private dining support, and camp locations chosen to support a steady acclimatisation schedule on the route.',
    packageNote: 'Included in the standard climbing package',
  },
  {
    _type: 'accommodationOption',
    _key: 'comfort',
    level: 'comfort',
    description:
      'A comfortable Arusha hotel before and after the trek, with enhanced camp support and a careful pre-climb briefing for the mountain days.',
    packageNote: 'Comfort upgrade available in Arusha',
  },
  {
    _type: 'accommodationOption',
    _key: 'luxury',
    level: 'luxury',
    description:
      'Private Arusha accommodation, dedicated transfers, and personalised pre- and post-climb support while the mountain route remains camp-based.',
    packageNote: 'Premium support option available',
  },
]

const makeTrip = (input: TripInput) => ({
  _type: 'trip',
  title: input.title,
  slug: {_type: 'slug', current: input.slug},
  tripType: input.tripType,
  ...(input.badge ? {badge: input.badge} : {}),
  summary: input.summary,
  days: input.days,
  nights: input.nights,
  startingPrice: input.startingPrice,
  atAGlance: input.atAGlance,
  overview: input.overview,
  highlights: input.highlights,
  itinerary: input.itinerary.map(day),
  seasonalRates: rates(input.startingPrice),
  included: input.included ?? safariIncluded,
  extraIncluded: input.extraIncluded,
  excluded: input.excluded ?? standardExcluded,
  extraExcluded: input.extraExcluded,
  accommodationOptions:
    input.tripType === 'mountain-trekking' ? mountainStayOptions : safariStayOptions,
  gallery: [],
})

const trips: TripInput[] = [
  {
    title: '7 Days Kilimanjaro National Park Trek',
    slug: '7-days-kilimanjaro-national-park-trek',
    tripType: 'mountain-trekking',
    badge: 'new',
    summary:
      'A scenic seven-day Lemosho Route trek with measured acclimatisation, a dedicated mountain crew, and a supported summit attempt on Kilimanjaro.',
    days: 7,
    nights: 6,
    startingPrice: 2250,
    atAGlance: ['kilimanjaro', 'mountain-trekking', 'summit-attempt', 'private-guide', 'adventure'],
    overview:
      'A seven-day Kilimanjaro National Park trek following the scenic Lemosho Route, which the source material identifies as one of the mountain’s most rewarding approaches. The route climbs from rainforest through heath and alpine desert before the final summit attempt, allowing time to experience Kilimanjaro’s remarkable ecological zones rather than simply rushing upward. A licensed guide, mountain crew, and a measured acclimatisation plan support the journey from arrival in Moshi to the descent at Mweka Gate.',
    highlights: [
      'Scenic Lemosho Route through Kilimanjaro’s changing ecosystems',
      'Professional guide and dedicated mountain support crew',
      'A seven-day itinerary that gives acclimatisation time priority',
      'Private transfers and briefing before the climb begins',
    ],
    itinerary: [
      {
        locations: ['kilimanjaro'],
        description:
          'After a full briefing and gear check in Moshi or Arusha, transfer to Londorossi Gate to complete registration. Drive to the Lemosho trailhead and begin walking through rich montane rainforest, where colobus monkeys and forest birds are often seen. The first camp at Mti Mkubwa is deliberately short, giving you time to settle into the rhythm of the mountain and meet the crew who will support the trek.',
        activities: ['airport-transfer', 'mountain-hike'],
        meals: ['lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Mti Mkubwa Camp',
      },
      {
        locations: ['kilimanjaro'],
        description:
          'Leave the forest and climb into moorland, where giant heather and volcanic views replace the dense canopy. The route reaches the Shira Plateau, one of the highest plateaus on the mountain, with the summit massif appearing ahead on clear afternoons. Your guide keeps the pace slow and conversational so that the altitude change is managed carefully.',
        activities: ['mountain-hike'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Shira 1 Camp',
      },
      {
        locations: ['kilimanjaro'],
        description:
          'Cross the open Shira Plateau towards the Lava Tower area. Today is designed around the important principle of climbing higher and sleeping lower: you gain altitude during the day, then descend to Barranco Camp beneath its dramatic volcanic wall. The changing terrain offers broad views over the western side of Kilimanjaro and helps your guide assess how everyone is adapting.',
        activities: ['mountain-hike'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Barranco Camp',
      },
      {
        locations: ['kilimanjaro'],
        description:
          'Start with the Barranco Wall, a hands-on but non-technical scramble that rewards you with wide views across the southern glaciers. Continue across valleys and ridgelines to Karanga Camp, arriving in time for lunch and a quiet afternoon. The shorter distance gives your body time to recover while keeping you high enough for acclimatisation.',
        activities: ['mountain-hike'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Karanga Camp',
      },
      {
        locations: ['kilimanjaro'],
        description:
          'Hike steadily to Barafu Camp, the final base before the summit. The landscape is now stark alpine desert, with the summit slopes rising above camp. Arrive early enough to rest, eat, prepare warm layers and headlamps, and receive a detailed overnight briefing from your guide. An early night is essential before the ascent begins shortly after midnight.',
        activities: ['mountain-hike', 'free-time'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Barafu Camp',
      },
      {
        locations: ['kilimanjaro'],
        description:
          'Begin the summit attempt in the early hours, climbing slowly by headlamp towards Stella Point and then Uhuru Peak, Africa’s highest point. After time for photographs and the achievement to sink in, descend carefully to Barafu for a short rest before continuing through changing vegetation to Mweka Camp. This is the longest and most demanding day, so your crew will keep the focus on safe pacing, warmth, and hydration.',
        activities: ['summit-attempt', 'mountain-hike'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Mweka Camp',
      },
      {
        locations: ['kilimanjaro'],
        description:
          'Make the final descent through rainforest to Mweka Gate, where you receive your summit certificate and say goodbye to the mountain crew. A private transfer returns you to Moshi or Arusha for a shower, recovery meal, and onward plans. Your team can also arrange a safari or Zanzibar extension if you would like to continue your Tanzania journey.',
        activities: ['mountain-hike', 'departure-transfer', 'optional-extension'],
        meals: ['breakfast', 'lunch'],
        overnightType: 'no-overnight',
      },
    ],
    extraIncluded: [
      'Kilimanjaro park entry and camping fees',
      'Mountain crew wages, meals, and rescue provision',
      'Pre-climb briefing and private gate transfers',
    ],
    extraExcluded: ['Personal trekking gear rental and guide or porter gratuities'],
  },
  {
    title: '3 Days Northern Circuit Safari',
    slug: '3-days-northern-circuit-safari',
    tripType: 'wildlife-safari',
    badge: 'new',
    summary:
      'A compact private safari linking Tarangire, the Ngorongoro Crater, and Lake Manyara from Arusha.',
    days: 3,
    nights: 2,
    startingPrice: 1350,
    atAGlance: [
      'private-4x4-safari',
      'tarangire',
      'ngorongoro',
      'lake-manyara',
      'big-five',
      'birdwatching',
    ],
    overview:
      'This concise private safari follows the classic northern Tanzania route from Arusha through Tarangire, the Ngorongoro Crater, and Lake Manyara. Each park contributes a different landscape: baobab country and elephants in Tarangire, the concentrated wildlife of the crater floor, then forest and lake-edge habitats at Manyara. It is a practical choice for travellers with limited time who still want three distinct national-park experiences and a guide who can shape the day around current sightings.',
    highlights: [
      'Three northern Tanzania parks in one well-paced route',
      'Private 4×4 vehicle and professional driver-guide',
      'Full crater descent with a picnic lunch on the floor',
      'Tarangire elephants, crater wildlife, and Manyara birdlife',
    ],
    itinerary: [
      {
        locations: ['arusha', 'tarangire'],
        description:
          'Leave Arusha after breakfast for Tarangire National Park. The drive opens into broad grassland, ancient baobabs, and the Tarangire River corridor, where elephant herds often gather in the dry season. Spend the afternoon on a private game drive looking for giraffe, buffalo, zebras, and the park’s rich birdlife. Later continue to the Karatu highlands for dinner and an overnight close to the following day’s crater descent.',
        activities: ['scenic-drive', 'afternoon-game-drive'],
        meals: ['lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Karatu area lodge',
      },
      {
        locations: ['ngorongoro'],
        description:
          'Depart Karatu early and enter the Ngorongoro Conservation Area for a full day on the crater floor. The enclosed caldera concentrates grassland, woodland, lakes, and swamps into one remarkable game-viewing area. Your guide will look for lion, buffalo, elephant, hippo, and, with luck, black rhino, while flamingos often gather around Lake Magadi. Enjoy a picnic lunch at the designated site before returning to the Karatu area for the night.',
        activities: ['morning-game-drive', 'full-day-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Karatu area lodge',
      },
      {
        locations: ['lake-manyara', 'arusha'],
        description:
          'Travel to Lake Manyara National Park for a final game drive through groundwater forest, acacia woodland, and the open lakeshore. Look for blue monkeys, baboons, large buffalo, and a varied mix of waterbirds; wildlife is viewed at the pace the conditions allow. After lunch, return to Arusha, where the safari concludes or connects with your onward flight, Kilimanjaro climb, or Zanzibar extension.',
        activities: ['morning-game-drive', 'scenic-drive', 'departure-transfer'],
        meals: ['breakfast', 'lunch'],
        overnightType: 'no-overnight',
      },
    ],
    extraIncluded: [
      'Ngorongoro Crater descent permit',
      'Picnic lunch during the crater game drive',
      'Safari briefing before departure',
    ],
    extraExcluded: ['Optional Maasai community visit and personal purchases'],
  },
  {
    title: '4 Days Northern Circuit Safari',
    slug: '4-days-northern-circuit-safari',
    tripType: 'wildlife-safari',
    badge: 'best-seller',
    summary:
      'A four-day private journey through the Serengeti, Ngorongoro Crater, and Lake Manyara.',
    days: 4,
    nights: 3,
    startingPrice: 1850,
    atAGlance: [
      'private-4x4-safari',
      'serengeti',
      'ngorongoro',
      'lake-manyara',
      'game-drives',
      'big-five',
    ],
    overview:
      'A four-day northern circuit safari designed around Tanzania’s most sought-after wildlife areas: the Serengeti, the Ngorongoro Crater, and Lake Manyara. The route gives the Serengeti a proper full day rather than a brief drive-through, then continues through the highlands for a crater descent before the final Lake Manyara visit. With a private guide and vehicle throughout, it offers strong wildlife time without asking you to cover the whole circuit at an exhausting pace.',
    highlights: [
      'A full Serengeti game-drive day with flexible timing',
      'Private route from Arusha to departure',
      'Ngorongoro Crater descent and Lake Manyara visit',
      'Three contrasting habitats in four carefully planned days',
    ],
    itinerary: [
      {
        locations: ['arusha', 'serengeti'],
        description:
          'Set out from Arusha towards the Serengeti, travelling through the Ngorongoro highlands and into the wide plains of the national park. The journey is part of the experience, with changing scenery and an en-route game drive once you enter the Serengeti. Arrive at camp in time to settle in, watch the evening light fade over the savannah, and hear your guide’s plan for the next full day of wildlife viewing.',
        activities: ['scenic-drive', 'afternoon-game-drive'],
        meals: ['lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Central Serengeti camp',
      },
      {
        locations: ['serengeti'],
        description:
          'Spend the full day exploring the Serengeti with your private guide. Start early while predators are active, then follow fresh tracks, water sources, granite kopjes, and current wildlife reports instead of a fixed circuit. Depending on the season, you may encounter resident big cats, large herds on the plains, and remarkable birdlife. Pause for a picnic lunch in the bush and return to camp in the late afternoon or after a quiet sundowner stop.',
        activities: ['morning-game-drive', 'full-day-game-drive', 'bush-lunch', 'sundowner'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'tented-camp',
        accommodationName: 'Central Serengeti camp',
      },
      {
        locations: ['serengeti', 'ngorongoro'],
        description:
          'After a final morning drive in the Serengeti, continue east through the Ngorongoro Conservation Area. Descend into the crater for an afternoon game drive among grassland, seasonal lakes, and the permanent water of the hippo pools. The floor’s compact ecosystem makes this one of Tanzania’s best places to look for buffalo, lion, elephant, and black rhino. Climb back to the highlands and continue to the Karatu area for dinner and overnight.',
        activities: ['morning-game-drive', 'scenic-drive', 'afternoon-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Karatu area lodge',
      },
      {
        locations: ['lake-manyara', 'arusha'],
        description:
          'Visit Lake Manyara National Park in the morning, moving through its lush groundwater forest and along the lake edge before beginning the drive back to Arusha. This final park brings a different feel to the trip, with baboons, giraffe, buffalo, and abundant birdlife among the species your guide may find. Stop for lunch en route and arrive in Arusha in time for your onward arrangements or a tailored extension.',
        activities: ['morning-game-drive', 'scenic-drive', 'departure-transfer'],
        meals: ['breakfast', 'lunch'],
        overnightType: 'no-overnight',
      },
    ],
    extraIncluded: [
      'Ngorongoro Crater descent permit',
      'Picnic lunches on full-day and transfer days',
      'Safari briefing before departure',
    ],
    extraExcluded: ['Optional hot-air balloon flight and Maasai community visit'],
  },
  {
    title: '5 Days Classic Northern Circuit Safari',
    slug: '5-days-classic-northern-circuit-safari',
    tripType: 'wildlife-safari',
    badge: 'new',
    summary:
      'A five-day lodge safari pairing an Arusha arrival with Ngorongoro, Lake Manyara, and two rewarding days in Tarangire.',
    days: 5,
    nights: 4,
    startingPrice: 2350,
    atAGlance: [
      'private-4x4-safari',
      'ngorongoro',
      'lake-manyara',
      'tarangire',
      'big-five',
      'luxury-lodges',
    ],
    overview:
      'This classic northern circuit itinerary combines a gentle arrival in Arusha with three distinctive wildlife areas. Descend into the Ngorongoro Crater in search of the Big Five, explore Lake Manyara’s forest and lakeshore habitats, then give Tarangire the time it deserves with two days among baobabs, elephant herds, and productive wetlands. Lodge accommodation and a private vehicle keep the journey comfortable while the final morning remains flexible around your flight schedule.',
    highlights: [
      'Ngorongoro Crater descent with a chance to look for black rhino',
      'Lake Manyara birdlife and varied groundwater-forest habitat',
      'Two days in Tarangire for elephants, baobabs, and quieter game viewing',
      'Private airport transfers and comfortable lodge stays',
    ],
    itinerary: [
      {
        locations: ['arusha'],
        description:
          'Arrive at Kilimanjaro International Airport, meet your professional guide, and transfer privately to your Arusha hotel. Use the afternoon or evening to rest after the flight and enjoy your first taste of Tanzania. Your guide will introduce the route, discuss the next morning’s departure, and note the wildlife you are especially hoping to see.',
        activities: ['arrival', 'airport-transfer', 'free-time'],
        meals: ['dinner'],
        overnightType: 'hotel',
        accommodationName: 'Arusha hotel',
      },
      {
        locations: ['arusha', 'ngorongoro', 'lake-manyara'],
        description:
          'Leave Arusha with your private guide and travel to the Ngorongoro Conservation Area. Descend to the crater floor for a game drive across grassland, woodland, and the lakeshore, looking for lion, buffalo, elephant, hippo, and, with luck, black rhino. After a picnic lunch and a full day in the caldera, continue to the Lake Manyara area for dinner and overnight.',
        activities: ['scenic-drive', 'full-day-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Lake Manyara area lodge',
      },
      {
        locations: ['lake-manyara', 'tarangire'],
        description:
          'Explore Lake Manyara National Park, where groundwater forest, acacia woodland, and the soda-lake margin support primates, elephants, buffalo, and abundant birdlife. Your guide will also watch for the park’s famously elusive tree-climbing lions. After the game drive, travel on to the Tarangire area and settle into your lodge for the night.',
        activities: ['full-day-game-drive', 'scenic-drive'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Tarangire area lodge',
      },
      {
        locations: ['tarangire'],
        description:
          'Spend a full day in Tarangire National Park, following the river, baobab country, and seasonal swamps with your private guide. Elephant herds are a signature sight, while lion, leopard, cheetah, and an exceptional variety of birds may also be encountered. The flexible day allows time to linger at good sightings before returning to your lodge for a final safari dinner.',
        activities: ['morning-game-drive', 'full-day-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Tarangire area lodge',
      },
      {
        locations: ['tarangire', 'arusha'],
        description:
          'Enjoy a relaxed final morning and, when flight timings allow, fit in one last Tarangire game drive. Your guide will then transfer you to Kilimanjaro International Airport in time for departure. A Zanzibar beach stay or Kilimanjaro climb can be added if you would like to extend the journey.',
        activities: ['morning-game-drive', 'departure-transfer', 'optional-extension'],
        meals: ['breakfast', 'lunch'],
        overnightType: 'no-overnight',
      },
    ],
    extraIncluded: [
      'Ngorongoro Crater descent permit',
      'Picnic lunches during full-day game drives',
      'Safari briefing on arrival in Arusha',
    ],
    extraExcluded: [
      'Optional Zanzibar or Kilimanjaro extension',
      'Any government-mandated park-fee increases after booking',
    ],
  },
  {
    title: '6 Days Northern Circuit Safari',
    slug: '6-days-northern-circuit-safari',
    tripType: 'wildlife-safari',
    badge: 'new',
    summary:
      'A six-day northern Tanzania safari combining Lake Manyara, Olduvai Gorge, the Serengeti, Ngorongoro Crater, and Tarangire.',
    days: 6,
    nights: 5,
    startingPrice: 2800,
    atAGlance: [
      'private-4x4-safari',
      'serengeti',
      'ngorongoro',
      'lake-manyara',
      'tarangire',
      'big-five',
    ],
    overview:
      'A complete six-day road safari through the northern circuit, beginning with an Arusha welcome and moving through Lake Manyara, the Ngorongoro highlands, Olduvai Gorge, the Serengeti, and Tarangire. The route balances wildlife with a window into early human history and includes a full day on the Serengeti plains. It suits travellers who want to experience the circuit’s major landscapes without adding a separate pre-safari arrival day.',
    highlights: [
      'Lake Manyara, Serengeti, Ngorongoro, and Tarangire in one route',
      'Historical stop at Olduvai Gorge in the Ngorongoro Conservation Area',
      'A full Serengeti game-drive day with a hot lunch break at the lodge',
      'Private guide, 4×4 vehicle, and full-board safari meals',
    ],
    itinerary: [
      {
        locations: ['arusha'],
        description:
          'Meet your guide on arrival at Kilimanjaro International Airport and transfer privately to Arusha. The team will brief you on the full safari route, answer practical questions, and help you prepare for the following morning’s departure. Spend the rest of the day at leisure and overnight in Arusha.',
        activities: ['arrival', 'airport-transfer', 'free-time'],
        meals: ['dinner'],
        overnightType: 'hotel',
        accommodationName: 'Arusha hotel',
      },
      {
        locations: ['arusha', 'lake-manyara'],
        description:
          'Depart Arusha after breakfast for Lake Manyara National Park beneath the Great Rift Valley escarpment. Explore the groundwater forest, woodland, and alkaline lake, looking for elephant, buffalo, baboon, yellow-billed stork, heron, and flamingo. Your guide will also search for the tree-climbing lions for which the park is known before you continue to your nearby lodge.',
        activities: ['scenic-drive', 'full-day-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Lake Manyara area lodge',
      },
      {
        locations: ['ngorongoro', 'serengeti'],
        description:
          'Drive through the Ngorongoro Conservation Area towards Olduvai Gorge, where discoveries by the Leakey family helped illuminate early human evolution. After the historical visit and picnic lunch, continue across the changing landscape into Serengeti National Park. Enjoy an en-route game drive before reaching your lodge or camp for the evening.',
        activities: ['scenic-drive', 'cultural-visit', 'afternoon-game-drive'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Central Serengeti lodge or camp',
      },
      {
        locations: ['serengeti'],
        description:
          'Set out early for a full day on the Serengeti plains. Follow wildlife activity across the Seronera area and surrounding habitats, where lion, leopard, cheetah, elephant, buffalo, giraffe, zebra, wildebeest, hyena, and many bird species may be found. Pause at the lodge for a hot lunch, then return to the park until late afternoon.',
        activities: ['morning-game-drive', 'full-day-game-drive'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Central Serengeti lodge or camp',
      },
      {
        locations: ['serengeti', 'ngorongoro', 'lake-manyara'],
        description:
          'Leave the Serengeti with packed lunches, game viewing as you travel towards Ngorongoro. Descend into the crater for an afternoon among its concentrated wildlife and dramatic scenery, with a chance to look for the Big Five and the rarely seen black rhino. Later continue to the Lake Manyara area for dinner and overnight.',
        activities: ['morning-game-drive', 'scenic-drive', 'afternoon-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Lake Manyara area lodge',
      },
      {
        locations: ['lake-manyara', 'tarangire', 'arusha'],
        description:
          'After breakfast, travel to Tarangire National Park for a final game drive among baobabs, riverine habitat, and seasonal swamps. Look for elephant herds as well as giraffe, lion, leopard, cheetah, and rich birdlife. After the game drive, continue to Kilimanjaro International Airport in time for your onward flight.',
        activities: ['scenic-drive', 'full-day-game-drive', 'departure-transfer'],
        meals: ['breakfast', 'lunch'],
        overnightType: 'no-overnight',
      },
    ],
    extraIncluded: [
      'Ngorongoro Crater descent permit',
      'Olduvai Gorge historical visit',
      'Picnic lunches on transfer and game-drive days',
    ],
    extraExcluded: ['Optional activities and any government-mandated park-fee increases'],
  },
  {
    title: '6 Days Classic Birding Tour in the Northern Circuit',
    slug: '6-days-classic-birding-tour-northern-circuit',
    tripType: 'wildlife-safari',
    badge: 'new',
    summary:
      'A specialist six-day birding journey through Arusha, Tarangire, Lake Manyara, the Ngorongoro Crater, and the highlands.',
    days: 6,
    nights: 5,
    startingPrice: 2650,
    atAGlance: [
      'private-4x4-safari',
      'birdwatching',
      'arusha',
      'tarangire',
      'lake-manyara',
      'ngorongoro',
    ],
    overview:
      'Designed for travellers who want birding to set the pace, this specialist route visits five productive habitats across northern Tanzania with a professional bird guide. Forest and montane species in Arusha National Park lead into Tarangire’s dry-country birds, Lake Manyara’s groundwater forest and wetlands, the Ngorongoro Crater floor, and a final walking experience in the highlands. The safari starts and ends in Arusha, with airport transfers and pre-tour accommodation available separately.',
    highlights: [
      'Professional bird guide throughout the six-day safari',
      'Arusha National Park, home to more than 450 recorded bird species',
      'Two full Tarangire days for dry-country birds and wildlife',
      'Escorted birding walk in the Ngorongoro highlands',
    ],
    itinerary: [
      {
        locations: ['arusha'],
        description:
          'After breakfast, meet your specialist guide and travel to Arusha National Park for the first birding day. Explore forest, lake, and montane habitats in search of species such as mustached warbler, bar-tailed trogon, Narina trogon, and tropical boubou, while also watching for the park’s larger wildlife. Return to the Arusha area for an overnight stay.',
        activities: ['birdwatching', 'full-day-game-drive'],
        meals: ['breakfast', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Arusha area lodge',
      },
      {
        locations: ['tarangire'],
        description:
          'Depart early for Tarangire National Park, combining focused birding with wildlife viewing among baobabs and elephant country. Your guide will look for species including ashy starling, yellow-collared lovebird, and rufous-tailed weaver, while leopard, lion, and a wide range of ungulates are also possible. Overnight at a lodge in the Tarangire area.',
        activities: ['birdwatching', 'full-day-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Tarangire Simba Lodge or Treetops Lodge',
      },
      {
        locations: ['tarangire', 'lake-manyara'],
        description:
          'Return to Tarangire on a different route to reach habitats not covered the day before. Search for additional bird species while also watching for waterbuck, antelope, giraffe, and other wildlife. Enjoy a picnic lunch inside the park, continue birding for a few more hours, then travel to the Lake Manyara area for dinner and overnight.',
        activities: ['birdwatching', 'full-day-game-drive', 'scenic-drive'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Lake Manyara area lodge',
      },
      {
        locations: ['lake-manyara', 'ngorongoro'],
        description:
          'Spend the day birding in Lake Manyara National Park, moving between groundwater forest, woodland, and lakeshore habitats. The park is also home to elephant, warthog, buffalo, and the elusive tree-climbing lion. In the late afternoon, continue to Karatu in the Ngorongoro highlands for dinner and overnight.',
        activities: ['birdwatching', 'full-day-game-drive', 'scenic-drive'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Farm of Dreams Lodge, Karatu',
      },
      {
        locations: ['ngorongoro'],
        description:
          'Take the short drive to the Ngorongoro entrance and descend roughly 600 metres to the crater floor. Spend the day identifying birds across grassland, wetland, and woodland habitats while also looking for lion, buffalo, elephant, hippo, and black rhino. Climb back to the highlands in the afternoon for a relaxed evening at the lodge.',
        activities: ['birdwatching', 'full-day-game-drive', 'bush-lunch'],
        meals: ['breakfast', 'lunch', 'dinner'],
        overnightType: 'lodge',
        accommodationName: 'Karatu area lodge',
      },
      {
        locations: ['ngorongoro', 'arusha'],
        description:
          'Drive to the Endoro entry point for a guided birding walk through the beautiful Ngorongoro highlands. An armed ranger and your professional guide escort the approximately three-and-a-half-hour walk, giving you a final chance to find highland species on foot. Return to the lodge for a hot lunch, then drive back to Arusha, where the tour ends.',
        activities: ['birdwatching', 'walking-safari', 'departure-transfer'],
        meals: ['breakfast', 'lunch'],
        overnightType: 'no-overnight',
      },
    ],
    included: safariIncluded.filter((item) => item !== 'airport-transfers'),
    excluded: [...standardExcluded, 'airport-transfers'],
    extraIncluded: [
      'Specialist professional bird guide',
      'Armed ranger escort for the Ngorongoro highlands walk',
      'Picnic lunches during full-day birding',
    ],
    extraExcluded: [
      'Pre- and post-safari accommodation',
      'Soft drinks and other beverages not listed as included',
    ],
  },
]

async function addMissingTrips() {
  const existingTrips = await client.fetch<Array<{slug: string}>>(
    '*[_type == "trip" && slug.current in $slugs]{"slug": slug.current}',
    {slugs: trips.map((trip) => trip.slug)},
  )
  const existingSlugs = new Set(existingTrips.map((trip) => trip.slug))
  const missingTrips = trips.filter((trip) => !existingSlugs.has(trip.slug))

  if (missingTrips.length === 0) {
    console.log('All itinerary trips already exist; no documents were created.')
    return
  }

  const transaction = client.transaction()
  for (const trip of missingTrips) transaction.create(makeTrip(trip))
  await transaction.commit()

  console.log(
    `Created ${missingTrips.length} missing trip document(s): ${missingTrips.map((trip) => trip.title).join(', ')}.`,
  )
}

addMissingTrips().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
