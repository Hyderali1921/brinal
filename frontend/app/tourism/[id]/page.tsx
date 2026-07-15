'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { TOURISM_SPOTS } from '@/lib/data/village-data'
import { FiMapPin, FiClock, FiStar, FiActivity, FiArrowLeft, FiCompass } from 'react-icons/fi'

const DIFFICULTY_CLASSES: Record<string, string> = {
  Easy: 'badge-green',
  Moderate: 'badge-gold',
  Hard: 'badge-red',
}

export default function TourismSpotDetailPage() {
  const params = useParams()
  const idStr = params?.id ? (Array.isArray(params.id) ? params.id[0] : params.id) : ''
  const id = parseInt(idStr, 10)

  const spot = TOURISM_SPOTS.find(item => item.id === id)

  if (!spot) {
    return (
      <>
        <Navbar />
        <NewsTicker />
        <div className="pt-32 min-h-screen bg-background text-foreground flex flex-col items-center justify-center">
          <p className="text-xl font-semibold mb-4 text-muted-foreground">Tourist Place Not Found</p>
          <Link href="/tourism" className="btn-primary text-sm">
            <FiArrowLeft /> Back to Tourism
          </Link>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Detail Banner */}
        <section className="relative h-[50vh] md:h-[60vh] overflow-hidden flex items-end">
          <div className="absolute inset-0 z-0">
            <Image 
              src={spot.images[0]} 
              alt={spot.name} 
              fill 
              className="object-cover" 
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />
          </div>
          
          <div className="relative z-10 container-xl pb-8 md:pb-12 text-left">
            <Link 
              href="/tourism" 
              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-white bg-black/40 hover:bg-black/60 px-3 py-1.5 rounded-lg mb-6 border border-white/10 transition-colors"
            >
              <FiArrowLeft /> Back to Tourism
            </Link>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="badge badge-green mb-3">{spot.category}</span>
                <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-2">
                  {spot.name}
                </h1>
                <p className="font-urdu text-xl md:text-2xl text-gold-300">
                  {spot.nameUrdu}
                </p>
              </div>

              <div className="flex items-center gap-3 bg-black/45 border border-white/10 p-3 rounded-xl shrink-0 backdrop-blur-sm">
                <div className="text-center px-3 border-r border-white/10">
                  <p className="text-[10px] text-white/50 uppercase">Rating</p>
                  <p className="text-base font-bold text-gold-400 flex items-center gap-1 justify-center">
                    <FiStar className="fill-gold-400" /> {spot.rating}
                  </p>
                </div>
                <div className="text-center px-3">
                  <p className="text-[10px] text-white/50 uppercase">Difficulty</p>
                  <span className={`badge text-xs mt-0.5 ${DIFFICULTY_CLASSES[spot.difficulty]}`}>
                    {spot.difficulty}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Spot Details Content */}
        <section className="section container-xl grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold">About the Location</h2>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {spot.description}
              </p>
            </div>

            {/* Gallery Slider/Grid */}
            {spot.images.length > 1 && (
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold">More Images</h2>
                <div className="grid grid-cols-2 gap-4">
                  {spot.images.slice(1).map((img, i) => (
                    <div key={i} className="relative h-48 md:h-64 rounded-xl overflow-hidden border border-border shadow-lg">
                      <Image 
                        src={img} 
                        alt={`${spot.name} view`} 
                        fill 
                        className="object-cover hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Travel Directions */}
            <div className="glass-card p-6 border border-border rounded-2xl space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <FiCompass className="text-village-500" /> Getting There & Route
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                The destination is situated around {spot.distance} from the central village cluster of Brinal. Navigating requires passing through traditional forest tracts or walking trails depending on the altitude. Local guides are recommended for higher peaks and remote meadow trekking routes.
              </p>
            </div>
          </div>

          {/* Sidebar details */}
          <div className="space-y-6">
            <div className="glass-card p-6 border border-border rounded-2xl space-y-4">
              <h3 className="font-semibold text-base border-b border-border pb-3">Quick Facts</h3>
              
              <div className="space-y-3.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1"><FiMapPin /> Distance</span>
                  <span className="font-semibold">{spot.distance}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1"><FiClock /> Best Season</span>
                  <span className="font-semibold">{spot.bestSeason}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">⛰️ Altitude</span>
                  <span className="font-semibold">{spot.altitude}</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-xs text-muted-foreground block mb-2 font-semibold">Key Tags:</span>
                <div className="flex gap-2 flex-wrap">
                  {spot.tags.map(tag => (
                    <span key={tag} className="badge badge-green text-[10px]">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Location placeholder */}
            <div className="rounded-2xl border border-border overflow-hidden">
              <div className="bg-muted p-4 border-b border-border flex items-center justify-between">
                <span className="text-sm font-semibold">Map Coordinates</span>
                <span className="text-[10px] text-muted-foreground">{spot.coordinates.lat.toFixed(4)}°, {spot.coordinates.lng.toFixed(4)}°</span>
              </div>
              <div className="relative h-48 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600')] bg-cover bg-center flex items-center justify-center">
                <div className="absolute inset-0 bg-black/35" />
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${spot.coordinates.lat},${spot.coordinates.lng}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative btn-primary text-xs shrink-0 shadow-lg"
                >
                  <FiCompass /> Get Directions on Google Maps
                </a>
              </div>
            </div>
          </div>

        </section>

      </div>
      <Footer />
    </>
  )
}
