import { useState, useEffect } from 'react'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const TEMPLATES = [
  {
    id: 'horizon',
    name: 'Horizon',
    desc: 'Dark glassmorphism with gradient hero. Sleek & modern.',
    icon: '🌄',
    style: { background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)' },
    themes: [
      { name: 'Indigo', primary: '#6366f1', secondary: '#8b5cf6', accent: '#06b6d4' },
      { name: 'Rose', primary: '#f43f5e', secondary: '#ec4899', accent: '#f97316' },
      { name: 'Emerald', primary: '#10b981', secondary: '#059669', accent: '#3b82f6' },
    ],
  },
  {
    id: 'clarity',
    name: 'Clarity',
    desc: 'Clean minimal light design. Professional & readable.',
    icon: '✨',
    style: { background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' },
    themes: [
      { name: 'Ocean', primary: '#0ea5e9', secondary: '#2563eb', accent: '#06b6d4' },
      { name: 'Forest', primary: '#22c55e', secondary: '#16a34a', accent: '#eab308' },
      { name: 'Slate', primary: '#475569', secondary: '#334155', accent: '#6366f1' },
    ],
  },
  {
    id: 'vivid',
    name: 'Vivid',
    desc: 'Bold colorful card-based layout. Stand out from the crowd.',
    icon: '🎨',
    style: { background: 'linear-gradient(135deg, #4c1d95 0%, #0e7490 100%)' },
    themes: [
      { name: 'Neon', primary: '#a855f7', secondary: '#7c3aed', accent: '#22d3ee' },
      { name: 'Sunset', primary: '#f97316', secondary: '#ef4444', accent: '#facc15' },
      { name: 'Candy', primary: '#ec4899', secondary: '#8b5cf6', accent: '#06b6d4' },
    ],
  },
]

export default function TemplatesPage() {
  const [portfolio, setPortfolio] = useState(null)
  const [selected, setSelected] = useState('horizon')
  const [colorTheme, setColorTheme] = useState(null)
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)

  useEffect(() => {
    api.get('/portfolio').then(r => {
      setPortfolio(r.data.portfolio)
      setSelected(r.data.portfolio?.selectedTemplate || 'horizon')
      setColorTheme(r.data.portfolio?.colorTheme || null)
    })
  }, [])

  const currentTemplate = TEMPLATES.find(t => t.id === selected) || TEMPLATES[0]

  const saveTemplate = async (tplId, theme) => {
    setSaving(true)
    try {
      const { data } = await api.put('/portfolio/template', {
        template: tplId,
        colorTheme: theme,
      })
      setPortfolio(data.portfolio)
      toast.success('Template saved!')
    } catch { toast.error('Failed to save') }
    finally { setSaving(false) }
  }

  const selectTemplate = async (id) => {
    setSelected(id)
    const tpl = TEMPLATES.find(t => t.id === id)
    const theme = tpl?.themes[0]
    setColorTheme(theme)
    await saveTemplate(id, theme)
  }

  const selectTheme = async (theme) => {
    setColorTheme(theme)
    await saveTemplate(selected, theme)
  }

  const publish = async () => {
    setPublishing(true)
    try {
      const { data } = await api.post('/portfolio/publish')
      setPortfolio(data.portfolio)
      toast.success(`🎉 Portfolio published! /p/${data.portfolio.slug}`)
    } catch { toast.error('Failed to publish') }
    finally { setPublishing(false) }
  }

  const unpublish = async () => {
    setPublishing(true)
    try {
      const { data } = await api.delete('/portfolio/publish')
      setPortfolio(data.portfolio)
      toast.success('Portfolio unpublished')
    } catch { toast.error('Failed') }
    finally { setPublishing(false) }
  }

  return (
    <div style={{ padding: 'var(--space-8)', maxWidth: 900 }}>
      <div className="section-header">
        <div className="section-title">
          <div className="icon">🎨</div>
          Templates & Publishing
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {portfolio?.isPublished ? (
            <>
              <a href={`/p/${portfolio.slug}`} target="_blank" className="btn btn-success btn-sm">
                🌐 View Live
              </a>
              <button className="btn btn-danger btn-sm" onClick={unpublish} disabled={publishing}>
                {publishing ? '...' : 'Unpublish'}
              </button>
            </>
          ) : (
            <button id="publish-btn" className="btn btn-primary" onClick={publish} disabled={publishing}>
              {publishing ? '⏳ Publishing...' : '🚀 Publish Portfolio'}
            </button>
          )}
        </div>
      </div>

      {/* Portfolio URL */}
      {portfolio?.isPublished && (
        <div className="alert alert-success" style={{ marginBottom: '1.5rem' }}>
          🟢 Your portfolio is live at: <a href={`/p/${portfolio.slug}`} target="_blank" style={{ color: '#34d399', fontWeight: 700 }}>/p/{portfolio.slug}</a>
        </div>
      )}

      {/* Template Selection */}
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem', color: 'var(--clr-text-2)', fontSize: '1rem' }}>Choose Template</h3>
      <div className="template-grid" style={{ marginBottom: '2rem' }}>
        {TEMPLATES.map(t => (
          <div
            key={t.id}
            id={`template-${t.id}`}
            className={`template-card ${selected === t.id ? 'selected' : ''}`}
            onClick={() => selectTemplate(t.id)}
          >
            {selected === t.id && <div className="template-selected-badge">✓ Selected</div>}
            <div className="template-preview" style={t.style}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '3rem' }}>
                {t.icon}
              </div>
            </div>
            <div className="template-info">
              <div className="template-name">{t.name}</div>
              <div className="template-desc">{t.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Color Theme */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem', fontSize: '1rem', color: 'var(--clr-text-2)' }}>
          Color Theme for <span style={{ color: 'var(--clr-primary-light)' }}>{currentTemplate.name}</span>
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--clr-text-3)', marginBottom: '1rem' }}>Select a color palette</p>
        <div className="theme-picker">
          {currentTemplate.themes.map(theme => (
            <div
              key={theme.name}
              id={`theme-${theme.name.toLowerCase()}`}
              className={`theme-dot ${colorTheme?.primary === theme.primary ? 'active' : ''}`}
              style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
              onClick={() => selectTheme(theme)}
              title={theme.name}
            />
          ))}
        </div>
        {colorTheme && (
          <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--clr-text-3)' }}>
            Current: <span style={{ color: colorTheme.primary, fontWeight: 600 }}>● {currentTemplate.themes.find(t => t.primary === colorTheme.primary)?.name || 'Custom'}</span>
          </div>
        )}
      </div>

      {saving && <div style={{ color: 'var(--clr-text-3)', fontSize: '0.82rem', marginBottom: '1rem' }}>💾 Saving...</div>}
    </div>
  )
}
