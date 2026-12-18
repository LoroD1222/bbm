'use client'

import 'leaflet/dist/leaflet.css'
import {useEffect, useRef} from 'react'
import type {CircleMarker, Map as LeafletMap, Marker} from 'leaflet'
import styles from './itinerary-journey.module.css'

export type ItineraryRouteStop = {
  name: string
  label: string
  description: string
  detail?: string
  dayTitle?: string
  dayNumber: number
  coordinates: {lat: number; lng: number}
}

type RoutePin = {
  marker: CircleMarker | Marker
  stopIndices: number[]
}

function groupStopIndices(stops: ItineraryRouteStop[], byDay: boolean) {
  if (!byDay) return stops.map((_, index) => [index])

  const stopsAtPoint = new Map<string, number[]>()
  stops.forEach(({coordinates: {lat, lng}}, index) => {
    const key = `${lat},${lng}`
    const group = stopsAtPoint.get(key)
    if (group) group.push(index)
    else stopsAtPoint.set(key, [index])
  })
  return [...stopsAtPoint.values()]
}

export function SafariRouteMap({
  stops,
  selectedIndex,
  onSelect,
  expanded = false,
  byDay = false,
}: Readonly<{
  stops: ItineraryRouteStop[]
  selectedIndex: number
  onSelect: (index: number) => void
  expanded?: boolean
  byDay?: boolean
}>) {
  const canvas = useRef<HTMLDivElement>(null)
  const map = useRef<LeafletMap | null>(null)
  const pins = useRef<RoutePin[]>([])
  const onSelectRef = useRef(onSelect)
  const selectedIndexRef = useRef(selectedIndex)

  useEffect(() => {
    onSelectRef.current = onSelect
    selectedIndexRef.current = selectedIndex
  }, [onSelect, selectedIndex])

  useEffect(() => {
    if (!canvas.current || !stops.length) return
    let disposed = false
    let resizeFrame: number | undefined

    import('leaflet').then((leaflet) => {
      if (disposed || !canvas.current) return

      const coordinates = stops.map((stop) => [stop.coordinates.lat, stop.coordinates.lng] as [number, number])
      const instance = leaflet.map(canvas.current, {
        attributionControl: true,
        dragging: true,
        scrollWheelZoom: expanded,
        touchZoom: true,
        zoomControl: true,
      })
      map.current = instance

      leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 17,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(instance)

      if (coordinates.length > 1) {
        leaflet.polyline(coordinates, {
          color: '#fcd00f',
          dashArray: '7 8',
          lineCap: 'round',
          opacity: 0.96,
          weight: 4,
        }).addTo(instance)
        instance.fitBounds(leaflet.latLngBounds(coordinates).pad(expanded ? 0.16 : 0.22), {maxZoom: expanded ? 13 : 10})
      } else {
        instance.setView(coordinates[0], 7)
      }

      pins.current = groupStopIndices(stops, byDay).map((stopIndices) => {
        const firstIndex = stopIndices[0]
        const isSelected = stopIndices.includes(selectedIndexRef.current)
        const dayIndices = [...new Map(stopIndices.map((index) => [stops[index].dayNumber, index])).values()]
        const dayNumbers = dayIndices.map((index) => stops[index].dayNumber)
        const firstDay = dayNumbers[0]
        const lastDay = dayNumbers.at(-1)!
        const consecutive = dayNumbers.length > 1 && lastDay - firstDay === dayNumbers.length - 1
        const dayLabel = consecutive ? `${firstDay}–${lastDay}` : dayNumbers.join(', ')
        const activeIndex = () => stopIndices.includes(selectedIndexRef.current) ? selectedIndexRef.current : firstIndex
        const marker = byDay
          ? leaflet.marker(coordinates[firstIndex], {
            title: dayNumbers.length === 1 ? `Day ${dayLabel}` : `Days ${dayLabel}`,
            zIndexOffset: isSelected ? 1000 : 0,
            icon: leaflet.divIcon({
              className: isSelected ? `${styles.mapDayPin} ${styles.activeMapDayPin}` : styles.mapDayPin,
              html: dayLabel,
              iconSize: [Math.max(26, 12 + dayLabel.length * 7), 26],
            }),
          }).addTo(instance)
          : leaflet.circleMarker(coordinates[firstIndex], {
            color: '#fff',
            fillColor: isSelected ? '#fcd00f' : '#1e231f',
            fillOpacity: 1,
            radius: isSelected ? 13 : 10,
            weight: 3,
          }).addTo(instance)

        marker.bindPopup(() => {
          const index = activeIndex()
          const stop = stops[index]
          const popup = document.createElement('div')
          const title = document.createElement('strong')
          title.textContent = byDay ? `Day ${stop.dayNumber}` : `${String(index + 1).padStart(2, '0')}. ${stop.name}`
          const description = document.createElement('p')
          description.textContent = byDay ? stop.dayTitle ?? stop.name : expanded ? stop.detail || stop.description : stop.description
          popup.append(title, description)

          if (byDay && dayIndices.length > 1) {
            const choices = document.createElement('div')
            choices.className = styles.mapPopupDays
            for (const dayIndex of dayIndices) {
              const choice = document.createElement('button')
              choice.type = 'button'
              choice.textContent = `Day ${stops[dayIndex].dayNumber}`
              choice.setAttribute('aria-pressed', String(stops[dayIndex].dayNumber === stop.dayNumber))
              choice.addEventListener('click', () => onSelectRef.current(dayIndex))
              choices.append(choice)
            }
            popup.append(choices)
          } else if (!byDay) {
            const action = document.createElement('button')
            action.type = 'button'
            action.textContent = 'Explore this destination →'
            action.addEventListener('click', () => onSelectRef.current(index))
            popup.append(action)
          }

          return popup
        }, {
          autoPan: expanded,
          closeButton: false,
          maxWidth: expanded ? 380 : 285,
          minWidth: byDay ? 155 : expanded ? 300 : 245,
          offset: [0, byDay ? -13 : -4],
        })
        marker.on('click', () => onSelectRef.current(activeIndex()))
        return {marker, stopIndices}
      })

      const activePin = pins.current.find(({stopIndices}) => stopIndices.includes(selectedIndexRef.current))
      activePin?.marker.openPopup()
      resizeFrame = window.requestAnimationFrame(() => instance.invalidateSize())
    })

    return () => {
      disposed = true
      if (resizeFrame !== undefined) window.cancelAnimationFrame(resizeFrame)
      map.current?.remove()
      map.current = null
      pins.current = []
    }
  }, [byDay, expanded, stops])

  useEffect(() => {
    const instance = map.current
    if (!instance || !pins.current.length) return
    pins.current.forEach(({marker, stopIndices}) => {
      const isSelected = stopIndices.includes(selectedIndex)
      if ('setStyle' in marker) {
        marker.setStyle({fillColor: isSelected ? '#fcd00f' : '#1e231f'})
        marker.setRadius(isSelected ? 13 : 10)
      } else {
        marker.getElement()?.classList.toggle(styles.activeMapDayPin, isSelected)
        marker.setZIndexOffset(isSelected ? 1000 : 0)
      }
    })
    const selected = stops[selectedIndex]
    if (!selected) return
    instance.setView([selected.coordinates.lat, selected.coordinates.lng], Math.max(7, instance.getZoom()), {animate: false})
    pins.current.find(({stopIndices}) => stopIndices.includes(selectedIndex))?.marker.openPopup()
  }, [selectedIndex, stops])

  return <div ref={canvas} role="region" aria-label={byDay ? 'Interactive BBM itinerary map by day' : 'Interactive BBM trip route map'} />
}
