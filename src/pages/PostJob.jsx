import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { JOB_TYPES, CATEGORIES, EXPERIENCE_LEVELS } from '../utils/helpers'
import { PlusCircle } from 'lucide-react'

const INITIAL_FORM = {
  title: '', company: '', location: '', type: 'Full-time',
  category: 'Engineering', experienceLevel: 'Mid Level',
  description: '', requirements: '', benefits: '',
  salaryMin: '', salaryMax: '', deadline: '', openings: 1,
}

export default function PostJob() {
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL_FORM)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.company || !form.description) return toast.error('Please fill required fields')
    setLoading(true)
    try {
      // Replace with: await jobService.createJob({ ...form, requirements: form.requirements.split('\n'), benefits: form.benefits.split('\n') })
      await new Promise(r => setTimeout(r, 900))
      toast.success('Job posted successfully! 🎉')
      navigate('/employer/dashboard')
    } catch {
      toast.error('Failed to post job. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: 800 }}>
      <div className="page-header" style={{ paddingTop: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <PlusCircle size={22} color="var(--color-primary)" />
          <h1 className="page-title">Post a Job</h1>
        </div>
        <p className="page-subtitle">Fill in the details below to attract the right candidates</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Section title="Basic Information">
          <TwoCol>
            <FormField label="Job Title *">
              <input className="form-control" name="title" value={form.title}
                onChange={handleChange} placeholder="e.g. Senior React Developer" />
            </FormField>
            <FormField label="Company Name *">
              <input className="form-control" name="company" value={form.company}
                onChange={handleChange} placeholder="e.g. TechCorp India" />
            </FormField>
          </TwoCol>

          <TwoCol>
            <FormField label="Location">
              <input className="form-control" name="location" value={form.location}
                onChange={handleChange} placeholder="e.g. Hyderabad / Remote" />
            </FormField>
            <FormField label="Number of Openings">
              <input className="form-control" type="number" name="openings" value={form.openings}
                onChange={handleChange} min={1} max={100} />
            </FormField>
          </TwoCol>

          <TwoCol>
            <FormField label="Job Type">
              <select className="form-control" name="type" value={form.type} onChange={handleChange}>
                {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </FormField>
            <FormField label="Category">
              <select className="form-control" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </FormField>
          </TwoCol>

          <TwoCol>
            <FormField label="Experience Level">
              <select className="form-control" name="experienceLevel" value={form.experienceLevel} onChange={handleChange}>
                {EXPERIENCE_LEVELS.map(l => <option key={l}>{l}</option>)}
              </select>
            </FormField>
            <FormField label="Application Deadline">
              <input className="form-control" type="date" name="deadline" value={form.deadline}
                onChange={handleChange} min={new Date().toISOString().split('T')[0]} />
            </FormField>
          </TwoCol>
        </Section>

        <Section title="Salary Range (Annual, ₹)">
          <TwoCol>
            <FormField label="Minimum Salary">
              <input className="form-control" type="number" name="salaryMin" value={form.salaryMin}
                onChange={handleChange} placeholder="e.g. 800000" />
            </FormField>
            <FormField label="Maximum Salary">
              <input className="form-control" type="number" name="salaryMax" value={form.salaryMax}
                onChange={handleChange} placeholder="e.g. 1500000" />
            </FormField>
          </TwoCol>
        </Section>

        <Section title="Job Details">
          <FormField label="Job Description *">
            <textarea className="form-control" name="description" value={form.description}
              onChange={handleChange} rows={8} placeholder="Describe the role, responsibilities, and what makes this opportunity exciting…"
              style={{ resize: 'vertical' }} />
          </FormField>

          <FormField label="Requirements (one per line)">
            <textarea className="form-control" name="requirements" value={form.requirements}
              onChange={handleChange} rows={5} placeholder={"5+ years experience\nProficiency in React\nStrong communication skills"}
              style={{ resize: 'vertical' }} />
          </FormField>

          <FormField label="Benefits & Perks (one per line)">
            <textarea className="form-control" name="benefits" value={form.benefits}
              onChange={handleChange} rows={4} placeholder={"Health insurance\nFlexible WFH\nLearning budget"}
              style={{ resize: 'vertical' }} />
          </FormField>
        </Section>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', paddingTop: 8 }}>
          <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}
            style={{ padding: '11px 28px', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Posting…' : 'Post Job'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div style={{
      background: 'var(--color-surface)', border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)', padding: 28, marginBottom: 20,
    }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, marginBottom: 20, paddingBottom: 14, borderBottom: '1px solid var(--color-border)' }}>
        {title}
      </h2>
      {children}
    </div>
  )
}

function TwoCol({ children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      {children}
    </div>
  )
}

function FormField({ label, children }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      {children}
    </div>
  )
}