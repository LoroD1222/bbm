import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {defineArrayMember, defineField, defineType} from 'sanity'

const tripTypes = [
  {title: 'Private Safari', value: 'private-safari'},
  {title: 'Wildlife Safari', value: 'wildlife-safari'},
  {title: 'Mountain Trekking', value: 'mountain-trekking'},
  {title: 'Beach', value: 'beach'},
  {title: 'Safari + Beach', value: 'safari-plus-beach'},
  {title: 'Family', value: 'family'},
  {title: 'Honeymoon', value: 'honeymoon'},
  {title: 'Luxury', value: 'luxury'},
]

const atAGlanceOptions = [
  {title: 'Private 4×4 Safari', value: 'private-4x4-safari'}, {title: 'Private Guide', value: 'private-guide'},
  {title: 'Fly-in Safari', value: 'fly-in-safari'}, {title: 'Road Safari', value: 'road-safari'},
  {title: 'Small Group', value: 'small-group'}, {title: 'Customizable Itinerary', value: 'customizable-itinerary'},
  {title: 'All-inclusive', value: 'all-inclusive'}, {title: 'Serengeti National Park', value: 'serengeti'},
  {title: 'Ngorongoro Crater', value: 'ngorongoro'}, {title: 'Tarangire National Park', value: 'tarangire'},
  {title: 'Lake Manyara National Park', value: 'lake-manyara'}, {title: 'Arusha', value: 'arusha'},
  {title: 'Kilimanjaro', value: 'kilimanjaro'}, {title: 'Zanzibar', value: 'zanzibar'},
  {title: 'Nyerere National Park', value: 'nyerere'}, {title: 'Ruaha National Park', value: 'ruaha'},
  {title: 'Mikumi National Park', value: 'mikumi'}, {title: 'Mkomazi National Park', value: 'mkomazi'},
  {title: 'Mount Meru', value: 'mount-meru'}, {title: 'Pemba Island', value: 'pemba'},
  {title: 'Stone Town', value: 'stone-town'}, {title: 'Jozani Forest', value: 'jozani'},
  {title: 'Zanzibar North Coast', value: 'zanzibar-north'}, {title: 'Central Serengeti', value: 'central-serengeti'},
  {title: 'Seasonal Migration Zone', value: 'migration-zone'}, {title: 'Mto wa Mbu', value: 'mto-wa-mbu'},
  {title: 'Dar es Salaam', value: 'dar-es-salaam'}, {title: 'Big Five', value: 'big-five'},
  {title: 'Great Migration', value: 'great-migration'}, {title: 'Game Drives', value: 'game-drives'},
  {title: 'Wildlife Photography', value: 'wildlife-photography'}, {title: 'Birdwatching', value: 'birdwatching'},
  {title: 'Walking Safari', value: 'walking-safari'}, {title: 'Night Game Drive', value: 'night-game-drive'},
  {title: 'Balloon Safari', value: 'balloon-safari'}, {title: 'Cultural Visit', value: 'cultural-visit'},
  {title: 'Bush Dinner', value: 'bush-dinner'}, {title: 'Sundowner', value: 'sundowner'},
  {title: 'Beach Relaxation', value: 'beach-relaxation'}, {title: 'Snorkelling & Diving', value: 'snorkelling-diving'},
  {title: 'Mountain Trekking', value: 'mountain-trekking'}, {title: 'Summit Attempt', value: 'summit-attempt'},
  {title: 'Luxury Lodges', value: 'luxury-lodges'}, {title: 'Tented Camps', value: 'tented-camps'},
  {title: 'Mobile Camps', value: 'mobile-camps'}, {title: 'Beach Resort', value: 'beach-resort'},
  {title: 'Private Villa', value: 'private-villa'}, {title: 'Full Board', value: 'full-board'},
  {title: 'Park Fees Included', value: 'park-fees-included'}, {title: 'Domestic Flights Included', value: 'domestic-flights-included'},
  {title: 'Airport Transfers Included', value: 'airport-transfers-included'}, {title: 'Bottled Water Included', value: 'bottled-water-included'},
  {title: 'Adventure', value: 'adventure'}, {title: 'Family-Friendly', value: 'family-friendly'},
  {title: 'Honeymoon', value: 'honeymoon'}, {title: 'Luxury', value: 'luxury'},
  {title: 'First Safari', value: 'first-safari'}, {title: 'Solo Traveller', value: 'solo-traveller'},
  {title: 'Multi-Generational', value: 'multi-generational'}, {title: 'Romantic Escape', value: 'romantic-escape'},
]

const serviceOptions = [
  {title: 'Private 4×4 safari vehicle', value: 'private-4x4'}, {title: 'Professional guide', value: 'professional-guide'},
  {title: 'Airport transfers', value: 'airport-transfers'}, {title: 'Domestic flights', value: 'domestic-flights'},
  {title: 'Park fees', value: 'park-fees'}, {title: 'Concession fees', value: 'concession-fees'},
  {title: 'Full-board meals', value: 'full-board-meals'}, {title: 'Accommodation', value: 'accommodation'},
  {title: 'Unlimited game drives', value: 'unlimited-game-drives'}, {title: 'Bottled water', value: 'bottled-water'},
  {title: 'Bush meals', value: 'bush-meals'}, {title: 'Balloon safari', value: 'balloon-safari'},
  {title: 'Alcoholic drinks', value: 'alcoholic-drinks'}, {title: 'Laundry', value: 'laundry'},
  {title: 'International flights', value: 'international-flights'}, {title: 'Visa fees', value: 'visa-fees'},
  {title: 'Travel insurance', value: 'travel-insurance'}, {title: 'Tips and gratuities', value: 'tips-gratuities'},
]

export const trip = defineType({
  name: 'trip',
  title: 'Trip',
  type: 'document',
  icon: EarthGlobeIcon,
  groups: [
    {name: 'basics', title: 'Basics', default: true},
    {name: 'glance', title: 'At a glance'},
    {name: 'overview', title: 'Overview'},
    {name: 'itinerary', title: 'Itinerary'},
    {name: 'pricing', title: 'Pricing'},
    {name: 'details', title: 'Included & stay'},
    {name: 'media', title: 'Images'},
  ],
  fields: [
    defineField({name: 'title', title: 'Trip title', type: 'string', group: 'basics', validation: (rule) => rule.required().max(90)}),
    defineField({name: 'slug', title: 'URL slug', type: 'slug', options: {source: 'title', maxLength: 96}, group: 'basics', validation: (rule) => rule.required()}),
    defineField({name: 'tripType', title: 'Primary trip type', type: 'string', options: {list: tripTypes, layout: 'radio'}, group: 'basics', validation: (rule) => rule.required()}),
    defineField({name: 'badge', title: 'Card badge (optional)', type: 'string', options: {list: [{title: 'Best Seller', value: 'best-seller'}, {title: 'New', value: 'new'}, {title: 'Family Favourite', value: 'family-favourite'}, {title: 'Luxury Pick', value: 'luxury-pick'}], layout: 'radio'}, group: 'basics'}),
    defineField({name: 'coverImage', title: 'Cover image (optional)', type: 'tripImage', description: 'Leave this empty until a final photograph is ready. The website keeps the trip layout intact without it.', group: 'basics'}),
    defineField({name: 'summary', title: 'Short description', type: 'text', rows: 3, description: 'Used on the trip card and under the trip title.', group: 'basics', validation: (rule) => rule.required().max(360)}),
    defineField({name: 'days', title: 'Days', type: 'number', group: 'basics', validation: (rule) => rule.required().integer().min(1)}),
    defineField({name: 'nights', title: 'Nights', type: 'number', group: 'basics', validation: (rule) => rule.required().integer().min(0)}),
    defineField({name: 'startingPrice', title: 'From price per person (USD)', type: 'number', group: 'basics', validation: (rule) => rule.required().positive().integer()}),
    defineField({name: 'itineraryPdf', title: 'Downloadable itinerary PDF (optional)', type: 'file', options: {accept: 'application/pdf'}, group: 'basics'}),

    defineField({name: 'atAGlance', title: 'At a glance', type: 'array', of: [defineArrayMember({type: 'string'})], options: {list: atAGlanceOptions}, description: 'Choose 3–6 details to show beside the trip title.', group: 'glance', validation: (rule) => rule.required().min(3).max(6).unique()}),

    defineField({name: 'overview', title: 'Overview', type: 'text', rows: 5, group: 'overview', validation: (rule) => rule.required()}),
    defineField({name: 'highlights', title: 'Why choose this trip', type: 'array', of: [defineArrayMember({type: 'string'})], group: 'overview', validation: (rule) => rule.required().min(1).max(5).unique()}),

    defineField({name: 'itinerary', title: 'Days', type: 'array', of: [defineArrayMember({type: 'itineraryDay'})], description: 'Drag to reorder—day numbers on the website follow this order automatically.', group: 'itinerary', validation: (rule) => rule.required().min(1)}),

    defineField({name: 'seasonalRates', title: 'Seasonal rates', type: 'array', of: [defineArrayMember({type: 'seasonalRate'})], group: 'pricing', validation: (rule) => rule.required().min(1)}),

    defineField({name: 'included', title: 'Included', type: 'array', of: [defineArrayMember({type: 'string'})], options: {list: serviceOptions}, group: 'details', validation: (rule) => rule.required().min(1).unique()}),
    defineField({name: 'extraIncluded', title: 'Other included items (optional)', type: 'array', of: [defineArrayMember({type: 'string'})], group: 'details', validation: (rule) => rule.unique()}),
    defineField({name: 'excluded', title: 'Not included', type: 'array', of: [defineArrayMember({type: 'string'})], options: {list: serviceOptions}, group: 'details', validation: (rule) => rule.unique()}),
    defineField({name: 'extraExcluded', title: 'Other not-included items (optional)', type: 'array', of: [defineArrayMember({type: 'string'})], group: 'details', validation: (rule) => rule.unique()}),
    defineField({name: 'accommodationOptions', title: 'Stay options', description: 'Add a full card for every stay style offered—one, two, or all three.', type: 'array', of: [defineArrayMember({type: 'accommodationOption'})], group: 'details', validation: (rule) => rule.required().min(1).max(3).custom((options) => { const levels = options?.map((option) => typeof option === 'object' && option !== null ? Reflect.get(option, 'level') : undefined).filter((level): level is string => typeof level === 'string') ?? []; return new Set(levels).size === levels.length || 'Each stay style can only be added once.' })}),

    defineField({name: 'gallery', title: 'Gallery images (optional)', type: 'array', of: [defineArrayMember({type: 'tripImage'})], group: 'media', validation: (rule) => rule.max(6)}),
  ],
  orderings: [
    {title: 'Price, low to high', name: 'priceAsc', by: [{field: 'startingPrice', direction: 'asc'}]},
    {title: 'Title, A–Z', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]},
  ],
  preview: {select: {title: 'title', subtitle: 'tripType', media: 'coverImage'}},
})
