import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { MapPin, Clock, Briefcase, DollarSign, Users, ArrowLeft, Share2, Bookmark, CheckCircle } from 'lucide-react'
import { timeAgo, formatSalary } from '../utils/helpers'

const MOCK_JOB = {
  _id: '1', title: 'Senior React Developer', company: 'TechCorp India',
  location: 'Hyderabad', type: 'Full-time', category: 'Engineering',
  experienceLevel: 'Senior', openings: 3,
  description: `We are looking for a passionate and experienced Senior React Developer to join our growing engineering team.

You will be responsible for building and maintaining high-performance web applications used by millions of users. You'll collaborate closely with designers, backend engineers, and product managers to ship world-class features.

**What you'll do:**
- Architect and develop complex React applications
- Mentor junior developers and conduct code reviews
- Work with RESTful APIs and GraphQL
- Champion best practices in testing, performance, and accessibility
- Contribute to our component library and design system

**What we're looking for:**
- 4+ years of professional React experience
- Strong understanding of JavaScript (ES6+), TypeScript
- Experience with state management (Redux, Zustand, or Context API)
- Familiarity with testing frameworks (Jest, React Testing Library)
- Excellent problem-solving skills and attention to detail`,
  requirements: ['4+ years React experience', 'TypeScript proficiency', 'Redux/Zustand', 'REST/GraphQL APIs', 'Testing (Jest)', 'Git workflow'],
  benefits: ['Health Insurance', 'Flexible WFH', 'Learning Budget', 'Annual Bonus', '25 days PTO', 'Gym Membership'],
  salary: { min: 1500000, max: 2500000 },
  createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  deadline: new Date(Date.now() + 86400000 * 20).toISOString(),
}

export default function JobDetails() {
  const { id } = useParams()
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    setTimeout(() => { setJob(MOCK_JOB); setLoading(false) }, 500)
  }, [id])

  const handleApply = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) { toast.error('Please login to apply'); return navigate('/login') }
    setApplying(true)
    try {
      await new Promise(r => setTimeout(r, 900))
      setApplied(true)
      setShowForm(false)
      toast.success('Application submitted! 🎉')
    } catch {
      toast.error('Failed to apply. Please try again.')
    } finally {
      setApplying(false)
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
      <div style={{ color: 'var(--color-text-muted)' }}>Loading job details…</div>
    </div>
  )

  if (!job) return (
    <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <h2>Job not found</h2>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 20 }}>Back to Jobs</Link>
    </div>
  )

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <button onClick={() => navigate(-1)} style={{
        display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-text-muted)',
        marginBottom: 28, fontSize: 14, background: 'none', border: 'none', cursor: 'pointer',
      }}>
        <ArrowLeft size={16} /> Back to results
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28, alignItems: 'start' }}>
        {/* Main content */}
        <div>
          {/* Header card */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 20 }}>
              <div style={{
                width: 60, height: 60, borderRadius: 14, background: 'var(--color-primary-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800,
                color: 'var(--color-primary)', flexShrink: 0,
              }}>
                {job.company?.charAt(0)}
              </div>
              <div style={{ flex: 1 }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, lineHeight: 1.2 }}>{job.title}</h1>
                <p style={{ color: 'var(--color-text-muted)', marginTop: 4, fontSize: 15 }}>{job.company}</p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ padding: 10, border: '1.5px solid var(--color-border)', borderRadius: 10, color: 'var(--color-text-muted)', transition: 'all var(--transition)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--color-primary)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-muted)' }}
                >
                  <Bookmark size={16} />
                </button>
                <button style={{ padding: 10, border: '1.5px solid var(--color-border)', borderRadius: 10, color: 'var(--color-text-muted)', transition: 'all var(--transition)' }}
                  onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success('Link copied!') }}
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, color: 'var(--color-text-muted)', fontSize: 14 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={15} /> {job.location}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Briefcase size={15} /> {job.type}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Users size={15} /> {job.openings} openings</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Clock size={15} /> Posted {timeAgo(job.createdAt)}</span>
              {job.salary && (
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-success)', fontWeight: 600 }}>
                  <DollarSign size={15} /> {formatSalary(job.salary.min, job.salary.max)}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              <span className="badge badge-blue">{job.type}</span>
              <span className="badge badge-amber">{job.experienceLevel}</span>
              <span className="badge" style={{ background: 'var(--color-surface-2)', color: 'var(--color-text-muted)' }}>{job.category}</span>
            </div>
          </div>

          {/* Description */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Job Description</h2>
            <div style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: 15, whiteSpace: 'pre-line' }}>
              {job.description}
            </div>
          </div>

          {/* Requirements */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Requirements</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {job.requirements?.map(r => (
                <span key={r} style={{
                  padding: '6px 14px', border: '1.5px solid var(--color-border)',
                  borderRadius: 100, fontSize: 13, fontWeight: 500,
                  background: 'var(--color-surface-2)',
                }}>{r}</span>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="card">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Benefits & Perks</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
              {job.benefits?.map(b => (
                <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
                  <CheckCircle size={15} color="var(--color-success)" />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ position: 'sticky', top: 80 }}>
          <div className="card" style={{ marginBottom: 16 }}>
            {applied ? (
              <div style={{ textAlign: 'center', padding: '10px 0' }}>
                <CheckCircle size={40} color="var(--color-success)" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Application Sent!</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>The employer will review your profile and reach out if you're a match.</p>
              </div>
            ) : showForm ? (
              <form onSubmit={handleApply}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Apply for this role</h3>
                <div className="form-group">
                  <label>Cover Letter (optional)</label>
                  <textarea className="form-control" rows={5}
                    placeholder="Tell the employer why you're a great fit…"
                    value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
                    style={{ resize: 'vertical' }}
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={applying}
                  style={{ width: '100%', justifyContent: 'center', padding: '12px', marginBottom: 8 }}>
                  {applying ? 'Submitting…' : 'Submit Application'}
                </button>
                <button type="button" onClick={() => setShowForm(false)}
                  style={{ width: '100%', textAlign: 'center', fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, marginBottom: 6 }}>Interested in this role?</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: 18, lineHeight: 1.6 }}>
                  Apply now and get noticed by {job.company}.
                </p>
                {user?.role !== 'employer' && (
                  <button className="btn btn-primary"
                    onClick={() => isAuthenticated ? setShowForm(true) : navigate('/login')}
                    style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 15, fontWeight: 600 }}>
                    Apply Now
                  </button>
                )}
                {!isAuthenticated && (
                  <p style={{ fontSize: 12, color: 'var(--color-text-muted)', textAlign: 'center', marginTop: 10 }}>
                    <Link to="/login" style={{ color: 'var(--color-primary)' }}>Login</Link> or <Link to="/register" style={{ color: 'var(--color-primary)' }}>register</Link> to apply
                  </p>
                )}
              </>
            )}
          </div>

          {/* Summary card */}
          <div className="card" style={{ fontSize: 14 }}>
            <h4 style={{ fontWeight: 600, marginBottom: 14 }}>Job Summary</h4>
            {[
              ['Category', job.category],
              ['Experience', job.experienceLevel],
              ['Job Type', job.type],
              ['Location', job.location],
              ['Openings', job.openings],
              ['Deadline', new Date(job.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>{k}</span>
                <span style={{ fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns: 1fr 340px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}