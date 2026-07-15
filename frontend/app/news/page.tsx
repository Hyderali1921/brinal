'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { RECENT_NEWS } from '@/lib/data/village-data'
import { motion } from 'framer-motion'
import { FiClock, FiSearch, FiTag } from 'react-icons/fi'

const CATEGORY_COLORS: Record<string, string> = {
  Development: 'badge-green',
  Education: 'badge-blue',
  Environment: 'badge-green',
  Health: 'badge-red',
  Tourism: 'badge-gold',
}

export default function NewsListingPage() {
  const [search, setSearch] = useState('')

  const filteredNews = RECENT_NEWS.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.summary.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-green mb-4">Official Announcements</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Latest News & Notices
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Stay updated with the latest government notices, infrastructure work progress reports, and health camps organized in Brinal.
            </p>
          </div>
        </section>

        {/* Directory Controls and Cards Grid */}
        <section className="section container-xl space-y-8">
          
          <div className="max-w-md mx-auto bg-muted/40 p-3 rounded-2xl border border-border">
            <div className="relative">
              <input
                type="text"
                placeholder="Search announcements..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-village-500 text-foreground"
              />
              <FiSearch className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredNews.map((news, idx) => (
              <motion.article
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card overflow-hidden border border-border flex flex-col justify-between"
              >
                {/* Visual Header */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`badge ${CATEGORY_COLORS[news.category] || 'badge-green'}`}>
                      <FiTag className="text-xs" /> {news.category}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1"><FiClock /> {news.date}</span>
                    <h3 className="font-semibold text-sm md:text-base text-foreground leading-snug group-hover:text-village-300 transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {news.summary}
                    </p>
                  </div>

                  <div className="border-t border-border pt-4 text-left">
                    <span className="text-xs font-semibold text-village-600 hover:underline cursor-pointer">Read Full Announcement →</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

        </section>

      </div>
      <Footer />
    </>
  )
}
