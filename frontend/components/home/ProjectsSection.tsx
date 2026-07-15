'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowRight, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi'
import { DEVELOPMENT_PROJECTS } from '@/lib/data/village-data'

const STATUS_CONFIG = {
  completed: { label: 'Completed', icon: FiCheckCircle, class: 'badge-green', barColor: '#22c55e' },
  ongoing: { label: 'Ongoing', icon: FiClock, class: 'badge-gold', barColor: '#f59e0b' },
  pending: { label: 'Pending', icon: FiAlertCircle, class: 'badge-blue', barColor: '#3b82f6' },
}

export default function ProjectsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section" ref={ref} aria-label="Development projects">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="badge badge-blue mb-3">Infrastructure</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Development <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground mt-2">
              Ongoing and completed development works transforming Brinal.
            </p>
          </div>
          <Link href="/projects" className="hidden md:flex items-center gap-2 text-sm text-village-400 hover:text-village-300">
            All Projects <FiArrowRight />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DEVELOPMENT_PROJECTS.slice(0, 4).map((project, idx) => {
            const status = STATUS_CONFIG[project.status as keyof typeof STATUS_CONFIG]
            const StatusIcon = status.icon
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-5 group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 pr-3">
                    <h3 className="font-semibold text-foreground group-hover:text-village-300 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{project.department}</p>
                  </div>
                  <span className={`badge ${status.class} shrink-0`}>
                    <StatusIcon className="text-xs" />
                    {status.label}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-bold" style={{ color: status.barColor }}>
                      {project.progress}%
                    </span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${project.progress}%` } : { width: 0 }}
                      transition={{ duration: 1.5, delay: idx * 0.1 + 0.3, ease: 'easeOut' }}
                      style={{ background: `linear-gradient(90deg, ${status.barColor}, ${status.barColor}99)` }}
                    />
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground pt-3 border-t border-border/50">
                  <span>💰 {project.budget}</span>
                  <span>👥 {project.beneficiaries}</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <Link href="/projects" className="btn-outline-green">
            View All Projects <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
