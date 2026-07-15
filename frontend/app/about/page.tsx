'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { HISTORICAL_TIMELINE, VILLAGE_INFO } from '@/lib/data/village-data'
import { FiBookOpen, FiActivity, FiUsers, FiTrendingUp, FiBriefcase } from 'react-icons/fi'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts'

const DEMO_DATA = [
  { name: 'Male', value: 1680, color: '#3b82f6' },
  { name: 'Female', value: 1520, color: '#ec4899' },
]

const OCCUPATION_DATA = [
  { name: 'Agriculture', percentage: 55, fill: '#22c55e' },
  { name: 'Govt Service', percentage: 15, fill: '#3b82f6' },
  { name: 'Horticulture', percentage: 12, fill: '#eab308' },
  { name: 'Business/Retail', percentage: 10, fill: '#f97316' },
  { name: 'Others', percentage: 8, fill: '#8b5cf6' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600')] bg-cover bg-center opacity-20" />
          <div className="relative z-10 container-xl text-center">
            <motion.span 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge badge-green mb-4"
            >
              Discover Brinal
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-6xl font-bold text-white mb-4"
            >
              History, Culture & Demographics
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white/70 max-w-2xl mx-auto text-sm md:text-base"
            >
              Explore the rich historic legacy, the resilient demographic landscape, and the deep-rooted cultural values of Brinal village.
            </motion.p>
          </div>
        </section>

        {/* History & Foundation */}
        <section className="section container-xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <FiBookOpen className="text-village-500 text-2xl" />
              <h2 className="font-heading text-3xl font-bold">Rich Heritage & Foundation</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              The historic village of Brinal is situated in the scenic landscape of Tehsil Devsar, Kulgam. Founded during the 14th century, it has served as an important hub of agricultural, spiritual, and social activities. Named after its lush landscape and pristine water resources, it is rich in community values and local heritage.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              Over the centuries, Brinal has preserved its traditional Kashmiri wooden architectural elements, visible in its older residential layouts and religious places, particularly the 17th-century Jamia Masjid Brinal, which remains a focal point of village harmony.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl border border-border bg-card">
                <h4 className="text-xs text-muted-foreground uppercase font-bold mb-1">Elevation</h4>
                <p className="text-lg font-bold text-village-600">~1,800 Meters</p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card">
                <h4 className="text-xs text-muted-foreground uppercase font-bold mb-1">Founding Period</h4>
                <p className="text-lg font-bold text-gold-600">14th Century</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden border border-border shadow-2xl"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=800')] bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6" />
          </motion.div>
        </section>

        {/* Historical Timeline */}
        <section className="section bg-muted/30">
          <div className="container-xl">
            <div className="text-center mb-12">
              <span className="badge badge-gold mb-3">Timeline</span>
              <h2 className="font-heading text-3xl font-bold">Historical Milestones</h2>
            </div>
            
            <div className="timeline max-w-4xl mx-auto">
              {HISTORICAL_TIMELINE.map((item, idx) => (
                <div key={idx} className="timeline-item flex flex-col md:flex-row gap-8 items-start md:items-center relative">
                  <div className="timeline-dot" />
                  
                  {/* Year info */}
                  <div className="md:w-1/4 text-left md:text-right font-heading font-extrabold text-2xl text-village-500">
                    {item.year}
                  </div>

                  {/* Event content */}
                  <div className="flex-1 glass-card p-5 border border-border rounded-xl">
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                      <span>{item.icon}</span>
                      {item.event}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demographics & Economy */}
        <section className="section container-xl">
          <div className="text-center mb-12">
            <span className="badge badge-green mb-3">Stats & Insights</span>
            <h2 className="font-heading text-3xl font-bold">Demographics & Economy</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Gender Distribution Pie Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6 border border-border flex flex-col items-center"
            >
              <div className="flex items-center gap-2 mb-6 self-start">
                <FiUsers className="text-blue-500 text-xl" />
                <h3 className="font-bold text-lg">Gender Distribution</h3>
              </div>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={DEMO_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {DEMO_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-8 mt-4">
                {DEMO_DATA.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium">{item.name} ({item.value})</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Economic Occupations Bar Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 border border-border"
            >
              <div className="flex items-center gap-2 mb-6">
                <FiBriefcase className="text-gold-500 text-xl" />
                <h3 className="font-bold text-lg">Economic Occupations (%)</h3>
              </div>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={OCCUPATION_DATA} layout="vertical" margin={{ left: 20, right: 20 }}>
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="percentage" radius={[0, 4, 4, 0]}>
                      {OCCUPATION_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Culture, Language & Livelihood */}
        <section className="section bg-muted/20">
          <div className="container-xl grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-heading font-bold text-xl mb-3 text-village-600">Culture & Language</h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Kashmiri is the widely spoken language in Brinal. Urdu and English are used for official communications. The village participates in community traditions, local festivals, sufi music, and folk dances, reflecting a composite Kashmiri culture.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-heading font-bold text-xl mb-3 text-teal-600">Agriculture & Forest</h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Blessed with fertile soil and water streams, the village economy heavily relies on farming (rice and maize) and horticulture (apples). The adjoining reserve forests supply crucial resources and medicinal plants.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-heading font-bold text-xl mb-3 text-gold-600">Education & Infrastructure</h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                With a high literacy rate of 82%, local educational facilities have grown steadily. The Government High School stands as a model institution with modern amenities, encouraging progressive learning models.
              </p>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  )
}
