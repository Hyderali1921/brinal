'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { COMMITTEES } from '@/lib/data/village-data'
import { FiUsers, FiClock, FiActivity, FiShield } from 'react-icons/fi'

const COLOR_MAP: Record<string, string> = {
  village: 'border-village-500/20 bg-village-500/5 text-village-600 dark:text-village-400',
  kashmir: 'border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400',
  saffron: 'border-saffron-500/20 bg-saffron-500/5 text-saffron-600 dark:text-saffron-400',
  teal: 'border-teal-500/20 bg-teal-500/5 text-teal-600 dark:text-teal-400',
  gold: 'border-gold-500/20 bg-gold-500/5 text-gold-600 dark:text-gold-400',
}

const BADGE_MAP: Record<string, string> = {
  village: 'badge-green',
  kashmir: 'badge-blue',
  saffron: 'badge-red',
  teal: 'badge-green',
  gold: 'badge-gold',
}

export default function CommitteesPage() {
  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-green mb-4">Village Governance</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Village Committees
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Explore the functional bodies overseeing education, development funds, health guidelines, sanitation drives, and youth engagement.
            </p>
          </div>
        </section>

        {/* Committees grid */}
        <section className="section container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMITTEES.map((comm, idx) => {
              const borderBg = COLOR_MAP[comm.color] || 'border-border bg-card'
              const badgeClass = BADGE_MAP[comm.color] || 'badge-green'

              return (
                <motion.div
                  key={comm.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`p-6 rounded-2xl border flex flex-col justify-between space-y-6 ${borderBg}`}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className={`badge ${badgeClass} mb-2`}>
                          <FiShield /> {comm.members} Members
                        </span>
                        <h3 className="font-heading font-bold text-xl">{comm.name}</h3>
                        <p className="font-urdu text-sm opacity-80 mt-1">{comm.nameUrdu}</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs md:text-sm">
                      <p className="font-medium text-foreground">
                        Chairperson: <strong className="text-foreground">{comm.chairperson}</strong>
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {comm.responsibility}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-border/20 pt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><FiClock /> {comm.meetingSchedule}</span>
                    <span className="flex items-center gap-1"><FiUsers /> Regular Meetings</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

      </div>
      <Footer />
    </>
  )
}
