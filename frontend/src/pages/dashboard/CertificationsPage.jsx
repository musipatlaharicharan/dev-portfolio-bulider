import { useState, useEffect } from 'react'
import CRUDSection from '../../components/CRUDSection'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function CertificationsPage() {
  const [items, setItems] = useState([])
  useEffect(() => { api.get('/profile').then(r => setItems(r.data.profile.certifications || [])) }, [])

  const add = async (data) => { const r = await api.post('/profile/certifications', data); setItems(r.data.certifications); toast.success('Certification added!') }
  const upd = async (id, data) => { const r = await api.put(`/profile/certifications/${id}`, data); setItems(r.data.certifications); toast.success('Updated!') }
  const del = async (id) => { const r = await api.delete(`/profile/certifications/${id}`); setItems(r.data.certifications); toast.success('Deleted') }

  return (
    <CRUDSection
      title="Certifications"
      icon="🏆"
      items={items}
      fields={{
        name:          { label: 'Certification Name', placeholder: 'AWS Solutions Architect', required: true, span: 2 },
        issuer:        { label: 'Issuing Organization', placeholder: 'Amazon Web Services' },
        issueDate:     { label: 'Issue Date', placeholder: 'Jan 2023' },
        expiryDate:    { label: 'Expiry Date', placeholder: 'Jan 2026 (or No Expiry)' },
        credentialId:  { label: 'Credential ID', placeholder: 'ABC-123-XYZ' },
        credentialUrl: { label: 'Credential URL', type: 'url', placeholder: 'https://verify.example.com/...' },
      }}
      onAdd={add}
      onUpdate={upd}
      onDelete={del}
      renderItem={item => (
        <>
          <div className="entry-item-title">🏆 {item.name}</div>
          <div className="entry-item-subtitle">{item.issuer}</div>
          <div className="entry-item-meta">
            {item.issueDate} {item.expiryDate ? `· Expires: ${item.expiryDate}` : ''}
            {item.credentialId ? ` · ID: ${item.credentialId}` : ''}
          </div>
          {item.credentialUrl && (
            <a href={item.credentialUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" style={{ marginTop: '0.4rem' }} onClick={e => e.stopPropagation()}>
              🔗 Verify Certificate
            </a>
          )}
        </>
      )}
    />
  )
}
