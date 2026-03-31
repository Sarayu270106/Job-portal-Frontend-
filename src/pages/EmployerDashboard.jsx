import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { timeAgo } from '../utils/helpers'
import { Briefcase, Users, Eye, Trash2, PlusCircle, TrendingUp, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

const MOCK_JOBS = [
  { _id: '1', title: 'Senior React Developer', location: 'Hyderabad', type: 'Full-time', applicants: 14, views: 230, status: 'active', createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
  { _id: '2', title: 'UI/UX Designer', location: 'Remote', type: 'Remote', applicants: 8, views: 150, status: 'active', createdAt: new Date(Date.now() - 86400000 * 10).toISOString() },
  { _id: '3', title: 'DevOps Engineer', location: 'Bangalore', type: 'Full-time', applicants: 5, views: 98, status: 'closed', createdAt: new Date(Date.now() - 86400000 * 20).toISOString() },
]

const MOCK_APPLICANTS = [
  { _id: 'a1', name: 'Rahul Sharma', jobTitle: 'Senior React Developer', status: 'pending', appliedAt: new Date(Date.now() - 86400000 * 1).toISOString() },
  { _id: 'a2', name: 'Priya Singh', jobTitle: 'Senior React Developer', status: 'reviewed', appliedAt: new Date(Date.now() - 86400000 * 2).toISOString() },
  { _id: 'a3', name: 'Ankit Patel', jobTitle: 'UI/UX Designer', status: 'accepted', appliedAt: new Date(Date.now() - 86400000 * 3).toISOString() },
]

export default function EmployerDashboard() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('jobs')

  useEffect(() => {
    setTimeout(() => { setJobs(MOCK_JOBS); setApplicants(MOCK_APPLICANTS); setLoading(false) }, 600)
  }, [])

  const handleDelete = (id) => {
    setJobs(j => j.filter(x => x._id !== id))
    toast.success('Job removed')
  }

  const stats = [
    { label: 'Active Jobs', value: jobs.filter(j => j.status === 'active').length, icon: Briefcase, color: 'var(--color-primary)', bg: 'var(--color-primary-light)' },
    { label: 'Total Applicants', value: applicants.length, icon: Users, color: '#065f46', bg: '#d1fae5' },
    { label: 'Total Views', value: jobs.reduce((s, j) => s + j.views, 0), icon: Eye, color: '#92400e', bg: '#fef3c7' },
    { label: 'Avg. Response', value: '2d', icon: Clock, color: '#6b21a8', bg: '#f3e8ff' },
  ]

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800 }}>Employer Dashboard</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 4 }}>Welcome back, {user?.name}</p>
        </div>
        <Link to="/post-job" className="btn btn-primary">
          <PlusCircle size={16} /> Post New Job
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={20} color={color} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800 }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '1px solid var(--color-border)', paddingBottom: 0 }}>
        {[['jobs', 'My Jobs'], ['applicants', 'Applicants']].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)} style={{
            padding: '10px 20px', fontWeight: 600, fontSize: 14,
            borderBottom: `2px solid ${activeTab === key ? 'var(--color-primary)' : 'transparent'}`,
            color: activeTab === key ? 'var(--color-primary)' : 'var(--color-text-muted)',
            background: 'none', border: 'none', borderBottom: `2px solid ${activeTab === key ? 'var(--color-primary)' : 'transparent'}`,
            cursor: 'pointer', transition: 'all var(--transition)', marginBottom: -1,
          }}>{label}</button>
        ))}
      </div>

      {/* Jobs Tab */}
      {activeTab === 'jobs' && (
        <div className="card">
          {loading ? (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>Loading…</div>
          ) : jobs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Briefcase size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p style={{ fontWeight: 500, marginBottom: 16 }}>No jobs posted yet</p>
              <Link to="/post-job" className="btn btn-primary">Post Your First Job</Link>
            </div>
          ) : (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px', gap: 12, padding: '0 8px 12px', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', borderBottom: '1px solid var(--color-border)', marginBottom: 8 }}>
                <span>Job Title</span><span>Type</span><span>Applicants</span><span>Views</span><span>Actions</span>
              </div>
              {jobs.map(job => (
                <div key={job._id} style={{
                  display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px',
                  gap: 12, padding: '14px 8px', alignItems: 'center',
                  borderBottom: '1px solid var(--color-border)',
                  transition: 'background var(--transition)',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{job.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{job.location} · {timeAgo(job.createdAt)}</div>
                  </div>
                  <span className="badge badge-blue" style={{ width: 'fit-content' }}>{job.type}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                    <Users size={14} color="var(--color-text-muted)" /> {job.applicants}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                    <Eye size={14} color="var(--color-text-muted)" /> {job.views}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <Link to={`/jobs/${job._id}`} style={{
                      padding: '6px 10px', border: '1px solid var(--color-border)',
                      borderRadius: 8, fontSize: 12,
                    }}>View</Link>
                    <button onClick={() => handleDelete(job._id)} style={{
                      padding: '6px 8px', border: '1px solid #fee2e2',
                      borderRadius: 8, color: 'var(--color-danger)', background: '#fff8f8',
                    }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Applicants Tab */}
      {activeTab === 'applicants' && (
        <div className="card">
          {applicants.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
              <Users size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p>No applicants yet</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {applicants.map(a => (
                <div key={a._id} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%', background: 'var(--color-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontWeight: 700, fontSize: 15, flexShrink: 0,
                  }}>
                    {a.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{a.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Applied for: {a.jobTitle} · {timeAgo(a.appliedAt)}</div>
                  </div>
                  <select defaultValue={a.status} style={{
                    padding: '6px 10px', border: '1px solid var(--color-border)',
                    borderRadius: 8, fontSize: 13, cursor: 'pointer',
                    background: 'var(--color-surface)',
                  }}
                    onChange={e => toast.success(`Status updated to ${e.target.value}`)}>
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .container > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  )
}