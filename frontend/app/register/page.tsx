'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import toast from 'react-hot-toast'
import { FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi'

const registerSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Provide a valid phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Confirm password must match'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type RegisterFormValues = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormValues) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500)) // simulate auth latency
    setLoading(false)

    toast.success('Registration successful! Please check your email to verify account.')
    router.push('/login')
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen bg-background text-foreground flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-card p-8 border border-border space-y-6"
        >
          <div className="text-center space-y-2">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">
              Register Citizen Account
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              Sign up to submit demands, track complaints, or post blog content
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-xs font-semibold block mb-1 text-muted-foreground">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  {...register('name')}
                  placeholder="e.g. Hilal Ahmed"
                  className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                />
                <FiUser className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1 text-muted-foreground">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  {...register('email')}
                  placeholder="e.g. resident@brinal.gov"
                  className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                />
                <FiMail className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1 text-muted-foreground">Active Phone Number</label>
              <div className="relative">
                <input
                  type="text"
                  {...register('phone')}
                  placeholder="e.g. +91 94190XXXXX"
                  className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                />
                <FiPhone className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
              </div>
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1 text-muted-foreground">Password</label>
              <div className="relative">
                <input
                  type="password"
                  {...register('password')}
                  placeholder="••••••••"
                  className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                />
                <FiLock className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1 text-muted-foreground">Confirm Password</label>
              <div className="relative">
                <input
                  type="password"
                  {...register('confirmPassword')}
                  placeholder="••••••••"
                  className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-village-500"
                />
                <FiLock className="absolute left-3.5 top-3 text-muted-foreground text-sm" />
              </div>
              {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary text-sm flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-t-white border-white/30 rounded-full animate-spin" />
                ) : (
                  'Create Account'
                )}
              </button>
            </div>
          </form>

          <div className="text-center pt-2 border-t border-border text-xs text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-village-600 font-bold hover:underline">
              Sign In Here
            </Link>
          </div>
        </motion.div>
      </div>
      <Footer />
    </>
  )
}
