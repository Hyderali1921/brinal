'use client'

import { useEffect, useState } from 'react'
import { FiBell, FiAlertTriangle, FiInfo } from 'react-icons/fi'
import { NEWS_TICKER_ITEMS } from '@/lib/data/village-data'

export default function NewsTicker() {
  const [paused, setPaused] = useState(false)

  return (
    <div
      className="fixed top-[var(--navbar-height)] left-0 right-0 z-40"
      style={{
        background: 'linear-gradient(90deg, #052e16 0%, #0f766e 50%, #052e16 100%)',
        borderBottom: '1px solid rgba(34, 197, 94, 0.2)',
      }}
    >
      <div className="flex items-center h-8">
        {/* Label */}
        <div className="flex items-center gap-1.5 px-3 shrink-0 h-full border-r border-white/10 bg-village-800/50">
          <FiBell className="text-gold-400 text-xs animate-pulse" />
          <span className="text-xs font-semibold text-gold-400 whitespace-nowrap">LATEST</span>
        </div>

        {/* Ticker */}
        <div
          className="ticker-wrapper flex-1 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="ticker-content whitespace-nowrap text-xs text-white/80"
            style={{ animationPlayState: paused ? 'paused' : 'running' }}
          >
            {NEWS_TICKER_ITEMS.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2 mr-16">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    item.type === 'alert'
                      ? 'bg-red-400'
                      : item.type === 'notice'
                      ? 'bg-gold-400'
                      : 'bg-village-400'
                  }`}
                />
                {item.type === 'alert' && (
                  <FiAlertTriangle className="text-red-400 text-xs" />
                )}
                <span>{item.text}</span>
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {NEWS_TICKER_ITEMS.map((item, i) => (
              <span key={`dup-${i}`} className="inline-flex items-center gap-2 mr-16">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    item.type === 'alert'
                      ? 'bg-red-400'
                      : item.type === 'notice'
                      ? 'bg-gold-400'
                      : 'bg-village-400'
                  }`}
                />
                <span>{item.text}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Date/Time */}
        <div className="shrink-0 px-3 border-l border-white/10 h-full flex items-center">
          <LiveClock />
        </div>
      </div>
    </div>
  )
}

function LiveClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          day: '2-digit',
          month: 'short',
        })
      )
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return <span className="text-xs text-white/50 whitespace-nowrap">{time} IST</span>
}
