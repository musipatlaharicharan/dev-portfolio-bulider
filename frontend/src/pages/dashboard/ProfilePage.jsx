import { useState, useEffect, useRef } from 'react'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()

  useEffect(() => {
    api.get('/profile').then(r => {
      setProfile(r.data.profile)
      setForm(r.data.profile)
    })
  }, [])

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const { data } = await api.put('/profile', {
        name: form.name,
        headline: form.headline,
        bio: form.bio,
        contact: form.contact,
        social: form.social,
      })
      setProfile(data.profile)
      toast.success('Profile saved!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handlePhoto = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('photo', file)
    try {
      const { data } = await api.post('/upload/photo', fd)
      await api.put('/profile', { photo: data.url })
      setForm(f => ({ ...f, photo: data.url }))
      toast.success('Photo updated!')
    } catch {
      toast.error('Photo upload failed')
    } finally {
      setUploading(false)
    }
  }

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))
  const setContact = (key, val) => setForm(f => ({ ...f, contact: { ...f.contact, [key]: val } }))
  const setSocial = (key, val) => setForm(f => ({ ...f, social: { ...f.social, [key]: val } }))

  if (!profile) return <div style={{ padding: '2rem', color: 'var(--clr-text-3)' }}>Loading...</div>

  return (
    <div style={{ padding: 'var(--space-8)', maxWidth: 800 }}>
      <div className="section-header">
        <div className="section-title">
          <div className="icon">👤</div>
          Profile Information
        </div>
      </div>

      <form onSubmit={save}>
        {/* Photo */}
        <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            {form.photo ? (
              <img src={form.photo} alt="Profile" className="avatar" style={{ width: 96, height: 96 }} />
            ) : (
              <div className="avatar-placeholder" style={{ width: 96, height: 96, fontSize: '2rem' }}>
                {form.name?.[0]?.toUpperCase() || '?'}
              </div>
            )}
          </div>
          <div>
            <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Profile Photo</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--clr-text-3)', marginBottom: '0.75rem' }}>JPG, PNG or WebP, max 5MB</div>
            <button
              type="button"
              id="photo-upload-btn"
              className="btn btn-secondary btn-sm"
              onClick={() => fileRef.current.click()}
              disabled={uploading}
            >
              {uploading ? '⏳ Uploading...' : '📷 Upload Photo'}
            </button>
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={handlePhoto} />
          </div>
        </div>

        {/* Basic Info */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem', fontSize: '1rem', color: 'var(--clr-text-2)' }}>Basic Info</h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input id="p-name" type="text" className="form-input" placeholder="John Doe" value={form.name || ''} onChange={e => set('name', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Headline</label>
              <input id="p-headline" type="text" className="form-input" placeholder="Full Stack Developer" value={form.headline || ''} onChange={e => set('headline', e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Bio / About Me</label>
            <textarea id="p-bio" className="form-textarea" placeholder="Tell your story..." rows={4} value={form.bio || ''} onChange={e => set('bio', e.target.value)} />
          </div>
        </div>

        {/* Contact */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem', fontSize: '1rem', color: 'var(--clr-text-2)' }}>Contact Info</h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input id="p-email" type="email" className="form-input" placeholder="you@email.com" value={form.contact?.email || ''} onChange={e => setContact('email', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input id="p-phone" type="tel" className="form-input" placeholder="+1 234 567 890" value={form.contact?.phone || ''} onChange={e => setContact('phone', e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Location</label>
              <input id="p-location" type="text" className="form-input" placeholder="New York, USA" value={form.contact?.location || ''} onChange={e => setContact('location', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Website</label>
              <input id="p-website" type="url" className="form-input" placeholder="https://yoursite.com" value={form.contact?.website || ''} onChange={e => setContact('website', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Social */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem', fontSize: '1rem', color: 'var(--clr-text-2)' }}>Social Links</h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">GitHub</label>
              <input id="p-github" type="url" className="form-input" placeholder="https://github.com/username" value={form.social?.github || ''} onChange={e => setSocial('github', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn</label>
              <input id="p-linkedin" type="url" className="form-input" placeholder="https://linkedin.com/in/username" value={form.social?.linkedin || ''} onChange={e => setSocial('linkedin', e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Twitter / X</label>
              <input id="p-twitter" type="url" className="form-input" placeholder="https://twitter.com/username" value={form.social?.twitter || ''} onChange={e => setSocial('twitter', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Dev.to</label>
              <input id="p-devto" type="url" className="form-input" placeholder="https://dev.to/username" value={form.social?.devto || ''} onChange={e => setSocial('devto', e.target.value)} />
            </div>
          </div>
        </div>

        <button id="p-save" type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? '⏳ Saving...' : '💾 Save Profile'}
        </button>
      </form>
    </div>
  )
}
