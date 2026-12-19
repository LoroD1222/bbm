import Image from "@/components/site-image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  FileText,
  Layers3,
  Mail,
  MapPin,
  Mountain,
  PawPrint,
  Phone,
  RefreshCw,
  Send,
  SlidersHorizontal,
  TreePalm,
} from "lucide-react";
import { ArrowLink } from "@/components/arrow-link";
import { ContactCallout } from "@/components/contact-callout";
import { Experience } from "@/components/experience";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { HeroCollage } from "@/components/hero-collage";
import { JourneyFooter } from "@/components/journey-footer";
import { LogoMark } from "@/components/logo-mark";
import { TourCarousel } from "@/components/tour-carousel";
import { destinations as destinationList, homeDestinationSlugs } from "@/lib/destinations";
import { getTripsForList } from "@/lib/trip-data";
import { TravelerTestimonials } from "@/components/traveler-testimonials";

export const revalidate = 3600;

const assets = {
  heroLeft: "/assets/envato/serengeti-elephants.webp",
  heroCenter: "/assets/envato/zanzibar-shore-aerial.webp",
  heroRight: "/assets/envato/kilimanjaro-horombo.webp",
  expertise: "/assets/testimonials/bbm-guests-vehicle.jpg",
  planningTop: "/assets/envato/grumeti-safari-lunch.webp",
  planningMain: "/assets/envato/ngorongoro-zebras.webp",
  planningBottom: "/assets/envato/serengeti-balloons.webp",
  contact: "/assets/envato/ngorongoro-lakeshore.webp",
} as const;

const fieldPhotos = [
  { file: "guests-in-safari-vehicle", label: "Guests and their guide inside a safari vehicle", wide: true },
  { file: "group-by-safari-vehicle", label: "A group photo beside a safari vehicle", position: "50% 67%" },
  { file: "open-roof-game-drive", label: "Guests enjoying an open-roof game drive", position: "50% 65%" },
  { file: "family-in-safari-vehicle", label: "A family laughing together in a safari vehicle", wide: true, position: "50% 55%" },
  { file: "guide-with-guests", label: "A safari guide talking with guests beside the vehicles", position: "32% 48%" },
  { file: "selfie-by-safari-vehicle", label: "Three people taking a photo beside their safari vehicle", position: "50% 65%" },
  { file: "dinner-at-camp", label: "Guests sharing dinner at a tented camp", wide: true, position: "50% 58%" },
  { file: "picnic-stop", label: "A picnic lunch stop with guests and their guide", wide: true, position: "50% 50%" },
].map(({ file, label, ...layout }) => ({
  src: `/assets/field/${file}.webp`,
  alt: label,
  label,
  ...layout,
}));

const destinations = homeDestinationSlugs.map((slug) => destinationList.find((destination) => destination.slug === slug)!);

const planningSteps = [
  { number: "01", title: "Tell us what you're picturing", text: "Fill in the form below with your rough dates, who's travelling, and whether you're drawn to safari, Kilimanjaro, Zanzibar, or a combination.", icon: Send },
  { number: "02", title: "Get a real itinerary back", text: "We reply with a draft route and indicative pricing based on what you've told us — not a generic brochure.", icon: FileText },
  { number: "03", title: "Refine it together", text: "Move parks around, add or drop Kilimanjaro or Zanzibar, adjust accommodation level — as many rounds as you need.", icon: RefreshCw },
  { number: "04", title: "Book with a confirmed itinerary", text: "Once you're happy, we confirm dates, accommodation and vehicles, and send a final booking confirmation.", icon: CalendarCheck },
] as const;

const team = [
  { name: "Patrick", role: "Guide", description: "Local guide for tailor-made Tanzania journeys.", image: "/assets/team/patrick.jpg", position: "50% 42%" },
  { name: "Winfried", role: "Guide", description: "Local guide for tailor-made Tanzania journeys.", image: "/assets/team/winfried.jpg", position: "50% 40%" },
] as const;

export default async function Home() {
  const trips = await getTripsForList();

  return (
    <Experience>
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__pattern" aria-hidden="true" />
          <div className="shell hero__layout">
            <div className="hero__copy" data-reveal>
              <p className="kicker">Bush <i /> Beach <i /> Mountain</p>
              <h1 id="hero-title">Wildlife, Kilimanjaro &amp; Zanzibar, Tailor Made Tanzania Journey</h1>
              <p className="hero__intro">BBM Safaris is a Tanzania-based operator that plans journeys across the Serengeti and Ngorongoro Crater, up Mount Kilimanjaro, and onto the beaches of Zanzibar — combined into a single itinerary built around how you want to travel.</p>
              <div className="hero__actions">
                <ArrowLink href="#contact">Plan My Trip</ArrowLink>
                <ArrowLink href="/tours" secondary>See more tours</ArrowLink>
              </div>
            </div>

            <HeroCollage
              left={{src: assets.heroLeft, alt: "Elephants sheltering beneath trees in the Serengeti"}}
              center={{src: assets.heroCenter, alt: "Aerial view of boats and beachfront buildings in Zanzibar"}}
              right={{src: assets.heroRight, alt: "Trail from Horombo Huts on Mount Kilimanjaro"}}
            />
          </div>
        </section>

        <section className="trust" aria-label="Why travel with BBM Safaris">
          <div className="shell trust__grid">
            <div><MapPin aria-hidden="true" /><p><span>Based</span>Arusha, Tanzania — not a reseller</p></div>
            <div><SlidersHorizontal aria-hidden="true" /><p><span>Built for you</span>Tailor-made, not sold off a shelf</p></div>
            <div><Layers3 aria-hidden="true" /><p><span>One trip</span>Safari + Kilimanjaro + Zanzibar, combined</p></div>
          </div>
        </section>

        <section className="section tours" id="tours">
          <div className="shell tours__layout">
            <div className="tours__copy" data-reveal>
              <h2>Explore <span className="sun-word sun-word--flag">Tanzania</span><br />Your Way</h2>
              <p>BBM Safaris is a Tanzania-based operator that plans journeys across the Serengeti and Ngorongoro Crater, up Mount Kilimanjaro, and onto the beaches of Zanzibar — combined into a single itinerary built around how you want to travel.</p>
              <div className="tours__actions">
                <ArrowLink href="/tours">See more tours</ArrowLink>
                <Link className="underlined-link" href="/destinations">Explore destinations <ArrowUpRight aria-hidden="true" /></Link>
              </div>
            </div>
            <TourCarousel tours={trips} />
          </div>
        </section>

        <section className="section expertise" id="about">
          <div className="shell expertise__layout">
            <div className="expertise__copy" data-reveal>
                <p className="yellow-label">About us</p>
              <h2>Local Expertise. One Journey, Built Around You.</h2>
              <p>We&apos;re based in Arusha and plan every trip ourselves — parks, routes, pacing and accommodation adjusted to how you want to travel, not sold from a fixed brochure.</p>
              <ul>
                <li><Check aria-hidden="true" />Tailor-made itineraries — never a fixed, one-size package</li>
                <li><Check aria-hidden="true" />A Tanzania-based team working from Arusha</li>
                <li><Check aria-hidden="true" />Safari, Kilimanjaro and Zanzibar planned together</li>
                <li><Check aria-hidden="true" />A single point of contact from enquiry to departure</li>
              </ul>
            </div>
            <div className="expertise__visual" data-reveal>
              <Image src={assets.expertise} alt="BBM owner Winfried with safari guests beside a branded BBM vehicle" fill sizes="(max-width: 61.25rem) calc(100vw - 3rem), min(46.375rem, 43vw)" />
              <div className="expertise__wash" aria-hidden="true" />
              <div className="expertise__logo"><LogoMark sizes="(max-width: 38.75rem) 5.5rem, 9.5rem" /></div>
            </div>
          </div>
        </section>

        <section className="section destinations" id="destinations">
          <div className="destinations__pattern" aria-hidden="true" />
          <div className="shell">
            <div className="center-heading" data-reveal>
              <p className="section-label section-label--inverse">Where You&apos;ll Go</p>
              <h2>Signature Destinations</h2>
              <p>Explore Tanzania’s parks, mountains and islands, then combine the places that suit your own pace.</p>
            </div>
            <div className="destination-grid">
              {destinations.map((destination, index) => {
                const DestinationIcon = destination.slug.includes("kilimanjaro") ? Mountain : destination.slug.includes("zanzibar") || destination.slug.includes("pemba") ? TreePalm : PawPrint;

                return (
                  <Link className="destination-card" href={`/destinations/${destination.slug}`} key={destination.name} data-reveal style={{ transitionDelay: `${(index % 4) * 65}ms` }}>
                    <div className="destination-card__image image-frame">
                      <Image src={destination.image} alt={destination.imageAlt} fill sizes="(max-width: 38.75rem) 88vw, (max-width: 62.5rem) 44vw, 22vw" />
                      <span aria-hidden="true"><DestinationIcon /></span>
                    </div>
                    <div className="destination-card__body">
                      <h3>{destination.name}</h3>
                      <p>{destination.summary}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section planning" id="plan">
          <div className="shell planning__layout">
            <div className="planning__content">
              <div data-reveal>
                <p className="yellow-label">Working Process</p>
                <h2>How We Plan Your Trip?</h2>
              </div>
              <ol className="planning-steps">
                {planningSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.number} data-reveal style={{ transitionDelay: `${index * 60}ms` }}>
                      <Icon aria-hidden="true" />
                      <strong>{step.number}</strong>
                      <div><h3>{step.title}</h3><p>{step.text}</p></div>
                    </li>
                  );
                })}
              </ol>
              <div className="planning__closing" data-reveal>
                <h3>Ready to shape your route?</h3>
                <p>Share a rough idea and our Arusha team will turn it into a clear, practical itinerary for your dates and travel style.</p>
                <div>
                  <ArrowLink href="#contact">Plan My Trip</ArrowLink>
                  <a href="mailto:info@bbmsafaris.com"><Mail aria-hidden="true" /> info@bbmsafaris.com</a>
                  <a href="https://wa.me/255757662052" target="_blank" rel="noreferrer"><Phone aria-hidden="true" /> +255 757 662 052</a>
                </div>
              </div>
            </div>

            <div className="planning-collage" aria-hidden="true" data-reveal>
              <div className="planning-collage__top image-frame"><Image src={assets.planningTop} alt="" fill sizes="28.3125rem" /></div>
              <div className="planning-collage__main image-frame"><Image src={assets.planningMain} alt="" fill sizes="41.5rem" /></div>
              <div className="planning-collage__bottom image-frame"><Image src={assets.planningBottom} alt="" fill sizes="28.3125rem" /></div>
            </div>
          </div>
        </section>

        <TravelerTestimonials />

        <section className="field-photos" id="field-photos" aria-labelledby="field-photos-title">
          <div className="shell">
            <h2 id="field-photos-title" data-reveal>Out on safari</h2>
            <GalleryLightbox items={fieldPhotos} layout="mosaic" />
          </div>
        </section>

        <section className="section team" aria-labelledby="team-title">
          <div className="shell team__layout">
            <div className="team__intro" data-reveal>
              <p className="section-label section-label--inverse">Our Local Experts</p>
              <h2 id="team-title">Meet Our Team</h2>
              <p>Patrick and Winfried bring local knowledge, practical care and a warm welcome to every route. Your trip is planned and guided by people who know Tanzania first-hand.</p>
              <ArrowLink href="#contact">Plan My Trip</ArrowLink>
            </div>
            <div className="team__cards">
              {team.map((person, index) => (
                <article className="team-card" key={person.name} data-reveal style={{ transitionDelay: `${index * 70}ms` }}>
                  <div className="team-card__image image-frame"><Image src={person.image} alt={person.name} fill sizes="(max-width: 47.5rem) 70vw, 17.5rem" style={{ objectPosition: person.position }} /></div>
                  <div className="team-card__content">
                    <h3>{person.name}</h3>
                    <p>{person.role}</p>
                    <span>{person.description}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactCallout
          id="contact"
          label="Start planning"
          title={<>Your <span className="sun-word sun-word--flag">Tanzania</span> adventure starts with one message.</>}
          description="Tell us where you want to go, how long you have, and what kind of traveler you are. We'll take care of the rest — routes, permits, gear, guides, and every detail in between."
          image={assets.contact}
          imageAlt="Zebras and wildebeest beside the lake in Ngorongoro Crater"
          href="#contact"
          buttonLabel="Plan My Trip"
        />

        <JourneyFooter />
      </main>
    </Experience>
  );
}
