'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { motion } from 'framer-motion'
import { FiDownload, FiFileText, FiSearch, FiCalendar } from 'react-icons/fi'

const MOCK_DOCUMENTS = [
  {
    id: 1,
    title: 'Domicile Certificate Application Form',
    category: 'Forms',
    size: '142 KB',
    date: '2026-05-10',
    downloads: 320,
    fileType: 'PDF',
  },
  {
    id: 2,
    title: 'Panchayat Development Fund Report FY 2025-26',
    category: 'Reports',
    size: '1.2 MB',
    date: '2026-06-01',
    downloads: 145,
    fileType: 'PDF',
  },
  {
    id: 3,
    title: 'Panchayat Committee Meeting Minutes - July 2026',
    category: 'Minutes',
    size: '89 KB',
    date: '2026-07-02',
    downloads: 72,
    fileType: 'PDF',
  },
  {
    id: 4,
    title: 'Income Certificate Application Form',
    category: 'Forms',
    size: '124 KB',
    date: '2026-04-15',
    downloads: 280,
    fileType: 'PDF',
  },
  {
    id: 5,
    title: 'Forest Protection & Herb Cultivation Guidelines',
    category: 'Guidelines',
    size: '560 KB',
    date: '2026-03-20',
    downloads: 98,
    fileType: 'PDF',
  },
]

export default function DownloadsPage() {
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState('All')
  const [documents, setDocuments] = useState(MOCK_DOCUMENTS)

  const categories = ['All', 'Forms', 'Reports', 'Minutes', 'Guidelines']

  const filtered = documents.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase())
    const matchesCat = selectedCat === 'All' || doc.category === selectedCat
    return matchesSearch && matchesCat
  })

  const handleDownload = (id: number) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, downloads: doc.downloads + 1 } : doc))
    )
  }

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600')] bg-cover bg-center opacity-15" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-green mb-4">Document Library</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Downloads & Forms
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Access and download official certificate forms, yearly financial budget reports, committee guidelines, and public notices.
            </p>
          </div>
        </section>

        {/* Filter controls and Document Table */}
        <section className="section container-xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-muted/40 p-4 rounded-2xl border border-border">
            {/* Search */}
            <div className="relative md:col-span-2">
              <input
                type="text"
                placeholder="Search documents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-village-500 text-foreground"
              />
              <FiSearch className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
            </div>

            {/* Category filter selection */}
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-village-500 text-foreground"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
              ))}
            </select>
          </div>

          {/* Table List Layout */}
          <div className="glass-card overflow-hidden border border-border rounded-2xl shadow-xl">
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Document Name</th>
                    <th>Category</th>
                    <th>Size / Type</th>
                    <th>Published Date</th>
                    <th className="text-center">Downloads</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((doc, idx) => (
                    <motion.tr
                      key={doc.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <td>
                        <div className="flex items-center gap-2">
                          <FiFileText className="text-village-600 text-lg shrink-0" />
                          <span className="font-semibold text-foreground text-sm">{doc.title}</span>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-green text-xs">{doc.category}</span>
                      </td>
                      <td>
                        <span className="text-xs text-muted-foreground font-medium">{doc.size} / {doc.fileType}</span>
                      </td>
                      <td>
                        <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                          <FiCalendar /> {doc.date}
                        </span>
                      </td>
                      <td className="text-center font-bold text-xs text-foreground">
                        {doc.downloads}
                      </td>
                      <td className="text-right">
                        <button
                          onClick={() => handleDownload(doc.id)}
                          className="btn-primary text-xs px-3.5 py-1.5 inline-flex items-center gap-1.5"
                        >
                          <FiDownload /> Download
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  )
}
