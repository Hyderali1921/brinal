'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { motion } from 'framer-motion'

// Disable SSR for MapComponent to prevent Leaflet global variable error
const MapComponent = dynamic(
  () => import('@/components/map/MapComponent'),
  { 
    ssr: false,
    loading: () => (
      <div className="h-[60vh] w-full bg-muted flex items-center justify-center rounded-2xl border border-border">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-t-village-500 border-village-200 rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground">Loading Interactive Village Map...</p>
        </div>
      </div>
    )
  }
)

export default function MapPage() {
  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-green mb-4">Village Navigation</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Interactive Village Map
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Navigate public services, places of worship, schools, natural springs, trails, and village structures on satellite views.
            </p>
          </div>
        </section>

        {/* Map Section */}
        <section className="section container-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <MapComponent />
          </motion.div>
        </section>

      </div>
      <Footer />
    </>
  )
}
