import type {Journey} from './journeys'
import type {TripType} from './trip-options'

const imageBySlug: Record<string, string> = {
  '3-days-northern-circuit-safari': '/assets/figma/reference/destination-tarangire.png',
  '4-days-northern-circuit-safari': '/assets/figma/reference/destination-serengeti.png',
  '5-days-classic-northern-circuit-safari': '/assets/figma/reference/destination-ngorongoro.png',
  '6-days-northern-circuit-safari': '/assets/travel-styles/tanzania-safari-vehicle.jpg',
  '6-days-classic-birding-tour-northern-circuit': '/assets/figma/reference/destination-manyara.png',
  '7-days-kilimanjaro-national-park-trek': '/assets/figma/reference/destination-kilimanjaro.png',
}

const imagesByTripType: Record<TripType, readonly string[]> = {
  'private-safari': [
    '/assets/figma/reference/destination-serengeti.png',
    '/assets/figma/reference/destination-ngorongoro.png',
    '/assets/travel-styles/tanzania-safari-vehicle.jpg',
  ],
  'wildlife-safari': [
    '/assets/figma/reference/destination-tarangire.png',
    '/assets/figma/reference/destination-manyara.png',
    '/assets/figma/reference/destination-ngorongoro.png',
    '/assets/figma/reference/destination-serengeti.png',
  ],
  'mountain-trekking': [
    '/assets/figma/reference/destination-kilimanjaro.png',
    '/assets/travel-styles/kilimanjaro-trekkers.jpg',
    '/assets/figma/reference/review-kilimanjaro.png',
  ],
  beach: [
    '/assets/figma/hero-beach.png',
    '/assets/figma/reference/review-zanzibar.png',
    '/assets/travel-styles/zanzibar-dhows.jpg',
  ],
  'safari-plus-beach': [
    '/assets/figma/reference/destination-serengeti.png',
    '/assets/figma/reference/review-zanzibar.png',
    '/assets/figma/hero-beach.png',
  ],
  family: [
    '/assets/bbm-drive/bbm-guests-safari.jpg',
    '/assets/testimonials/bbm-guests-safari-vehicle.jpg',
    '/assets/testimonials/bbm-guests-vehicle.jpg',
  ],
  honeymoon: [
    '/assets/bbm-drive/safari-camp-dining.jpg',
    '/assets/figma/reference/review-zanzibar.png',
    '/assets/figma/hero-beach.png',
  ],
  luxury: [
    '/assets/bbm-drive/safari-camp-dining.jpg',
    '/assets/bbm-drive/lodge-dining-room.jpg',
    '/assets/figma/reference/destination-serengeti.png',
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
