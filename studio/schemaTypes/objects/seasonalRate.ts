import {TagIcon} from '@sanity/icons/Tag'
import {defineArrayMember, defineField, defineType} from 'sanity'

const months = [
  {title: 'January', value: 'jan'}, {title: 'February', value: 'feb'}, {title: 'March', value: 'mar'},
  {title: 'April', value: 'apr'}, {title: 'May', value: 'may'}, {title: 'June', value: 'jun'},
  {title: 'July', value: 'jul'}, {title: 'August', value: 'aug'}, {title: 'September', value: 'sep'},
  {title: 'October', value: 'oct'}, {title: 'November', value: 'nov'}, {title: 'December', value: 'dec'},
]

export const seasonalRate = defineType({
  name: 'seasonalRate',
  title: 'Seasonal rate',
  type: 'object',
  icon: TagIcon,
  fields: [
    defineField({name: 'season', title: 'Season', type: 'string', options: {list: [{title: 'Low', value: 'low'}, {title: 'Mid', value: 'mid'}, {title: 'High', value: 'high'}, {title: 'Peak', value: 'peak'}, {title: 'Custom', value: 'custom'}], layout: 'radio'}, validation: (rule) => rule.required()}),
    defineField({name: 'months', title: 'Travel months', type: 'array', of: [defineArrayMember({type: 'string'})], options: {list: months}, validation: (rule) => rule.required().min(1).unique()}),
    defineField({name: 'customLabel', title: 'Custom season label', type: 'string', hidden: ({parent}) => parent?.season !== 'custom', validation: (rule) => rule.max(60)}),
    defineField({name: 'priceForTwo', title: '2 travellers — per person (USD)', type: 'number', validation: (rule) => rule.required().positive().integer()}),
    defineField({name: 'priceForFour', title: '4 travellers — per person (USD)', type: 'number', validation: (rule) => rule.required().positive().integer()}),
    defineField({name: 'priceForSixPlus', title: '6+ travellers — per person (USD)', type: 'number', validation: (rule) => rule.required().positive().integer()}),
  ],
  preview: {select: {title: 'season', subtitle: 'customLabel'}},
})
