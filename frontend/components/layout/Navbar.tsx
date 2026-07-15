'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from 'next-themes'
import {
  FiSun, FiMoon, FiMenu, FiX, FiChevronDown,
  FiHome, FiInfo, FiMap, FiCamera, FiUsers,
  FiTrendingUp, FiBook, FiMessageCircle, FiDownload,
  FiPhone, FiCalendar, FiGrid, FiBarChart2, FiShield
} from 'react-icons/fi'
import { GiMountains, GiVillage } from 'react-icons/gi'

const NAV_LINKS = [
  {
    label: 'Home',
    href: '/',
    icon: FiHome,
  },
  {
    label: 'About',
    href: '/about',
    icon: FiInfo,
    submenu: [
      { label: 'Village History', href: '/about#history', desc: 'Rich heritage since centuries' },
      { label: 'Demographics', href: '/about#demographics', desc: 'Population & statistics' },
      { label: 'Culture & Traditions', href: '/about#culture', desc: 'Kashmiri way of life' },
      { label: 'Economy', href: '/about#economy', desc: 'Agriculture & livelihoods' },
      { label: 'Historical Timeline', href: '/about#timeline', desc: 'Key milestones' },
    ],
  },
  {
    label: 'Tourism',
    href: '/tourism',
    icon: GiMountains,
    submenu: [
      { label: 'Mountains & Meadows', href: '/tourism/mountains', desc: 'Breathtaking Himalayan views' },
      { label: 'Forest & Wildlife', href: '/tourism/forest', desc: 'Dense deodar forests' },
      { label: 'Water Springs', href: '/tourism/springs', desc: 'Crystal clear natural springs' },
      { label: 'Trekking Routes', href: '/tourism/trekking', desc: 'Adventure trails' },
      { label: 'Heritage Sites', href: '/tourism/heritage', desc: 'Historical landmarks' },
      { label: 'Mosques & Shrines', href: '/tourism/religious', desc: 'Sacred places' },
    ],
  },
  {
    label: 'Village',
    href: '#',
    icon: GiVillage,
    submenu: [
      { label: 'Village Map', href: '/map', desc: 'Interactive village map', icon: FiMap },
      { label: 'Personalities', href: '/personalities', desc: 'Prominent citizens', icon: FiUsers },
      { label: 'Committees', href: '/committees', desc: 'Village governance bodies', icon: FiShield },
      { label: 'Resources', href: '/resources', desc: 'Agriculture, forest, water', icon: FiBarChart2 },
      { label: 'Gallery', href: '/gallery', desc: 'Photos & videos', icon: FiCamera },
    ],
  },
  {
    label: 'Development',
    href: '#',
    icon: FiTrendingUp,
    submenu: [
      { label: 'Projects', href: '/projects', desc: 'Ongoing & completed work' },
      { label: 'Grievances', href: '/grievances', desc: 'Submit complaints & suggestions' },
      { label: 'Public Demands', href: '/demands', desc: 'Community development needs' },
      { label: 'Downloads', href: '/downloads', desc: 'Forms, orders & documents' },
    ],
  },
  {
    label: 'Community',
    href: '#',
    icon: FiBook,
    submenu: [
      { label: 'Blog', href: '/blog', desc: 'Articles & stories' },
      { label: 'Events', href: '/events', desc: 'Cultural & religious events' },
      { label: 'News', href: '/news', desc: 'Latest announcements' },
      { label: 'Contact Directory', href: '/contact', desc: 'Important contacts' },
    ],
  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [urduMode, setUrduMode] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveMenu(null)
  }, [pathname])

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <>
      {/* Main Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-navbar shadow-lg'
            : 'bg-transparent'
        }`}
        style={{ height: 'var(--navbar-height)' }}
      >
        <div className="container-xl h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-village-600 to-teal-600 flex items-center justify-center shadow-lg group-hover:shadow-village transition-all duration-300 group-hover:scale-110">
                <GiVillage className="text-white text-xl" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold-400 rounded-full animate-pulse-glow" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl text-white leading-none">
                {urduMode ? 'برنال' : 'BRINAL'}
              </span>
              <span className="text-xs text-village-300 font-medium">
                {urduMode ? 'ڈیجیٹل پورٹل' : 'Digital Portal'}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            ref={menuRef}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="relative">
                {link.submenu ? (
                  <button
                    onClick={() => setActiveMenu(activeMenu === link.label ? null : link.label)}
                    onMouseEnter={() => setActiveMenu(link.label)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      pathname.startsWith(link.href) && link.href !== '#'
                        ? 'text-village-400 bg-village-900/40'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                    aria-expanded={activeMenu === link.label}
                    aria-haspopup="true"
                  >
                    <link.icon className="text-sm" />
                    {link.label}
                    <FiChevronDown
                      className={`text-xs transition-transform duration-200 ${
                        activeMenu === link.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? 'text-village-400 bg-village-900/40'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <link.icon className="text-sm" />
                    {link.label}
                  </Link>
                )}

                {/* Mega Dropdown */}
                <AnimatePresence>
                  {link.submenu && activeMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      onMouseLeave={() => setActiveMenu(null)}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 glass-dark rounded-xl p-2 shadow-2xl"
                      role="menu"
                    >
                      {link.submenu.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-white/10 transition-all duration-200 group"
                        >
                          <span className="text-sm font-medium text-white group-hover:text-village-300 transition-colors">
                            {item.label}
                          </span>
                          <span className="text-xs text-white/50 mt-0.5">{item.desc}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Urdu Toggle */}
            <button
              onClick={() => setUrduMode(!urduMode)}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                urduMode
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                  : 'text-white/60 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
              title="Toggle Urdu"
            >
              <span className="font-urdu text-sm">اردو</span>
            </button>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <FiSun className="text-gold-400 text-lg" />
                ) : (
                  <FiMoon className="text-village-400 text-lg" />
                )}
              </button>
            )}

            {/* Admin Link */}
            <Link
              href="/admin"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-village-700/30 hover:bg-village-600/40 border border-village-500/30 text-village-300 hover:text-village-200 rounded-lg text-xs font-medium transition-all duration-200"
            >
              <FiShield className="text-sm" />
              Admin
            </Link>

            {/* CTA Button */}
            <Link href="/grievances" className="hidden md:block btn-primary text-sm px-4 py-2">
              <FiMessageCircle />
              Grievances
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 z-50 lg:hidden flex flex-col"
              style={{
                background: 'linear-gradient(180deg, #052e16 0%, #0f1f18 100%)',
                borderLeft: '1px solid rgba(34, 197, 94, 0.15)',
              }}
            >
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-village-600 to-teal-600 flex items-center justify-center">
                    <GiVillage className="text-white" />
                  </div>
                  <span className="font-heading font-bold text-white">BRINAL</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
                >
                  <FiX />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="flex-1 overflow-y-auto p-4">
                <div className="space-y-1">
                  {NAV_LINKS.map((link, idx) => (
                    <div key={link.label}>
                      {link.submenu ? (
                        <div>
                          <button
                            onClick={() => setActiveMenu(activeMenu === link.label ? null : link.label)}
                            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
                          >
                            <span className="flex items-center gap-2">
                              <link.icon />
                              {link.label}
                            </span>
                            <FiChevronDown
                              className={`transition-transform ${activeMenu === link.label ? 'rotate-180' : ''}`}
                            />
                          </button>
                          <AnimatePresence>
                            {activeMenu === link.label && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-4 mt-1 space-y-1 border-l border-village-700/50 ml-3">
                                  {link.submenu.map((sub) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className="block px-3 py-2 text-sm text-white/60 hover:text-village-300 rounded-lg hover:bg-white/5 transition-all"
                                    >
                                      {sub.label}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                            pathname === link.href
                              ? 'text-village-400 bg-village-900/40'
                              : 'text-white/80 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          <link.icon />
                          {link.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </nav>

              {/* Mobile Footer */}
              <div className="p-4 border-t border-white/10 flex gap-2">
                <Link href="/grievances" className="flex-1 btn-primary text-sm justify-center">
                  <FiMessageCircle /> Grievances
                </Link>
                <Link href="/admin" className="flex-1 btn-glass text-sm justify-center">
                  <FiShield /> Admin
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <ScrollProgress />
    </>
  )
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const p = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0
      setProgress(p)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-[var(--navbar-height)] left-0 right-0 h-0.5 bg-transparent z-50">
      <motion.div
        className="h-full origin-left"
        style={{
          background: 'linear-gradient(90deg, #22c55e, #14b8a6, #f59e0b)',
          scaleX: progress / 100,
        }}
      />
    </div>
  )
}
