'use client'

import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'
import { VILLAGE_STATS } from '@/lib/data/village-data'

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section bg-gradient-to-b from-background to-village-950/30" aria-label="Village statistics">
      <div className="container-xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="badge badge-green mb-4">Our Village in Numbers</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Brinal at a <span className="text-gradient">Glance</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A thriving community with rich heritage, growing infrastructure, and a bright future.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {VILLAGE_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="stat-card glass-card text-center p-5 group cursor-default"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div
                className="text-2xl md:text-3xl font-bold mb-1 font-heading"
                style={{ color: stat.color }}
              >
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    delay={idx * 0.1}
                    separator=","
                    suffix={stat.suffix}
                  />
                ) : (
                  '0'
                )}
              </div>
              <div className="text-xs text-muted-foreground font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
