'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import toast from 'react-hot-toast'
import { FiSend, FiFileText, FiFolder, FiMapPin, FiMessageSquare } from 'react-icons/fi'

const CATEGORIES = ['Roads', 'Water', 'Electricity', 'Healthcare', 'Education', 'Internet', 'Infrastructure']

const grievanceSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  phone: z.string().min(10, 'Provide a valid phone number'),
  category: z.string().min(1, 'Please select a category'),
  type: z.enum(['Complaint', 'Suggestion', 'Public Demand']),
  title: z.string().min(5, 'Summary must be at least 5 characters'),
  description: z.string().min(15, 'Please elaborate details (minimum 15 characters)'),
  location: z.string().optional(),
})

type GrievanceFormValues = z.infer<typeof grievanceSchema>

export default function GrievancesPage() {
  const [loading, setLoading] = useState(false)
  const [submissionSuccess, setSubmissionSuccess] = useState(false)
  const [complaintId, setComplaintId] = useState('')

  const { register, handleSubmit, formState: { errors }, reset } = useForm<GrievanceFormValues>({
    resolver: zodResolver(grievanceSchema),
    defaultValues: {
      type: 'Complaint',
    }
  })

  const onSubmit = async (data: GrievanceFormValues) => {
    setLoading(true)
    // Simulate API Submission latency
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    
    const randomId = 'BRN-' + Math.floor(100000 + Math.random() * 90000)
    setComplaintId(randomId)
    setSubmissionSuccess(true)
    toast.success('Grievance filed successfully!')
    reset()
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
            <span className="badge badge-red mb-4">Citizen Feedback</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
              Public Grievance Portal
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
              Submit your public complaints, infrastructure demands, or developmental suggestions directly to the Village Panchayat Administration.
            </p>
          </div>
        </section>

        {/* Grievance form layout */}
        <section className="section container-xl max-w-3xl">
          {submissionSuccess ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card p-8 border border-village-500/20 text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-village-500/10 flex items-center justify-center mx-auto border border-village-500/30">
                <FiCheckIcon className="text-village-500 text-3xl animate-bounce" />
              </div>
              <h3 className="font-heading text-2xl font-bold">Grievance Submitted</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                Thank you for submitting your complaint. The Village Development Committee has received your file. You can track this case using your unique ticket ID below:
              </p>
              <div className="p-4 bg-muted rounded-xl border border-border inline-block">
                <p className="text-xs text-muted-foreground uppercase font-semibold">Grievance Ticket ID</p>
                <p className="text-xl font-bold text-village-600 mt-1">{complaintId}</p>
              </div>
              <div>
                <button
                  onClick={() => setSubmissionSuccess(false)}
                  className="btn-primary text-sm px-6 py-2.5 mx-auto"
                >
                  File Another Grievance
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 md:p-8 border border-border space-y-6"
            >
              <div className="flex items-center gap-2 border-b border-border pb-4">
                <FiMessageSquare className="text-village-500 text-xl" />
                <h2 className="font-heading text-xl font-bold">Grievance / Suggestion Form</h2>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Form fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold block mb-1 text-muted-foreground">Full Name *</label>
                    <input
                      type="text"
                      {...register('name')}
                      placeholder="e.g. Mohd Ashraf"
                      className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1 text-muted-foreground">Active Phone Number *</label>
                    <input
                      type="text"
                      {...register('phone')}
                      placeholder="e.g. +91 94190XXXXX"
                      className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold block mb-1 text-muted-foreground">Select Category *</label>
                    <select
                      {...register('category')}
                      className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                    >
                      <option value="">Choose category...</option>
                      {CATEGORIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1 text-muted-foreground">Type *</label>
                    <select
                      {...register('type')}
                      className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                    >
                      <option value="Complaint">Complaint</option>
                      <option value="Suggestion">Suggestion</option>
                      <option value="Public Demand">Public Demand</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1 text-muted-foreground">Subject / Title *</label>
                  <input
                    type="text"
                    {...register('title')}
                    placeholder="e.g. Street lighting failure in Lane 3"
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                  />
                  {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1 text-muted-foreground">Elaborate Details *</label>
                  <textarea
                    rows={5}
                    {...register('description')}
                    placeholder="Describe your issue or demand with complete context..."
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                  />
                  {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1 text-muted-foreground">Specific Landmark / Location</label>
                  <div className="relative">
                    <input
                      type="text"
                      {...register('location')}
                      placeholder="e.g. Near Jamia Masjid Lane 2"
                      className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                    />
                    <FiMapPin className="absolute left-3 top-3 text-muted-foreground text-sm" />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-border">
                  <span className="text-[10px] text-muted-foreground leading-normal max-w-sm">
                    Submitting this form records your IP address and links it to the village grievance dashboard for validation. False filings are subject to administrative checks.
                  </span>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary text-sm flex items-center gap-2 px-6"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-t-white border-white/30 rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <FiSend /> Submit File
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </section>

      </div>
      <Footer />
    </>
  )
}

function FiCheckIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth={2}
      style={{ width: '1em', height: '1em' }}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}
