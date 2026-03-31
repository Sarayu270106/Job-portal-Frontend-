import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Users, Briefcase, FileText, TrendingUp, Trash2, CheckCircle, XCircle, Search } from 'lucide-react'
import { timeAgo } from '../utils/helpers'
import toast from 'react-hot-toast'

const MOCK_USERS = [
  { _id: '1', name: 'Rahul Sharma', email: 'rahul@test.com', role: 'jobseeker', createdAt: new Date(Date.now() - 86400000 * 10).toISOString(), active: true },
  { _id: '2', name: 'TechCorp HR', email: 'employer@techcorp.com', role: 'employer', createdAt: new Date(Date.now() - 86400000 * 20).toISOString(), active: true },
  { _id: '3', name: 'Priya Singh', email: 'priya@test.com', role: 'jobseeker', createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), active: false },
  { _id: '4', name: 'StartupXYZ HR', email: 'hr@startup.com', role: 'employer', createdAt: new Date(Date.now() - 86400000 * 15).toISOString(), active: true },
]

const MOCK_JOBS = [
  { _id: '1', title: 'Senior React Developer', company: 'TechCorp India', location: 'Hyderabad', type: 'Full-time', status: 'active', applicants: 14, createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
  { _id: '2', title: 'UI/UX Designer', company: 'DesignStudio', location: 'Remote', type: 'Remote', status: 'active', applicants: 8, createdAt: new Date(Date.now() - 86400000 * 10).toISOString() },
  { _id: '3', title: 'DevOps Engineer', company: 'CloudSystems', location: 'Bangalore', type: 'Full-time', status: 'pending', applicants: 0, createdAt: new Date(Date.now() - 86400000 * 1).toISOString() },
]

const STATS = [
  { label: 'Total Users', value: '85,240', icon: Users, color: 'var(--color-primary)', bg: 'var(--color-primary-light)', delta: '+12%' },
  { label: 'Active Jobs', value: '12,043', icon: Briefcase, color: '#065f46', bg: '#d1fae5', delta: '+8%' },
  { label: 'Applications', value: '240,000', icon: FileText, color: '#92400e', bg: '#fef3c7', delta: '+24%' },
  { label: 'Revenue', value: '₹8.4L', icon: TrendingUp, color: '#6b21a8', bg: '#f3e8ff', delta: '+5%' },
]

export default function AdminDashboard() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [userSearch, setUserSearch] = useState('')

  useEffect(() => {
    setTimeout(() => { setUsers(MOCK_USERS); setJobs(MOCK_JOBS); setLoading(false) }, 600)
  }, [])

  const handleDeleteUser = (id) => {
    setUsers(u => u.filter(x => x._id !== id))
    toast.success('User removed')
  }

  const handleJobStatus = (id, status) => {
    setJobs(j => j.map(x => x._id === id ? { ...x, status } : x))
    toast.success(`Job ${status}`)
  }

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  )

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800 }}>Admin Dashboard</h1>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 4 }}>Manage users, jobs, and platform health</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {STATS.map(({ label, value, icon: Icon, color, bg, delta }) => (
          <div key={label} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={18} color={color} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#059669', background: '#d1fae5', padding: '2px 8px', borderRadius: 100 }}>{delta}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800 }}>{value}</div>
            <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--color-border)', marginBottom: 24 }}>
        {[['overview', 'Overview'], ['users', 'Users'], ['jobs', 'Jobs']].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)} style={{
            padding: '10px 20px', fontWeight: 600, fontSize: 14,
            color: activeTab === key ? 'var(--color-primary)' : 'var(--color-text-muted)',
            background: 'none', border: 'none',
            borderBottom: `2px solid ${activeTab === key ? 'var(--color-primary)' : 'transparent'}`,
            cursor: 'pointer', marginBottom: -1, transition: 'all var(--transition)',
          }}>{label}</button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 16 }}>Recent Users</h3>
            {MOCK_USERS.slice(0, 3).map(u => (
              <div key={u._id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                  {u.name.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{u.role}</div>
                </div>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{timeAgo(u.createdAt)}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 16 }}>Pending Job Reviews</h3>
            {MOCK_JOBS.filter(j => j.status === 'pending').map(job => (
              <div key={job._id} style={{ padding: '12px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{job.title}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 10 }}>{job.company} · {job.location}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => handleJobStatus(job._id, 'active')} style={{
                    display: 'flex', alignItems: 'center', gap: 4, padding: '5px 12px',
                    background: '#d1fae5', color: '#065f46', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  }}>
                    <CheckCircle size={12} /> Approve
                  </button>
                  <button onClick={() => handleJobStatus(job._id, 'rejected')} style={{
                    display: 'flex', alignItems: 'center', gap: 4, padding: '5px 12px',
                    background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  }}>
                    <XCircle size={12} /> Reject
                  </button>
                </div>
              </div>
            ))}
            {MOCK_JOBS.filter(j => j.status === 'pending').length === 0 && (
              <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>No pending jobs to review</p>
            )}
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17 }}>All Users ({users.length})</h3>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input className="form-control" placeholder="Search users…"
                value={userSearch} onChange={e => setUserSearch(e.target.value)}
                style={{ paddingLeft: 36, width: 240 }} />
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  {['Name', 'Email', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(u => (
                  <tr key={u._id} style={{ borderBottom: '1px solid var(--color-border)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '12px 12px' }}>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>
                          {u.name.charAt(0)}
                        </div>
                        <span style={{ fontWeight: 500 }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>{u.email}</td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge ${u.role === 'employer' ? 'badge-amber' : 'badge-blue'}`} style={{ textTransform: 'capitalize' }}>{u.role}</span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '3px 10px', borderRadius: 100, fontSize: 12, fontWeight: 600,
                        background: u.active ? '#d1fae5' : '#f3f4f6',
                        color: u.active ? '#065f46' : '#6b7280',
                      }}>{u.active ? 'Active' : 'Inactive'}</span>
                    </td>
                    <td style={{ padding: '12px', color: 'var(--color-text-muted)', fontSize: 13 }}>{timeAgo(u.createdAt)}</td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => handleDeleteUser(u._id)} style={{
                        padding: '5px 8px', border: '1px solid #fee2e2',
                        borderRadius: 8, color: 'var(--color-danger)', background: '#fff8f8', cursor: 'pointer',
                      }}>
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Jobs Tab */}
      {activeTab === 'jobs' && (
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, marginBottom: 20 }}>All Jobs ({jobs.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {jobs.map(job => (
              <div key={job._id} style={{
                display: 'flex', gap: 14, alignItems: 'center',
                padding: '14px', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)', flexWrap: 'wrap',
              }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{job.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{job.company} · {job.location} · {job.applicants} applicants</div>
                </div>
                <span className="badge badge-blue">{job.type}</span>
                <span style={{
                  padding: '4px 12px', borderRadius: 100, fontSize: 12, fontWeight: 600,
                  background: job.status === 'active' ? '#d1fae5' : job.status === 'pending' ? '#fef3c7' : '#fee2e2',
                  color: job.status === 'active' ? '#065f46' : job.status === 'pending' ? '#92400e' : '#991b1b',
                  textTransform: 'capitalize',
                }}>{job.status}</span>
                {job.status === 'pending' && (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => handleJobStatus(job._id, 'active')} style={{ padding: '5px 10px', background: '#d1fae5', color: '#065f46', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle size={12} /> Approve
                    </button>
                    <button onClick={() => handleJobStatus(job._id, 'rejected')} style={{ padding: '5px 10px', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <XCircle size={12} /> Reject
                    </button>
                  </div>
                )}
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{timeAgo(job.createdAt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .container > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .container > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}