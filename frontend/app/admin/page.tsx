'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import { DEVELOPMENT_PROJECTS } from '@/lib/data/village-data'
import { motion } from 'framer-motion'
import { FiHome, FiFolder, FiMessageSquare, FiBookOpen, FiDownload, FiUsers, FiLogOut, FiSettings, FiActivity } from 'react-icons/fi'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts'

const STAT_ITEMS = [
  { label: 'Total Grievances', value: '28 Cases', icon: FiMessageSquare, color: 'text-red-500' },
  { label: 'Blog Posts', value: '14 Articles', icon: FiBookOpen, color: 'text-gold-500' },
  { label: 'Registered Citizens', value: '458 Accounts', icon: FiUsers, color: 'text-blue-500' },
  { label: 'Active Projects', value: '5 Schemes', icon: FiFolder, color: 'text-village-500' },
]

const GRIEVANCES_LIST = [
  { id: 'BRN-92831', category: 'Water', title: 'Pipeline leakage near Main Mosque', citizen: 'Fayaz Wani', status: 'Pending' },
  { id: 'BRN-10293', category: 'Electricity', title: 'Transformer sparks in Lane 4', citizen: 'Abdul Hamid', status: 'Ongoing' },
  { id: 'BRN-48201', category: 'Roads', title: 'Pothole repairs at Devsar road crossing', citizen: 'Mohd Ashraf', status: 'Resolved' },
]

const MONTHLY_REVENUE_CHART = [
  { name: 'Jan', value: 12 },
  { name: 'Feb', value: 15 },
  { name: 'Mar', value: 18 },
  { name: 'Apr', value: 24 },
  { name: 'May', value: 30 },
  { name: 'Jun', value: 45 },
]

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('Overview')

  return (
    <>
      <Navbar />
      <NewsTicker />
      <div className="pt-24 min-h-screen bg-background text-foreground flex flex-col md:flex-row">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 border-r border-border bg-card shrink-0 flex flex-col justify-between py-6">
          <div className="space-y-6 px-4">
            <div>
              <span className="badge badge-green uppercase text-[10px] tracking-wider mb-2">Role: Administrator</span>
              <h2 className="font-heading font-bold text-lg">Panchayat Panel</h2>
            </div>
            
            <nav className="space-y-1" aria-label="Admin Navigation">
              {[
                { name: 'Overview', icon: FiActivity },
                { name: 'Grievances', icon: FiMessageSquare },
                { name: 'Projects', icon: FiFolder },
                { name: 'Blogs & Moderation', icon: FiBookOpen },
                { name: 'Documents Manager', icon: FiDownload },
              ].map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeTab === tab.name
                      ? 'bg-village-600 text-white shadow-md'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <tab.icon className="text-sm shrink-0" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="px-4 pt-6 border-t border-border space-y-2">
            <Link 
              href="/login" 
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold uppercase text-red-500 hover:bg-red-500/10 transition-all"
            >
              <FiLogOut className="text-sm" /> Sign Out
            </Link>
          </div>
        </aside>

        {/* Content panel */}
        <main className="flex-1 p-6 md:p-8 space-y-8">
          <div>
            <h1 className="font-heading text-3xl font-bold">{activeTab} Panel</h1>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">Village administrative operational control systems</p>
          </div>

          {activeTab === 'Overview' && (
            <>
              {/* Stats Block */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {STAT_ITEMS.map((stat) => (
                  <div key={stat.label} className="admin-stat-card">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-muted-foreground font-semibold">{stat.label}</span>
                      <stat.icon className={`text-lg ${stat.color}`} />
                    </div>
                    <p className="text-lg md:text-xl font-heading font-extrabold text-foreground">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Chart & Grievances lists */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Growth chart area */}
                <div className="lg:col-span-2 glass-card p-6 border border-border space-y-4">
                  <h3 className="font-semibold text-sm uppercase tracking-wider">Citizen Submissions Growth</h3>
                  <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_REVENUE_CHART}>
                        <defs>
                          <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#15803d" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#15803d" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#15803d" fillOpacity={1} fill="url(#colorVal)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Grievance list */}
                <div className="glass-card p-6 border border-border space-y-4">
                  <h3 className="font-semibold text-sm uppercase tracking-wider">Recent Complaints</h3>
                  <div className="space-y-3.5">
                    {GRIEVANCES_LIST.map((c) => (
                      <div key={c.id} className="p-3 bg-muted/40 border border-border rounded-xl space-y-1.5 text-xs text-muted-foreground">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-foreground">{c.id}</span>
                          <span className={`badge ${
                            c.status === 'Resolved' ? 'badge-green' : c.status === 'Ongoing' ? 'badge-gold' : 'badge-blue'
                          }`}>
                            {c.status}
                          </span>
                        </div>
                        <p className="font-semibold text-foreground truncate">{c.title}</p>
                        <div className="flex justify-between text-[10px] border-t border-border/20 pt-1.5">
                          <span>Citizen: {c.citizen}</span>
                          <span>Dept: {c.category}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </>
          )}

          {activeTab === 'Grievances' && (
            <div className="glass-card p-6 border border-border rounded-2xl shadow-xl">
              <h3 className="font-semibold text-lg border-b border-border pb-3 mb-4">Pending Citizens Grievances</h3>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Ticket ID</th>
                      <th>Category</th>
                      <th>Subject</th>
                      <th>Citizen Name</th>
                      <th>Status</th>
                      <th className="text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GRIEVANCES_LIST.map((g) => (
                      <tr key={g.id}>
                        <td className="font-bold">{g.id}</td>
                        <td>{g.category}</td>
                        <td className="max-w-xs truncate">{g.title}</td>
                        <td>{g.citizen}</td>
                        <td>
                          <span className={`badge ${
                            g.status === 'Resolved' ? 'badge-green' : g.status === 'Ongoing' ? 'badge-gold' : 'badge-blue'
                          }`}>
                            {g.status}
                          </span>
                        </td>
                        <td className="text-right">
                          <button className="btn-primary text-xs px-3.5 py-1.5">Review Case</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Projects' && (
            <div className="glass-card p-6 border border-border rounded-2xl shadow-xl">
              <h3 className="font-semibold text-lg border-b border-border pb-3 mb-4">Development Projects Management</h3>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Project Name</th>
                      <th>Department</th>
                      <th>Budget</th>
                      <th>Progress</th>
                      <th>Status</th>
                      <th className="text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEVELOPMENT_PROJECTS.map((p) => (
                      <tr key={p.id}>
                        <td className="font-semibold text-sm">{p.name}</td>
                        <td>{p.department}</td>
                        <td className="font-bold">{p.budget}</td>
                        <td className="font-bold text-xs">{p.progress}%</td>
                        <td>
                          <span className={`badge ${
                            p.status === 'completed' ? 'badge-green' : p.status === 'ongoing' ? 'badge-gold' : 'badge-blue'
                          }`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="text-right">
                          <button className="btn-glass text-xs px-3.5 py-1.5 border border-border text-foreground hover:bg-muted">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Blogs & Moderation' && (
            <div className="glass-card p-8 text-center border border-border rounded-2xl space-y-4">
              <p className="text-sm text-muted-foreground">All published village blogs are fully moderated and active.</p>
              <button className="btn-primary text-xs px-4 py-2 mx-auto">Create Blog Post</button>
            </div>
          )}

          {activeTab === 'Documents Manager' && (
            <div className="glass-card p-8 text-center border border-border rounded-2xl space-y-4">
              <p className="text-sm text-muted-foreground">PDF Forms, orders, and certificates catalog repository is up to date.</p>
              <button className="btn-primary text-xs px-4 py-2 mx-auto">Upload Document File</button>
            </div>
          )}

        </main>
        
      </div>
      <Footer />
    </>
  )
}
