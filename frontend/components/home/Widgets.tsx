'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiSun, FiMoon } from 'react-icons/fi'
import { PRAYER_TIMES, UPCOMING_EVENTS } from '@/lib/data/village-data'
import { format, formatDistanceToNow, isPast } from 'date-fns'

// ── Prayer Times ──────────────────────────────────────────────
export function PrayerTimesWidget() {
  const [currentPrayer, setCurrentPrayer] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true })

  useEffect(() => {
    // Simple logic: highlight current prayer based on time
    const now = new Date()
    const hour = now.getHours()
    const minute = now.getMinutes()
    const current = hour * 60 + minute

    const times = PRAYER_TIMES.map((p) => {
      const [h, m] = p.time.split(':').map(Number)
      return h * 60 + m
    })

    let idx = times.length - 1
    for (let i = 0; i < times.length; i++) {
      if (current < times[i]) {
        idx = i === 0 ? times.length - 1 : i - 1
        break
      }
    }
    setCurrentPrayer(idx)
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
          <FiMoon className="text-teal-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-sm">Prayer Times</h3>
          <p className="text-xs text-muted-foreground">Brinal, Kulgam – July 2026</p>
        </div>
      </div>

      <div className="space-y-2">
        {PRAYER_TIMES.map((prayer, idx) => (
          <div
            key={prayer.name}
            className={`prayer-time-card flex items-center justify-between ${
              idx === currentPrayer ? 'active' : ''
            }`}
          >
            <div className="text-left">
              <p className="text-sm font-medium text-white">{prayer.name}</p>
              <p className="text-xs font-urdu text-white/50">{prayer.nameUrdu}</p>
            </div>
            <div className="text-right">
              <p className={`text-sm font-bold ${idx === currentPrayer ? 'text-village-300' : 'text-white/80'}`}>
                {prayer.time}
              </p>
              {idx === currentPrayer && (
                <p className="text-xs text-village-400">Current</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ── Weather Widget ─────────────────────────────────────────────
export function WeatherWidget() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="glass-card p-6"
      style={{
        background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.3), rgba(21, 128, 61, 0.2))',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Today's Weather</p>
          <p className="text-sm font-medium text-foreground">Brinal, Kulgam</p>
        </div>
        <span className="text-3xl">⛅</span>
      </div>

      <div className="flex items-end gap-3 mb-4">
        <span className="text-5xl font-heading font-bold text-white">22°</span>
        <div className="pb-2">
          <p className="text-sm text-white/80">Partly Cloudy</p>
          <p className="text-xs text-white/40">Feels like 19°C</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        {[
          { icon: '💧', label: 'Humidity', value: '68%' },
          { icon: '💨', label: 'Wind', value: '12 km/h' },
          { icon: '👁️', label: 'Visibility', value: '10 km' },
        ].map((item) => (
          <div key={item.label} className="text-center">
            <div className="text-lg">{item.icon}</div>
            <p className="text-xs text-white/40 mt-0.5">{item.label}</p>
            <p className="text-xs font-medium text-white/80">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-white/10 pt-3">
        <p className="text-xs text-muted-foreground mb-2">5-Day Forecast</p>
        <div className="grid grid-cols-5 gap-1 text-center text-xs">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
            <div key={day}>
              <p className="text-white/40">{day}</p>
              <p className="text-base">{['⛅', '☀️', '🌧️', '⛅', '☀️'][i]}</p>
              <p className="text-white/70">{[22, 25, 18, 21, 24][i]}°</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ── Upcoming Events ────────────────────────────────────────────
export function UpcomingEventsWidget() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-saffron-500/20 flex items-center justify-center">
          <span className="text-sm">📅</span>
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-sm">Upcoming Events</h3>
          <p className="text-xs text-muted-foreground">Next 30 days</p>
        </div>
      </div>

      <div className="space-y-3">
        {UPCOMING_EVENTS.map((event, idx) => {
          const eventDate = new Date(event.date)
          const isPastEvent = isPast(eventDate)
          const dayOfMonth = format(eventDate, 'd')
          const month = format(eventDate, 'MMM')

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: idx * 0.1 + 0.4 }}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              {/* Date badge */}
              <div
                className="w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 text-white"
                style={{ background: isPastEvent ? 'rgba(255,255,255,0.05)' : `${event.color}30`, border: `1px solid ${event.color}40` }}
              >
                <span className="text-lg font-bold leading-none" style={{ color: event.color }}>{dayOfMonth}</span>
                <span className="text-xs leading-none mt-0.5" style={{ color: event.color }}>{month}</span>
              </div>

              {/* Event info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-clamp-1">{event.title}</p>
                <p className="text-xs text-muted-foreground">{event.venue} · {event.time}</p>
                <p className="text-xs mt-0.5" style={{ color: isPastEvent ? '#6b7280' : event.color }}>
                  {isPastEvent ? 'Passed' : formatDistanceToNow(eventDate, { addSuffix: true })}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

// ── Emergency Contacts Widget ──────────────────────────────────
export function EmergencyWidget() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.45 }}
      className="glass-card p-6"
      style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
          <span className="text-sm">🚨</span>
        </div>
        <div>
          <h3 className="font-semibold text-red-400 text-sm">Emergency Contacts</h3>
          <p className="text-xs text-muted-foreground">Tap to call</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[
          { name: 'Police', number: '100', emoji: '👮', color: '#3b82f6' },
          { name: 'Ambulance', number: '108', emoji: '🚑', color: '#ef4444' },
          { name: 'Fire', number: '101', emoji: '🔥', color: '#f97316' },
          { name: 'Sarpanch', number: '+91-9419000001', emoji: '🏛️', color: '#22c55e' },
          { name: 'PHC Doctor', number: '+91-9419000004', emoji: '👨‍⚕️', color: '#8b5cf6' },
          { name: 'PDD (Power)', number: '+91-9419000006', emoji: '⚡', color: '#f59e0b' },
        ].map((c) => (
          <a
            key={c.name}
            href={`tel:${c.number}`}
            className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-white/5 transition-colors border border-white/5 hover:border-white/10"
          >
            <span className="text-lg">{c.emoji}</span>
            <div>
              <p className="text-xs font-medium text-foreground">{c.name}</p>
              <p className="text-xs font-bold" style={{ color: c.color }}>{c.number}</p>
            </div>
          </a>
        ))}
      </div>
    </motion.div>
  )
}
