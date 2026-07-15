'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { UPCOMING_EVENTS } from '@/lib/data/village-data'
import { FiClock, FiMapPin, FiCalendar, FiBell } from 'react-icons/fi'

export default function EventsPage() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    // Target event: Eid Milad-un-Nabi Celebrations date (July 25, 2026)
    const targetDate = new Date('2026-07-25T09:00:00')

    const timer = setInterval(() => {
      const difference = +targetDate - +new Date()
      
      if (difference <= 0) {
        clearInterval(timer)
        return
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-gold mb-4">Festivals & Celebrations</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Cultural & Religious Events
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Celebrate community harmony through Eid events, Ramadan programs, Milad assemblies, annual sports tournaments, and educational functions.
            </p>
          </div>
        </section>

        {/* Countdown Timer Strip */}
        <section className="bg-village-950/90 py-8 border-y border-village-500/20">
          <div className="container-xl max-w-3xl text-center space-y-4">
            <div className="flex items-center gap-1.5 justify-center text-gold-400 text-xs font-semibold uppercase tracking-widest">
              <FiBell className="animate-bounce" />
              <span>Next Major Event Countdown</span>
            </div>
            <h3 className="text-xl font-heading text-white font-bold">Eid Milad-un-Nabi Celebrations</h3>
            
            <div className="grid grid-cols-4 gap-4 max-w-md mx-auto pt-2">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Mins', value: timeLeft.minutes },
                { label: 'Secs', value: timeLeft.seconds },
              ].map((t) => (
                <div key={t.label} className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl md:text-3xl font-extrabold text-white font-heading">{String(t.value).padStart(2, '0')}</p>
                  <p className="text-[10px] text-white/50 uppercase mt-0.5">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Events listing */}
        <section className="section container-xl max-w-4xl">
          <div className="space-y-6">
            {UPCOMING_EVENTS.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card p-6 border border-border flex flex-col md:flex-row gap-6 justify-between items-start md:items-center"
              >
                {/* Event header details */}
                <div className="space-y-3 flex-1">
                  <div className="flex gap-2 flex-wrap items-center">
                    <span 
                      className="badge text-xs" 
                      style={{ backgroundColor: `${event.color}15`, color: event.color, border: `1px solid ${event.color}30` }}
                    >
                      {event.category}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <FiCalendar /> {event.date}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-xl text-foreground">{event.title}</h3>
                    <p className="font-urdu text-base text-gold-500 mt-1">{event.nameUrdu}</p>
                  </div>

                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* Event venue details */}
                <div className="w-full md:w-56 bg-muted/40 border border-border p-4 rounded-xl space-y-2.5 text-xs text-muted-foreground shrink-0">
                  <p className="font-semibold text-foreground uppercase text-[10px]">Location details</p>
                  <div className="flex items-center gap-1.5">
                    <FiMapPin className="text-village-500 text-sm" />
                    <span className="font-medium text-foreground">{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FiClock className="text-teal-500 text-sm" />
                    <span>Time: <strong className="text-foreground">{event.time}</strong></span>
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
