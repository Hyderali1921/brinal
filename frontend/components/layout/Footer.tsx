'use client'

import Link from 'next/link'
import { FiPhone, FiMail, FiMapPin, FiExternalLink, FiHeart } from 'react-icons/fi'
import { GiVillage } from 'react-icons/gi'
import { FaWhatsapp, FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa'
import { PRAYER_TIMES } from '@/lib/data/village-data'

const FOOTER_LINKS = {
  'Quick Links': [
    { label: 'About Village', href: '/about' },
    { label: 'Tourism', href: '/tourism' },
    { label: 'Village Map', href: '/map' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Development Projects', href: '/projects' },
  ],
  'Community': [
    { label: 'Blog', href: '/blog' },
    { label: 'Events', href: '/events' },
    { label: 'Personalities', href: '/personalities' },
    { label: 'Committees', href: '/committees' },
    { label: 'Resources', href: '/resources' },
  ],
  'Services': [
    { label: 'Submit Grievance', href: '/grievances' },
    { label: 'Public Demands', href: '/demands' },
    { label: 'Downloads', href: '/downloads' },
    { label: 'Contact Directory', href: '/contact' },
    { label: 'Admin Panel', href: '/admin' },
  ],
}

const EMERGENCY_CONTACTS = [
  { name: 'Police', number: '100', color: 'text-blue-400' },
  { name: 'Ambulance', number: '108', color: 'text-red-400' },
  { name: 'Fire', number: '101', color: 'text-orange-400' },
  { name: 'Sarpanch', number: '+91-9000000000', color: 'text-village-400' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, hsl(var(--background)) 0%, #020f07 100%)',
      }}
    >
      {/* Top Gradient Line */}
      <div className="h-px bg-gradient-to-r from-transparent via-village-500 to-transparent" />

      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container-xl pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-village-600 to-teal-600 flex items-center justify-center shadow-lg shadow-village-900/50">
                <GiVillage className="text-white text-2xl" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-2xl text-white">BRINAL</h2>
                <p className="text-xs text-village-400">Digital Village Portal</p>
              </div>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mb-6 max-w-sm">
              Official digital portal for Village Brinal, Tehsil Devsar, District Kulgam, Jammu & Kashmir.
              A hub for heritage, governance, tourism, and community development.
            </p>
            <div className="flex items-center gap-1 text-xs text-white/40 mb-6">
              <FiMapPin className="text-village-500 shrink-0" />
              <span>Brinal, Devsar, Kulgam, J&K – 192232</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: FaFacebook, href: '#', color: 'hover:bg-blue-600', label: 'Facebook' },
                { icon: FaWhatsapp, href: '#', color: 'hover:bg-green-600', label: 'WhatsApp' },
                { icon: FaYoutube, href: '#', color: 'hover:bg-red-600', label: 'YouTube' },
                { icon: FaInstagram, href: '#', color: 'hover:bg-pink-600', label: 'Instagram' },
              ].map(({ icon: Icon, href, color, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300 ${color}`}
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
                <span className="w-5 h-0.5 bg-village-500" />
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-village-300 transition-colors duration-200 flex items-center gap-1.5 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-village-600 group-hover:bg-village-400 transition-colors" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Emergency Contacts Bar */}
        <div
          className="rounded-xl p-4 mb-8 border border-red-500/20"
          style={{ background: 'rgba(239, 68, 68, 0.05)' }}
        >
          <h4 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <FiPhone className="animate-pulse" />
            Emergency Contacts
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {EMERGENCY_CONTACTS.map((c) => (
              <a
                key={c.name}
                href={`tel:${c.number}`}
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
              >
                <FiPhone className={`text-xs ${c.color}`} />
                <span className="text-white/60">{c.name}:</span>
                <span className={`font-bold ${c.color}`}>{c.number}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Prayer Times */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-8">
          {PRAYER_TIMES.map((prayer) => (
            <div key={prayer.name} className="prayer-time-card">
              <p className="text-xs text-white/40 mb-1">{prayer.name}</p>
              <p className="text-sm font-bold text-village-300">{prayer.time}</p>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 flex items-center gap-1.5">
            © {currentYear} Brinal Village Digital Portal. All rights reserved.
            <span className="inline-flex items-center gap-1">
              Made with <FiHeart className="text-red-400" /> in Kashmir
            </span>
          </p>
          <div className="flex items-center gap-4 text-xs text-white/30">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">Terms of Use</Link>
            <Link href="/sitemap.xml" className="hover:text-white/60 transition-colors flex items-center gap-1">
              <FiExternalLink className="text-xs" /> Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
