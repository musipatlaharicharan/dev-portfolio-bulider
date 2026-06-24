import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Landing.css'

const FEATURES = [
  { icon: '⚡', title: 'Instant Portfolio', desc: 'Fill your profile once and get a stunning portfolio generated instantly.' },
  { icon: '🎨', title: '3 Premium Templates', desc: 'Horizon, Clarity, and Vivid — each with multiple color themes.' },
  { icon: '📄', title: 'Auto Resume PDF', desc: 'Generate a professional PDF résumé from your profile with one click.' },
  { icon: '🔗', title: 'Custom Public URL', desc: 'Publish your portfolio to a unique shareable link instantly.' },
  { icon: '🛡️', title: 'Secure & Private', desc: 'JWT authentication with encrypted storage keeps your data safe.' },
  { icon: '📊', title: 'Admin Analytics', desc: 'Platform-wide stats dashboard for monitoring users and portfolios.' },
]

const TEMPLATES = [
  { id: 'horizon', name: 'Horizon', style: 'Dark Glassmorphism', gradient: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)', accent: '#6366f1' },
  { id: 'clarity', name: 'Clarity', style: 'Clean Minimal', gradient: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', accent: '#0ea5e9', dark: true },
  { id: 'vivid', name: 'Vivid', style: 'Bold & Colorful', gradient: 'linear-gradient(135deg, #4c1d95 0%, #0e7490 100%)', accent: '#a855f7' },
]

export default function Landing() {
  const { user } = useAuth()

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="landing-nav">
        <div className="nav-brand">
          <span className="brand-icon">◈</span>
          <span className="brand-name">DevFolio</span>
        </div>
        <div className="nav-links">
          {user ? (
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard →
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">Sign In</Link>
              <Link to="/register" className="btn btn-primary">Get Started Free</Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge animate-fade-in">
            <span>✨</span> Free • No Credit Card Required
          </div>
          <h1 className="hero-title animate-fade-in">
            Build Your <span className="text-gradient">Developer Portfolio</span><br />in Minutes
          </h1>
          <p className="hero-subtitle animate-fade-in">
            The complete platform for developers to showcase their work. Create a stunning portfolio, generate a professional résumé, and publish to a unique URL — all in one place.
          </p>
          <div className="hero-actions animate-fade-in">
            <Link to="/register" className="btn btn-primary btn-lg">
              🚀 Create Your Portfolio
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              Sign In
            </Link>
          </div>
          <div className="hero-stats">
            {[['100%', 'Free Forever'], ['3', 'Premium Templates'], ['1-Click', 'PDF Resume'], ['Instant', 'Publishing']].map(([v, l]) => (
              <div key={l} className="hero-stat">
                <span className="hero-stat-value">{v}</span>
                <span className="hero-stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="templates-preview">
        <div className="container">
          <div className="section-heading">
            <h2>3 Stunning Templates</h2>
            <p>Each template is fully customizable with multiple color themes</p>
          </div>
          <div className="templates-showcase">
            {TEMPLATES.map((t) => (
              <div key={t.id} className="template-showcase-card" style={{ '--accent': t.accent }}>
                <div className="template-mock" style={{ background: t.gradient }}>
                  <div className="mock-header" style={{ background: t.dark ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.6)' }}>
                    <div className="mock-dots">
                      {['#ff5f57','#febc2e','#28c840'].map(c => <span key={c} style={{ background: c }} />)}
                    </div>
                  </div>
                  <div className="mock-content">
                    <div className="mock-avatar" style={{ background: t.accent }} />
                    <div className="mock-lines">
                      <div className="mock-line" style={{ width: '60%', background: t.dark ? '#334155' : 'rgba(255,255,255,0.8)' }} />
                      <div className="mock-line" style={{ width: '40%', background: t.dark ? '#475569' : 'rgba(255,255,255,0.5)' }} />
                      <div className="mock-line" style={{ width: '80%', background: t.dark ? '#64748b' : 'rgba(255,255,255,0.3)', height: 4 }} />
                      <div className="mock-tags">
                        {[0,1,2].map(i => <div key={i} className="mock-tag" style={{ background: `${t.accent}33`, border: `1px solid ${t.accent}55` }} />)}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="template-showcase-info">
                  <h3>{t.name}</h3>
                  <p>{t.style}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="section-heading">
            <h2>Everything You Need</h2>
            <p>A complete platform — from registration to published portfolio</p>
          </div>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="workflow">
        <div className="container">
          <div className="section-heading">
            <h2>Simple Workflow</h2>
            <p>From zero to published portfolio in under 10 minutes</p>
          </div>
          <div className="workflow-steps">
            {[
              { n: '01', t: 'Register', d: 'Create your account with email & password' },
              { n: '02', t: 'Build Profile', d: 'Add skills, experience, projects & more' },
              { n: '03', t: 'Choose Template', d: 'Pick from 3 beautiful portfolio designs' },
              { n: '04', t: 'Publish & Share', d: 'Go live instantly with your unique URL' },
            ].map((s, i) => (
              <div key={s.n} className="workflow-step">
                <div className="step-number">{s.n}</div>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
                {i < 3 && <div className="step-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-glow" />
        <div className="container text-center">
          <h2>Ready to Stand Out?</h2>
          <p>Join developers building their professional presence with DevFolio</p>
          <Link to="/register" className="btn btn-primary btn-lg" style={{ marginTop: '2rem' }}>
            🚀 Build My Portfolio — It's Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-brand">
            <span className="brand-icon">◈</span>
            <span className="brand-name">DevFolio</span>
          </div>
          <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
            Built with ❤️ for developers
          </p>
        </div>
      </footer>
    </div>
  )
}
