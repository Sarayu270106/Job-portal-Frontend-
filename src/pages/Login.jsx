import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { Briefcase, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return toast.error('Please fill all fields')
    setLoading(true)
    try {
      // Replace this mock with: const data = await authService.login(form.email, form.password)
      await new Promise(r => setTimeout(r, 800))
      const mockUser = {
        _id: '1', name: 'Demo User', email: form.email,
        role: form.email.includes('employer') ? 'employer'
          : form.email.includes('admin') ? 'admin' : 'jobseeker',
      }
      login(mockUser, 'mock-token-123')
      toast.success(`Welcome back, ${mockUser.name}!`)
      if (mockUser.role === 'employer') navigate('/employer/dashboard')
      else if (mockUser.role === 'admin') navigate('/admin')
      else navigate('/dashboard')
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(135deg, #eff6ff 0%, #f8f7f4 100%)',
    }}>
      {/* Left panel */}
      <div style={{
        flex: 1, display: 'none', flexDirection: 'column', justifyContent: 'center',
        padding: '60px', background: 'var(--color-primary)',
        color: '#fff', position: 'relative', overflow: 'hidden',
      }} className="auth-left">
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.07,
          backgroundImage: 'radial-gradient(circle at 30% 40%, white 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
            Your next opportunity awaits.
          </div>
          <p style={{ opacity: 0.8, fontSize: 16, lineHeight: 1.7 }}>
            Access thousands of job listings from top companies across India. Your dream job is just a login away.
          </p>
          <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {['12,000+ active jobs', '85,000+ job seekers', '3,200+ hiring companies'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</div>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 40 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Briefcase size={18} color="#fff" />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
              Job<span style={{ color: 'var(--color-primary)' }}>Sphere</span>
            </span>
          </Link>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, marginBottom: 6 }}>Welcome back</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 32 }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>Sign up free</Link>
          </p>

          {/* Demo hint */}
          <div style={{
            background: 'var(--color-primary-light)', border: '1px solid #bfdbfe',
            borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 24, fontSize: 13,
            color: 'var(--color-primary)',
          }}>
            💡 Demo: use <strong>employer@test.com</strong> for employer, <strong>admin@test.com</strong> for admin, any other email for job seeker.
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                className="form-control"
                type="email" name="email"
                placeholder="you@example.com"
                value={form.email} onChange={handleChange}
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="form-control"
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  placeholder="••••••••"
                  value={form.password} onChange={handleChange}
                  style={{ paddingRight: 44 }}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPass(s => !s)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)', padding: 2,
                }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div style={{ textAlign: 'right', marginTop: -10, marginBottom: 24 }}>
              <a href="#" style={{ fontSize: 13, color: 'var(--color-primary)' }}>Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 15, fontWeight: 600, opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) { .auth-left { display: flex !important; } }
      `}</style>
    </div>
  )
}