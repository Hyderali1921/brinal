'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { TOURISM_SPOTS } from '@/lib/data/village-data'
import { FiMapPin, FiClock, FiStar, FiActivity, FiArrowRight } from 'react-icons/fi'
import { GiMountains } from 'react-icons/gi'

const DIFFICULTY_CLASSES: Record<string, string> = {
  Easy: 'badge-green',
  Moderate: 'badge-gold',
  Hard: 'badge-red',
}

export default function TourismPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...Array.from(new Set(TOURISM_SPOTS.map(spot => spot.category)))]

  const filteredSpots = selectedCategory === 'All'
    ? TOURISM_SPOTS
    : TOURISM_SPOTS.filter(spot => spot.category === selectedCategory)

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600')] bg-cover bg-center opacity-25" />
          <div className="relative z-10 container-xl text-center">
            <motion.span 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge badge-gold mb-4"
            >
              Explore Paradise
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Tourism & Attractions
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white/70 max-w-2xl mx-auto text-sm md:text-base"
            >
              Discover the snow-capped mountain peaks, pristine water springs, lush alpine meadows, and historical trails that make Brinal unique.
            </motion.p>
          </div>
        </section>

        {/* Filter & Spots List */}
        <section className="section container-xl">
          {/* Categories Tab */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-village-600 text-white'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpots.map((spot, idx) => (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card group overflow-hidden border border-border flex flex-col justify-between"
              >
                {/* Visual Header */}
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={spot.images[0]}
                    alt={spot.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute top-4 left-4 badge badge-green">{spot.category}</span>
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 rounded-full px-2 py-1">
                    <FiStar className="text-gold-400 text-xs fill-gold-400" />
                    <span className="text-xs font-bold text-white">{spot.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-heading font-bold text-xl text-white">{spot.name}</h3>
                    <p className="font-urdu text-sm text-gold-300/90">{spot.nameUrdu}</p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs md:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {spot.description}
                  </p>

                  <div className="space-y-2 border-t border-border pt-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><FiMapPin /> {spot.distance}</span>
                      <span className="flex items-center gap-1"><FiClock /> {spot.bestSeason}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Altitude: <strong className="text-foreground">{spot.altitude}</strong></span>
                      <span className={`badge ${DIFFICULTY_CLASSES[spot.difficulty]}`}>{spot.difficulty}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <div className="flex gap-1 flex-wrap">
                      {spot.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[10px] bg-muted px-2 py-0.5 rounded text-muted-foreground font-medium">#{tag}</span>
                      ))}
                    </div>
                    <Link
                      href={`/tourism/${spot.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-village-600 hover:text-village-500 transition-colors"
                    >
                      Explore Place <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
      <Footer />
    </>
  )
}
