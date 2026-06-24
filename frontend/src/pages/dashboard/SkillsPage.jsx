import { useState, useEffect } from 'react'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert']
const LEVEL_COLORS = { Beginner: '#3b82f6', Intermediate: '#10b981', Advanced: '#f59e0b', Expert: '#ef4444' }
const LEVEL_PCT = { Beginner: 25, Intermediate: 50, Advanced: 75, Expert: 100 }

export default function SkillsPage() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name: '', level: 'Intermediate', category: '' })
  const [saving, setSaving] = useState(false)
  const [editId, setEditId] = useState(null)

  useEffect(() => { api.get('/profile').then(r => setItems(r.data.profile.skills || [])) }, [])

  const save = async () => {
    if (!form.name.trim()) return toast.error('Skill name required')
    setSaving(true)
    try {
      let r
      if (editId) r = await api.put(`/profile/skills/${editId}`, form)
      else r = await api.post('/profile/skills', form)
      setItems(r.data.skills)
      setForm({ name: '', level: 'Intermediate', category: '' })
      setEditId(null)
      toast.success(editId ? 'Skill updated!' : 'Skill added!')
    } finally { setSaving(false) }
  }

  const del = async (id) => {
    const r = await api.delete(`/profile/skills/${id}`)
    setItems(r.data.skills)
    toast.success('Deleted')
  }

  const edit = (item) => {
    setForm({ name: item.name, level: item.level, category: item.category || '' })
    setEditId(item._id)
  }

  const categories = [...new Set(items.map(s => s.category || 'General').filter(Boolean))]

  return (
    <div style={{ padding: 'var(--space-8)', maxWidth: 800 }}>
      <div className="section-header">
        <div className="section-title">
          <div className="icon">⚡</div>
          Skills
          {items.length > 0 && <span className="badge badge-secondary" style={{ marginLeft: '0.5rem' }}>{items.length}</span>}
        </div>
      </div>

      {/* Add/Edit Form */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: '1.25rem', color: 'var(--clr-text-2)' }}>
          {editId ? '✏️ Edit Skill' : '+ Add Skill'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Skill Name *</label>
            <input
              id="skill-name"
              type="text"
              className="form-input"
              placeholder="React, Python, Docker..."
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), save())}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Proficiency</label>
            <select id="skill-level" className="form-select" value={form.level} onChange={e => setForm(f => ({ ...f, level: e.target.value }))}>
              {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <input
              id="skill-category"
              type="text"
              className="form-input"
              placeholder="Frontend, Backend, DevOps..."
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button id="skill-save-btn" className="btn btn-primary btn-sm" onClick={save} disabled={saving}>
            {saving ? '⏳' : editId ? '💾 Update' : '+ Add Skill'}
          </button>
          {editId && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setEditId(null); setForm({ name: '', level: 'Intermediate', category: '' }) }}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Skills by Category */}
      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚡</div>
          <div className="empty-state-title">No skills added yet</div>
          <div className="empty-state-desc">Add your technical skills above</div>
        </div>
      ) : (
        categories.concat([...new Set(items.filter(s => !s.category || s.category === '').map(() => 'General'))]).filter((v, i, a) => a.indexOf(v) === i).map(cat => {
          const catItems = items.filter(s => (s.category || 'General') === cat)
          if (!catItems.length) return null
          return (
            <div key={cat} style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--clr-text-muted)', marginBottom: '0.75rem' }}>{cat}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {catItems.map(s => (
                  <div key={s._id} className="skill-chip" style={{ '--c': LEVEL_COLORS[s.level] || '#6366f1', borderColor: `${LEVEL_COLORS[s.level]}44`, cursor: 'default', flexDirection: 'column', alignItems: 'flex-start', padding: '0.5rem 0.875rem', minWidth: 120 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <button
                          id={`skill-edit-${s._id}`}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 0.2rem', fontSize: '0.7rem', color: 'var(--clr-text-3)' }}
                          onClick={() => edit(s)}
                          title="Edit"
                        >✏️</button>
                        <button
                          id={`skill-del-${s._id}`}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 0.2rem', fontSize: '0.7rem', color: '#f87171' }}
                          onClick={() => del(s._id)}
                          title="Delete"
                        >✕</button>
                      </div>
                    </div>
                    <div style={{ width: '100%', height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 2, marginTop: '0.35rem', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${LEVEL_PCT[s.level] || 50}%`, background: LEVEL_COLORS[s.level] || '#6366f1', borderRadius: 2, transition: 'width 0.5s ease' }} />
                    </div>
                    <span style={{ fontSize: '0.68rem', color: LEVEL_COLORS[s.level], fontWeight: 600, marginTop: '0.2rem' }}>{s.level}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
