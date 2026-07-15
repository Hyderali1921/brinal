'use client'

import { useState } from 'react'
import Image from 'next/image'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { motion } from 'framer-motion'
import { FiSearch, FiCalendar, FiUser, FiHeart, FiShare2, FiTag } from 'react-icons/fi'

const MOCK_BLOGS = [
  {
    id: 1,
    title: 'The Agricultural Legacy of Brinal Village',
    titleUrdu: 'برنال گاؤں کا زرعی ورثہ',
    category: 'Agriculture',
    summary: 'Discover the rich tradition of saffron cultivation, apple orchards, and paddy fields that form the economic backbone of Brinal.',
    summaryUrdu: 'زعفران، سیب کے باغات اور دھان کے کھیتوں کی کاشت کی اس امیر روایت کو دریافت کریں جو برنال کی معیشت کی ریڑھ کی ہڈی ہے۔',
    date: '2026-07-10',
    author: 'Bashir Ahmad Dar',
    likes: 42,
    shares: 12,
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600',
    language: 'English',
  },
  {
    id: 2,
    title: 'Ecotourism Prospects: Preserving the Nagin Meadow',
    titleUrdu: 'ماحولیاتی سیاحت کے امکانات: ناگن میدان کا تحفظ',
    category: 'Tourism',
    summary: 'Analyzing the potential of community-driven ecotourism in Nagin meadow while preserving the fragile alpine environment.',
    summaryUrdu: 'نازک الپائن ماحول کو محفوظ رکھتے ہوئے ناگن میدان میں کمیونٹی سے چلنے والی ماحولیاتی سیاحت کے امکانات کا تجزیہ۔',
    date: '2026-07-05',
    author: 'Prof. Altaf Ahmad',
    likes: 56,
    shares: 18,
    image: 'https://images.unsplash.com/photo-1531151674074-c6e2fc7a5e53?w=600',
    language: 'English',
  },
  {
    id: 3,
    title: 'Jamia Masjid Brinal: A Masterpiece of Kashmiri Wooden Architecture',
    titleUrdu: 'جامع مسجد برنال: کشمیری لکڑی کے فن تعمیر کا ایک شاہکار',
    category: 'Heritage',
    summary: 'A detailed exploration of the historical structure, wooden arches, and heritage preservation initiatives of the 17th-century Jamia Masjid.',
    summaryUrdu: '17 ویں صدی کی جامع مسجد کے تاریخی ڈھانچے، لکڑی کے محرابوں اور ورثے کے تحفظ کے اقدامات کی ایک تفصیلی کھوج۔',
    date: '2026-06-28',
    author: 'Dr. Ghulam Rasool Mir',
    likes: 89,
    shares: 34,
    image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=600',
    language: 'Urdu',
  },
]

export default function BlogPage() {
  const [search, setSearch] = useState('')
  const [selectedLang, setSelectedLang] = useState('All')
  const [selectedCat, setSelectedCat] = useState('All')

  const categories = ['All', 'Agriculture', 'Tourism', 'Heritage']

  const filtered = MOCK_BLOGS.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                          post.titleUrdu.includes(search)
    const matchesLang = selectedLang === 'All' || post.language === selectedLang
    const matchesCat = selectedCat === 'All' || post.category === selectedCat
    return matchesSearch && matchesLang && matchesCat
  })

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        {/* Banner */}
        <section className="relative py-20 overflow-hidden bg-village-950/80">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600')] bg-cover bg-center opacity-20" />
          <div className="relative z-10 container-xl text-center">
            <span className="badge badge-gold mb-4">Village Voice</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Brinal News & Blog
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Articles written by local scholars, students, and elders in English and Urdu, discussing community history, resources, and agriculture.
            </p>
          </div>
        </section>

        {/* Blog layout */}
        <section className="section container-xl space-y-8">
          
          {/* Controls Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-muted/40 p-4 rounded-2xl border border-border">
            {/* Search */}
            <div className="relative md:col-span-2">
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-village-500 text-foreground"
              />
              <FiSearch className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
            </div>

            {/* Language filter */}
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-village-500 text-foreground"
            >
              <option value="All">All Languages</option>
              <option value="English">English</option>
              <option value="Urdu">Urdu</option>
            </select>

            {/* Category filter */}
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-village-500 text-foreground"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
              ))}
            </select>
          </div>

          {/* Blogs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card overflow-hidden border border-border flex flex-col justify-between"
              >
                {/* Visual Header */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 badge badge-green">{post.category}</div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><FiUser /> {post.author}</span>
                      <span className="flex items-center gap-1"><FiCalendar /> {post.date}</span>
                    </div>

                    {/* Bilingual options */}
                    {post.language === 'Urdu' ? (
                      <div className="space-y-1 text-right" dir="rtl">
                        <h3 className="font-urdu text-lg font-bold text-foreground leading-snug">
                          {post.titleUrdu}
                        </h3>
                        <p className="font-urdu text-xs text-muted-foreground leading-relaxed line-clamp-3">
                          {post.summaryUrdu}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <h3 className="font-semibold text-base md:text-lg text-foreground leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {post.summary}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions summary footer */}
                  <div className="border-t border-border/60 pt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                        <FiHeart className="text-xs" /> {post.likes}
                      </span>
                      <span className="flex items-center gap-1 hover:text-village-500 cursor-pointer">
                        <FiShare2 className="text-xs" /> {post.shares}
                      </span>
                    </div>
                    <span className="text-[10px] bg-muted px-2 py-0.5 rounded text-muted-foreground font-semibold">
                      {post.language}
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
