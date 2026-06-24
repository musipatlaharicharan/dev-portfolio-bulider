import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'
import HorizonTemplate from '../templates/HorizonTemplate'
import ClarityTemplate from '../templates/ClarityTemplate'
import VividTemplate from '../templates/VividTemplate'

const TEMPLATE_MAP = {
  horizon: HorizonTemplate,
  clarity: ClarityTemplate,
  vivid: VividTemplate,
}

export default function PublicPortfolio() {
  const { slug } = useParams()
  const [profile, setProfile] = useState(null)
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    api.get(`/portfolio/public/${slug}`)
      .then(r => {
        setProfile(r.data.profile)
        setPortfolio(r.data.portfolio)
        document.title = `${r.data.profile?.name || slug} — DevFolio`
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#0a0a0f',
      flexDirection: 'column',
      gap: '1rem',
    }}>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', animation: 'spin 1s linear infinite' }} />
      <span style={{ color: '#64748b', fontFamily: 'Inter, sans-serif' }}>Loading portfolio...</span>
    </div>
  )

  if (notFound) return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#0a0a0f',
      flexDirection: 'column',
      gap: '1rem',
      textAlign: 'center',
      padding: '2rem',
      fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{ fontSize: '4rem' }}>🔍</div>
      <h1 style={{ color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', fontSize: '2rem' }}>Portfolio Not Found</h1>
      <p style={{ color: '#64748b' }}>The portfolio at <code style={{ color: '#6366f1' }}>/p/{slug}</code> doesn't exist or hasn't been published yet.</p>
      <a href="/" style={{ color: '#818cf8', marginTop: '1rem' }}>← Back to DevFolio</a>
    </div>
  )

  const TemplateComponent = TEMPLATE_MAP[portfolio?.selectedTemplate || 'horizon']

  return <TemplateComponent profile={profile} portfolio={portfolio} />
}
