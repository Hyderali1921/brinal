'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowRight, FiClock, FiTag } from 'react-icons/fi'
import { RECENT_NEWS } from '@/lib/data/village-data'
import { format } from 'date-fns'

const CATEGORY_COLORS: Record<string, string> = {
  Development: 'badge-green',
  Education: 'badge-blue',
  Environment: 'badge-green',
  Health: 'badge-red',
  Tourism: 'badge-gold',
  Events: 'badge-purple',
}

export default function NewsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section" aria-label="Latest news" ref={ref}>
      <div className="container-xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="badge badge-green mb-3">Stay Updated</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Latest <span className="text-gradient">News</span>
            </h2>
            <p className="text-muted-foreground mt-2">
              Recent updates from Village Brinal
            </p>
          </div>
          <Link href="/news" className="hidden md:flex items-center gap-2 text-sm text-village-400 hover:text-village-300 transition-colors">
            View All News <FiArrowRight />
          </Link>
        </motion.div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {RECENT_NEWS.map((news, idx) => (
            <motion.article
              key={news.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card overflow-hidden group ${idx === 0 ? 'md:col-span-2 md:row-span-1' : ''}`}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: idx === 0 ? '220px' : '160px' }}>
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className={`badge ${CATEGORY_COLORS[news.category] || 'badge-green'}`}>
                    <FiTag className="text-xs" />
                    {news.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                  <FiClock className="text-xs" />
                  {format(new Date(news.date), 'dd MMM yyyy')}
                </div>
                <h3 className="font-semibold text-foreground text-sm leading-snug mb-2 group-hover:text-village-300 transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {news.summary}
                </p>
                <Link
                  href={`/news/${news.id}`}
                  className="inline-flex items-center gap-1 text-xs text-village-400 hover:text-village-300 mt-3 transition-colors"
                >
                  Read More <FiArrowRight className="text-xs" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-6 text-center md:hidden">
          <Link href="/news" className="btn-outline-green text-sm">
            View All News <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
