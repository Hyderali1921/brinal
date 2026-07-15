'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { IMPORTANT_CONTACTS } from '@/lib/data/village-data'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMessageSquare, FiSearch, FiInfo } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function ContactPage() {
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState('All')

  const categories = ['All', 'Administration', 'Education', 'Health', 'Forest', 'Utilities', 'Emergency']

  const filtered = IMPORTANT_CONTACTS.filter((contact) => {
    const matchesSearch = contact.name.toLowerCase().includes(search.toLowerCase()) ||
                          contact.person.toLowerCase().includes(search.toLowerCase())
    const matchesCat = selectedCat === 'All' || contact.category === selectedCat
    return matchesSearch && matchesCat
  })

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-green mb-4">Official Directory</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Panchayat Contact Directory
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Instant access to public representatives, administration officers, medical personnel, primary teachers, utilities engineers, and emergency services.
            </p>
          </div>
        </section>

        {/* Directory Controls and Cards Grid */}
        <section className="section container-xl space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-muted/40 p-4 rounded-2xl border border-border">
            {/* Search inputs */}
            <div className="relative md:col-span-2">
              <input
                type="text"
                placeholder="Search by role or name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-village-500 text-foreground"
              />
              <FiSearch className="absolute left-3.5 top-3.5 text-muted-foreground text-sm" />
            </div>

            {/* Category selection */}
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-village-500 text-foreground"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Departments' : c}</option>
              ))}
            </select>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((contact, idx) => (
              <motion.div
                key={contact.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card p-5 border border-border flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="badge badge-green mb-2.5 text-[10px] uppercase font-bold">{contact.category}</span>
                  <h3 className="font-semibold text-base text-foreground leading-snug">{contact.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 font-medium">{contact.person}</p>
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <p className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <FiPhone className="text-village-500" />
                    <a href={`tel:${contact.phone}`} className="hover:underline">{contact.phone}</a>
                  </p>
                  
                  <div className="flex items-center gap-2 pt-2">
                    <a
                      href={`tel:${contact.phone}`}
                      className="btn-primary text-xs px-3 py-2 flex items-center gap-1"
                    >
                      <FiPhone /> Call
                    </a>
                    {contact.whatsapp && (
                      <a
                        href={`https://wa.me/${contact.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass text-xs px-3 py-2 flex items-center gap-1 hover:bg-green-600 hover:text-white"
                      >
                        <FaWhatsapp className="text-sm" /> Message
                      </a>
                    )}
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
