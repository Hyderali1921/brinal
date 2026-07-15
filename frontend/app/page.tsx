import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import HeroSection from '@/components/hero/HeroSection'
import StatsSection from '@/components/home/StatsSection'
import NewsSection from '@/components/home/NewsSection'
import TourismHighlights from '@/components/home/TourismHighlights'
import ProjectsSection from '@/components/home/ProjectsSection'
import PersonalitiesSection from '@/components/home/PersonalitiesSection'
import GalleryPreview from '@/components/home/GalleryPreview'
import { PrayerTimesWidget, WeatherWidget, UpcomingEventsWidget, EmergencyWidget } from '@/components/home/Widgets'
import ChatbotWidget from '@/components/chatbot/ChatbotWidget'

export const metadata: Metadata = {
  title: 'Home – Brinal Village Digital Portal',
  description:
    'Official digital portal for Village Brinal, Tehsil Devsar, District Kulgam, Jammu & Kashmir. Explore heritage, tourism, governance, development projects, and public services.',
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <NewsTicker />

      <main>
        {/* ── Hero Section ── */}
        <HeroSection />

        {/* ── Stats ── */}
        <StatsSection />

        {/* ── Latest News + Widgets ── */}
        <section className="section">
          <div className="container-xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* News (2/3 width) */}
              <div className="lg:col-span-2">
                <NewsSection />
              </div>
              {/* Widgets (1/3 width) */}
              <div className="space-y-5">
                <PrayerTimesWidget />
                <WeatherWidget />
                <UpcomingEventsWidget />
              </div>
            </div>
          </div>
        </section>

        {/* ── Tourism ── */}
        <TourismHighlights />

        {/* ── Projects + Emergency Contacts ── */}
        <section className="section">
          <div className="container-xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <ProjectsSection />
              </div>
              <div>
                <EmergencyWidget />
              </div>
            </div>
          </div>
        </section>

        {/* ── Personalities ── */}
        <PersonalitiesSection />

        {/* ── Gallery Preview ── */}
        <GalleryPreview />
      </main>

      <Footer />
      <ChatbotWidget />
    </>
  )
}
