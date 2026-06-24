import { useState, useEffect } from 'react'
import api from '../../api/axios'
import HorizonTemplate from '../../templates/HorizonTemplate'
import ClarityTemplate from '../../templates/ClarityTemplate'
import VividTemplate from '../../templates/VividTemplate'

const TEMPLATE_MAP = {
  horizon: HorizonTemplate,
  clarity: ClarityTemplate,
  vivid: VividTemplate,
}

export default function PreviewPage() {
  const [profile, setProfile] = useState(null)
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    Promise.all([api.get('/portfolio/preview')]).then(([r]) => {
      setProfile(r.data.profile)
      setPortfolio(r.data.portfolio)
      setLoading(false)
    })
  }, [])

  const downloadPDF = async () => {
    setDownloading(true)
    try {
      const response = await api.get('/pdf/resume', { responseType: 'blob' })
      const contentType = response.headers['content-type']
      const url = window.URL.createObjectURL(new Blob([response.data], { type: contentType }))
      const a = document.createElement('a')
      a.href = url
      a.download = `${profile?.name || 'resume'}-resume.pdf`
      a.click()
      window.URL.revokeObjectURL(url)
    } catch {
      // fallback: open in new tab for browser print
      window.open('/api/pdf/resume', '_blank')
    } finally {
      setDownloading(false)
    }
  }

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh', color: 'var(--clr-text-3)' }}>Loading preview...</div>

  const TemplateComponent = TEMPLATE_MAP[portfolio?.selectedTemplate || 'horizon']

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Preview Toolbar */}
      <div style={{
        background: 'var(--clr-bg-2)',
        borderBottom: '1px solid var(--clr-border)',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        flexShrink: 0,
        zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1rem' }}>👁️</span>
          <span style={{ fontWeight: 700, color: 'var(--clr-text)' }}>Portfolio Preview</span>
          <span className="badge badge-secondary" style={{ textTransform: 'capitalize' }}>{portfolio?.selectedTemplate || 'horizon'}</span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            id="download-pdf-btn"
            className="btn btn-secondary btn-sm"
            onClick={downloadPDF}
            disabled={downloading}
          >
            {downloading ? '⏳ Generating...' : '📄 Download Resume PDF'}
          </button>
          {portfolio?.isPublished && (
            <a
              href={`/p/${portfolio.slug}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-success btn-sm"
            >
              🌐 View Live
            </a>
          )}
        </div>
      </div>

      {/* Preview Frame */}
      <div style={{ flex: 1, overflow: 'auto', background: '#000' }}>
        <div style={{
          minHeight: '100%',
          transform: 'scale(1)',
          transformOrigin: 'top center',
          background: portfolio?.selectedTemplate === 'clarity' ? '#f8fafc' : '#0a0a0f',
        }}>
          <TemplateComponent profile={profile} portfolio={portfolio} />
        </div>
      </div>
    </div>
  )
}
