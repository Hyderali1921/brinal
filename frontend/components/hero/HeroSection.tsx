'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import dynamic from 'next/dynamic'
import ErrorBoundary from '@/components/shared/ErrorBoundary'
import {
  FiArrowDown, FiMap, FiCamera, FiTrendingUp,
  FiPhone, FiInfo, FiPlay
} from 'react-icons/fi'
import { GiMountains, GiVillage } from 'react-icons/gi'

// Dynamically load Three.js scene to avoid SSR issues
const ThreeScene = dynamic(() => import('./ThreeScene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-b from-village-950 via-village-900 to-teal-950" />
  ),
})

const CTA_BUTTONS = [
  { label: 'Explore Village', href: '/about', icon: GiVillage, variant: 'primary' },
  { label: 'Tourism', href: '/tourism', icon: GiMountains, variant: 'glass' },
  { label: 'Village Map', href: '/map', icon: FiMap, variant: 'glass' },
  { label: 'Projects', href: '/projects', icon: FiTrendingUp, variant: 'glass' },
  { label: 'Gallery', href: '/gallery', icon: FiCamera, variant: 'glass' },
  { label: 'Services', href: '/grievances', icon: FiPhone, variant: 'outline' },
]

interface ParticleItem {
  width: string;
  height: string;
  background: string;
  left: string;
  top: string;
  animation: string;
  animationDelay: string;
}

function CSSParticles() {
  const [particles, setParticles] = useState<ParticleItem[]>([])

  useEffect(() => {
    const generated = Array.from({ length: 20 }).map((_, i) => ({
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
      background: i % 3 === 0 ? '#22c55e' : i % 3 === 1 ? '#14b8a6' : '#f59e0b',
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animation: `particle ${Math.random() * 15 + 10}s linear infinite`,
      animationDelay: `${Math.random() * 10}s`,
    }))
    setParticles(generated)
  }, [])

  if (particles.length === 0) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {particles.map((style, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-30"
          style={style}
        />
      ))}
    </div>
  )
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      className="hero-section"
      style={{ minHeight: '100vh' }}
      aria-label="Hero section"
    >
      {/* Three.js Background */}
      <motion.div
        className="absolute inset-0"
        style={{ scale }}
      >
        <ErrorBoundary fallback={<div className="absolute inset-0 bg-gradient-to-b from-village-950 via-village-900 to-teal-950" />}>
          <ThreeScene />
        </ErrorBoundary>
      </motion.div>

      {/* Gradient Overlay */}
      <div className="hero-overlay" />

      {/* CSS Particles */}
      <CSSParticles />

      {/* Mountain Silhouette SVG */}
      <div className="absolute bottom-0 left-0 right-0 z-[2]">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 200L80 160L200 180L320 140L440 170L560 130L680 155L800 120L920 145L1040 110L1160 135L1280 100L1360 120L1440 90V200H0Z"
            fill="hsl(var(--background))"
            fillOpacity="1"
          />
          <path
            d="M0 200L120 170L260 185L400 150L540 175L680 140L820 160L960 130L1100 155L1240 125L1380 145L1440 130V200H0Z"
            fill="hsl(var(--background))"
            fillOpacity="0.5"
          />
        </svg>
      </div>

      {/* Main Hero Content */}
      <motion.div
        className="hero-content relative z-10 container-xl py-20"
        style={{ opacity, y }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <div className="glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm">
            <span className="w-2 h-2 rounded-full bg-village-400 animate-pulse" />
            <span className="text-village-300 font-medium">Official Digital Portal</span>
            <span className="text-white/40">·</span>
            <span className="text-white/60">Devsar, Kulgam, J&K</span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-4"
        >
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-2">
            Welcome to{' '}
            <span className="relative">
              <span className="text-gradient">Brinal</span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-village-400 via-teal-400 to-gold-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              />
            </span>
          </h1>
          <p className="font-urdu text-2xl md:text-3xl text-gold-300/80 mt-4">
            خوش آمدید برنال
          </p>
        </motion.div>

        {/* Animated Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
            A Digital Gateway to{' '}
            <TypeAnimation
              sequence={[
                'Heritage & History', 2000,
                'Tourism & Nature', 2000,
                'Development & Progress', 2000,
                'Community Excellence', 2000,
                'Governance & Services', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-village-300 font-medium"
            />
          </p>
          <p className="text-sm text-white/40 mt-2">
            Tehsil Devsar · District Kulgam · Jammu & Kashmir · India
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {CTA_BUTTONS.map((btn, idx) => (
            <motion.div
              key={btn.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + idx * 0.08 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href={btn.href}
                className={
                  btn.variant === 'primary'
                    ? 'btn-primary'
                    : btn.variant === 'outline'
                    ? 'btn-outline-green'
                    : 'btn-glass'
                }
                id={`hero-cta-${btn.label.toLowerCase().replace(/\s/g, '-')}`}
              >
                <btn.icon className="text-sm" />
                {btn.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="glass rounded-2xl p-4 max-w-2xl mx-auto grid grid-cols-3 divide-x divide-white/10"
        >
          {[
            { label: 'Population', value: '3,200+', icon: '👥' },
            { label: 'Heritage', value: '600+ Yrs', icon: '🏛️' },
            { label: 'Tourism Spots', value: '12+', icon: '🏔️' },
          ].map((stat) => (
            <div key={stat.label} className="text-center px-4">
              <div className="text-xl mb-0.5">{stat.icon}</div>
              <div className="text-white font-bold text-lg">{stat.value}</div>
              <div className="text-white/50 text-xs">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToContent}
        className="absolute bottom-36 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <FiArrowDown className="text-lg" />
      </motion.button>

      {/* Video Tour Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="absolute bottom-36 right-8 md:right-16 z-10"
      >
        <button
          className="flex items-center gap-3 glass px-4 py-3 rounded-xl hover:bg-white/15 transition-all group"
          aria-label="Watch virtual tour"
        >
          <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center group-hover:bg-gold-500/30 transition-all">
            <FiPlay className="text-gold-400 text-sm ml-0.5" />
          </div>
          <div className="text-left">
            <p className="text-xs text-white/50">Watch</p>
            <p className="text-sm font-medium text-white">Virtual Tour</p>
          </div>
        </button>
      </motion.div>
    </section>
  )
}
