import type {Journey} from './journeys'
import type {TripType} from './trip-options'

const imageBySlug: Record<string, string> = {
  '3-days-northern-circuit-safari': '/assets/envato/tarangire-elephants.webp',
  '4-days-northern-circuit-safari': '/assets/envato/serengeti-river-crossing.webp',
  '5-days-classic-northern-circuit-safari': '/assets/envato/ngorongoro-lakeshore.webp',
  '6-days-northern-circuit-safari': '/assets/travel-styles/tanzania-safari-vehicle.jpg',
  '6-days-classic-birding-tour-northern-circuit': '/assets/envato/lake-manyara-flamingos.webp',
  '7-days-kilimanjaro-national-park-trek': '/assets/envato/kilimanjaro-landscape.webp',
}

const imagesByTripType: Record<TripType, readonly string[]> = {
  'private-safari': [
    '/assets/envato/serengeti-river-crossing.webp',
    '/assets/envato/ngorongoro-lakeshore.webp',
    '/assets/travel-styles/tanzania-safari-vehicle.jpg',
  ],
  'wildlife-safari': [
    '/assets/envato/tarangire-elephants.webp',
    '/assets/envato/lake-manyara-flamingos.webp',
    '/assets/envato/ngorongoro-lakeshore.webp',
    '/assets/envato/serengeti-river-crossing.webp',
  ],
  'mountain-trekking': [
    '/assets/envato/kilimanjaro-landscape.webp',
    '/assets/travel-styles/kilimanjaro-trekkers.jpg',
    '/assets/envato/kilimanjaro-horombo.webp',
  ],
  beach: [
    '/assets/envato/zanzibar-muyuni-beach.webp',
    '/assets/envato/zanzibar-channel-dhow.webp',
    '/assets/travel-styles/zanzibar-dhows.jpg',
  ],
  'safari-plus-beach': [
    '/assets/envato/serengeti-river-crossing.webp',
    '/assets/envato/zanzibar-channel-dhow.webp',
    '/assets/envato/zanzibar-muyuni-beach.webp',
  ],
  family: [
    '/assets/bbm-drive/bbm-guests-safari.jpg',
    '/assets/testimonials/bbm-guests-safari-vehicle.jpg',
    '/assets/testimonials/bbm-guests-vehicle.jpg',
  ],
  honeymoon: [
    '/assets/bbm-drive/safari-camp-dining.jpg',
    '/assets/envato/zanzibar-channel-dhow.webp',
    '/assets/envato/zanzibar-muyuni-beach.webp',
  ],
  luxury: [
    '/assets/bbm-drive/safari-camp-dining.jpg',
    '/assets/bbm-drive/lodge-dining-room.jpg',
    '/assets/envato/serengeti-river-crossing.webp',
  ],
}

function stableIndex(value: string, size: number) {
  const hash = Array.from(value).reduce((total, character) => ((total * 31) + character.charCodeAt(0)) >>> 0, 0)
  return hash % size
}

/** Returns a destination-matched local image whenever a CMS cover is missing or fails. */
export function journeyCardFallback(journey: Pick<Journey, 'slug' | 'category'>) {
  const directMatch = imageBySlug[journey.slug]
  if (directMatch) return directMatch

  const choices = imagesByTripType[journey.category]
  return choices[stableIndex(journey.slug, choices.length)]
}
