'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { DEVELOPMENT_PROJECTS } from '@/lib/data/village-data'
import { FiCheckCircle, FiClock, FiAlertCircle, FiFolder, FiTag, FiTrendingUp } from 'react-icons/fi'

const STATUS_CONFIG = {
  completed: { label: 'Completed', icon: FiCheckCircle, class: 'badge-green', barColor: '#22c55e' },
  ongoing: { label: 'Ongoing', icon: FiClock, class: 'badge-gold', barColor: '#f59e0b' },
  pending: { label: 'Pending', icon: FiAlertCircle, class: 'badge-blue', barColor: '#3b82f6' },
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const [deptFilter, setDeptFilter] = useState('All')

  const departments = ['All', ...Array.from(new Set(DEVELOPMENT_PROJECTS.map(p => p.department)))]

  const filtered = DEVELOPMENT_PROJECTS.filter(project => {
    const matchesStatus = filter === 'All' || project.status === filter
    const matchesDept = deptFilter === 'All' || project.department === deptFilter
    return matchesStatus && matchesDept
  })

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600')] bg-cover bg-center opacity-20" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-blue mb-4">Panchayat Works</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Development Projects
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Track public infrastructure development, road connectivity schemes, solar grids, school extensions, and community funds.
            </p>
          </div>
        </section>

        {/* Filter bar */}
        <section className="section container-xl space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-muted/40 p-4 rounded-2xl border border-border">
            {/* Status Filter */}
            <div>
              <label className="text-xs text-muted-foreground block mb-2 font-bold uppercase">Filter by Status</label>
              <div className="flex gap-2 flex-wrap">
                {['All', 'completed', 'ongoing', 'pending'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase transition-all ${
                      filter === status
                        ? 'bg-village-600 text-white'
                        : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Department Filter */}
            <div>
              <label className="text-xs text-muted-foreground block mb-2 font-bold uppercase">Filter by Department</label>
              <div className="flex gap-2 flex-wrap">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setDeptFilter(dept)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      deptFilter === dept
                        ? 'bg-teal-600 text-white'
                        : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project, idx) => {
              const status = STATUS_CONFIG[project.status as keyof typeof STATUS_CONFIG]
              const StatusIcon = status.icon

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-card p-6 border border-border flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg text-foreground leading-snug">
                          {project.name}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1.5">
                          <FiFolder className="text-village-500" />
                          <span>{project.department}</span>
                        </div>
                      </div>
                      <span className={`badge ${status.class}`}>
                        <StatusIcon className="text-xs" />
                        {status.label}
                      </span>
                    </div>

                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-muted-foreground">Work Progress</span>
                        <span style={{ color: status.barColor }}>{project.progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ 
                            width: `${project.progress}%`,
                            background: `linear-gradient(90deg, ${status.barColor}, ${status.barColor}cc)` 
                          }} 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 border-t border-border mt-6 pt-4 text-center">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Budget</p>
                      <p className="text-sm font-bold text-foreground mt-0.5">{project.budget}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Contractor</p>
                      <p className="text-sm font-bold text-foreground mt-0.5 truncate max-w-[120px] mx-auto" title={project.contractor}>
                        {project.contractor.replace('M/s ', '')}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Timeline</p>
                      <p className="text-xs font-bold text-foreground mt-1">{project.endDate.slice(0, 7)}</p>
                    </div>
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
