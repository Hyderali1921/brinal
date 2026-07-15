'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowRight, FiUser, FiAward } from 'react-icons/fi'
import { PERSONALITIES } from '@/lib/data/village-data'

export default function PersonalitiesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      className="section"
      ref={ref}
      aria-label="Prominent personalities"
      style={{
        background: 'linear-gradient(135deg, rgba(21,128,61,0.05) 0%, rgba(15,118,110,0.08) 100%)',
      }}
    >
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="badge badge-gold mb-3">
            <FiUser /> Pillars of Brinal
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
            Prominent <span className="text-gradient-gold">Personalities</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Sons and daughters of Brinal who have made us proud through their exceptional contributions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PERSONALITIES.map((person, idx) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="card-flip h-80"
            >
              <div className="card-flip-inner h-full">
                {/* Front */}
                <div className="card-flip-front glass-card flex flex-col items-center justify-center p-6 text-center">
                  <div className="relative mb-4">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold-500/30 shadow-gold">
                      <Image
                        src={person.avatar}
                        alt={person.name}
                        width={96}
                        height={96}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center shadow-gold">
                      <FiAward className="text-white text-sm" />
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-1">{person.name}</h3>
                  <p className="text-sm text-village-400 mb-2">{person.designation}</p>
                  <span className="badge badge-gold text-xs">{person.field}</span>
                  <p className="text-xs text-muted-foreground mt-3 line-clamp-2">
                    {person.bio.slice(0, 80)}...
                  </p>
                  <p className="text-xs text-white/30 mt-4 italic">Hover to learn more →</p>
                </div>

                {/* Back */}
                <div
                  className="card-flip-back flex flex-col justify-between p-6"
                  style={{
                    background: 'linear-gradient(135deg, #052e16 0%, #0f1f18 100%)',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                  }}
                >
                  <div>
                    <h3 className="font-heading font-bold text-white mb-1">{person.name}</h3>
                    <p className="text-xs text-gold-400 mb-3">{person.nameUrdu}</p>
                    <p className="text-xs text-white/70 leading-relaxed mb-4">{person.bio.slice(0, 150)}...</p>
                    <div className="space-y-1">
                      {person.achievements.slice(0, 2).map((ach) => (
                        <div key={ach} className="flex items-center gap-2 text-xs text-white/60">
                          <span className="text-gold-400">🏆</span>
                          {ach}
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/personalities/${person.id}`}
                    className="btn-gold text-sm justify-center mt-4"
                  >
                    Full Profile <FiArrowRight />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <Link href="/personalities" className="btn-gold">
            <FiUser /> Meet All Personalities <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
