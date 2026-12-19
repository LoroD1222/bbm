import type {MetadataRoute} from 'next'
import {destinations} from '@/lib/destinations'
import {SITE_URL} from '@/lib/site'
import {getTripSlugs} from '@/lib/trip-data'

const staticRoutes = ['/', '/tours', '/inquiry', '/destinations', '/tanzania-adventure', '/safari-and-zanzibar', '/privacy', '/terms']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tripSlugs = await getTripSlugs()
  const routes = [
    ...staticRoutes,
    ...destinations.map(({slug}) => `/destinations/${slug}`),
    ...tripSlugs.map(({slug}) => `/tours/${slug}`),
  ]

  return [...new Set(routes)].map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/tours' || route === '/destinations' ? 0.9 : 0.7,
  }))
}
