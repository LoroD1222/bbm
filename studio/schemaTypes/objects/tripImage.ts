import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

/**
 * Shared image type for every trip-facing image.
 * Keeping alternative text on the asset usage (rather than the asset itself)
 * lets editors describe the same photo correctly in different contexts.
 */
export const tripImage = defineType({
  name: 'tripImage',
  title: 'Trip Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Describe what is visible in the image. Do not start with “Image of”.',
      validation: (rule) =>
        rule.required().warning('Alternative text is important for accessibility and SEO.'),
    }),
  ],
})
