import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'

const locations = [
  {title: 'Arusha', value: 'arusha'},
  {title: 'Serengeti National Park', value: 'serengeti'},
  {title: 'Ngorongoro Crater', value: 'ngorongoro'},
  {title: 'Tarangire National Park', value: 'tarangire'},
  {title: 'Lake Manyara National Park', value: 'lake-manyara'},
  {title: 'Kilimanjaro', value: 'kilimanjaro'},
  {title: 'Zanzibar', value: 'zanzibar'},
  {title: 'Nyerere National Park', value: 'nyerere'},
  {title: 'Ruaha National Park', value: 'ruaha'},
  {title: 'Mikumi National Park', value: 'mikumi'},
  {title: 'Mkomazi National Park', value: 'mkomazi'},
  {title: 'Mount Meru', value: 'mount-meru'},
  {title: 'Pemba Island', value: 'pemba'},
  {title: 'Stone Town', value: 'stone-town'},
  {title: 'Jozani Forest', value: 'jozani'},
  {title: 'Zanzibar North Coast', value: 'zanzibar-north'},
  {title: 'Central Serengeti', value: 'central-serengeti'},
  {title: 'Seasonal Migration Zone', value: 'migration-zone'},
  {title: 'Mto wa Mbu', value: 'mto-wa-mbu'},
  {title: 'Dar es Salaam', value: 'dar-es-salaam'},
]

const activities = [
  {title: 'Arrival', value: 'arrival'},
  {title: 'Airport transfer', value: 'airport-transfer'},
  {title: 'Morning game drive', value: 'morning-game-drive'},
  {title: 'Afternoon game drive', value: 'afternoon-game-drive'},
  {title: 'Full-day game drive', value: 'full-day-game-drive'},
  {title: 'Walking safari', value: 'walking-safari'},
  {title: 'Night game drive', value: 'night-game-drive'},
  {title: 'Scenic drive', value: 'scenic-drive'},
  {title: 'Birdwatching', value: 'birdwatching'},
  {title: 'Boat safari', value: 'boat-safari'},
  {title: 'Wildlife photography', value: 'wildlife-photography'},
  {title: 'Domestic flight', value: 'domestic-flight'},
  {title: 'Cultural visit', value: 'cultural-visit'},
  {title: 'Bush lunch', value: 'bush-lunch'},
  {title: 'Bush dinner', value: 'bush-dinner'},
  {title: 'Sundowner', value: 'sundowner'},
  {title: 'Balloon safari', value: 'balloon-safari'},
  {title: 'Beach activity', value: 'beach-activity'},
  {title: 'Snorkelling or diving', value: 'snorkelling-diving'},
  {title: 'Mountain hike', value: 'mountain-hike'},
  {title: 'Summit attempt', value: 'summit-attempt'},
  {title: 'Rest or free time', value: 'free-time'},
  {title: 'Departure transfer', value: 'departure-transfer'},
  {title: 'Optional extension', value: 'optional-extension'},
]

export const itineraryDay = defineType({
  name: 'itineraryDay',
  title: 'Itinerary day',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'locations',
      title: 'Location(s)',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {list: locations},
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: 'description',
      title: 'Plan',
      type: 'text',
      rows: 3,
      validation: (rule) => [
        rule.required(),
        rule.min(80).warning('Add a little more detail so the day feels useful to a traveller.'),
      ],
    }),
    defineField({
      name: 'details',
      title: 'More about this day',
      description: 'Add one or two short paragraphs about the landscape, pace, wildlife or experience. The website supplies destination-aware copy when this is left empty.',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 4})],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: 'activities',
      title: 'Activities',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {list: activities},
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: 'meals',
      title: 'Meals',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {
        list: [
          {title: 'Breakfast', value: 'breakfast'},
          {title: 'Lunch', value: 'lunch'},
          {title: 'Dinner', value: 'dinner'},
        ],
      },
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'overnightType',
      title: 'Overnight type',
      type: 'string',
      options: {
        list: [
          {title: 'Lodge', value: 'lodge'},
          {title: 'Tented camp', value: 'tented-camp'},
          {title: 'Hotel', value: 'hotel'},
          {title: 'Beach resort', value: 'beach-resort'},
          {title: 'Mountain hut', value: 'mountain-hut'},
          {title: 'No overnight', value: 'no-overnight'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'accommodationName',
      title: 'Accommodation name (optional)',
      type: 'string',
      hidden: ({parent}) => parent?.overnightType === 'no-overnight',
      validation: (rule) => rule.max(120),
    }),
  ],
  preview: {
    select: {locations: 'locations', description: 'description'},
    prepare({locations, description}) {
      return {title: locations?.join(' · ') ?? 'Itinerary day', subtitle: description}
    },
  },
})
