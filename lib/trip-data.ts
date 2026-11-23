import {cache} from 'react'
import type {Journey} from './journeys'
import {getLocalJourneyList, getLocalTrip, getLocalTripSlugs} from './local-trips'
import {RELATED_TRIPS_QUERY, TRIP_BY_SLUG_QUERY, TRIP_SLUGS_QUERY, TRIPS_FOR_LIST_QUERY} from './queries'
import {client} from './sanity'
import type {TripType} from './trip-options'
import type {TripPageData} from './trip-types'
import type {TRIPS_FOR_LIST_QUERY_RESULT} from '../sanity.types'

export const getTripBySlug = cache(async (slug: string): Promise<TripPageData | null> => {
  try {
    const trip = await client.fetch(
      TRIP_BY_SLUG_QUERY,
      {slug},
      {next: {revalidate: 3600, tags: ['trips', `trip:${slug}`]}},
    )

    if (!trip) return getLocalTrip(slug)

    const relatedTrips = await client.fetch(
      RELATED_TRIPS_QUERY,
      {id: trip._id, tripType: trip.tripType},
      {next: {revalidate: 3600, tags: ['trips']}},
    )

    return {...trip, relatedTrips}
  } catch (error) {
    const localTrip = getLocalTrip(slug)
    if (localTrip) return localTrip
    console.error(`Unable to load trip ${slug}.`, error)
    return null
  }
})

export async function getTripSlugs() {
  const localSlugs = getLocalTripSlugs()
  try {
    const sanitySlugs = await client.fetch(
      TRIP_SLUGS_QUERY,
      {},
      {next: {revalidate: 3600, tags: ['trips']}},
    )
    return [...sanitySlugs, ...localSlugs.filter(({slug}) => !sanitySlugs.some((item: {slug: string}) => item.slug === slug))]
  } catch (error) {
    console.error('Unable to load Sanity trip slugs.', error)
    return localSlugs
  }
}

const badgeLabel: Record<string, string> = {
  'best-seller': 'Best Seller',
  new: 'New',
  'family-favourite': 'Family Favourite',
  'luxury-pick': 'Luxury Pick',
}

/** Approved local journeys supplement the editor-managed Sanity catalogue. */
export const getTripsForList = cache(async (): Promise<readonly Journey[]> => {
  const localTrips = getLocalJourneyList()
  try {
    const trips = await client.fetch<TRIPS_FOR_LIST_QUERY_RESULT>(
      TRIPS_FOR_LIST_QUERY,
      {},
      {next: {revalidate: 3600, tags: ['trips']}},
    )

    const sanityTrips = trips.map((trip) => ({
      slug: trip.slug,
      category: trip.tripType as TripType,
      tag: trip.badge ? badgeLabel[trip.badge] : undefined,
      duration: `${trip.days} ${trip.days === 1 ? 'Day' : 'Days'} / ${trip.nights} ${trip.nights === 1 ? 'Night' : 'Nights'}`,
      title: trip.title,
      description: trip.summary,
      price: `${new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0}).format(trip.startingPrice)} USD`,
      image: trip.imageUrl ?? undefined,
    }))
    return [...sanityTrips, ...localTrips.filter((local) => !sanityTrips.some((trip) => trip.slug === local.slug))]
  } catch (error) {
    console.error('Unable to load Sanity trips for the catalogue.', error)
    return localTrips
  }
})
