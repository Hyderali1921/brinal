'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { VILLAGE_RESOURCES } from '@/lib/data/village-data'
import { FiPieChart, FiTrendingUp, FiCheckCircle } from 'react-icons/fi'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

const CHART_DATA = VILLAGE_RESOURCES.map((r) => ({
  name: r.name,
  value: r.value,
}))

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600')] bg-cover bg-center opacity-25" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-green mb-4">Village Capital</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Village Resources
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              A comprehensive overview of Brinal's agricultural land, protected forests, water reservoirs, healthcare facilities, and educational institutions.
            </p>
          </div>
        </section>

        {/* Resources Metrics Cards Grid */}
        <section className="section container-xl space-y-12">
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {VILLAGE_RESOURCES.map((res, idx) => (
              <motion.div
                key={res.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card p-5 text-center space-y-2 border border-border"
              >
                <span className="text-3xl block">{res.icon}</span>
                <h4 className="font-heading font-extrabold text-2xl" style={{ color: res.color }}>
                  {res.value}
                </h4>
                <p className="text-[10px] uppercase font-bold text-muted-foreground">{res.unit}</p>
                <p className="text-xs font-semibold text-foreground mt-1">{res.name}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Bar Chart card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 glass-card p-6 border border-border space-y-6"
            >
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <FiPieChart className="text-village-500 text-lg" />
                <h3 className="font-heading font-bold text-lg">Resource Allocation Quantities</h3>
              </div>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CHART_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#15803d" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Sidebar info */}
            <div className="space-y-6">
              <div className="glass-card p-6 border border-border space-y-4">
                <h3 className="font-semibold text-base flex items-center gap-2 border-b border-border pb-3">
                  <FiTrendingUp className="text-teal-500" /> Resource Management
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  Management of village resources is regulated under joint supervision of the Village Panchayat, Development Committees, and respective governmental bodies like the Forest Department.
                </p>
                <div className="space-y-3.5 pt-2">
                  {[
                    'Saffron & apple orchards regulation',
                    'Protected water streams monitoring',
                    'Medicinal plant preservation zones',
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-center text-xs text-muted-foreground font-semibold">
                      <FiCheckCircle className="text-village-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </section>

      </div>
      <Footer />
    </>
  )
}
