import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {JourneyFooter} from '@/components/journey-footer'
import {destinations} from '@/lib/destinations'
import {DEFAULT_SOCIAL_IMAGE} from '@/lib/site'
import styles from './destinations.module.css'

export const metadata: Metadata = {
  title: 'Tanzania Destinations | BBM Safaris',
  description: 'Explore Tanzania with BBM Safaris: Serengeti, Ngorongoro, Kilimanjaro, Zanzibar, the southern parks and more.',
  alternates: {canonical: '/destinations'},
  openGraph: {url: '/destinations', title: 'Tanzania Destinations | BBM Safaris', description: 'Explore Tanzania’s parks, mountains and islands with BBM Safaris.', images: [{url: DEFAULT_SOCIAL_IMAGE, width: 1200, height: 630, alt: 'Explore Tanzania with BBM Safaris'}]},
}

export default function DestinationsPage() {
  return <main className={styles.page}>
    <section className={styles.indexHero}>
      <p className={styles.eyebrow}>Where BBM travels</p>
      <h1>Tanzania, one remarkable place at a time.</h1>
      <p>Explore the parks, mountains and islands that can be combined into your own private journey.</p>
    </section>
    <section className={styles.destinationIndex} aria-label="Tanzania destinations">
      {destinations.map((destination, index) => <Link className={styles.destinationLink} href={`/destinations/${destination.slug}`} key={destination.slug}>
        <div className={styles.destinationLinkImage}><Image src={destination.image} alt={destination.imageAlt} fill priority={index === 0} sizes="(max-width: 43rem) 100vw, (max-width: 62rem) 50vw, 33vw" /></div>
        <div className={styles.destinationLinkBody}><span>{destination.region}</span><h2>{destination.name}</h2><p>{destination.summary}</p></div>
      </Link>)}
    </section>
    <JourneyFooter />
  </main>
}
