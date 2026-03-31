import React from 'react'
import JobCard from './JobCard'
import { Briefcase } from 'lucide-react'

export default function JobList({ jobs = [], loading = false }) {
  if (loading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (!jobs.length) {
    return (
      <div style={{
        textAlign: 'center', padding: '80px 24px',
        color: 'var(--color-text-muted)',
      }}>
        <Briefcase size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-text)' }}>
          No jobs found
        </h3>
        <p style={{ marginTop: 8, fontSize: 15 }}>Try adjusting your search filters</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
      {jobs.map(job => (
        <JobCard key={job._id} job={job} />
      ))}
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--color-surface-2)', animation: 'pulse 1.5s infinite' }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ height: 16, borderRadius: 4, background: 'var(--color-surface-2)', width: '70%', animation: 'pulse 1.5s infinite' }} />
          <div style={{ height: 13, borderRadius: 4, background: 'var(--color-surface-2)', width: '40%', animation: 'pulse 1.5s infinite' }} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[80, 70, 90].map((w, i) => (
          <div key={i} style={{ height: 22, width: w, borderRadius: 100, background: 'var(--color-surface-2)', animation: 'pulse 1.5s infinite' }} />
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ height: 13, borderRadius: 4, background: 'var(--color-surface-2)', animation: 'pulse 1.5s infinite' }} />
        <div style={{ height: 13, borderRadius: 4, background: 'var(--color-surface-2)', width: '80%', animation: 'pulse 1.5s infinite' }} />
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}