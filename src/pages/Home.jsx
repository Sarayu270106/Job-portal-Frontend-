import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import JobList from '../components/JobList'
import { TrendingUp, Users, Briefcase, CheckCircle, ArrowRight } from 'lucide-react'

// Mock data - replace with real API calls when backend is ready
const MOCK_JOBS = [
  {
    _id: '1', title: 'Senior React Developer', company: 'TechCorp India',
    location: 'Hyderabad', type: 'Full-time', category: 'Engineering',
    experienceLevel: 'Senior', description: 'We are looking for a skilled React developer to join our growing team. You will work on cutting-edge products used by millions.',
    salary: { min: 1500000, max: 2500000 }, createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    _id: '2', title: 'UI/UX Designer', company: 'DesignStudio',
    location: 'Bangalore', type: 'Full-time', category: 'Design',
    experienceLevel: 'Mid Level', description: 'Join our design team to craft beautiful, user-centered experiences. Proficiency in Figma and a strong portfolio required.',
    salary: { min: 800000, max: 1400000 }, createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    _id: '3', title: 'Product Manager', company: 'StartupXYZ',
    location: 'Remote', type: 'Remote', category: 'Product',
    experienceLevel: 'Senior', description: 'Drive product strategy and roadmap for our B2B SaaS platform. Work closely with engineering, design, and sales teams.',
    salary: { min: 1800000, max: 3000000 }, createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    _id: '4', title: 'Data Scientist', company: 'Analytics Co',
    location: 'Pune', type: 'Full-time', category: 'Data',
    experienceLevel: 'Mid Level', description: 'Analyze large datasets and build ML models to drive business decisions. Python, SQL, and ML frameworks required.',
    salary: { min: 1200000, max: 2000000 }, createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    _id: '5', title: 'DevOps Engineer', company: 'CloudSystems',
    location: 'Chennai', type: 'Full-time', category: 'Engineering',
    experienceLevel: 'Senior', description: 'Manage and scale cloud infrastructure on AWS. Experience with Kubernetes, Terraform, and CI/CD pipelines essential.',
    salary: { min: 1400000, max: 2200000 }, createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    _id: '6', title: 'Marketing Manager', company: 'GrowthHQ',
    location: 'Mumbai', type: 'Full-time', category: 'Marketing',
    experienceLevel: 'Mid Level', description: 'Lead digital marketing campaigns across SEO, SEM, and social media. Data-driven mindset and 4+ years experience preferred.',
    salary: { min: 900000, max: 1500000 }, createdAt: new Date(Date.now() - 3600000 * 10).toISOString(),
  },
]

const STATS = [
  { icon: Briefcase, value: '12,000+', label: 'Active Jobs' },
  { icon: Users, value: '85,000+', label: 'Job Seekers' },
  { icon: TrendingUp, value: '3,200+', label: 'Companies' },
  { icon: CheckCircle, value: '98%', label: 'Success Rate' },
]

const CATEGORIES = [
  { name: 'Engineering', icon: '💻', count: 3420 },
  { name: 'Design', icon: '🎨', count: 1200 },
  { name: 'Marketing', icon: '📣', count: 890 },
  { name: 'Finance', icon: '💰', count: 670 },
  { name: 'Data', icon: '📊', count: 1100 },
  { name: 'Product', icon: '🚀', count: 540 },
  { name: 'HR', icon: '🤝', count: 430 },
  { name: 'Sales', icon: '📈', count: 760 },
]

export default function Home() {
  const [jobs, setJobs] = useState(MOCK_JOBS)
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({ query: '', location: '' })

  const handleSearch = ({ query, location }) => {
    setLoading(true)
    setFilters({ query, location })
    setTimeout(() => {
      const filtered = MOCK_JOBS.filter(j => {
        const q = query.toLowerCase()
        const matchQuery = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.category.toLowerCase().includes(q)
        const matchLoc = !location || j.location.toLowerCase().includes(location.toLowerCase())
        return matchQuery && matchLoc
      })
      setJobs(filtered)
      setLoading(false)
    }, 600)
  }

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #eff6ff 0%, #f8f7f4 50%, #fef3c7 100%)',
        padding: '80px 0 60px',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="badge badge-blue" style={{ marginBottom: 20, display: 'inline-flex' }}>
            🚀 Over 12,000 jobs available now
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(36px, 6vw, 64px)', lineHeight: 1.05,
            marginBottom: 20, letterSpacing: '-0.02em',
          }}>
            Find Your Dream Job<br />
            <span style={{ color: 'var(--color-primary)' }}>Faster Than Ever</span>
          </h1>
          <p style={{ fontSize: 18, color: 'var(--color-text-muted)', marginBottom: 36, maxWidth: 520, margin: '0 auto 36px' }}>
            Connect with top companies across India. Browse thousands of opportunities in tech, design, finance, and more.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
            <SearchBar onSearch={handleSearch} />
          </div>
          <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
            Popular: <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>React</span> · <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>Product Manager</span> · <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>Data Science</span> · <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>Remote</span>
          </p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
        <div className="container" style={{ padding: '32px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
                  <Icon size={22} color="var(--color-primary)" />
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800 }}>{value}</div>
                <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '60px 0 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800 }}>Browse by Category</h2>
              <p style={{ color: 'var(--color-text-muted)', marginTop: 4 }}>Explore roles across every field</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 14, marginBottom: 60 }}>
            {CATEGORIES.map(cat => (
              <button key={cat.name} style={{
                background: 'var(--color-surface)', border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-md)', padding: '18px 14px',
                textAlign: 'center', cursor: 'pointer', transition: 'all var(--transition)',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.background = 'var(--color-primary-light)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.background = 'var(--color-surface)' }}
              >
                <div style={{ fontSize: 26, marginBottom: 8 }}>{cat.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{cat.name}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>{cat.count.toLocaleString()} jobs</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800 }}>
                {filters.query ? `Results for "${filters.query}"` : 'Latest Opportunities'}
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginTop: 4 }}>{jobs.length} jobs found</p>
            </div>
            <Link to="/" className="btn btn-outline" style={{ fontSize: 13 }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <JobList jobs={jobs} loading={loading} />
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{
        background: 'var(--color-primary)', color: '#fff',
        padding: '60px 0', textAlign: 'center',
      }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 12 }}>
            Ready to Hire Top Talent?
          </h2>
          <p style={{ opacity: 0.85, fontSize: 16, marginBottom: 28 }}>
            Post your job today and reach thousands of qualified candidates
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Link to="/register" style={{
              background: '#fff', color: 'var(--color-primary)',
              padding: '12px 28px', borderRadius: 'var(--radius-md)',
              fontWeight: 700, fontSize: 15,
            }}>
              Post a Job — It's Free
            </Link>
            <Link to="/register" style={{
              border: '1.5px solid rgba(255,255,255,0.4)', color: '#fff',
              padding: '12px 24px', borderRadius: 'var(--radius-md)',
              fontWeight: 500, fontSize: 15,
            }}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          section > .container > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  )
}