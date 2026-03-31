import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Twitter, GitBranch } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-surface)',
      marginTop: 80,
    }}>
      <div className="container" style={{ padding: '48px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'var(--color-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Briefcase size={16} color="#fff" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17 }}>
                Job<span style={{ color: 'var(--color-primary)' }}>Sphere</span>
              </span>
            </Link>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 14, lineHeight: 1.7, maxWidth: 260 }}>
              Connecting great talent with great companies. Find your next opportunity today.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {[Twitter, GitBranch].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36, height: 36, borderRadius: 8,
                  border: '1px solid var(--color-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--color-text-muted)', transition: 'all var(--transition)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--color-primary)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-muted)' }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="For Job Seekers">
            <FooterLink href="/">Browse Jobs</FooterLink>
            <FooterLink href="/register">Create Account</FooterLink>
            <FooterLink href="/dashboard">My Applications</FooterLink>
          </FooterCol>

          <FooterCol title="For Employers">
            <FooterLink href="/register">Post a Job</FooterLink>
            <FooterLink href="/employer/dashboard">Dashboard</FooterLink>
          </FooterCol>

          <FooterCol title="Company">
            <FooterLink href="#">About Us</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
            <FooterLink href="#">Privacy Policy</FooterLink>
            <FooterLink href="#">Terms of Service</FooterLink>
          </FooterCol>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          paddingTop: 24, borderTop: '1px solid var(--color-border)',
          color: 'var(--color-text-muted)', fontSize: 13,
        }}>
          <span>© {new Date().getFullYear()} JobSphere. All rights reserved.</span>
          <span>Made with ♥ in India</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}

function FooterCol({ title, children }) {
  return (
    <div>
      <h4 style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 16, color: 'var(--color-text)' }}>
        {title}
      </h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {children}
      </div>
    </div>
  )
}

function FooterLink({ href, children }) {
  return (
    <a href={href} style={{ fontSize: 14, color: 'var(--color-text-muted)', transition: 'color var(--transition)' }}
      onMouseEnter={e => e.currentTarget.style.color = 'var(--color-primary)'}
      onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
    >
      {children}
    </a>
  )
}