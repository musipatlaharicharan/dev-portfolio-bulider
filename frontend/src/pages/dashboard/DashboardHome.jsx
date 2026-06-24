import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../api/axios'

const QUICK_LINKS = [
  { to: '/dashboard/profile', icon: '👤', label: 'Edit Profile', desc: 'Update your info' },
  { to: '/dashboard/skills', icon: '⚡', label: 'Add Skills', desc: 'Showcase expertise' },
  { to: '/dashboard/projects', icon: '🚀', label: 'Add Projects', desc: 'Highlight your work' },
  { to: '/dashboard/templates', icon: '🎨', label: 'Choose Template', desc: 'Pick your design' },
  { to: '/dashboard/preview', icon: '👁️', label: 'Preview', desc: 'See your portfolio' },
]

export default function DashboardHome() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const [p, pf] = await Promise.all([api.get('/profile'), api.get('/portfolio')])
        setProfile(p.data.profile)
        setPortfolio(pf.data.portfolio)
      } catch {}
      setLoading(false)
    }
    fetch()
  }, [])

  const completion = profile ? (() => {
    let score = 0
    if (profile.name) score += 15
    if (profile.bio) score += 15
    if (profile.photo) score += 10
    if (profile.contact?.phone) score += 5
    if (profile.social?.github) score += 5
    if (profile.skills?.length > 0) score += 15
    if (profile.experience?.length > 0) score += 15
    if (profile.projects?.length > 0) score += 10
    if (profile.education?.length > 0) score += 10
    return Math.min(score, 100)
  })() : 0

  if (loading) return <div style={{ padding: '2rem', color: 'var(--clr-text-3)' }}>Loading...</div>

  return (
    <div style={{ padding: 'var(--space-8)', maxWidth: 900 }}>
      {/* Welcome */}
      <div className="card card-gradient animate-fade-in" style={{ marginBottom: 'var(--space-6)', padding: 'var(--space-8)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
              Welcome back, <span className="text-gradient">{profile?.name || user?.email?.split('@')[0]} 👋</span>
            </h2>
            <p>{portfolio?.isPublished ? '🟢 Your portfolio is live!' : '📝 Complete your profile to publish your portfolio'}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {portfolio?.isPublished && (
              <a href={`/p/${portfolio.slug}`} target="_blank" className="btn btn-success btn-sm">
                🌐 View Portfolio
              </a>
            )}
            <Link to="/dashboard/preview" className="btn btn-secondary btn-sm">👁️ Preview</Link>
          </div>
        </div>

        {/* Profile Completion */}
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--clr-text-3)', fontWeight: 600 }}>PROFILE COMPLETION</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: completion >= 80 ? 'var(--clr-success)' : 'var(--clr-primary-light)' }}>{completion}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${completion}%` }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {[
          { icon: '⚡', value: profile?.skills?.length || 0, label: 'Skills', color: '#6366f1' },
          { icon: '💼', value: profile?.experience?.length || 0, label: 'Experience', color: '#8b5cf6' },
          { icon: '🚀', value: profile?.projects?.length || 0, label: 'Projects', color: '#06b6d4' },
          { icon: '🎓', value: profile?.education?.length || 0, label: 'Education', color: '#10b981' },
        ].map(s => (
          <div key={s.label} className="stat-card animate-fade-in" style={{ '--accent': s.color }}>
            <div className="stat-icon" style={{ color: s.color }}>{s.icon}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem', marginTop: '0.5rem' }}>Quick Actions</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
        {QUICK_LINKS.map(l => (
          <Link key={l.to} to={l.to} className="card" style={{ textDecoration: 'none', textAlign: 'center', padding: '1.25rem 1rem', cursor: 'pointer' }}>
            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{l.icon}</div>
            <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--clr-text)' }}>{l.label}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--clr-text-3)', marginTop: '0.2rem' }}>{l.desc}</div>
          </Link>
        ))}
      </div>

      {/* Portfolio Status */}
      {portfolio && (
        <div className="card" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>Portfolio Status</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--clr-text-3)' }}>
              Template: <span style={{ color: 'var(--clr-primary-light)', fontWeight: 600, textTransform: 'capitalize' }}>{portfolio.selectedTemplate}</span>
              {portfolio.isPublished && <> · URL: <code style={{ color: 'var(--clr-accent)', fontSize: '0.8rem' }}>/p/{portfolio.slug}</code></>}
            </div>
          </div>
          <span className={`badge ${portfolio.isPublished ? 'badge-success' : 'badge-warning'}`}>
            {portfolio.isPublished ? '🟢 Published' : '🟡 Draft'}
          </span>
        </div>
      )}
    </div>
  )
}
