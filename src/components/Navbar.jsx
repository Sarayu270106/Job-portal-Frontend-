import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getInitials } from '../utils/helpers'
import { Briefcase, Menu, X, ChevronDown, LogOut, LayoutDashboard, PlusCircle } from 'lucide-react'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getDashboardPath = () => {
    if (user?.role === 'employer') return '/employer/dashboard'
    if (user?.role === 'admin') return '/admin'
    return '/dashboard'
  }

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: scrolled ? 'rgba(248,247,244,0.95)' : 'var(--color-bg)',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: `1px solid ${scrolled ? 'var(--color-border)' : 'transparent'}`,
      transition: 'all 0.3s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'var(--color-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Briefcase size={18} color="#fff" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
            Job<span style={{ color: 'var(--color-primary)' }}>Sphere</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1, marginLeft: 8 }}
          className="desktop-nav">
          <NavLink to="/">Browse Jobs</NavLink>
          {isAuthenticated && user?.role === 'employer' && (
            <NavLink to="/post-job">Post a Job</NavLink>
          )}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn btn-outline" style={{ padding: '8px 16px' }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>Get Started</Link>
            </>
          ) : (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setDropdownOpen(o => !o)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--color-surface)', border: '1.5px solid var(--color-border)',
                  borderRadius: 100, padding: '6px 14px 6px 8px',
                  cursor: 'pointer', transition: 'all var(--transition)',
                }}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: '50%',
                  background: 'var(--color-primary)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: '#fff',
                }}>
                  {getInitials(user.name)}
                </div>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{user.name?.split(' ')[0]}</span>
                <ChevronDown size={14} color="var(--color-text-muted)" />
              </button>

              {dropdownOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                  background: 'var(--color-surface)', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)',
                  minWidth: 200, padding: '8px 0', zIndex: 200,
                }}>
                  <DropdownItem to={getDashboardPath()} icon={<LayoutDashboard size={15} />}>
                    Dashboard
                  </DropdownItem>
                  {user?.role === 'employer' && (
                    <DropdownItem to="/post-job" icon={<PlusCircle size={15} />}>
                      Post a Job
                    </DropdownItem>
                  )}
                  <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '6px 0' }} />
                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%', textAlign: 'left', padding: '9px 16px',
                      display: 'flex', alignItems: 'center', gap: 10,
                      fontSize: 14, color: 'var(--color-danger)',
                      background: 'none', border: 'none', cursor: 'pointer',
                    }}
                  >
                    <LogOut size={15} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="mobile-menu-btn"
            style={{ display: 'none', padding: 6 }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          borderTop: '1px solid var(--color-border)',
          padding: '16px 24px 24px',
          background: 'var(--color-bg)',
        }}>
          <Link to="/" style={{ display: 'block', padding: '10px 0', fontWeight: 500 }}>Browse Jobs</Link>
          {isAuthenticated && (
            <>
              <Link to={getDashboardPath()} style={{ display: 'block', padding: '10px 0', fontWeight: 500 }}>Dashboard</Link>
              {user?.role === 'employer' && (
                <Link to="/post-job" style={{ display: 'block', padding: '10px 0', fontWeight: 500 }}>Post a Job</Link>
              )}
              <button onClick={handleLogout} style={{ color: 'var(--color-danger)', padding: '10px 0', fontWeight: 500 }}>
                Logout
              </button>
            </>
          )}
          {!isAuthenticated && (
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}

function NavLink({ to, children }) {
  const location = useLocation()
  const active = location.pathname === to
  return (
    <Link to={to} style={{
      padding: '6px 12px', borderRadius: 'var(--radius-sm)',
      fontSize: 14, fontWeight: active ? 600 : 400,
      color: active ? 'var(--color-primary)' : 'var(--color-text)',
      background: active ? 'var(--color-primary-light)' : 'transparent',
      transition: 'all var(--transition)',
    }}>
      {children}
    </Link>
  )
}

function DropdownItem({ to, icon, children }) {
  return (
    <Link to={to} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '9px 16px', fontSize: 14, color: 'var(--color-text)',
      transition: 'background var(--transition)',
    }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      {icon}
      {children}
    </Link>
  )
}