import { useState, useEffect } from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      const [s, u] = await Promise.all([api.get('/admin/stats'), api.get('/admin/users')])
      setStats(s.data.stats)
      setUsers(u.data.users)
    } catch { toast.error('Failed to load admin data') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  const toggleUser = async (id) => {
    try {
      const { data } = await api.put(`/admin/users/${id}/toggle`)
      setUsers(us => us.map(u => u._id === id ? { ...u, isActive: data.user.isActive } : u))
      toast.success(`User ${data.user.isActive ? 'activated' : 'deactivated'}`)
    } catch { toast.error('Failed') }
  }

  if (loading) return <div style={{ padding: '2rem', color: 'var(--clr-text-3)' }}>Loading admin data...</div>

  return (
    <div style={{ padding: 'var(--space-8)', maxWidth: 1000 }}>
      {/* Header */}
      <div className="section-header">
        <div className="section-title">
          <div className="icon">📊</div>
          Admin Dashboard
        </div>
        <button className="btn btn-secondary btn-sm" onClick={fetchData}>↻ Refresh</button>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        {[
          { icon: '👥', value: stats?.totalUsers || 0, label: 'Total Users', color: '#6366f1' },
          { icon: '✅', value: stats?.activeUsers || 0, label: 'Active Users', color: '#10b981' },
          { icon: '🌐', value: stats?.publishedPortfolios || 0, label: 'Published Portfolios', color: '#06b6d4' },
          { icon: '📅', value: stats?.recentUsers || 0, label: 'New (7 Days)', color: '#f59e0b' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ color: s.color }}>{s.icon}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Template Usage */}
      {stats?.templateUsage && Object.keys(stats.templateUsage).length > 0 && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem', fontSize: '1rem', color: 'var(--clr-text-2)' }}>
            🎨 Template Usage
          </h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {Object.entries(stats.templateUsage).map(([tpl, count]) => (
              <div key={tpl} className="card card-gradient" style={{ padding: '1rem 1.5rem', textAlign: 'center', minWidth: 120 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-primary-light)' }}>{count}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-3)', textTransform: 'capitalize' }}>{tpl}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem', fontSize: '1rem', color: 'var(--clr-text-2)' }}>
          👥 Registered Users
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--clr-border)' }}>
                {['Email', 'Status', 'Last Login', 'Registered', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', color: 'var(--clr-text-3)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id} style={{ borderBottom: '1px solid var(--clr-border)', transition: 'background 0.15s' }}>
                  <td style={{ padding: '0.875rem 1rem', color: 'var(--clr-text)' }}>{u.email}</td>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <span className={`badge ${u.isActive ? 'badge-success' : 'badge-error'}`}>
                      {u.isActive ? '● Active' : '○ Inactive'}
                    </span>
                  </td>
                  <td style={{ padding: '0.875rem 1rem', color: 'var(--clr-text-3)' }}>
                    {u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : 'Never'}
                  </td>
                  <td style={{ padding: '0.875rem 1rem', color: 'var(--clr-text-3)' }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <button
                      id={`toggle-user-${u._id}`}
                      className={`btn btn-sm ${u.isActive ? 'btn-danger' : 'btn-success'}`}
                      onClick={() => toggleUser(u._id)}
                    >
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--clr-text-3)' }}>
                    No users registered yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
