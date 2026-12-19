'use client'

import {ArrowUpRight, Check, Maximize2, MapPinned, X} from 'lucide-react'
import Image from './site-image'
import {useEffect, useMemo, useRef, useState, type ReactNode} from 'react'
import {getItineraryDayDetails} from '@/lib/itinerary-content'
import {buildItineraryDayImages, getItineraryStayPhoto} from '@/lib/itinerary-images'
import {atAGlanceLabel, itineraryActivityLabel, overnightTypeLabel} from '@/lib/trip-options'
import {tripImageUrl} from '@/lib/sanity-image'
import type {TripPageData} from '@/lib/trip-types'
import {SafariRouteMap, type ItineraryRouteStop} from './safari-route-map'
import styles from './itinerary-journey.module.css'

const routeLocations: Record<string, {coordinates: {lat: number; lng: number}; description: string; name?: string}> = {
  arusha: {coordinates: {lat: -3.3869, lng: 36.683}, description: 'BBM Safaris’ home base and the gateway to northern Tanzania.'},
  karatu: {name: 'Karatu', coordinates: {lat: -3.3454, lng: 35.6697}, description: 'Overnight stop between Tarangire and the Serengeti.'},
  makuyuni: {name: 'Makuyuni Wildlife Park', coordinates: {lat: -3.51171, lng: 36.1339}, description: 'Game drives in the Tarangire–Manyara wildlife corridor.'},
  mnemba: {name: 'Mnemba Island', coordinates: {lat: -5.81988, lng: 39.38249}, description: 'Snorkelling and dolphin watching in the waters around the island.'},
  serengeti: {coordinates: {lat: -2.3333, lng: 34.8333}, description: 'Open plains, rocky kopjes and exceptional year-round wildlife viewing.'},
  ngorongoro: {coordinates: {lat: -3.1618, lng: 35.5877}, description: 'A wildlife-rich caldera and one of Tanzania’s most remarkable landscapes.'},
  tarangire: {coordinates: {lat: -3.8333, lng: 36}, description: 'Baobab woodland, large elephant herds and the life-giving Tarangire River.'},
  'lake-manyara': {coordinates: {lat: -3.376, lng: 35.818}, description: 'A compact Rift Valley park of forest, lake shore, birds and wildlife.'},
  kilimanjaro: {coordinates: {lat: -3.0674, lng: 37.3556}, description: 'Africa’s highest mountain and the focus of Tanzania’s classic summit routes.'},
  zanzibar: {coordinates: {lat: -6.1659, lng: 39.2026}, description: 'Indian Ocean beaches, historic Stone Town and a relaxed island finish.'},
  'zanzibar-airport': {name: 'Zanzibar Airport', coordinates: {lat: -6.2249, lng: 39.2252}, description: 'Abeid Amani Karume International Airport.'},
  nyerere: {coordinates: {lat: -7.75, lng: 37.85}, description: 'A vast southern reserve shaped by the Rufiji River and remote wilderness.'},
  ruaha: {coordinates: {lat: -7.5, lng: 34.9}, description: 'Wild southern landscapes, baobabs and rewarding predator sightings.'},
  mikumi: {coordinates: {lat: -7.2148, lng: 37.1379}, description: 'Open Mkata floodplains and accessible southern Tanzania wildlife viewing.'},
  mkomazi: {coordinates: {lat: -4.25, lng: 38.1}, description: 'A quiet northern park known for dramatic scenery and conservation work.'},
  'mount-meru': {coordinates: {lat: -3.2459, lng: 36.7496}, description: 'A steep volcanic trek through Arusha National Park to a dramatic crater rim.'},
  pemba: {coordinates: {lat: -5.196, lng: 39.775}, description: 'A quieter island of deep-water reefs, clove country and forested shores.'},
  'stone-town': {coordinates: {lat: -6.1622, lng: 39.1921}, description: 'Zanzibar’s historic centre, known for carved doors, markets and rooftop sunsets.'},
  jozani: {coordinates: {lat: -6.2644, lng: 39.4164}, description: 'Forest and mangrove habitat known for the endemic Zanzibar red colobus.'},
  'zanzibar-north': {coordinates: {lat: -5.7263, lng: 39.2965}, description: 'White-sand beaches, reef excursions and relaxed Indian Ocean days.'},
  'central-serengeti': {coordinates: {lat: -2.4426, lng: 34.8218}, description: 'The Seronera plains and kopjes offer strong year-round predator viewing.'},
  'migration-zone': {coordinates: {lat: -1.65, lng: 34.82}, description: 'The exact camp region follows seasonal herd movement and current field reports.'},
  'mto-wa-mbu': {coordinates: {lat: -3.3548, lng: 35.8547}, description: 'A lively Rift Valley community with farms, workshops and rich cultural variety.'},
  'dar-es-salaam': {coordinates: {lat: -6.7924, lng: 39.2083}, description: 'Tanzania’s Indian Ocean city and the main gateway to the southern safari circuit.'},
}

type MountainRouteStage = {
  name: string
  description: string
  coordinates: {lat: number; lng: number}
  stageLabel: string
}

const kilimanjaroStages: Record<string, MountainRouteStage> = {
  'mti mkubwa camp': {
    name: 'Mti Mkubwa Camp',
    description: 'Rainforest camp at 2,891 m on the western Lemosho approach.',
    coordinates: {lat: -2.99674, lng: 37.1752},
    stageLabel: 'Camp',
  },
  'shira 1 camp': {
    name: 'Shira 1 Camp',
    description: 'Moorland camp on the Shira Plateau at 3,500 m.',
    coordinates: {lat: -3.01283, lng: 37.22938},
    stageLabel: 'Camp',
  },
  'lava tower': {
    name: 'Lava Tower',
    description: 'High acclimatisation point reached at about 4,600 m before descending to camp.',
    coordinates: {lat: -3.06798, lng: 37.32712},
    stageLabel: 'Acclimatisation',
  },
  'barranco camp': {
    name: 'Barranco Camp',
    description: 'Camp beneath the Barranco Wall at 3,970 m.',
    coordinates: {lat: -3.09515, lng: 37.32964},
    stageLabel: 'Camp',
  },
  'karanga camp': {
    name: 'Karanga Camp',
    description: 'Southern circuit camp and acclimatisation stop at 3,995 m.',
    coordinates: {lat: -3.11218, lng: 37.35448},
    stageLabel: 'Camp',
  },
  'barafu camp': {
    name: 'Barafu Camp',
    description: 'Final summit base camp at 4,673 m.',
    coordinates: {lat: -3.09947, lng: 37.378},
    stageLabel: 'Summit base',
  },
  'uhuru peak': {
    name: 'Uhuru Peak',
    description: 'Africa’s highest point and the goal of the summit climb at 5,895 m.',
    coordinates: {lat: -3.07641, lng: 37.354},
    stageLabel: 'Summit',
  },
  'mweka camp': {
    name: 'Mweka Camp',
    description: 'Descent camp on the southern trail at 3,063 m.',
    coordinates: {lat: -3.15695, lng: 37.36709},
    stageLabel: 'Descent camp',
  },
  'mweka gate': {
    name: 'Mweka Gate',
    description: 'The trek finish and summit-certificate point at 1,640 m.',
    coordinates: {lat: -3.21954, lng: 37.34156},
    stageLabel: 'Finish',
  },
  'mandara hut': {
    name: 'Mandara Hut',
    description: 'The first Marangu Route hut at about 2,720 m in the montane forest zone.',
    coordinates: {lat: -3.17, lng: 37.51},
    stageLabel: 'Mountain hut',
  },
  'horombo hut': {
    name: 'Horombo Hut',
    description: 'A broad moorland camp at about 3,720 m used for rest and acclimatisation.',
    coordinates: {lat: -3.14, lng: 37.44},
    stageLabel: 'Mountain hut',
  },
  'kibo hut': {
    name: 'Kibo Hut',
    description: 'The Marangu summit base at about 4,703 m on the alpine saddle.',
    coordinates: {lat: -3.08, lng: 37.39},
    stageLabel: 'Summit base',
  },
  'marangu gate': {
    name: 'Marangu Gate',
    description: 'The Marangu trailhead and finish point at the edge of the rainforest.',
    coordinates: {lat: -3.223, lng: 37.519},
    stageLabel: 'Finish',
  },
}

const mealLabel: Record<string, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
}

function labelFor(labels: object, value: string) {
  return (labels as Record<string, string>)[value] ?? value
}

function buildKilimanjaroRouteStops(trip: TripPageData): ItineraryRouteStop[] {
  if (trip.tripType !== 'mountain-trekking') return []

  const stops = trip.itinerary.flatMap((day, dayIndex) => {
    if (!day.locations.includes('kilimanjaro')) return []

    const stages: MountainRouteStage[] = []
    if (/lava tower/i.test(day.description)) stages.push(kilimanjaroStages['lava tower'])
    if (day.activities.includes('summit-attempt')) stages.push(kilimanjaroStages['uhuru peak'])

    const camp = day.accommodationName ? kilimanjaroStages[day.accommodationName.toLowerCase()] : undefined
    if (camp) stages.push(camp)
    else if (day.activities.includes('departure-transfer')) stages.push(kilimanjaroStages[trip.slug.includes('marangu') ? 'marangu gate' : 'mweka gate'])

    return stages.map((stage) => ({
      name: stage.name,
      label: `Day ${dayIndex + 1} · ${stage.stageLabel}`,
      description: stage.description,
      detail: day.description,
      dayNumber: dayIndex + 1,
      coordinates: stage.coordinates,
    }))
  })

  const mappedDays = new Set(stops.map((stop) => stop.dayNumber))
  return mappedDays.size === trip.itinerary.length ? stops : []
}

function buildRouteStops(trip: TripPageData): ItineraryRouteStop[] {
  const mountainStops = buildKilimanjaroRouteStops(trip)
  if (mountainStops.length) return mountainStops

  return trip.itinerary.flatMap((day, dayIndex) => day.locations.flatMap((location) => {
    const details = routeLocations[location]
    if (!details) return []
    return [{
      name: details.name ?? labelFor(atAGlanceLabel, location),
      label: `Day ${dayIndex + 1}`,
      description: details.description,
      detail: day.description,
      dayTitle: day.title,
      dayNumber: dayIndex + 1,
      coordinates: details.coordinates,
    }]
  }))
}

export function ItineraryJourney({trip, quoteHref, contactLink, revealOnScroll = false, variant = 'standard'}: Readonly<{
  trip: TripPageData
  quoteHref?: string
  contactLink?: ReactNode
  revealOnScroll?: boolean
  variant?: 'standard' | 'campaign'
}>) {
  const reveal = revealOnScroll ? '' : undefined
  const isCampaign = variant === 'campaign'
  const dayIndexes = trip.itinerary.map((_, index) => index)
  const routeStops = useMemo(() => buildRouteStops(trip), [trip])
  const dayImages = useMemo(() => buildItineraryDayImages(trip), [trip])
  const [selectedStop, setSelectedStop] = useState(routeStops.length > 1 ? 1 : 0)
  const [openDays, setOpenDays] = useState(() => new Set(isCampaign ? dayIndexes : [0]))
  const [mealInfoDay, setMealInfoDay] = useState<number | null>(null)
  const [mapExpanded, setMapExpanded] = useState(false)
  const mapOpenButton = useRef<HTMLButtonElement>(null)
  const mapCloseButton = useRef<HTMLButtonElement>(null)
  const mapDialog = useRef<HTMLDivElement>(null)
  const routeDayNavigation = useRef<HTMLElement>(null)
  const activeStop = routeStops[selectedStop]
  const activeDay = activeStop?.dayNumber
  const activeDayDetails = isCampaign && activeDay ? trip.itinerary[activeDay - 1]?.details : undefined
  const allDaysOpen = trip.itinerary.length > 0 && openDays.size === trip.itinerary.length
  const isMountainTrip = trip.tripType === 'mountain-trekking'
  const isBeachTrip = trip.tripType === 'beach'

  useEffect(() => {
    if (!mapExpanded) return

    const previousOverflow = document.body.style.overflow
    const openButton = mapOpenButton.current
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => mapCloseButton.current?.focus(), 0)

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMapExpanded(false)
        return
      }

      if (event.key !== 'Tab' || !mapDialog.current) return
      const focusable = Array.from(mapDialog.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable.at(-1)!
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      openButton?.focus()
    }
  }, [mapExpanded])

  useEffect(() => {
    if (!mapExpanded) return

    routeDayNavigation.current?.querySelector('button[aria-pressed="true"]')
      ?.scrollIntoView({block: 'nearest', inline: 'nearest'})
  }, [activeDay, mapExpanded])

  function selectStop(index: number) {
    setSelectedStop(index)
  }

  function toggleDay(index: number) {
    setOpenDays((current) => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
    const stopIndex = routeStops.findIndex((stop) => stop.dayNumber === index + 1)
    if (stopIndex >= 0) setSelectedStop(stopIndex)
  }

  const dayStops = isCampaign ? routeStops.flatMap((stop, index) =>
    routeStops[index - 1]?.dayNumber === stop.dayNumber ? [] : [{stop, index}],
  ) : []

  const routeDayList = <ol className={styles.routeDayList}>
    {dayStops.map(({stop, index}) => <li key={stop.dayNumber}>
      <button type="button" aria-pressed={activeDay === stop.dayNumber} onClick={() => selectStop(index)}>
        <span>Day {stop.dayNumber}</span>
        <strong>{stop.dayTitle ?? stop.name}</strong>
      </button>
    </li>)}
  </ol>

  return <section className={isCampaign ? `${styles.section} ${styles.campaign}` : styles.section} id="itinerary">
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Interactive itinerary route">
        <div className={styles.sticky}>
          {routeStops.length > 0 && <div className={styles.mapCard} data-reveal={reveal}>
            <div className={styles.mapCanvas}>
              <SafariRouteMap stops={routeStops} selectedIndex={selectedStop} onSelect={selectStop} byDay={isCampaign} />
              <button ref={mapOpenButton} className={styles.mapExpandButton} type="button" aria-haspopup="dialog" aria-controls="expanded-route-map" onClick={() => setMapExpanded(true)}>
                <Maximize2 aria-hidden="true" /><span>Open interactive map</span>
              </button>
            </div>
            <div className={styles.routeStops}>
              <p className={styles.routeKicker}>Your route</p>
              {isCampaign ? routeDayList : <ol>{routeStops.map((stop, index) => <li key={`${stop.name}-${stop.label}-${index}`}>
                <button type="button" className={selectedStop === index ? styles.activeStop : ''} aria-pressed={selectedStop === index} onClick={() => selectStop(index)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{stop.name}</strong>
                  <small>{stop.label}</small>
                </button>
              </li>)}</ol>}
              {!isCampaign && activeStop && <div className={styles.routeDetail} aria-live="polite">
                <strong>{activeStop.name}</strong>
                <p>{activeStop.description}</p>
                <button type="button" onClick={() => selectStop(selectedStop)}>View on map ↗</button>
              </div>}
            </div>
          </div>}

          <div className={styles.quoteCard} data-reveal={reveal}>
            <div className={styles.quoteHeading}><MapPinned aria-hidden="true" /><span>Plan Trip</span></div>
            <h3>{isMountainTrip ? 'Climb with BBM’s local mountain team.' : isBeachTrip ? 'Shape an island journey around your travel style.' : 'Experience this Tanzania journey for yourself.'}</h3>
            <p>Tell our Arusha-based team your dates and priorities. We’ll shape this route around your pace, stay style, and budget.</p>
            <div className={styles.quoteActions}>
              <a className={styles.quoteButton} href={quoteHref ?? "#enquiry"} data-plan-trip={quoteHref ? undefined : true}>Plan My Trip <span><ArrowUpRight aria-hidden="true" /></span></a>
              {contactLink ?? <a className={styles.questionLink} href="https://wa.me/255757662052">Ask a question</a>}
            </div>
          </div>
        </div>
      </aside>

      <div className={styles.content}>
        <div className={styles.titleRow} data-reveal={reveal}>
          <div><p>Daily plan</p><h2>Itinerary</h2></div>
          <button type="button" aria-expanded={allDaysOpen} onClick={() => setOpenDays(allDaysOpen ? new Set() : new Set(dayIndexes))}>
            {allDaysOpen ? 'Collapse All Days' : 'Show All Days'}
          </button>
        </div>

        {trip.itinerary.map((day, index) => {
          const mappedRoute = routeStops.filter((stop) => stop.dayNumber === index + 1).map((stop) => stop.name).join(' → ')
          const route = mappedRoute || day.locations.map((location) => labelFor(atAGlanceLabel, location)).join(' → ') || `Day ${index + 1}`
          const image = dayImages[index]
          const imageSrc = image ? tripImageUrl(image, 1600, 1100) : null
          const meals = day.meals.length ? day.meals.map((meal) => labelFor(mealLabel, meal)).join(' · ') : 'Not listed'
          const mealPlan = day.mealSummary ? `Meals: ${day.mealSummary}` : `Meal Plan: ${meals}`
          const isMealInfoOpen = mealInfoDay === index
          const dayDetails = day.title ? day.details ?? [] : getItineraryDayDetails(trip, day)
          const hasOvernight = day.overnightType !== 'no-overnight'
          const stayPhoto = hasOvernight ? getItineraryStayPhoto(trip.slug, day.accommodationName) : undefined

          return <details className={styles.day} id={`day-${index + 1}`} open={openDays.has(index)} key={day._key}>
            <summary data-reveal={reveal} onClick={(event) => {event.preventDefault(); toggleDay(index)}}>
              <span className={styles.dayNumber}>Day {index + 1}{day.title && !isCampaign ? ':' : ''}</span>
              {!day.title && <span className={styles.dayDot} aria-hidden="true" />}
              <span className={styles.dayName}>{day.title || route}</span>
              <Image className={styles.chevron} src="/itinerary-assets/itinerary-chevron.svg" alt="" width={50} height={50} />
            </summary>
            <div className={styles.dayContent}>
              {day.title && dayDetails.length > 0
                ? <ul className={`${styles.dayCopy} ${styles.daySteps}`}>{[day.description, ...dayDetails].map((step) => <li key={step}>{step}</li>)}</ul>
                : <p className={styles.dayCopy}>{[day.description, ...dayDetails].join(' ')}</p>}
              <div className={`${styles.experience}${imageSrc ? ` ${styles.experienceWithImage}` : ''}`} data-reveal={reveal}>
                {imageSrc && <figure>
                  <Image
                    src={imageSrc}
                    alt={image?.alt || `${route} experience`}
                    fill
                    sizes="(max-width: 900px) 100vw, 42vw"
                    style={image?.objectPosition ? {objectPosition: image.objectPosition} : undefined}
                  />
                </figure>}
                <div className={styles.activities}>
                  <span>Experiences today</span>
                  <ul>{day.activities.map((activity) => <li key={activity}><Check aria-hidden="true" />{labelFor(itineraryActivityLabel, activity)}</li>)}</ul>
                </div>
              </div>
              <div className={styles.dayMeta}>
                <span className={styles.accommodationLabel}><Image src="/itinerary-assets/accommodation.svg" alt="" width={45} height={45} />Day {index + 1} | {labelFor(overnightTypeLabel, day.overnightType)}</span>
                <button type="button" className={styles.mealButton} aria-expanded={isMealInfoOpen} aria-controls={`meal-note-${index + 1}`} onClick={() => setMealInfoDay(isMealInfoOpen ? null : index)}>
                  <Image src="/itinerary-assets/meal.png" alt="" width={20} height={20} /><span>{mealPlan}</span><Image src="/itinerary-assets/meal-info.svg" alt="" width={20} height={20} />
                </button>
              </div>
              {isMealInfoOpen && <p className={styles.mealNote} id={`meal-note-${index + 1}`}>Please share allergies or dietary requirements when you request your trip.</p>}
              <div className={stayPhoto ? `${styles.stayCard} ${styles.stayCardWithPhoto}` : styles.stayCard}>
                {stayPhoto && <figure className={styles.stayPhoto}>
                  <Image src={stayPhoto.src} alt={stayPhoto.alt} fill sizes="(max-width: 700px) 90vw, 25vw" />
                  {!isCampaign && <figcaption>Photo: <a href={stayPhoto.source} target="_blank" rel="noreferrer">{stayPhoto.credit}</a></figcaption>}
                </figure>}
                <div className={styles.stayContent}>
                  <span>{labelFor(overnightTypeLabel, day.overnightType)}</span>
                  <div>
                    <h3>{day.accommodationName || (hasOvernight ? 'Stay to be confirmed' : 'Return or onward transfer')}</h3>
                    <p>{hasOvernight ? 'The final property and room category are confirmed in your tailored proposal.' : 'Your final transfer is planned around the rest of your journey.'}</p>
                  </div>
                </div>
              </div>
            </div>
          </details>
        })}
      </div>
    </div>

    {mapExpanded && <div className={styles.mapModal} role="presentation" onMouseDown={() => setMapExpanded(false)}>
      <div ref={mapDialog} className={styles.mapDialog} id="expanded-route-map" role="dialog" aria-modal="true" aria-labelledby="expanded-route-map-title" onMouseDown={(event) => event.stopPropagation()}>
        <header className={styles.mapDialogHeader}>
          <div><p>Interactive route</p><h2 id="expanded-route-map-title">Explore {trip.title}</h2></div>
          <button ref={mapCloseButton} type="button" onClick={() => setMapExpanded(false)} aria-label="Close interactive map"><X aria-hidden="true" /></button>
        </header>
        {isCampaign && <nav ref={routeDayNavigation} className={styles.mapDayNavigation} aria-label="Itinerary days">
          <ol>
            {dayStops.map(({stop, index}) => <li key={stop.dayNumber}>
              <button type="button" aria-pressed={activeDay === stop.dayNumber} onClick={() => selectStop(index)}>
                Day {stop.dayNumber}
              </button>
            </li>)}
          </ol>
        </nav>}
        <div className={styles.mapDialogLayout}>
          <div className={styles.expandedMapCanvas}>
            <SafariRouteMap stops={routeStops} selectedIndex={selectedStop} onSelect={selectStop} byDay={isCampaign} expanded />
          </div>
          <aside className={styles.expandedRoute} aria-label={isCampaign ? 'Selected day details' : 'Trip destinations'}>
            {!isCampaign && <>
              <p className={styles.routeKicker}>Choose a destination</p>
              <ol>{routeStops.map((stop, index) => <li key={`expanded-${stop.name}-${stop.label}-${index}`}>
                <button type="button" className={selectedStop === index ? styles.expandedActiveStop : ''} aria-pressed={selectedStop === index} onClick={() => selectStop(index)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span><strong>{stop.name}</strong><small>{stop.label}</small></span>
                </button>
              </li>)}</ol>
            </>}
            {activeStop && <div className={styles.expandedRouteDetail} aria-live="polite">
              <p>{isCampaign ? `Day ${activeStop.dayNumber}` : 'Selected destination'}</p>
              {isCampaign
                ? <h3>{activeStop.dayTitle ?? activeStop.name}</h3>
                : <h3>{activeStop.name}<span>{activeStop.label}</span></h3>}
              <p>{activeStop.detail || activeStop.description}</p>
              {activeDayDetails?.map((detail) => <p key={detail}>{detail}</p>)}
            </div>}
          </aside>
        </div>
      </div>
    </div>}
  </section>
}
