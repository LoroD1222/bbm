import type {TripImage, TripPageData} from './trip-types'

const image = (src: string, alt: string): TripImage => ({src, alt})

const safariAndZanzibarStayPhotos = new Map<string, {src: string; alt: string; credit: string; source: string}>([
  ['maasai eco boma lodge', {
    src: '/assets/accommodation/maasai-eco-boma-lodge.webp',
    alt: 'Maasai Eco Boma Lodge in Makuyuni',
    credit: 'Maasai Eco Boma Lodge',
    source: 'https://maasaiecoboma.com/',
  }],
  ['tloma lodge', {
    src: '/assets/accommodation/tloma-lodge.webp',
    alt: 'Tloma Lodge in the Ngorongoro Highlands near Karatu',
    credit: 'Tanganyika Wilderness Camps',
    source: 'https://twctanzania.com/ngorongoro-highlands/tloma-lodge/',
  }],
  ['serengeti kati kati tented camp', {
    src: '/assets/accommodation/serengeti-kati-kati-tented-camp.webp',
    alt: 'Serengeti Kati Kati Tented Camp in central Serengeti',
    credit: 'Tanganyika Wilderness Camps',
    source: 'https://twctanzania.com/serengeti-national-park/serengeti-kati-kati-tented-camp/',
  }],
  ['ritzy arcadia cottages', {
    src: '/assets/accommodation/ritzy-arcadia-cottages.webp',
    alt: 'Ritzy Arcadia Cottages in Arusha',
    credit: 'Ritzy Arcadia Cottages',
    source: 'https://www.ritzyarcadiacottages.com/',
  }],
  ['amani bungalow', {
    src: '/assets/accommodation/amaan-bungalows.webp',
    alt: 'Amaan Bungalows on the Zanzibar coast in Nungwi',
    credit: 'Ocean Group of Hotels',
    source: 'https://www.hoteloceangroup.com/room-details.html',
  }],
])

export function getItineraryStayPhoto(tripSlug: string, accommodationName?: string | null) {
  if (tripSlug !== 'serengeti-zanzibar-escape' || !accommodationName) return undefined
  return safariAndZanzibarStayPhotos.get(accommodationName.trim().toLowerCase())
}

const safariImages = [
  image('/assets/figma/reference/review-safari.png', 'Wildebeest and zebra crossing the Serengeti plains'),
  image('/assets/travel-styles/tanzania-wildlife-giraffe.jpg', 'Giraffe moving through open Tanzania savanna'),
  image('/assets/figma/reference/tour-wildlife.png', 'Wildlife gathering on the Tanzania plains'),
  image('/assets/travel-styles/tanzania-safari-vehicle.jpg', 'Safari vehicle crossing the Tanzania wilderness'),
  image('/assets/bbm-drive/bbm-game-drive-guest.jpg', 'BBM guest watching wildlife from a safari vehicle'),
  image('/assets/testimonials/bbm-guests-safari-vehicle.jpg', 'Guests on a private safari drive in Tanzania'),
] as const

const kilimanjaroImages = [
  image('/assets/figma/reference/destination-kilimanjaro.png', 'Snow-capped Mount Kilimanjaro above the plains'),
  image('/assets/travel-styles/kilimanjaro-trekkers.jpg', 'Trekkers climbing rocky terrain on Mount Kilimanjaro'),
  image('/assets/figma/reference/review-kilimanjaro.png', 'Hikers on the slopes of Mount Kilimanjaro'),
  image('/assets/figma/reference/hero-right.png', 'Trekkers moving through the Kilimanjaro landscape'),
  image('/assets/figma/reference/tour-kilimanjaro.png', 'Mount Kilimanjaro trekking country'),
  image('/assets/figma/reference/destination-arusha.png', 'Mountain landscape near Arusha in northern Tanzania'),
  image('/assets/figma/reference/hero-left.png', 'Tanzania landscape below the northern mountains'),
] as const

const islandImages = [
  image('/assets/figma/reference/review-zanzibar.png', 'Traditional dhow beside a palm-lined Zanzibar beach'),
  image('/assets/travel-styles/zanzibar-dhows.jpg', 'Traditional dhows sailing in Zanzibar'),
  image('/assets/figma/hero-beach.png', 'White sand and turquoise Indian Ocean water'),
  image('/assets/figma/reference/hero-center.png', 'Zanzibar beach resort beside the Indian Ocean'),
  image('/assets/figma/reference/tour-beach.png', 'Tropical beach on the Zanzibar coast'),
  image('/assets/figma/rectangle-square.png', 'Indian Ocean coast in Tanzania'),
] as const

const imagesByLocation: Record<string, readonly TripImage[]> = {
  arusha: [
    image('/assets/figma/reference/destination-arusha.png', 'Green landscape around Arusha in northern Tanzania'),
    image('/assets/bbm-drive/bbm-guests-safari.jpg', 'BBM guests beside a safari vehicle in Arusha'),
    image('/assets/testimonials/bbm-guests-vehicle.jpg', 'Guests beginning a private Tanzania safari'),
    ...safariImages,
  ],
  serengeti: [image('/assets/figma/reference/destination-serengeti.png', 'Wildlife across the Serengeti plains'), ...safariImages],
  'central-serengeti': [image('/assets/figma/reference/destination-serengeti.png', 'Open grassland and wildlife in the central Serengeti'), ...safariImages],
  'migration-zone': [...safariImages, image('/assets/figma/reference/destination-serengeti.png', 'Seasonal migration country in the Serengeti')],
  ngorongoro: [
    image('/assets/figma/reference/destination-ngorongoro.png', 'Wildlife on the floor of Ngorongoro Crater'),
    image('/assets/bbm-drive/bbm-guests-ngorongoro.jpg', 'BBM guests overlooking Ngorongoro Crater'),
    image('/assets/figma/destination-03.png', 'Wildlife in Tanzania highland country'),
    ...safariImages,
  ],
  tarangire: [
    image('/assets/figma/reference/destination-tarangire.png', 'Elephants and baobabs in Tarangire National Park'),
    image('/assets/testimonials/bbm-guests-tarangire.jpg', 'BBM guests in Tarangire National Park'),
    image('/assets/figma/reference/tour-wildlife.png', 'Wildlife near the Tarangire River'),
    ...safariImages,
  ],
  'lake-manyara': [
    image('/assets/figma/reference/destination-manyara.png', 'Wildlife beside Lake Manyara'),
    image('/assets/figma/reference/planning-top.png', 'Wildlife and forest scenery in northern Tanzania'),
    ...safariImages,
  ],
  'mto-wa-mbu': [
    image('/assets/testimonials/bbm-guests-vehicle.jpg', 'BBM guests meeting local people in northern Tanzania'),
    image('/assets/figma/reference/destination-manyara.png', 'Rift Valley scenery near Mto wa Mbu'),
    image('/assets/bbm-drive/bbm-guests-safari.jpg', 'Travellers with the BBM team in northern Tanzania'),
    ...safariImages,
  ],
  kilimanjaro: kilimanjaroImages,
  'mount-meru': kilimanjaroImages,
  zanzibar: islandImages,
  'stone-town': islandImages,
  'zanzibar-north': islandImages,
  jozani: islandImages,
  pemba: islandImages,
  nyerere: [image('/assets/figma/destination-05.png', 'Remote wilderness in southern Tanzania'), ...safariImages],
  ruaha: [image('/assets/figma/destination-04.png', 'Baobab country in Ruaha National Park'), ...safariImages],
  mikumi: [image('/assets/figma/destination-03.png', 'Open wildlife plains in Mikumi National Park'), ...safariImages],
  mkomazi: [image('/assets/figma/destination-06.png', 'Dry wilderness in Mkomazi National Park'), ...safariImages],
  'dar-es-salaam': [
    image('/assets/figma/reference/contact-safari.png', 'Tanzania landscape on the journey from Dar es Salaam'),
    image('/assets/travel-styles/tanzania-safari-vehicle.jpg', 'Private safari vehicle in Tanzania'),
    ...safariImages,
  ],
}

const generalImages = [...safariImages, ...kilimanjaroImages, ...islandImages]

function hasImage(value: TripImage | null | undefined): value is TripImage {
  return Boolean(value?.src || value?.asset?.url)
}

function imageKey(value: TripImage) {
  return value.src ?? value.asset?.url ?? value.asset?._id ?? value._key ?? value.alt
}

function rotate<T>(values: readonly T[], offset: number): T[] {
  if (!values.length) return []
  const start = offset % values.length
  return [...values.slice(start), ...values.slice(0, start)]
}

/**
 * Selects a contextual, high-resolution image for every itinerary day.
 * Each image is used only once per trip until the available pool is exhausted.
 */
export function buildItineraryDayImages(trip: TripPageData): Array<TripImage | null> {
  const used = new Set<string>()

  return trip.itinerary.map((day, dayIndex) => {
    const locationImages = day.locations.flatMap((location) => imagesByLocation[location] ?? [])
    const candidates = [
      day.image,
      ...rotate(locationImages, dayIndex),
      ...rotate(trip.gallery, dayIndex),
      trip.coverImage,
      ...rotate(generalImages, dayIndex),
    ].filter(hasImage)

    const selected = candidates.find((candidate) => !used.has(imageKey(candidate))) ?? candidates[0] ?? null
    if (selected) used.add(imageKey(selected))
    return selected
  })
}
