'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { motion } from 'framer-motion'
import { FiThumbsUp, FiMessageSquare, FiSend, FiFileText } from 'react-icons/fi'
import toast from 'react-hot-toast'

const MOCK_DEMANDS = [
  {
    id: 1,
    title: 'Public Playground for Youth',
    description: 'Demand for a dedicated village playground equipped with cricket pitches and volleyball nets for youth physical development.',
    category: 'Infrastructure',
    votes: 154,
    commentsCount: 12,
    status: 'Proposed',
    date: '2026-06-25',
  },
  {
    id: 2,
    title: 'Broadband Fiber Connectivity',
    description: 'Submission to get high speed fiber broadband lines extended from Devsar main exchange into Brinal village residential sectors.',
    category: 'Internet',
    votes: 98,
    commentsCount: 5,
    status: 'Reviewing',
    date: '2026-07-02',
  },
  {
    id: 3,
    title: 'Primary Health Centre 24/7 Service',
    description: 'Demand to make doctor availability round-the-clock at our local PHC to cater to emergency cases at night.',
    category: 'Healthcare',
    votes: 210,
    commentsCount: 22,
    status: 'Approved',
    date: '2026-05-18',
  },
]

export default function DemandsPage() {
  const [demands, setDemands] = useState(MOCK_DEMANDS)
  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newCat, setNewCat] = useState('Infrastructure')

  const handleVote = (id: number) => {
    setDemands((prev) =>
      prev.map((d) => (d.id === id ? { ...d, votes: d.votes + 1 } : d))
    )
    toast.success('Vote recorded!')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newDesc.trim()) {
      toast.error('Please fill in title and description')
      return
    }

    const demand = {
      id: Date.now(),
      title: newTitle,
      description: newDesc,
      category: newCat,
      votes: 1,
      commentsCount: 0,
      status: 'Proposed',
      date: new Date().toISOString().split('T')[0],
    }

    setDemands((prev) => [demand, ...prev])
    setNewTitle('')
    setNewDesc('')
    toast.success('Community demand submitted for voting!')
  }

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-gold mb-4">Panchayat Voting</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Community Public Demands
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Submit development demands, infrastructure requirements, or public support requests, and vote on community priorities.
            </p>
          </div>
        </section>

        {/* Form and listings layout */}
        <section className="section container-xl grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Submit Demand form */}
          <div className="space-y-6 h-fit lg:sticky lg:top-36">
            <div className="glass-card p-6 border border-border space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-1.5 border-b border-border pb-3">
                <FiFileText className="text-village-500" /> Propose Demand
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-muted-foreground">Demand Title *</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Setting up clean water filter plant"
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1 text-muted-foreground">Category *</label>
                  <select
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                  >
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Internet">Internet</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1 text-muted-foreground">Elaborate details *</label>
                  <textarea
                    rows={4}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Describe how this benefits our village community sectors..."
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full btn-primary text-sm flex items-center justify-center gap-2"
                >
                  <FiSend /> Propose Demand
                </button>
              </form>
            </div>
          </div>

          {/* Demands listings */}
          <div className="lg:col-span-2 space-y-6">
            {demands.map((demand, idx) => (
              <motion.div
                key={demand.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card p-6 border border-border flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center gap-2">
                    <span className="badge badge-green text-xs">{demand.category}</span>
                    <span className={`badge uppercase text-[10px] tracking-wider ${
                      demand.status === 'Approved' ? 'badge-green' : demand.status === 'Reviewing' ? 'badge-gold' : 'badge-blue'
                    }`}>
                      {demand.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg text-foreground leading-snug">{demand.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{demand.description}</p>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Proposed on {demand.date}</span>
                  
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleVote(demand.id)}
                      className="flex items-center gap-1 hover:text-village-500 font-bold transition-colors"
                    >
                      <FiThumbsUp className="text-sm text-village-600" /> {demand.votes} Votes
                    </button>
                    <span className="flex items-center gap-1 font-bold">
                      <FiMessageSquare className="text-sm" /> {demand.commentsCount} Comments
                    </span>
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
