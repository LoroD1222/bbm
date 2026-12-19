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
  image('/assets/envato/serengeti-migration-dawn.webp', 'Wildebeest in the golden light of dawn'),
  image('/assets/travel-styles/tanzania-wildlife-giraffe.jpg', 'Giraffe moving through open Tanzania savanna'),
  image('/assets/envato/serengeti-elephants.webp', 'Elephants sheltering beneath trees in the Serengeti'),
  image('/assets/travel-styles/tanzania-safari-vehicle.jpg', 'Safari vehicle crossing the Tanzania wilderness'),
  image('/assets/bbm-drive/bbm-game-drive-guest.jpg', 'BBM guest watching wildlife from a safari vehicle'),
  image('/assets/testimonials/bbm-guests-safari-vehicle.jpg', 'Guests on a private safari drive in Tanzania'),
] as const

const kilimanjaroImages = [
  image('/assets/envato/kilimanjaro-landscape.webp', 'Snow-capped Kilimanjaro above the plains'),
  image('/assets/travel-styles/kilimanjaro-trekkers.jpg', 'Trekkers climbing rocky terrain on Mount Kilimanjaro'),
  image('/assets/envato/kilimanjaro-horombo.webp', 'Trail from Horombo Huts on Mount Kilimanjaro'),
  image('/assets/envato/arusha-mount-meru.webp', 'Mount Meru rising above the Arusha highlands'),
] as const

const islandImages = [
  image('/assets/envato/zanzibar-channel-dhow.webp', 'A dhow sailing in the Zanzibar Channel'),
  image('/assets/travel-styles/zanzibar-dhows.jpg', 'Traditional dhows sailing in Zanzibar'),
  image('/assets/envato/zanzibar-muyuni-beach.webp', 'A wooden boat on the white sand at Muyuni Beach'),
  image('/assets/envato/zanzibar-shore-aerial.webp', 'Aerial view of boats and beachfront buildings in Zanzibar'),
] as const

const imagesByLocation: Record<string, readonly TripImage[]> = {
  arusha: [
    image('/assets/envato/arusha-mount-meru.webp', 'Mount Meru rising above the Arusha highlands'),
    image('/assets/bbm-drive/bbm-guests-safari.jpg', 'BBM guests beside a safari vehicle in Arusha'),
    image('/assets/testimonials/bbm-guests-vehicle.jpg', 'Guests beginning a private Tanzania safari'),
    ...safariImages,
  ],
  serengeti: [image('/assets/envato/serengeti-river-crossing.webp', 'Wildebeest and zebra crossing a river in the Serengeti'), ...safariImages],
  'central-serengeti': [image('/assets/envato/serengeti-river-crossing.webp', 'Wildebeest and zebra crossing a river in the Serengeti'), ...safariImages],
  'migration-zone': [...safariImages, image('/assets/envato/serengeti-river-crossing.webp', 'Wildebeest and zebra crossing a river in the Serengeti')],
  ngorongoro: [
    image('/assets/envato/ngorongoro-lakeshore.webp', 'Zebras and wildebeest beside the lake in Ngorongoro Crater'),
    image('/assets/bbm-drive/bbm-guests-ngorongoro.jpg', 'BBM guests overlooking Ngorongoro Crater'),
    image('/assets/envato/ngorongoro-zebras.webp', 'Zebras in Ngorongoro Crater'),
    ...safariImages,
  ],
  tarangire: [
    image('/assets/envato/tarangire-elephants.webp', 'Elephants beside a tree in Tarangire'),
    image('/assets/testimonials/bbm-guests-tarangire.jpg', 'BBM guests in Tarangire National Park'),
    image('/assets/bbm-drive/bbm-safari-vehicle.jpg', 'BBM safari vehicle'),
    ...safariImages,
  ],
  'lake-manyara': [
    image('/assets/envato/lake-manyara-flamingos.webp', 'Flamingos in flight over Lake Manyara'),
    ...safariImages,
  ],
  'mto-wa-mbu': [
    image('/assets/testimonials/bbm-guests-vehicle.jpg', 'BBM guests meeting local people in northern Tanzania'),
    image('/assets/envato/lake-manyara-flamingos.webp', 'Flamingos in flight over Lake Manyara'),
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
  nyerere: [image('/assets/envato/nyerere-waterhole-wildlife.webp', 'Wildlife gathered by a waterhole in Nyerere'), ...safariImages],
  ruaha: [image('/assets/envato/ruaha-elephants.webp', 'Elephants walking through Ruaha bushland'), ...safariImages],
  mikumi: [image('/assets/envato/mikumi-vulture.webp', 'Vulture taking flight in Mikumi'), ...safariImages],
  mkomazi: safariImages,
  'dar-es-salaam': [
    image('/assets/bbm-drive/bbm-safari-vehicle.jpg', 'BBM safari vehicle in Tanzania'),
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
