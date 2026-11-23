'use client'

import {ArrowUpRight, Check, MapPinned} from 'lucide-react'
import Image from 'next/image'
import {useMemo, useState} from 'react'
import {atAGlanceLabel, itineraryActivityLabel, overnightTypeLabel} from '@/lib/trip-options'
import {tripImageUrl} from '@/lib/sanity-image'
import type {TripImage, TripPageData} from '@/lib/trip-types'
import {SafariRouteMap, type ItineraryRouteStop} from './safari-route-map'
import styles from './itinerary-journey.module.css'

const routeLocations: Record<string, {coordinates: {lat: number; lng: number}; description: string}> = {
  arusha: {coordinates: {lat: -3.3869, lng: 36.683}, description: 'BBM Safaris’ home base and the gateway to northern Tanzania.'},
  serengeti: {coordinates: {lat: -2.3333, lng: 34.8333}, description: 'Open plains, rocky kopjes and exceptional year-round wildlife viewing.'},
  ngorongoro: {coordinates: {lat: -3.1618, lng: 35.5877}, description: 'A wildlife-rich caldera and one of Tanzania’s most remarkable landscapes.'},
  tarangire: {coordinates: {lat: -3.8333, lng: 36}, description: 'Baobab woodland, large elephant herds and the life-giving Tarangire River.'},
  'lake-manyara': {coordinates: {lat: -3.376, lng: 35.818}, description: 'A compact Rift Valley park of forest, lake shore, birds and wildlife.'},
  kilimanjaro: {coordinates: {lat: -3.0674, lng: 37.3556}, description: 'Africa’s highest mountain and the focus of Tanzania’s classic summit routes.'},
  zanzibar: {coordinates: {lat: -6.1659, lng: 39.2026}, description: 'Indian Ocean beaches, historic Stone Town and a relaxed island finish.'},
  nyerere: {coordinates: {lat: -7.75, lng: 37.85}, description: 'A vast southern reserve shaped by the Rufiji River and remote wilderness.'},
  ruaha: {coordinates: {lat: -7.5, lng: 34.9}, description: 'Wild southern landscapes, baobabs and rewarding predator sightings.'},
  mkomazi: {coordinates: {lat: -4.25, lng: 38.1}, description: 'A quiet northern park known for dramatic scenery and conservation work.'},
}

const mealLabel: Record<string, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
}

function labelFor(labels: object, value: string) {
  return (labels as Record<string, string>)[value] ?? value
}

function hasImage(image: TripImage | null | undefined): image is TripImage {
  return Boolean(image?.src || image?.asset?.url)
}

function buildRouteStops(trip: TripPageData): ItineraryRouteStop[] {
  return trip.itinerary.flatMap((day, dayIndex) => day.locations.flatMap((location) => {
    const details = routeLocations[location]
    if (!details) return []
    return [{
      name: labelFor(atAGlanceLabel, location),
      label: `Day ${dayIndex + 1}`,
      description: details.description || day.description,
      dayNumber: dayIndex + 1,
      coordinates: details.coordinates,
    }]
  }))
}

export function ItineraryJourney({trip}: Readonly<{trip: TripPageData}>) {
  const routeStops = useMemo(() => buildRouteStops(trip), [trip])
  const [selectedStop, setSelectedStop] = useState(routeStops.length > 1 ? 1 : 0)
  const [openDays, setOpenDays] = useState<Set<number>>(() => new Set([0]))
  const [mealInfoDay, setMealInfoDay] = useState<number | null>(null)
  const activeStop = routeStops[selectedStop]
  const allDaysOpen = trip.itinerary.length > 0 && openDays.size === trip.itinerary.length
  const isMountainTrip = trip.tripType === 'mountain-trekking'
  const isBeachTrip = trip.tripType === 'beach'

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

  return <section className={styles.section} id="itinerary">
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Interactive itinerary route">
        <div className={styles.sticky}>
          {routeStops.length > 0 && <div className={styles.mapCard}>
            <div className={styles.mapCanvas}>
              <SafariRouteMap stops={routeStops} selectedIndex={selectedStop} onSelect={selectStop} />
            </div>
            <div className={styles.routeStops}>
              <p className={styles.routeKicker}>Your route</p>
              <ol>{routeStops.map((stop, index) => <li key={`${stop.name}-${stop.label}-${index}`}>
                <button type="button" className={selectedStop === index ? styles.activeStop : ''} aria-pressed={selectedStop === index} onClick={() => selectStop(index)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{stop.name}</strong>
                  <small>{stop.label}</small>
                </button>
              </li>)}</ol>
              {activeStop && <div className={styles.routeDetail} aria-live="polite">
                <strong>{activeStop.name}</strong>
                <p>{activeStop.description}</p>
                <button type="button" onClick={() => selectStop(selectedStop)}>View on map ↗</button>
              </div>}
            </div>
          </div>}

          <div className={styles.quoteCard}>
            <div className={styles.quoteHeading}><MapPinned aria-hidden="true" /><span>Plan Trip</span></div>
            <h3>{isMountainTrip ? 'Climb with BBM’s local mountain team.' : isBeachTrip ? 'Shape an island journey around your travel style.' : 'Experience this Tanzania journey for yourself.'}</h3>
            <p>Tell our Arusha-based team your dates and priorities. We’ll shape this route around your pace, stay style, and budget.</p>
            <div className={styles.quoteActions}>
              <a className={styles.quoteButton} href="#enquiry" data-plan-trip>Request a quote <span><ArrowUpRight aria-hidden="true" /></span></a>
              <a className={styles.questionLink} href="https://wa.me/255757662052">Ask a question</a>
            </div>
          </div>
        </div>
      </aside>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <div><p>Daily plan</p><h2>Itinerary</h2></div>
          <button type="button" aria-expanded={allDaysOpen} onClick={() => setOpenDays(allDaysOpen ? new Set() : new Set(trip.itinerary.map((_, index) => index)))}>
            {allDaysOpen ? 'Collapse All Days' : 'Show All Days'}
          </button>
        </div>

        {trip.itinerary.map((day, index) => {
          const route = day.locations.map((location) => labelFor(atAGlanceLabel, location)).join(' → ') || `Day ${index + 1}`
          const image = hasImage(trip.gallery[index]) ? trip.gallery[index] : hasImage(trip.coverImage) ? trip.coverImage : null
          const imageSrc = image ? tripImageUrl(image, 1000, 720) : null
          const meals = day.meals.length ? day.meals.map((meal) => labelFor(mealLabel, meal)).join(' · ') : 'Not listed'
          const isMealInfoOpen = mealInfoDay === index

          return <details className={styles.day} id={`day-${index + 1}`} open={openDays.has(index)} key={day._key}>
            <summary onClick={(event) => {event.preventDefault(); toggleDay(index)}}>
              <span className={styles.dayNumber}>Day {index + 1}</span>
              <span className={styles.dayDot} aria-hidden="true" />
              <span className={styles.dayName}>{route}</span>
              <Image className={styles.chevron} src="/itinerary-assets/itinerary-chevron.svg" alt="" width={50} height={50} />
            </summary>
            <div className={styles.dayContent}>
              <p className={styles.daySummary}>{day.description}</p>
              <div className={`${styles.experience}${imageSrc ? ` ${styles.experienceWithImage}` : ''}`}>
                {imageSrc && <figure><Image src={imageSrc} alt={image?.alt || `${route} experience`} fill sizes="(max-width: 900px) 100vw, 42vw" /></figure>}
                <div className={styles.activities}>
                  <span>Experiences today</span>
                  <ul>{day.activities.map((activity) => <li key={activity}><Check aria-hidden="true" />{labelFor(itineraryActivityLabel, activity)}</li>)}</ul>
                </div>
              </div>
              <div className={styles.dayMeta}>
                <span className={styles.accommodationLabel}><Image src="/itinerary-assets/accommodation.svg" alt="" width={45} height={45} />Day {index + 1} | {labelFor(overnightTypeLabel, day.overnightType)}</span>
                <button type="button" className={styles.mealButton} aria-expanded={isMealInfoOpen} aria-controls={`meal-note-${index + 1}`} onClick={() => setMealInfoDay(isMealInfoOpen ? null : index)}>
                  <Image src="/itinerary-assets/meal.png" alt="" width={20} height={20} /><span>Meal Plan: {meals}</span><Image src="/itinerary-assets/meal-info.svg" alt="" width={20} height={20} />
                </button>
              </div>
              {isMealInfoOpen && <p className={styles.mealNote} id={`meal-note-${index + 1}`}>Please share allergies or dietary requirements when you request your trip.</p>}
              <div className={styles.stayCard}>
                <span>{labelFor(overnightTypeLabel, day.overnightType)}</span>
                <div><h3>{day.accommodationName || (day.overnightType === 'no-overnight' ? 'Return or onward transfer' : 'Stay to be confirmed')}</h3><p>{day.overnightType === 'no-overnight' ? 'Your final transfer is planned around the rest of your journey.' : 'The final property and room category are confirmed in your tailored proposal.'}</p></div>
              </div>
            </div>
          </details>
        })}
      </div>
    </div>
  </section>
}
