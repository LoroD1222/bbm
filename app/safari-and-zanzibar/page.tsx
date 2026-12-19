import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowUpRight, Binoculars, ChevronDown, Clock3, Layers3, MapPin, Plane, SlidersHorizontal, TreePalm} from 'lucide-react'
import {ArrowLink} from '@/components/arrow-link'
import {ContactCallout} from '@/components/contact-callout'
import {Experience} from '@/components/experience'
import {ItineraryJourney} from '@/components/itinerary-journey'
import {JourneyFooter} from '@/components/journey-footer'
import {TravelerTestimonials} from '@/components/traveler-testimonials'
import {FeaturedTourCard} from '@/components/featured-tour-card'
import {getDestination} from '@/lib/destinations'
import {getTripBySlug} from '@/lib/trip-data'
import {tripImageUrl} from '@/lib/sanity-image'
import {siteOrganization} from '@/lib/site'
import {
  safariDays, safariDuration, safariExcluded, safariIncluded, safariIntro, safariItinerary,
  safariNights, safariTitle, safariTitleLines,
} from './campaign-content'
import {FaqList} from './faq-list'
import {QuoteForm, WhatsAppLink} from './quote-form'
import styles from './campaign.module.css'

const path = '/safari-and-zanzibar'
const heroImage = '/assets/envato/zanzibar-shore-aerial.webp'
const beachImage = '/assets/envato/zanzibar-muyuni-beach.webp'
const title = `${safariTitle} | BBM Safaris`
const description = safariIntro

export const revalidate = 3600

export const metadata: Metadata = {
  title,
  description,
  alternates: {canonical: path},
  openGraph: {title, description, url: path, images: [{url: beachImage, alt: 'Muyuni Beach in Zanzibar'}]},
  twitter: {card: 'summary_large_image', title, description, images: [beachImage]},
}

const serengeti = getDestination('serengeti-national-park')!
const tarangire = getDestination('tarangire-national-park')!
const ngorongoro = getDestination('ngorongoro-crater')!
const zanzibar = getDestination('zanzibar-island')!

const routeDestinations = [
  {place: tarangire, text: 'Look for elephant herds and baobabs on a full-day game drive with a picnic lunch.'},
  {place: serengeti, text: 'Spend three nights in the Serengeti and explore the plains on successive game drives.'},
  {place: ngorongoro, text: 'Descend into the crater for a game drive before returning to Arusha.'},
  {place: zanzibar, text: 'Unwind on the beach, snorkel near Mnemba and head out on a sunset cruise.'},
]

const tripFacts = [
  {label: 'Duration', detail: safariDuration, icon: Clock3},
  {label: 'Safari route', detail: 'Makuyuni, Tarangire, Serengeti and Ngorongoro Crater', icon: Binoculars},
  {label: 'Zanzibar', detail: 'Beach time, Mnemba snorkelling and a sunset cruise', icon: TreePalm},
  {label: 'Included travel', detail: '4×4 safari vehicle, Arusha to Zanzibar flight and airport transfers', icon: Plane},
]

const questions = [
  ['Can we tailor this trip?', 'Tell us your dates, preferred accommodation and what you want to spend more time doing. Our Arusha team can shape the route around your group.'],
  ['How do we get to Zanzibar?', 'The package includes the Day 7 domestic flight from Arusha and your airport transfers. Your written quote will confirm the flight and transfer arrangements.'],
  ['Can we travel with children?', 'Yes. Share the children’s ages in your enquiry so we can suggest suitable rooms, drive times and activities.'],
  ['What happens after I request a quote?', 'Our team checks availability and sends a written proposal with the itinerary, accommodation and price for your dates.'],
] as const

const usd = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0})

export default async function SafariAndZanzibarPage() {
  const originalTrip = await getTripBySlug('serengeti-zanzibar-escape')
  if (!originalTrip) notFound()

  const trip = {...originalTrip, title: safariTitle, days: safariDays, nights: safariNights, itinerary: safariItinerary}
  const whatsapp = `https://wa.me/${siteOrganization.telephone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi BBM Safaris, I’d like a quote for ${safariTitle}.`)}`

  return <Experience scopeId="top">
    <main id="top" className={styles.page}>
      <section className={`hero ${styles.hero}`} aria-labelledby="campaign-title">
        <Image src={heroImage} alt="" fill sizes="100vw" preload className={styles.heroImage} />
        <div className="hero__pattern" aria-hidden="true" />
        <div className={`shell ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className="kicker">{safariDuration} <i aria-hidden="true" /> Private safari + beach stay</p>
            <h1 id="campaign-title"><span>{safariTitleLines[0]}</span>{' '}<span>{safariTitleLines[1]}</span></h1>
            <p className={`hero__intro ${styles.intro}`}>{safariIntro}</p>
            <div className={styles.actions}>
              <ArrowLink href="#quote">Plan My Trip</ArrowLink>
              <WhatsAppLink href={whatsapp} title={trip.title} cta="secondary" />
            </div>
            <a href="#itinerary" className="underlined-link">Explore the itinerary <ChevronDown aria-hidden="true" /></a>
          </div>
          <QuoteForm title={trip.title} duration={safariDuration} whatsapp={whatsapp} />
        </div>
      </section>

      <section className="trust" aria-label="Why travel with BBM Safaris">
        <div className="shell trust__grid">
          <div data-reveal><MapPin aria-hidden="true" /><p><span>Based</span>Arusha, Tanzania</p></div>
          <div data-reveal><SlidersHorizontal aria-hidden="true" /><p><span>Built for you</span>Private safari, tailored to your group</p></div>
          <div data-reveal><Layers3 aria-hidden="true" /><p><span>One trip</span>Serengeti safari + Zanzibar coast</p></div>
        </div>
      </section>

      <section className={styles.overview} id="overview" aria-labelledby="overview-title">
        <div className={`shell ${styles.overviewLayout}`}>
          <div data-reveal>
            <h2 id="overview-title">Your trip at a glance</h2>
            <p className={styles.sectionCopy}>Spend six nights on the mainland, including three in the Serengeti. Fly from Arusha on Day 7 for three nights at Amani Bungalow in Zanzibar.</p>
            <ArrowLink href="#quote">Plan My Trip</ArrowLink>
          </div>
          <dl className={styles.overviewFacts} data-reveal>
            {tripFacts.map(({label, detail, icon: Icon}) => <div key={label}>
              <dt><Icon aria-hidden="true" />{label}</dt>
              <dd>{detail}</dd>
            </div>)}
          </dl>
        </div>
      </section>

      <ItineraryJourney trip={trip} quoteHref="#quote" contactLink={<WhatsAppLink href={whatsapp} title={trip.title} />} variant="campaign" revealOnScroll />
      <TravelerTestimonials id="reviews" />

      <section className={`section destinations ${styles.destinationSection}`} aria-labelledby="places-title">
        <div className="destinations__pattern" aria-hidden="true" />
        <div className="shell">
          <header className={styles.sectionHeading} data-reveal>
            <h2 id="places-title">Places you’ll visit</h2>
          </header>
          <div className={`destination-grid ${styles.destinationGrid}`}>
            {routeDestinations.map(({place, text}) => (
              <Link className="destination-card" href={`/destinations/${place.slug}`} key={place.slug} target="_blank" rel="noopener noreferrer" aria-label={`${place.name} (opens in a new tab)`} data-reveal>
                <div className="destination-card__image image-frame">
                  <Image src={place.image} alt={place.imageAlt} fill sizes="(max-width: 38rem) 36vw, (max-width: 61.25rem) 45vw, 22vw" />
                </div>
                <div className="destination-card__body">
                  <h3>{place.name}</h3>
                  <ArrowUpRight className={styles.destinationArrow} aria-hidden="true" />
                  <p>{text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.coverage} id="included" aria-labelledby="package-title">
        <div className="shell">
          <header className={styles.coverageHeading} data-reveal>
            <div>
              <h2 id="package-title">What the package covers</h2>
              <p className={styles.sectionCopy}>Your written quote confirms accommodation, meal plans and schedules for your travel dates.</p>
            </div>
            <ArrowLink href="#quote">Plan My Trip</ArrowLink>
          </header>
          <div className={styles.chapters}>
            {safariIncluded.map(({title, items}) => <article className={styles.chapter} key={title} data-reveal>
              <h3>{title}</h3>
              <ul>{items.map(({icon, title, detail}) => <li key={title}>
                <Image src={`/assets/inclusions/${icon}.svg`} width={24} height={24} alt="" />
                <h4>{title}</h4><p>{detail}</p>
              </li>)}</ul>
            </article>)}
          </div>
          <h3 className={styles.excludedTitle}>Not included in your trip</h3>
          <ul className={styles.excludedList}>{safariExcluded.map(item => <li key={item}><span aria-hidden="true">×</span>{item}</li>)}</ul>
        </div>
      </section>

      <section className={`team ${styles.operator}`} aria-labelledby="operator-title">
        <div className={`shell ${styles.operatorLayout}`}>
          <div className={styles.guidePhoto} data-reveal>
            <Image src="/assets/team/winfried.jpg" alt="Winfried, BBM Safaris guide" fill sizes="(max-width: 48rem) 88vw, 42vw" />
          </div>
          <div className={`team__intro ${styles.guideIntro}`} data-reveal>
            <p className="section-label section-label--inverse">Your local team</p>
            <h2 id="operator-title">Meet Winfried</h2>
            <div className={styles.guideLocation}><MapPin aria-hidden="true" /> BBM Safaris guide in Arusha, Tanzania</div>
            <p>Ask Winfried about the safari route, where to stay and how much time to spend on the Zanzibar coast.</p>
            <WhatsAppLink href={whatsapp} title={trip.title} cta="primary" />
          </div>
        </div>
      </section>

      <section className={`adventure-faq ${styles.faqSection}`} id="faqs" aria-labelledby="faq-title">
        <div className="shell adventure-faq__layout">
          <div data-reveal>
            <h2 id="faq-title">Before you book</h2>
            <p className={styles.sectionCopy}>Have a question about your dates or travelling with your group? Ask our team in Arusha.</p>
            <WhatsAppLink href={whatsapp} title={trip.title} cta="primary" />
          </div>
          <FaqList questions={questions} />
        </div>
      </section>

      {trip.relatedTrips.length > 0 && <section className={`tours ${styles.relatedSection}`} aria-labelledby="more-trips-title">
        <div className="shell">
          <header className={styles.sectionHeading} data-reveal>
            <h2 id="more-trips-title">More trips from BBM</h2>
            <Link className="underlined-link" href="/tours">Browse all trips <ArrowUpRight aria-hidden="true" /></Link>
          </header>
          <div className={styles.relatedGrid}>
            {trip.relatedTrips.slice(0, 3).map((related) => (
              <FeaturedTourCard key={related._id} tour={{
                slug: related.slug,
                title: related.title,
                category: related.tripType,
                duration: `${related.days} days / ${related.nights} nights`,
                price: related.startingPrice > 0 ? `${usd.format(related.startingPrice)} USD` : '',
                image: related.coverImage ? tripImageUrl(related.coverImage, 800, 540) : undefined,
              }} />
            ))}
          </div>
        </div>
      </section>}

      <ContactCallout
        className={styles.closing}
        label="Start planning"
        title={<>Your <span className="sun-word sun-word--flag">Tanzania</span> adventure starts with one message.</>}
        description="Share your dates and who’s travelling. Our Arusha team will put together a quote for your private safari and island stay."
        image="/assets/figma/reference/contact-safari.png"
        imageAlt="Zebras on the Tanzanian savanna beneath Mount Kilimanjaro"
        href="#quote"
        buttonLabel="Plan My Trip"
      />
      <JourneyFooter revealOnScroll />
    </main>
  </Experience>
}
