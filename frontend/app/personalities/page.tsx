'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { PERSONALITIES } from '@/lib/data/village-data'
import { FiAward, FiArrowRight, FiBriefcase } from 'react-icons/fi'

export default function PersonalitiesPage() {
  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-gold mb-4">Village Pride</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Prominent Personalities
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Honoring the notable citizens, administrative heads, educators, and social advocates of Brinal who shape our progress.
            </p>
          </div>
        </section>

        {/* Grid List */}
        <section className="section container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PERSONALITIES.map((person, idx) => (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card group overflow-hidden border border-border flex flex-col justify-between"
              >
                {/* Photo & Basic Details */}
                <div className="p-6 text-center space-y-4">
                  <div className="relative w-28 h-28 mx-auto">
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-gold-500/30 shadow-lg">
                      <Image
                        src={person.avatar}
                        alt={person.name}
                        width={112}
                        height={112}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center shadow-md">
                      <FiAward className="text-white text-sm" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-xl text-foreground mb-1">{person.name}</h3>
                    <p className="font-urdu text-sm text-gold-500 mb-1">{person.nameUrdu}</p>
                    <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1 justify-center">
                      <FiBriefcase /> {person.designation}
                    </p>
                  </div>

                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {person.bio}
                  </p>
                </div>

                {/* Footer buttons */}
                <div className="p-6 bg-muted/20 border-t border-border flex flex-col gap-2">
                  <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">
                    Contributions:
                  </div>
                  <p className="text-xs text-muted-foreground font-medium italic">
                    "{person.socialWork}"
                  </p>
                  <Link
                    href={`/personalities/${person.id}`}
                    className="btn-gold text-xs justify-center font-bold mt-4 py-2"
                  >
                    View Biography & Achievements <FiArrowRight />
                  </Link>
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
