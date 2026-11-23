import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {TripDetail} from '@/components/trip-detail'
import {tripImageUrl} from '@/lib/sanity-image'
import {getTripBySlug, getTripSlugs} from '@/lib/trip-data'
import {DEFAULT_SOCIAL_IMAGE, SITE_URL} from '@/lib/site'

export const revalidate = 3600

type TripPageProps = {
  params: Promise<{slug: string}>
}

export async function generateStaticParams() {
  return getTripSlugs()
}

export async function generateMetadata({params}: TripPageProps): Promise<Metadata> {
  const {slug} = await params
  const trip = await getTripBySlug(slug)
  if (!trip) return {}
  const socialImage = trip.coverImage
  const socialImageUrl = socialImage ? tripImageUrl(socialImage, 1200, 630) : DEFAULT_SOCIAL_IMAGE

  return {
    title: `${trip.title} | BBM Safaris`,
    description: trip.summary,
    alternates: {canonical: `/tours/${slug}`},
    openGraph: {
      title: trip.title,
      description: trip.summary,
      url: `/tours/${slug}`,
      images: [{url: socialImageUrl, width: 1200, height: 630, alt: socialImage?.alt ?? trip.title}],
    },
    twitter: {card: 'summary_large_image', title: trip.title, description: trip.summary, images: [socialImageUrl]},
  }
}

export default async function TripPage({params}: TripPageProps) {
  const {slug} = await params
  const trip = await getTripBySlug(slug)
  if (!trip) notFound()

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: trip.title,
    description: trip.summary,
    url: `${SITE_URL}/tours/${trip.slug}`,
    image: trip.coverImage ? tripImageUrl(trip.coverImage, 1200, 800) : `${SITE_URL}${DEFAULT_SOCIAL_IMAGE}`,
    touristType: trip.tripType,
    provider: {'@type': 'TravelAgency', name: 'BBM Safaris', url: SITE_URL},
    offers: {
      '@type': 'Offer',
      price: trip.startingPrice,
      priceCurrency: 'USD',
      url: `${SITE_URL}/tours/${trip.slug}#enquiry`,
      availability: 'https://schema.org/InStock',
    },
  }

  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, '\\u003c')}} /><TripDetail trip={trip} /></>
}
