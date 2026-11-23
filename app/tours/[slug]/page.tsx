import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {TripDetail} from '@/components/trip-detail'
import {tripImageUrl} from '@/lib/sanity-image'
import {getTripBySlug} from '@/lib/trip-data'

export const dynamic = 'force-dynamic'

type TripPageProps = {
  params: Promise<{slug: string}>
}

export async function generateMetadata({params}: TripPageProps): Promise<Metadata> {
  const {slug} = await params
  const trip = await getTripBySlug(slug)
  if (!trip) return {}
  const socialImage = trip.coverImage
  const socialImageUrl = socialImage ? tripImageUrl(socialImage, 1200, 630) : null

  return {
    title: `${trip.title} | BBM Safaris`,
    description: trip.summary,
    openGraph: {
      title: trip.title,
      description: trip.summary,
      images: socialImageUrl?.startsWith('https://')
        ? [{url: socialImageUrl, alt: socialImage?.alt ?? ''}]
        : undefined,
    },
  }
}

export default async function TripPage({params}: TripPageProps) {
  const {slug} = await params
  const trip = await getTripBySlug(slug)
  if (!trip) notFound()

  return <TripDetail trip={trip} />
}
