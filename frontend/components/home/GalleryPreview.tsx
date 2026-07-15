'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { FiArrowRight, FiX, FiZoomIn } from 'react-icons/fi'
import { GALLERY_IMAGES } from '@/lib/data/village-data'

const CATEGORIES = ['All', 'Tourism', 'Nature', 'Village', 'Events']

export default function GalleryPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState<{ url: string; title: string } | null>(null)

  const filtered = filter === 'All'
    ? GALLERY_IMAGES.slice(0, 8)
    : GALLERY_IMAGES.filter((img) => img.category === filter).slice(0, 8)

  return (
    <section className="section" ref={ref} aria-label="Gallery preview">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4"
        >
          <div>
            <span className="badge badge-purple mb-3">📷 Visual Stories</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Village <span className="text-gradient">Gallery</span>
            </h2>
          </div>
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === cat
                    ? 'bg-village-600 text-white'
                    : 'text-muted-foreground hover:text-foreground border border-border hover:border-village-500/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {filtered.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="masonry-item group cursor-pointer"
              onClick={() => setLightbox({ url: img.url, title: img.title })}
            >
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={img.url}
                  alt={img.title}
                  width={400}
                  height={300}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  style={{ height: idx % 3 === 0 ? '280px' : idx % 3 === 1 ? '200px' : '240px', objectFit: 'cover' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="glass p-3 rounded-full">
                    <FiZoomIn className="text-white text-xl" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm font-medium">{img.title}</p>
                  <span className="badge badge-green text-xs mt-1">{img.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <Link href="/gallery" className="btn-outline-green">
            View Full Gallery <FiArrowRight />
          </Link>
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightbox(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-4xl max-h-screen p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
            >
              <FiX />
            </button>
            <Image
              src={lightbox.url}
              alt={lightbox.title}
              width={1200}
              height={800}
              className="rounded-xl object-contain max-h-[80vh]"
            />
            <p className="text-center text-white/80 mt-3 text-sm">{lightbox.title}</p>
          </motion.div>
        </div>
      )}
    </section>
  )
}
