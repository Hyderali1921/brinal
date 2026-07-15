'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiSend, FiMessageCircle, FiRefreshCw } from 'react-icons/fi'
import { GiVillage } from 'react-icons/gi'

interface Message {
  id: string
  role: 'user' | 'bot'
  text: string
  timestamp: Date
}

// Village knowledge base for local AI responses
const VILLAGE_KB: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['history', 'founded', 'origin', 'old', 'ancient', 'heritage'],
    answer: 'Village Brinal was founded in the 14th century. The name is derived from the Sanskrit word "Vernal" meaning spring season. The village has a rich history spanning over 600 years, with the iconic Jamia Masjid built during the Mughal era around 1620.',
  },
  {
    keywords: ['tourism', 'tourist', 'visit', 'places', 'spots', 'travel', 'trek', 'mountain'],
    answer: 'Brinal offers amazing tourism experiences! 🏔️ Key attractions:\n• Brinal Peak (3,200m) – trekking & photography\n• Shali Ganga Spring – crystal clear natural spring\n• Brinal Forest Reserve – wildlife & nature walks\n• Nagin Meadow – alpine meadows with wildflowers\n• Jamia Masjid – 17th century heritage mosque\n\nBest time to visit: April–October.',
  },
  {
    keywords: ['population', 'people', 'residents', 'households', 'how many'],
    answer: 'Village Brinal has a population of approximately 3,200+ residents with around 580 households. The village has a literacy rate of 82% and is predominantly Muslim with Kashmiri as the primary language.',
  },
  {
    keywords: ['sarpanch', 'head', 'leader', 'panchayat', 'secretary', 'admin'],
    answer: 'The current Sarpanch of Village Brinal is Mohammad Ashraf Mir. The Village Secretary is Abdul Hamid Rather. The Panchayat office is located at the village center and is open from Monday to Saturday, 10 AM to 4 PM.',
  },
  {
    keywords: ['project', 'development', 'construction', 'road', 'water', 'infrastructure'],
    answer: 'Current development projects in Brinal:\n🚧 Road widening Brinal-Devsar (₹2.8 Cr) – 65% complete\n💧 Village Water Supply Scheme (₹1.5 Cr) – 40% done\n✅ School Renovation – Completed\n✅ Solar Street Lights (120 units) – Completed\n🔄 PHC Upgrade (₹1.2 Cr) – Planned',
  },
  {
    keywords: ['committee', 'organization', 'group', 'body', 'governance'],
    answer: 'Brinal has 6 active village committees:\n• Village Development Committee (12 members)\n• Education Committee (8 members)\n• Health Committee (6 members)\n• Water & Sanitation Committee (7 members)\n• Youth & Sports Committee (10 members)\n• Women\'s Empowerment Committee (9 members)',
  },
  {
    keywords: ['school', 'education', 'college', 'students', 'literacy', 'study'],
    answer: 'Brinal has 4 educational institutions including the Government Higher Secondary School which was recently renovated with 12 new smart classrooms and a computer lab. The village has an impressive 82% literacy rate, well above the national average.',
  },
  {
    keywords: ['hospital', 'health', 'doctor', 'medical', 'clinic', 'PHC'],
    answer: 'Brinal has a Primary Health Centre (PHC) with Dr. Razia Begum as the in-charge doctor. You can reach her at +91-9419000004. A new PHC upgrade project worth ₹1.2 Crore is planned to begin in September 2026 with 24/7 services.',
  },
  {
    keywords: ['contact', 'phone', 'number', 'emergency', 'call', 'reach'],
    answer: 'Important contacts:\n🚨 Police: 100\n🚑 Ambulance: 108\n🔥 Fire: 101\n🏛️ Sarpanch: +91-9419000001\n👨‍⚕️ PHC Doctor: +91-9419000004\n⚡ PDD (Electricity): +91-9419000006',
  },
  {
    keywords: ['prayer', 'namaz', 'fajr', 'zuhr', 'asr', 'maghrib', 'isha', 'timing'],
    answer: 'Prayer times for Brinal, Kulgam (July 2026):\n🌙 Fajr: 04:15\n☀️ Sunrise: 05:45\n🕛 Dhuhr: 13:00\n🌅 Asr: 17:15\n🌇 Maghrib: 19:48\n🌙 Isha: 21:15\n\nThese times change monthly. Check the portal for updates.',
  },
  {
    keywords: ['weather', 'temperature', 'rain', 'snow', 'climate', 'forecast'],
    answer: 'Brinal enjoys a pleasant Himalayan climate. Current weather: ⛅ 22°C Partly Cloudy. The village sits at ~1,800 meters elevation. Summers (April-September) are mild and pleasant. Winters (November-February) bring snowfall. Best time to visit is April to October.',
  },
  {
    keywords: ['event', 'festival', 'celebration', 'eid', 'milad', 'sport', 'independence'],
    answer: 'Upcoming events in Brinal:\n🕌 Eid Milad-un-Nabi – July 25, 2026 (Central Mosque)\n⚽ Annual Sports Tournament – August 5, 2026\n🇮🇳 Independence Day – August 15, 2026\n\nFor more events, visit the Events section of the portal.',
  },
  {
    keywords: ['grievance', 'complaint', 'problem', 'issue', 'report', 'suggestion'],
    answer: 'You can submit grievances online through our portal! Visit the "Grievances" section to report issues related to roads, water supply, electricity, healthcare, education, and more. You can also upload photos and documents. Track your complaint status online.',
  },
  {
    keywords: ['download', 'form', 'certificate', 'document', 'application'],
    answer: 'Various government forms, certificates, and documents are available for download in our "Downloads" section. You can find:\n• Domicile Certificate forms\n• Property certificates\n• Income certificate forms\n• Panchayat meeting minutes\n• Government orders and notifications',
  },
  {
    keywords: ['agriculture', 'farming', 'crops', 'land', 'forest', 'resource'],
    answer: 'Village Brinal has rich natural resources:\n🌾 Agricultural land: 1,200 hectares\n🌲 Forest cover: 800 hectares (protected reserve)\n💧 Natural springs: 8\n🐄 Livestock: 2,400+ animals\n\nMain crops: Rice, Maize, Vegetables, Fruits. The forest is home to rare medicinal plants.',
  },
  {
    keywords: ['hello', 'hi', 'salaam', 'assalam', 'namaste', 'hey'],
    answer: 'السلام علیکم! Welcome to Brinal Village Portal! 🌿\n\nI\'m your AI assistant. I can help you with:\n• Village history & culture\n• Tourism information\n• Development projects\n• Contacts & services\n• Events & news\n• Committees\n\nWhat would you like to know about Brinal?',
  },
]

function getBotResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const kb of VILLAGE_KB) {
    if (kb.keywords.some((kw) => lower.includes(kw))) {
      return kb.answer
    }
  }
  return 'That\'s a great question about Village Brinal! While I may not have the specific answer right now, you can:\n• Browse our website sections for detailed information\n• Contact the Panchayat Office at +91-9419000001\n• Submit a query through our Contact page\n\nIs there anything else I can help you with?'
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'bot',
      text: 'السلام علیکم! Welcome to Brinal Village Portal! 🌿\n\nI\'m your AI assistant. Ask me about the village history, tourism, projects, committees, contacts, prayer times, or anything else!',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    // Simulate typing delay
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 800))

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'bot',
      text: getBotResponse(input),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, botMsg])
    setTyping(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const resetChat = () => {
    setMessages([
      {
        id: '0',
        role: 'bot',
        text: 'السلام علیکم! Chat reset. Ask me anything about Village Brinal! 🌿',
        timestamp: new Date(),
      },
    ])
  }

  return (
    <div className="chatbot-widget no-print" aria-label="AI Chatbot">
      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="chatbot-window"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-4 shrink-0"
              style={{ background: 'linear-gradient(135deg, #15803d, #0f766e)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <GiVillage className="text-white text-lg" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Brinal Assistant</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                    <span className="text-xs text-white/70">Online • AI Powered</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={resetChat}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                  title="Reset chat"
                >
                  <FiRefreshCw className="text-white text-sm" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <FiX className="text-white" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="chatbot-messages flex-1">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'bot' && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-village-600 to-teal-600 flex items-center justify-center shrink-0 mr-2 mt-1">
                      <GiVillage className="text-white text-xs" />
                    </div>
                  )}
                  <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}>
                    {msg.text.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? 'mt-0.5' : ''}>{line}</p>
                    ))}
                    <p className="text-xs opacity-50 mt-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-village-600 to-teal-600 flex items-center justify-center shrink-0">
                    <GiVillage className="text-white text-xs" />
                  </div>
                  <div className="chat-bubble-bot flex items-center gap-1">
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                        style={{ animationDelay: `${delay}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-3 pb-2 flex gap-2 overflow-x-auto">
              {['Village History', 'Tourism Spots', 'Prayer Times', 'Emergency'].map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setInput(q)
                    setTimeout(() => sendMessage(), 50)
                  }}
                  className="shrink-0 px-2.5 py-1 text-xs rounded-full border border-village-500/30 text-village-400 hover:bg-village-500/10 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border flex gap-2 shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Brinal village..."
                className="flex-1 bg-muted border border-border rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-village-500 transition-colors"
                aria-label="Chat message input"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || typing}
                className="p-2.5 rounded-xl bg-village-600 hover:bg-village-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-white"
                aria-label="Send message"
              >
                <FiSend className="text-sm" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="chatbot-bubble"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? 'Close chatbot' : 'Open chatbot'}
        aria-expanded={open}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiX className="text-white text-2xl" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiMessageCircle className="text-white text-2xl" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
