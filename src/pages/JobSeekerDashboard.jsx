import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getInitials, timeAgo } from '../utils/helpers'
import { Briefcase, Clock, CheckCircle, XCircle, Search, Bell, User } from 'lucide-react'

const MOCK_APPLICATIONS = [
  { _id: '1', jobTitle: 'Senior React Developer', company: 'TechCorp India', location: 'Hyderabad', status: 'pending', appliedAt: new Date(Date.now() - 86400000 * 2).toISOString(), jobId: '1' },
  { _id: '2', jobTitle: 'Frontend Engineer', company: 'StartupXYZ', location: 'Remote', status: 'reviewed', appliedAt: new Date(Date.now() - 86400000 * 5).toISOString(), jobId: '2' },
  { _id: '3', jobTitle: 'UI Developer', company: 'DesignStudio', location: 'Bangalore', status: 'accepted', appliedAt: new Date(Date.now() - 86400000 * 10).toISOString(), jobId: '3' },
  { _id: '4', jobTitle: 'React Native Dev', company: 'MobileFirst', location: 'Pune', status: 'rejected', appliedAt: new Date(Date.now() - 86400000 * 14).toISOString(), jobId: '4' },
]

const STATUS_CONFIG = {
  pending:  { label: 'Pending',  color: '#92400e', bg: '#fef3c7', icon: Clock },
  reviewed: { label: 'Reviewed', color: '#1e40af', bg: '#dbeafe', icon: Search },
  accepted: { label: 'Accepted', color: '#065f46', bg: '#d1fae5', icon: CheckCircle },
  rejected: { label: 'Rejected', color: '#991b1b', bg: '#fee2e2', icon: XCircle },
}

export default function JobSeekerDashboard() {
  const { user } = useAuth()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    setTimeout(() => { setApplications(MOCK_APPLICATIONS); setLoading(false) }, 600)
  }, [])

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    accepted: applications.filter(a => a.status === 'accepted').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
  }

  const filtered = activeTab === 'all' ? applications : applications.filter(a => a.status === activeTab)

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%', background: 'var(--color-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18,
          }}>
            {getInitials(user?.name)}
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800 }}>
              Welcome, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>{user?.email}</p>
          </div>
        </div>
        <Link to="/" className="btn btn-primary">
          <Search size={16} /> Browse Jobs
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Total Applied', value: stats.total, icon: Briefcase, color: 'var(--color-primary)', bg: 'var(--color-primary-light)' },
          { label: 'Pending', value: stats.pending, icon: Clock, color: '#92400e', bg: '#fef3c7' },
          { label: 'Accepted', value: stats.accepted, icon: CheckCircle, color: '#065f46', bg: '#d1fae5' },
          { label: 'Rejected', value: stats.rejected, icon: XCircle, color: '#991b1b', bg: '#fee2e2' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={20} color={color} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800 }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Applications */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>My Applications</h2>
          <div style={{ display: 'flex', gap: 6 }}>
            {['all', 'pending', 'reviewed', 'accepted', 'rejected'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '6px 14px', borderRadius: 100, fontSize: 13, fontWeight: 500,
                background: activeTab === tab ? 'var(--color-primary)' : 'var(--color-surface-2)',
                color: activeTab === tab ? '#fff' : 'var(--color-text-muted)',
                border: 'none', cursor: 'pointer', textTransform: 'capitalize',
                transition: 'all var(--transition)',
              }}>
                {tab === 'all' ? `All (${stats.total})` : tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-text-muted)' }}>Loading…</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
            <Briefcase size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <p style={{ fontWeight: 500 }}>No applications yet</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Browse Jobs</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(app => {
              const { label, color, bg, icon: StatusIcon } = STATUS_CONFIG[app.status] || STATUS_CONFIG.pending
              return (
                <div key={app._id} style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '16px', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)', flexWrap: 'wrap',
                  transition: 'background var(--transition)',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: 42, height: 42, borderRadius: 10, background: 'var(--color-primary-light)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16,
                    color: 'var(--color-primary)', flexShrink: 0,
                  }}>
                    {app.company?.charAt(0)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link to={`/jobs/${app.jobId}`} style={{ fontWeight: 600, fontSize: 15, display: 'block', marginBottom: 2 }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--color-primary)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text)'}
                    >
                      {app.jobTitle}
                    </Link>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>{app.company} · {app.location}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{timeAgo(app.appliedAt)}</span>
                    <span style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '4px 12px', borderRadius: 100, fontSize: 12, fontWeight: 600,
                      background: bg, color,
                    }}>
                      <StatusIcon size={12} /> {label}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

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