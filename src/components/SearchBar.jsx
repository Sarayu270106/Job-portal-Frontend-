import React, { useState } from 'react'
import { Search, MapPin } from 'lucide-react'

export default function SearchBar({ onSearch, initialQuery = '', initialLocation = '' }) {
  const [query, setQuery] = useState(initialQuery)
  const [location, setLocation] = useState(initialLocation)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch?.({ query, location })
  }

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex', alignItems: 'center',
      background: '#fff', border: '1.5px solid var(--color-border)',
      borderRadius: 'var(--radius-xl)', padding: '6px 6px 6px 20px',
      boxShadow: 'var(--shadow-md)', gap: 0, maxWidth: 680, width: '100%',
    }}>
      <Search size={18} color="var(--color-text-muted)" style={{ flexShrink: 0 }} />
      <input
        type="text"
        placeholder="Job title, company, or keyword"
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{
          flex: 1, border: 'none', outline: 'none', padding: '8px 12px',
          fontSize: 15, background: 'transparent', color: 'var(--color-text)',
        }}
      />
      <div style={{ width: 1, height: 28, background: 'var(--color-border)', flexShrink: 0 }} />
      <MapPin size={16} color="var(--color-text-muted)" style={{ flexShrink: 0, marginLeft: 14 }} />
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={e => setLocation(e.target.value)}
        style={{
          width: 140, border: 'none', outline: 'none', padding: '8px 12px',
          fontSize: 15, background: 'transparent', color: 'var(--color-text)',
        }}
      />
      <button type="submit" className="btn btn-primary" style={{ borderRadius: 100, padding: '10px 22px', flexShrink: 0 }}>
        Search
      </button>
    </form>
  )
}