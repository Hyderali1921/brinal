'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, LayersControl } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MAP_MARKERS } from '@/lib/data/village-data'
import { FiSearch, FiInfo } from 'react-icons/fi'

// Fix Leaflet marker icon asset path issues
const iconDefault = L.icon({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

export default function MapComponent() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [markers, setMarkers] = useState(MAP_MARKERS)

  const center: [number, number] = [33.6706, 75.0282] // Brinal coordinates

  const types = ['All', 'government', 'religious', 'education', 'health', 'tourism', 'commerce', 'community', 'finance']

  useEffect(() => {
    let filtered = MAP_MARKERS

    if (selectedType !== 'All') {
      filtered = filtered.filter((m) => m.type === selectedType)
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter((m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setMarkers(filtered)
  }, [searchQuery, selectedType])

  return (
    <div className="w-full space-y-4">
      {/* Search & Filter bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-village-500 text-foreground"
          />
          <FiSearch className="absolute left-3.5 top-3.5 text-muted-foreground text-sm" />
        </div>

        {/* Type select */}
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-village-500 text-foreground"
        >
          {types.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)} Locations
            </option>
          ))}
        </select>

        {/* Instructions */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground p-3 rounded-xl border border-border bg-card">
          <FiInfo className="text-village-500 shrink-0 text-sm" />
          <span>Select satellite/streets inside the map layer switcher.</span>
        </div>
      </div>

      {/* Map Container */}
      <div className="map-container relative h-[60vh] w-full overflow-hidden shadow-xl rounded-2xl border border-border bg-muted z-10">
        <MapContainer
          center={center}
          zoom={15}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <LayersControl position="topright">
            {/* Street View layer */}
            <LayersControl.BaseLayer checked name="Streets View">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
            </LayersControl.BaseLayer>

            {/* Satellite view layer */}
            <LayersControl.BaseLayer name="Satellite View">
              <TileLayer
                attribution='&copy; Mapbox'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />
            </LayersControl.BaseLayer>
          </LayersControl>

          {/* Markers */}
          {markers.map((marker) => (
            <Marker
              key={marker.id}
              position={[marker.lat, marker.lng]}
              icon={iconDefault}
            >
              <Popup>
                <div className="p-1 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-sm text-foreground">
                    <span className="text-base">{marker.icon}</span>
                    <span>{marker.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {marker.description}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-[10px] text-muted-foreground border-t border-border">
                    <span className="capitalize font-semibold text-village-600">{marker.type}</span>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${marker.lat},${marker.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 font-bold hover:underline"
                    >
                      Directions
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}
