'use client'

import { useState } from 'react'
import Image from 'next/image'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { GALLERY_IMAGES } from '@/lib/data/village-data'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiZoomIn, FiVideo } from 'react-icons/fi'

const CATEGORIES = ['All', 'Village', 'Tourism', 'Nature', 'Events']

export default function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState<{ url: string; title: string } | null>(null)

  const filtered = filter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === filter)

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1600')] bg-cover bg-center opacity-20" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-purple mb-4">Visual Heritage</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Village Photo Gallery
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              A curated archive of high-resolution images featuring landscapes, local lifestyle, nature walks, cultural ceremonies, and historic landmarks.
            </p>
          </div>
        </section>

        {/* Filters & Grid */}
        <section className="section container-xl space-y-8">
          
          {/* Categories select tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  filter === cat
                    ? 'bg-village-600 text-white shadow-lg'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <div className="masonry-grid">
            {filtered.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="masonry-item group cursor-pointer"
                onClick={() => setLightbox({ url: img.url, title: img.title })}
              >
                <div className="relative overflow-hidden rounded-2xl border border-border bg-muted shadow-md">
                  <Image
                    src={img.url}
                    alt={img.title}
                    width={500}
                    height={400}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    style={{ height: idx % 2 === 0 ? '300px' : '220px' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="glass p-3.5 rounded-full">
                      <FiZoomIn className="text-white text-xl" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-bold">{img.title}</p>
                    <span className="badge badge-green text-[10px] mt-1.5">{img.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>

      {/* Lightbox modal overlay */}
      <AnimatePresence>
        {lightbox && (
          <div
            className="lightbox-overlay"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl max-h-screen p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
              >
                <FiX className="text-lg" />
              </button>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <Image
                  src={lightbox.url}
                  alt={lightbox.title}
                  width={1200}
                  height={850}
                  className="object-contain max-h-[80vh]"
                />
              </div>
              <p className="text-center text-white/80 mt-4 text-sm font-semibold">{lightbox.title}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  )
}
