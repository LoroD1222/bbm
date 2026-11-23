'use client'

import 'leaflet/dist/leaflet.css'
import {useEffect, useRef} from 'react'
import type {CircleMarker, Map as LeafletMap, Polyline} from 'leaflet'

export type ItineraryRouteStop = {
  name: string
  label: string
  description: string
  detail?: string
  dayNumber: number
  coordinates: {lat: number; lng: number}
}

export function SafariRouteMap({
  stops,
  selectedIndex,
  onSelect,
  expanded = false,
}: Readonly<{
  stops: ItineraryRouteStop[]
  selectedIndex: number
  onSelect: (index: number) => void
  expanded?: boolean
}>) {
  const canvas = useRef<HTMLDivElement>(null)
  const map = useRef<LeafletMap | null>(null)
  const markers = useRef<CircleMarker[]>([])
  const route = useRef<Polyline | null>(null)
  const onSelectRef = useRef(onSelect)
  const selectedIndexRef = useRef(selectedIndex)

  useEffect(() => {
    onSelectRef.current = onSelect
    selectedIndexRef.current = selectedIndex
  }, [onSelect, selectedIndex])

  useEffect(() => {
    if (!canvas.current || !stops.length) return
    let disposed = false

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
        route.current = leaflet.polyline(coordinates, {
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

      markers.current = stops.map((stop, index) => {
        const marker = leaflet.circleMarker(coordinates[index], {
          color: '#fff',
          fillColor: index === selectedIndexRef.current ? '#fcd00f' : '#1e231f',
          fillOpacity: 1,
          radius: index === selectedIndexRef.current ? 13 : 10,
          weight: 3,
        }).addTo(instance)
        const popup = document.createElement('div')
        const title = document.createElement('strong')
        title.textContent = `${String(index + 1).padStart(2, '0')}. ${stop.name}`
        const description = document.createElement('p')
        description.textContent = expanded ? stop.detail || stop.description : stop.description
        const action = document.createElement('button')
        action.type = 'button'
        action.textContent = 'Explore this destination →'
        action.addEventListener('click', () => onSelectRef.current(index))
        popup.append(title, description, action)
        marker.bindPopup(popup, {
          autoPan: expanded,
          closeButton: false,
          maxWidth: expanded ? 380 : 285,
          minWidth: expanded ? 300 : 245,
          offset: [0, -4],
        })
        marker.on('click', () => onSelectRef.current(index))
        return marker
      })

      markers.current[Math.min(selectedIndexRef.current, markers.current.length - 1)]?.openPopup()
      window.requestAnimationFrame(() => instance.invalidateSize())
    })

    return () => {
      disposed = true
      map.current?.remove()
      map.current = null
      markers.current = []
      route.current = null
    }
  }, [expanded, stops])

  useEffect(() => {
    const instance = map.current
    if (!instance || !markers.current.length) return
    markers.current.forEach((marker, index) => {
      marker.setStyle({fillColor: index === selectedIndex ? '#fcd00f' : '#1e231f'})
      marker.setRadius(index === selectedIndex ? 13 : 10)
    })
    const selected = stops[selectedIndex]
    if (!selected) return
    instance.setView([selected.coordinates.lat, selected.coordinates.lng], Math.max(7, instance.getZoom()), {animate: false})
    markers.current[selectedIndex]?.openPopup()
  }, [selectedIndex, stops])

  return <div ref={canvas} role="application" aria-label="Interactive BBM trip route map" />
}
