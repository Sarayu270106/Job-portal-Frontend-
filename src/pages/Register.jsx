import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { Briefcase, Eye, EyeOff } from 'lucide-react'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'jobseeker' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all fields')
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')
    setLoading(true)
    try {
      // Replace with: const data = await authService.register(form)
      await new Promise(r => setTimeout(r, 800))
      const mockUser = { _id: Date.now().toString(), name: form.name, email: form.email, role: form.role }
      login(mockUser, 'mock-token-reg')
      toast.success('Account created! Welcome to JobSphere 🎉')
      if (form.role === 'employer') navigate('/employer/dashboard')
      else navigate('/dashboard')
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(135deg, #f8f7f4 0%, #eff6ff 100%)',
    }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ width: '100%', maxWidth: 440 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 40 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Briefcase size={18} color="#fff" />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
              Job<span style={{ color: 'var(--color-primary)' }}>Sphere</span>
            </span>
          </Link>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, marginBottom: 6 }}>Create your account</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 32 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>Sign in</Link>
          </p>

          {/* Role selector */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
            {[
              { value: 'jobseeker', label: '🔍 Job Seeker', desc: 'Find opportunities' },
              { value: 'employer', label: '🏢 Employer', desc: 'Hire talent' },
            ].map(opt => (
              <button key={opt.value} type="button"
                onClick={() => setForm(f => ({ ...f, role: opt.value }))}
                style={{
                  padding: '14px', border: `2px solid ${form.role === opt.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-md)', background: form.role === opt.value ? 'var(--color-primary-light)' : 'var(--color-surface)',
                  cursor: 'pointer', textAlign: 'center', transition: 'all var(--transition)',
                }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{opt.label}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 3 }}>{opt.desc}</div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input className="form-control" type="text" name="name"
                placeholder="John Doe" value={form.name} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input className="form-control" type="email" name="email"
                placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <input className="form-control"
                  type={showPass ? 'text' : 'password'} name="password"
                  placeholder="Min. 6 characters" value={form.password} onChange={handleChange}
                  style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPass(s => !s)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)', padding: 2,
                }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 20, lineHeight: 1.6 }}>
              By creating an account, you agree to our{' '}
              <a href="#" style={{ color: 'var(--color-primary)' }}>Terms of Service</a> and{' '}
              <a href="#" style={{ color: 'var(--color-primary)' }}>Privacy Policy</a>.
            </p>

            <button type="submit" className="btn btn-primary" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 15, fontWeight: 600, opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Creating account…' : `Create ${form.role === 'employer' ? 'Employer' : 'Job Seeker'} Account`}
            </button>
          </form>
        </div>
      </div>

      {/* Right decorative panel */}
      <div style={{
        flex: 1, display: 'none', background: 'var(--color-primary)',
        alignItems: 'center', justifyContent: 'center', padding: 60,
        color: '#fff', position: 'relative', overflow: 'hidden',
      }} className="auth-right">
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.06,
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }} />
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: 60, marginBottom: 24 }}>🚀</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 16, lineHeight: 1.1 }}>
            Launch your career with JobSphere
          </h2>
          <p style={{ opacity: 0.8, lineHeight: 1.7 }}>
            Join 85,000+ professionals who found their perfect role through our platform.
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) { .auth-right { display: flex !important; } }
      `}</style>
    </div>
  )
}