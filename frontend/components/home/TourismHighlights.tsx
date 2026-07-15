'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowRight, FiStar, FiMapPin, FiClock } from 'react-icons/fi'
import { GiMountains } from 'react-icons/gi'
import { TOURISM_SPOTS } from '@/lib/data/village-data'

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: 'badge-green',
  Moderate: 'badge-gold',
  Hard: 'badge-red',
}

export default function TourismHighlights() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const featured = TOURISM_SPOTS.slice(0, 4)

  return (
    <section
      className="section relative overflow-hidden"
      ref={ref}
      aria-label="Tourism highlights"
      style={{
        background: 'linear-gradient(135deg, rgba(5,46,22,0.3) 0%, rgba(15,118,110,0.1) 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: 'radial-gradient(circle, #22c55e, transparent)' }} />

      <div className="container-xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="badge badge-green mb-3">
              <GiMountains /> Explore
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Tourism <span className="text-gradient">Highlights</span>
            </h2>
            <p className="text-muted-foreground mt-2 max-w-lg">
              Discover the breathtaking natural beauty, heritage sites, and adventures that Brinal has to offer.
            </p>
          </div>
          <Link
            href="/tourism"
            className="hidden md:flex items-center gap-2 text-sm text-village-400 hover:text-village-300 transition-colors"
          >
            All Spots <FiArrowRight />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((spot, idx) => (
            <motion.div
              key={spot.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="card-3d group"
            >
              <Link href={`/tourism/${spot.id}`}>
                <div className="glass-card h-full overflow-hidden">
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={spot.images[0]}
                      alt={spot.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-115"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="badge badge-green text-xs">
                        {spot.category}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 rounded-full px-2 py-1">
                      <FiStar className="text-gold-400 text-xs fill-gold-400" />
                      <span className="text-xs font-bold text-white">{spot.rating}</span>
                    </div>

                    {/* Altitude */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-white font-heading font-bold text-base leading-tight">
                        {spot.name}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                      {spot.description.slice(0, 90)}...
                    </p>

                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <FiMapPin className="text-village-400" />
                        {spot.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiClock className="text-teal-400" />
                        {spot.bestSeason}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`badge text-xs ${DIFFICULTY_COLORS[spot.difficulty]}`}>
                        {spot.difficulty}
                      </span>
                      <div className="flex gap-1 flex-wrap">
                        {spot.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-xs text-village-400/70">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <Link href="/tourism" className="btn-primary">
            <GiMountains />
            Explore All Tourist Spots
            <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
