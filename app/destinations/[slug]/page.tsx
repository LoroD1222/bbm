import type {Metadata} from 'next'
import {ArrowRight, Binoculars, Compass, MapPin} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {JourneyFooter} from '@/components/journey-footer'
import {destinations, getDestination} from '@/lib/destinations'
import {getTripsForList} from '@/lib/trip-data'
import {SITE_URL} from '@/lib/site'
import styles from '../destinations.module.css'

type DestinationPageProps = {params: Promise<{slug: string}>}

export const revalidate = 3600

export function generateStaticParams() {
  return destinations.map(({slug}) => ({slug}))
}

export async function generateMetadata({params}: DestinationPageProps): Promise<Metadata> {
  const destination = getDestination((await params).slug)
  if (!destination) return {}
  return {
    title: `${destination.name} | BBM Safaris`,
    description: destination.summary,
    alternates: {canonical: `/destinations/${destination.slug}`},
    openGraph: {title: `${destination.name} with BBM Safaris`, description: destination.summary, url: `/destinations/${destination.slug}`, images: [{url: destination.image, alt: destination.imageAlt}]},
    twitter: {card: 'summary_large_image', title: `${destination.name} with BBM Safaris`, description: destination.summary, images: [destination.image]},
  }
}

export default async function DestinationPage({params}: DestinationPageProps) {
  const destination = getDestination((await params).slug)
  if (!destination) notFound()

  const allTrips = await getTripsForList()
  const trips = destination.tripSlugs.map((slug) => allTrips.find((trip) => trip.slug === slug)).filter((trip) => trip !== undefined)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: destination.name,
    description: destination.summary,
    url: `${SITE_URL}/destinations/${destination.slug}`,
    image: `${SITE_URL}${destination.image}`,
    containedInPlace: { '@type': 'Country', name: 'Tanzania' },
  }

  return <main className={styles.page} id="top">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, '\\u003c')}} />
    <section className={styles.hero}>
      <Image className={styles.heroImage} src={destination.image} alt={destination.imageAlt} fill priority quality={90} sizes="100vw" />
      <div className={styles.heroOverlay} />
      <div className={styles.heroInner}>
        <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/destinations">Destinations</Link><span>/</span><span>{destination.shortName}</span></nav>
        <p className={styles.heroKicker}>{destination.region} · {destination.eyebrow}</p>
        <h1>{destination.name}</h1>
        <p className={styles.heroSummary}>{destination.summary}</p>
        <div className={styles.heroActions}><a className={styles.primary} href="#journeys">See matching journeys <ArrowRight aria-hidden="true" /></a><Link className={styles.secondary} href={`/inquiry?parks=${encodeURIComponent(destination.shortName)}`}>Plan a custom trip</Link></div>
      </div>
    </section>

    <section className={styles.intro}>
      <div className={styles.introCopy}>
        <div className={styles.introHeading}>
          <p className={styles.eyebrow}>Inside the destination</p>
          <h2>Why travel to {destination.shortName}?</h2>
        </div>
        <div className={styles.introText}>{destination.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
      <aside className={styles.facts}>
        <article className={styles.factCard}><Compass aria-hidden="true" /><h3>Experiences</h3><ul>{destination.activities.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article className={styles.factCard}><Binoculars aria-hidden="true" /><h3>Wildlife and nature</h3><ul>{destination.wildlife.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article className={styles.factCard}><MapPin aria-hidden="true" /><h3>Best suited to</h3><ul>{destination.bestFor.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </aside>
    </section>

    {trips.length > 0 && <section className={styles.journeys} id="journeys">
      <div className={styles.journeyInner}>
        <div className={styles.journeyHead}><p className={styles.eyebrow}>Routes that include {destination.shortName}</p><h2>Start with a proven itinerary.</h2><p>Use one of these journeys as a starting point. BBM will adjust the dates, pacing, stays and route around you.</p></div>
        <div className={styles.journeyGrid}>{trips.map((trip) => <article className={styles.journeyCard} key={trip.slug}>
          <div className={styles.journeyImage}>{trip.image && <Image src={trip.image} alt={trip.title} fill sizes="(max-width: 43rem) 100vw, 33vw" />}</div>
          <div className={styles.journeyBody}><p className={styles.journeyMeta}><span>{trip.duration}</span><span>{trip.price}</span></p><h3>{trip.title}</h3><Link href={`/tours/${trip.slug}`}>View full itinerary <ArrowRight aria-hidden="true" /></Link></div>
        </article>)}</div>
      </div>
    </section>}

    <section className={styles.cta}><p className={styles.eyebrow}>Tailor-made by a Tanzania-based team</p><h2>Make {destination.shortName} part of your own journey.</h2><p>Tell us when you want to travel, who is coming and what matters most. We will build the route around you.</p><Link className={styles.primary} href={`/inquiry?parks=${encodeURIComponent(destination.shortName)}`}>Plan my Tanzania trip <ArrowRight aria-hidden="true" /></Link></section>
    <JourneyFooter />
  </main>
}
