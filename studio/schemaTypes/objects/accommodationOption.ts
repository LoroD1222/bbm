import {TagIcon} from '@sanity/icons/Tag'
import {defineField, defineType} from 'sanity'

const levels = [
  {title: 'Classic', value: 'classic'},
  {title: 'Comfort', value: 'comfort'},
  {title: 'Luxury', value: 'luxury'},
]

/** One editable stay-style card shown on a trip page. */
export const accommodationOption = defineType({
  name: 'accommodationOption',
  title: 'Stay option',
  type: 'object',
  icon: TagIcon,
  fields: [
    defineField({name: 'level', title: 'Stay style', type: 'string', options: {list: levels, layout: 'radio'}, validation: (rule) => rule.required()}),
    defineField({name: 'image', title: 'Card image (optional)', type: 'tripImage', description: 'Leave empty until you are ready to add a photograph.'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4, validation: (rule) => rule.required().max(360)}),
    defineField({name: 'packageNote', title: 'Yellow card label (optional)', description: 'For example: “Featured in our standard package” or “Optional upgrade from +$150/night”.', type: 'string', validation: (rule) => rule.max(110)}),
  ],
  preview: {
    select: {title: 'level', subtitle: 'description', media: 'image'},
    prepare({title, subtitle, media}) {
      return {title: levels.find((level) => level.value === title)?.title ?? 'Stay option', subtitle, media}
    },
  },
})
