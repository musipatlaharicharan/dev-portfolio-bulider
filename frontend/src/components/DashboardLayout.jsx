import { NavLink, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import './DashboardLayout.css'

const NAV_SECTIONS = [
  {
    label: 'Portfolio',
    items: [
      { to: '/dashboard', icon: '⊞', label: 'Overview', end: true },
      { to: '/dashboard/profile', icon: '👤', label: 'Profile' },
      { to: '/dashboard/education', icon: '🎓', label: 'Education' },
      { to: '/dashboard/skills', icon: '⚡', label: 'Skills' },
      { to: '/dashboard/experience', icon: '💼', label: 'Experience' },
      { to: '/dashboard/projects', icon: '🚀', label: 'Projects' },
      { to: '/dashboard/certifications', icon: '🏆', label: 'Certifications' },
    ],
  },
  {
    label: 'Publish',
    items: [
      { to: '/dashboard/templates', icon: '🎨', label: 'Templates' },
      { to: '/dashboard/preview', icon: '👁️', label: 'Preview' },
    ],
  },
]

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    toast.success('Signed out successfully')
    navigate('/login')
  }

  const initials = user?.email?.[0]?.toUpperCase() || 'U'

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <span className="brand-icon" style={{ fontSize: '1.3rem', color: 'var(--clr-primary)', filter: 'drop-shadow(0 0 6px var(--clr-primary))' }}>◈</span>
            <span className="brand-name" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>DevFolio</span>
          </Link>
        </div>

        {/* User Info */}
        <div className="sidebar-user">
          <div className="avatar-placeholder" style={{ width: 40, height: 40, fontSize: '1rem', flexShrink: 0 }}>
            {initials}
          </div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-email">{user?.email}</div>
            {user?.role === 'admin' && <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>Admin</span>}
          </div>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label}>
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `sidebar-nav-item ${isActive ? 'active' : ''}`
                  }
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}

          {user?.role === 'admin' && (
            <div>
              <div className="sidebar-section-label">Admin</div>
              <NavLink to="/admin" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                <span className="nav-icon">📊</span>
                Admin Dashboard
              </NavLink>
            </div>
          )}
        </nav>

        <div className="sidebar-footer">
          <button
            id="sidebar-logout"
            className="btn btn-ghost btn-full"
            style={{ justifyContent: 'flex-start', gap: '0.75rem', color: 'var(--clr-text-3)' }}
            onClick={handleLogout}
          >
            <span>↩</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-content">
        <main className="dashboard-main" style={{ maxWidth: '100%' }}>
          {children}
        </main>
      </div>
    </div>
  )
}
