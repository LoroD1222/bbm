export type Destination = {
  slug: string
  name: string
  shortName: string
  region: string
  eyebrow: string
  summary: string
  image: string
  imageAlt: string
  intro: readonly string[]
  activities: readonly string[]
  wildlife: readonly string[]
  bestFor: readonly string[]
  tripSlugs: readonly string[]
}

export const destinations: readonly Destination[] = [
  {
    slug: 'serengeti-national-park',
    name: 'Serengeti National Park',
    shortName: 'Serengeti',
    region: 'Northern Tanzania',
    eyebrow: 'Endless plains · Great Migration',
    summary: 'Vast savannah, granite kopjes and one of the greatest concentrations of wildlife on Earth.',
    image: '/assets/figma/reference/destination-serengeti.png',
    imageAlt: 'Wildebeest crossing the Serengeti plains',
    intro: [
      'Serengeti National Park covers roughly 14,750 square kilometres of northern Tanzania. Its open grasslands, river corridors and rocky kopjes support exceptional wildlife viewing throughout the year.',
      'The park is best known for the Great Migration, when wildebeest, zebra and gazelle move through the wider Serengeti ecosystem in search of grazing and water. Lion, cheetah, leopard, elephant, giraffe and hyena are also seen across its distinct regions.',
    ],
    activities: ['Private game drives', 'Hot-air balloon safari', 'Birdwatching', 'Sundowners', 'Bush meals', 'Cultural visits'],
    wildlife: ['Wildebeest and zebra', 'Lion, leopard and cheetah', 'Elephant and giraffe', 'Hippo and crocodile', 'More than 500 bird species'],
    bestFor: ['First-time safari travellers', 'Wildlife photographers', 'Great Migration journeys', 'Longer northern-circuit safaris'],
    tripSlugs: ['great-migration-safari', 'serengeti-zanzibar-escape', 'tanzania-family-safari'],
  },
  {
    slug: 'ngorongoro-crater',
    name: 'Ngorongoro Crater',
    shortName: 'Ngorongoro',
    region: 'Northern Tanzania',
    eyebrow: 'Ancient caldera · Big game',
    summary: 'A vast volcanic caldera with grassland, forest and a remarkable density of resident wildlife.',
    image: '/assets/figma/reference/destination-ngorongoro.png',
    imageAlt: 'Wildlife on the floor of the Ngorongoro Crater',
    intro: [
      'Ngorongoro Crater is the world’s largest intact volcanic caldera. The crater floor spans about 264 square kilometres and combines open grassland, marsh, woodland and soda lake habitats.',
      'A descent road leads to a compact but wildlife-rich game-viewing area where lion, buffalo, elephant, hippo and black rhino may be encountered. The surrounding highlands add cool-climate scenery and an important cultural landscape to the experience.',
    ],
    activities: ['Crater game drives', 'Birdwatching', 'Highland walks', 'Photography', 'Cultural visits'],
    wildlife: ['Black rhino', 'Lion and spotted hyena', 'Elephant and buffalo', 'Wildebeest and zebra', 'Hippo and flamingo'],
    bestFor: ['Big-game viewing', 'Short northern safaris', 'Family journeys', 'Safari and Zanzibar combinations'],
    tripSlugs: ['3-days-northern-circuit-safari', 'tanzania-family-safari', 'romantic-tanzania-honeymoon'],
  },
  {
    slug: 'tarangire-national-park',
    name: 'Tarangire National Park',
    shortName: 'Tarangire',
    region: 'Northern Tanzania',
    eyebrow: 'Elephants · Baobab country',
    summary: 'A river-shaped landscape of old baobabs, seasonal wildlife gatherings and superb birdlife.',
    image: '/assets/figma/reference/destination-tarangire.png',
    imageAlt: 'Elephants and baobab trees in Tarangire National Park',
    intro: [
      'Tarangire lies around two hours from Arusha and is named for the river that sustains its wildlife. Rolling grassland, acacia woodland and monumental baobab trees give the park a character of its own.',
      'During the dry season the river attracts large elephant herds, zebra, wildebeest, buffalo and their predators. With more than 500 recorded bird species, Tarangire is also one of the strongest birding stops on the northern circuit.',
    ],
    activities: ['Day game drives', 'Night game drives', 'Walking safari', 'Birdwatching', 'Balloon safari'],
    wildlife: ['Large elephant herds', 'Lion, leopard and cheetah', 'Zebra and wildebeest', 'Giraffe and buffalo', 'More than 500 bird species'],
    bestFor: ['Elephant encounters', 'Birding', 'Dry-season safaris', 'A quieter northern-circuit start'],
    tripSlugs: ['3-days-northern-circuit-safari', 'tarangire-manyara-safari', 'luxury-tanzania-signature'],
  },
  {
    slug: 'lake-manyara-national-park',
    name: 'Lake Manyara National Park',
    shortName: 'Lake Manyara',
    region: 'Northern Tanzania',
    eyebrow: 'Rift Valley · Forest and lake',
    summary: 'A compact park where groundwater forest, floodplain and an alkaline lake meet beneath the escarpment.',
    image: '/assets/figma/reference/destination-manyara.png',
    imageAlt: 'Flamingos and wildlife at Lake Manyara',
    intro: [
      'Lake Manyara National Park stretches along the base of the Rift Valley escarpment. Its small area contains a surprising range of habitats, from groundwater forest and acacia woodland to open floodplain and lake shore.',
      'Elephant, buffalo, giraffe, baboon and zebra are regularly seen, while the lake and wetlands attract flamingos, pelicans, storks and many other waterbirds. Its location makes it an easy opening or closing stop on a northern safari.',
    ],
    activities: ['Game drives', 'Birdwatching', 'Guided walks', 'Treetop walkway', 'Forest hikes'],
    wildlife: ['Elephant and buffalo', 'Baboon and blue monkey', 'Giraffe and zebra', 'Flamingo and pelican', 'Tree-climbing lions may be seen'],
    bestFor: ['Short safaris', 'Birdwatchers', 'Families', 'Rift Valley scenery'],
    tripSlugs: ['3-days-northern-circuit-safari', 'tarangire-manyara-safari', 'tanzania-family-safari'],
  },
  {
    slug: 'arusha-national-park',
    name: 'Arusha National Park',
    shortName: 'Arusha',
    region: 'Northern Tanzania',
    eyebrow: 'Momella Lakes · Mount Meru',
    summary: 'A close-to-town mix of montane forest, crater scenery, lakes and the slopes of Mount Meru.',
    image: '/assets/figma/reference/destination-arusha.png',
    imageAlt: 'Mount Meru rising above Arusha National Park',
    intro: [
      'Arusha National Park is a convenient wilderness close to the safari capital. Its 137 square kilometres include the Momella Lakes, Ngurdoto Crater, highland forest and the lower slopes of Mount Meru.',
      'Giraffe, zebra, buffalo and black-and-white colobus monkeys are highlights. Canoeing, walking safaris and forest hikes make the park especially appealing to travellers who want an active introduction to Tanzania.',
    ],
    activities: ['Canoeing on the Momella Lakes', 'Walking safari', 'Day game drive', 'Cycling', 'Birdwatching', 'Mount Meru trekking'],
    wildlife: ['Black-and-white colobus monkey', 'Giraffe and zebra', 'Buffalo and bushbuck', 'Flamingo and waterbirds', 'More than 400 bird species'],
    bestFor: ['Arrival-day exploration', 'Active travellers', 'Birdwatchers', 'Pre-climb acclimatisation'],
    tripSlugs: ['4-days-northern-circuit-safari', '6-days-marangu-route-climb'],
  },
  {
    slug: 'kilimanjaro-national-park',
    name: 'Kilimanjaro National Park',
    shortName: 'Kilimanjaro',
    region: 'Northern Tanzania',
    eyebrow: '5,895 metres · Roof of Africa',
    summary: 'Africa’s highest mountain, rising through rainforest, heath, alpine desert and summit ice.',
    image: '/assets/figma/reference/destination-kilimanjaro.png',
    imageAlt: 'Snow-capped Mount Kilimanjaro above Tanzania',
    intro: [
      'Mount Kilimanjaro reaches 5,895 metres and is the highest mountain in Africa. The protected landscape changes dramatically with altitude, moving from montane forest through heath and moorland into alpine desert and the summit zone.',
      'Routes differ in scenery, duration, accommodation and acclimatisation profile. BBM plans the climb around a measured pace, mountain safety and the route that best matches each trekker’s experience and available time.',
    ],
    activities: ['Multi-day mountain trekking', 'Nature walks', 'Birdwatching', 'Camping', 'Pre-climb briefing and gear checks'],
    wildlife: ['Colobus and blue monkeys', 'Duiker and bushbuck', 'Cape buffalo in the forest', 'Occasional elephant', 'High-altitude birdlife'],
    bestFor: ['Summit-focused travellers', 'Active holidays', 'Small private groups', 'Safari and climb combinations'],
    tripSlugs: ['7-days-kilimanjaro-national-park-trek', '6-days-marangu-route-climb'],
  },
  {
    slug: 'zanzibar-island',
    name: 'Zanzibar Island',
    shortName: 'Zanzibar',
    region: 'Indian Ocean',
    eyebrow: 'Stone Town · Indian Ocean',
    summary: 'White-sand beaches, coral water, spice history and the winding lanes of Stone Town.',
    image: '/assets/figma/reference/destination-zanzibar.png',
    imageAlt: 'Traditional dhow sailing off Zanzibar',
    intro: [
      'Zanzibar pairs warm Indian Ocean beaches with a deep cultural history. Days can be as unhurried as a swim and a shaded lunch, or filled with reef excursions, spice farms and coastal villages.',
      'Stone Town adds carved doors, rooftop sunsets and layers of Swahili, Arab, Indian and European heritage. The island is easily combined with a mainland safari for a contrasting final chapter.',
    ],
    activities: ['Stone Town walking tour', 'Snorkelling and diving', 'Dhow sailing', 'Spice-farm visit', 'Jozani Forest walk', 'Beach time'],
    wildlife: ['Red colobus monkey', 'Dolphins and reef fish', 'Sea turtles', 'Coastal birdlife', 'Coral-reef ecosystems'],
    bestFor: ['Post-safari relaxation', 'Honeymoons', 'Families', 'Culture and food'],
    tripSlugs: ['zanzibar-beach-escape', 'serengeti-zanzibar-escape', 'romantic-tanzania-honeymoon'],
  },
  {
    slug: 'pemba-island',
    name: 'Pemba Island',
    shortName: 'Pemba',
    region: 'Zanzibar Archipelago',
    eyebrow: 'Quiet shores · Deep-water reefs',
    summary: 'A greener, quieter island known for clove country, mangroves and rewarding diving.',
    image: '/assets/figma/reference/destination-pemba.png',
    imageAlt: 'Tropical shoreline on Pemba Island',
    intro: [
      'Pemba is the quieter northern island of the Zanzibar Archipelago. Its deeply cut coastline, forested interior and offshore reefs suit travellers who value space and a slower rhythm.',
      'The island works best as a deliberate extension rather than a hurried stop: time can be divided between reef activities, village visits, clove-growing landscapes and quiet lodge days.',
    ],
    activities: ['Diving and snorkelling', 'Mangrove excursions', 'Village visits', 'Clove-farm visits', 'Beach relaxation'],
    wildlife: ['Reef fish and coral', 'Sea turtles', 'Pemba flying fox', 'Coastal and forest birds', 'Marine life in the Pemba Channel'],
    bestFor: ['Experienced divers', 'Quiet beach stays', 'Return visitors to Tanzania', 'Remote island escapes'],
    tripSlugs: ['zanzibar-beach-escape', 'romantic-tanzania-honeymoon'],
  },
  {
    slug: 'nyerere-national-park',
    name: 'Nyerere National Park',
    shortName: 'Nyerere',
    region: 'Southern Tanzania',
    eyebrow: 'Rufiji River · Vast wilderness',
    summary: 'A remote southern landscape of river channels, lakes, woodland and expansive wildlife country.',
    image: '/assets/figma/pages/trip-11.png',
    imageAlt: 'River and wildlife landscape in southern Tanzania',
    intro: [
      'Nyerere National Park protects an immense tract of southern Tanzania shaped by the Rufiji River and a chain of lakes. Its scale and lower visitor numbers create a very different rhythm from the northern circuit.',
      'Game drives can be combined with boat safaris and guided walks. Elephant, buffalo, lion, hippo, crocodile and African wild dog are among the park’s notable wildlife.',
    ],
    activities: ['Game drives', 'Boat safari', 'Guided walking safari', 'Birdwatching', 'Fly-in safari'],
    wildlife: ['African wild dog', 'Lion and leopard', 'Elephant and buffalo', 'Hippo and crocodile', 'Puku and sable antelope'],
    bestFor: ['Remote safaris', 'Boat-based wildlife viewing', 'Repeat safari travellers', 'Southern-circuit combinations'],
    tripSlugs: ['southern-tanzania-wilderness', 'luxury-tanzania-signature'],
  },
  {
    slug: 'ruaha-national-park',
    name: 'Ruaha National Park',
    shortName: 'Ruaha',
    region: 'Southern Tanzania',
    eyebrow: 'Baobab valleys · Predator country',
    summary: 'Wild, uncrowded country where the Great Ruaha River draws elephants, antelope and predators.',
    image: '/assets/figma/pages/trip-08.png',
    imageAlt: 'Wildlife on the plains of Ruaha National Park',
    intro: [
      'Ruaha is a dramatic landscape of rolling hills, baobab woodland, rocky outcrops and open plains. The Great Ruaha River is a vital dry-season focus for wildlife.',
      'The park is particularly rewarding for elephant, lion, leopard and wild dog sightings. A small number of camps and fly-in access preserve its remote, unhurried character.',
    ],
    activities: ['Game drives', 'Walking safari', 'Birdwatching', 'Fly camping', 'Cultural visits'],
    wildlife: ['Large lion prides', 'Elephant and buffalo', 'Leopard and cheetah', 'African wild dog', 'Kudu, sable and roan antelope'],
    bestFor: ['Predator viewing', 'Remote luxury camps', 'Experienced safari travellers', 'Photography'],
    tripSlugs: ['southern-tanzania-wilderness', 'luxury-tanzania-signature'],
  },
  {
    slug: 'mikumi-national-park',
    name: 'Mikumi National Park',
    shortName: 'Mikumi',
    region: 'Southern Tanzania',
    eyebrow: 'Mkata floodplain · Easy southern access',
    summary: 'Open floodplains and miombo woodland within practical reach of Dar es Salaam.',
    image: '/assets/figma/pages/trip-04.png',
    imageAlt: 'Open grassland and wildlife in Mikumi National Park',
    intro: [
      'Mikumi National Park lies west of Dar es Salaam and offers an accessible introduction to the southern circuit. The Mkata Floodplain creates broad views that make wildlife easy to spot.',
      'Lion, elephant, buffalo, zebra, wildebeest, giraffe and hippo are all present, while the surrounding hills and woodland add sable antelope, greater kudu and rich birdlife.',
    ],
    activities: ['Game drives', 'Birdwatching', 'Nature walks', 'Picnics', 'Camping'],
    wildlife: ['Lion and elephant', 'Buffalo and zebra', 'Giraffe and wildebeest', 'Hippo', 'Sable antelope and greater kudu'],
    bestFor: ['Short southern safaris', 'Dar es Salaam extensions', 'First-time safari travellers', 'Road-trip combinations'],
    tripSlugs: ['southern-tanzania-wilderness'],
  },
  {
    slug: 'mount-meru',
    name: 'Mount Meru',
    shortName: 'Mount Meru',
    region: 'Arusha National Park',
    eyebrow: '4,566 metres · Forest to crater rim',
    summary: 'A steep, scenic volcano climb with wildlife on the lower slopes and Kilimanjaro views above.',
    image: '/assets/figma/pages/trips-hero-mountain.png',
    imageAlt: 'Mountain trekking landscape in northern Tanzania',
    intro: [
      'Mount Meru rises to 4,566 metres inside Arusha National Park. The route passes through wildlife-rich parkland, montane forest, giant heather and open moorland before reaching the crater rim.',
      'It is a rewarding climb in its own right and a useful acclimatisation trek before Kilimanjaro. Because wildlife is present on the lower slopes, trekkers are accompanied by an armed park ranger.',
    ],
    activities: ['Three- or four-day trek', 'Wildlife viewing on foot', 'Birdwatching', 'Crater-rim sunrise', 'Kilimanjaro acclimatisation'],
    wildlife: ['Colobus monkey', 'Buffalo and giraffe', 'Baboon and antelope', 'Forest and highland birds'],
    bestFor: ['Experienced hikers', 'Kilimanjaro preparation', 'Short mountain adventures', 'Arusha-based extensions'],
    tripSlugs: ['6-days-marangu-route-climb'],
  },
] as const

export const homeDestinationSlugs = [
  'serengeti-national-park',
  'ngorongoro-crater',
  'tarangire-national-park',
  'lake-manyara-national-park',
  'arusha-national-park',
  'kilimanjaro-national-park',
  'zanzibar-island',
  'pemba-island',
] as const

export function getDestination(slug: string) {
  return destinations.find((destination) => destination.slug === slug)
}
