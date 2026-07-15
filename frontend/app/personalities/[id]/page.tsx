'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { PERSONALITIES } from '@/lib/data/village-data'
import { FiArrowLeft, FiAward, FiBook, FiHeart } from 'react-icons/fi'

export default function PersonalityDetailPage() {
  const params = useParams()
  const idStr = params?.id ? (Array.isArray(params.id) ? params.id[0] : params.id) : ''
  const id = parseInt(idStr, 10)

  const person = PERSONALITIES.find(p => p.id === id)

  if (!person) {
    return (
      <>
        <Navbar />
        <NewsTicker />
        <div className="pt-32 min-h-screen bg-background text-foreground flex flex-col items-center justify-center">
          <p className="text-xl font-semibold mb-4 text-muted-foreground">Profile Not Found</p>
          <Link href="/personalities" className="btn-primary text-sm">
            <FiArrowLeft /> Back to Personalities
          </Link>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground">
        
        <section className="section container-xl max-w-4xl space-y-8">
          
          {/* Back button */}
          <Link 
            href="/personalities" 
            className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <FiArrowLeft /> Back to Personalities
          </Link>

          {/* Profile Header Block */}
          <div className="glass-card p-6 md:p-8 border border-border flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
              <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-gold-500/30 shadow-lg">
                <Image
                  src={person.avatar}
                  alt={person.name}
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            <div className="text-center md:text-left space-y-3">
              <div>
                <span className="badge badge-gold text-xs mb-2">{person.field}</span>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">{person.name}</h1>
                <p className="font-urdu text-xl text-gold-500 mt-1">{person.nameUrdu}</p>
                <p className="text-sm font-semibold text-muted-foreground mt-1">{person.designation}</p>
              </div>

              <div className="text-xs text-muted-foreground space-y-1">
                <p>🎓 Education: <strong className="text-foreground">{person.education}</strong></p>
              </div>
            </div>
          </div>

          {/* Detailed Biography & Social Work */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Biography Info */}
            <div className="md:col-span-2 space-y-6">
              <div className="space-y-3">
                <h3 className="font-heading text-xl font-bold border-b border-border pb-2 flex items-center gap-1.5">
                  <FiBook className="text-village-500" /> Biography
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {person.bio}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-heading text-xl font-bold border-b border-border pb-2 flex items-center gap-1.5">
                  <FiHeart className="text-red-500" /> Social Work & Contributions
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {person.socialWork}. Through consistent dedication, this notable personality has played a key role in empowering village youth, strengthening local education infrastructures, and providing economic safety nets for under-resourced families in Brinal.
                </p>
              </div>
            </div>

            {/* Achievements sidebar */}
            <div className="glass-card p-6 border border-border space-y-4 h-fit">
              <h3 className="font-semibold text-base border-b border-border pb-2 flex items-center gap-1.5">
                <FiAward className="text-gold-500" /> Key Honors
              </h3>
              <ul className="space-y-3">
                {person.achievements.map((ach, idx) => (
                  <li key={idx} className="flex gap-2 text-xs text-muted-foreground leading-relaxed items-start">
                    <span className="text-gold-500">🏆</span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </section>

      </div>
      <Footer />
    </>
  )
}
