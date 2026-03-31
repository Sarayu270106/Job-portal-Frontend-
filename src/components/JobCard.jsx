import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Clock, Bookmark, ExternalLink } from 'lucide-react'
import { timeAgo, formatSalary, truncate } from '../utils/helpers'

export default function JobCard({ job }) {
  const {
    _id, title, company, location, type, salary, description,
    createdAt, logo, category, experienceLevel,
  } = job

  return (
    <div className="card" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header */}
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: 'var(--color-surface-2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17,
          color: 'var(--color-primary)', flexShrink: 0,
          overflow: 'hidden',
        }}>
          {logo
            ? <img src={logo} alt={company} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : company?.charAt(0).toUpperCase()
          }
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <Link to={`/jobs/${_id}`}>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16,
              lineHeight: 1.3, marginBottom: 2,
              transition: 'color var(--transition)',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text)'}
            >
              {title}
            </h3>
          </Link>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>{company}</p>
        </div>

        <button style={{
          padding: 8, borderRadius: 8, color: 'var(--color-text-muted)',
          transition: 'all var(--transition)', flexShrink: 0,
        }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-primary)'; e.currentTarget.style.background = 'var(--color-primary-light)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.background = 'transparent' }}
          title="Save job"
        >
          <Bookmark size={16} />
        </button>
      </div>

      {/* Meta */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {type && <span className="badge badge-blue">{type}</span>}
        {category && <span className="badge" style={{ background: 'var(--color-surface-2)', color: 'var(--color-text-muted)' }}>{category}</span>}
        {experienceLevel && <span className="badge badge-amber">{experienceLevel}</span>}
      </div>

      {/* Description */}
      <p style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
        {truncate(description, 110)}
      </p>

      {/* Footer */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 8, marginTop: 'auto',
        paddingTop: 12, borderTop: '1px solid var(--color-border)',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {location && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--color-text-muted)' }}>
              <MapPin size={13} /> {location}
            </span>
          )}
          {salary && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600, color: 'var(--color-success)' }}>
              {formatSalary(salary.min, salary.max)}
            </span>
          )}
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--color-text-muted)' }}>
            <Clock size={13} /> {timeAgo(createdAt)}
          </span>
        </div>

        <Link to={`/jobs/${_id}`} style={{
          display: 'flex', alignItems: 'center', gap: 5, fontSize: 13,
          fontWeight: 600, color: 'var(--color-primary)',
        }}>
          View <ExternalLink size={12} />
        </Link>
      </div>
    </div>
  )
}