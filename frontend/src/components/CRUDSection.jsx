import { useState } from 'react'

/**
 * Generic CRUD section component for profile sub-documents
 * @param {string} title - Section title
 * @param {string} icon - Emoji icon
 * @param {Array} items - Current items
 * @param {Object} fields - Field definitions: { key: { label, type, placeholder, options?, span? } }
 * @param {Function} onAdd - (formData) => Promise
 * @param {Function} onUpdate - (id, formData) => Promise
 * @param {Function} onDelete - (id) => Promise
 * @param {Function} renderItem - (item) => ReactNode for the item header display
 */
export default function CRUDSection({ title, icon, items = [], fields, onAdd, onUpdate, onDelete, renderItem }) {
  const EMPTY = Object.fromEntries(Object.keys(fields).map(k => [k, '']))
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const openAdd = () => { setForm(EMPTY); setEditId(null); setShowForm(true) }
  const openEdit = (item) => {
    setForm(Object.fromEntries(Object.keys(fields).map(k => [k, item[k] ?? ''])))
    setEditId(item._id)
    setShowForm(true)
  }
  const close = () => { setShowForm(false); setEditId(null); setForm(EMPTY) }

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editId) await onUpdate(editId, form)
      else await onAdd(form)
      close()
    } finally {
      setSaving(false)
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this entry?')) return
    setDeletingId(id)
    try { await onDelete(id) } finally { setDeletingId(null) }
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div style={{ padding: 'var(--space-8)', maxWidth: 800 }}>
      <div className="section-header">
        <div className="section-title">
          <div className="icon">{icon}</div>
          {title}
          {items.length > 0 && <span className="badge badge-secondary" style={{ marginLeft: '0.5rem' }}>{items.length}</span>}
        </div>
        <button id={`${title.toLowerCase()}-add-btn`} className="btn btn-primary btn-sm" onClick={openAdd}>
          + Add {title.replace(/s$/, '')}
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">{editId ? 'Edit' : 'Add'} {title.replace(/s$/, '')}</h3>
              <button className="modal-close" onClick={close}>✕</button>
            </div>
            <form onSubmit={submit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {Object.entries(fields).map(([key, f]) => (
                  <div key={key} className="form-group" style={{ gridColumn: f.span === 2 ? '1 / -1' : 'auto' }}>
                    <label className="form-label">{f.label}{f.required && ' *'}</label>
                    {f.type === 'textarea' ? (
                      <textarea
                        id={`field-${key}`}
                        className="form-textarea"
                        placeholder={f.placeholder}
                        value={form[key] || ''}
                        onChange={e => set(key, e.target.value)}
                        required={f.required}
                        rows={3}
                      />
                    ) : f.type === 'select' ? (
                      <select
                        id={`field-${key}`}
                        className="form-select"
                        value={form[key] || ''}
                        onChange={e => set(key, e.target.value)}
                        required={f.required}
                      >
                        <option value="">Select...</option>
                        {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : f.type === 'checkbox' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <input
                          id={`field-${key}`}
                          type="checkbox"
                          checked={!!form[key]}
                          onChange={e => set(key, e.target.checked)}
                          style={{ width: 18, height: 18, cursor: 'pointer' }}
                        />
                        <label htmlFor={`field-${key}`} style={{ fontSize: '0.875rem', color: 'var(--clr-text-2)', cursor: 'pointer' }}>{f.placeholder}</label>
                      </div>
                    ) : (
                      <input
                        id={`field-${key}`}
                        type={f.type || 'text'}
                        className="form-input"
                        placeholder={f.placeholder}
                        value={form[key] || ''}
                        onChange={e => set(key, e.target.value)}
                        required={f.required}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-ghost" onClick={close}>Cancel</button>
                <button id="crud-save-btn" type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? '⏳ Saving...' : '💾 Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Items List */}
      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{icon}</div>
          <div className="empty-state-title">No {title} yet</div>
          <div className="empty-state-desc">Click "Add {title.replace(/s$/, '')}" to get started</div>
        </div>
      ) : (
        <div>
          {items.map(item => (
            <div key={item._id} className="entry-item animate-fade-in">
              <div className="entry-item-header">
                <div>{renderItem(item)}</div>
                <div className="entry-item-actions">
                  <button
                    id={`edit-${item._id}`}
                    className="btn btn-ghost btn-sm"
                    onClick={() => openEdit(item)}
                    title="Edit"
                  >✏️</button>
                  <button
                    id={`del-${item._id}`}
                    className="btn btn-danger btn-sm"
                    onClick={() => del(item._id)}
                    disabled={deletingId === item._id}
                    title="Delete"
                  >
                    {deletingId === item._id ? '...' : '🗑️'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
