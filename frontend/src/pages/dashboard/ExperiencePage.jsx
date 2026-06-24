import { useState, useEffect } from 'react'
import CRUDSection from '../../components/CRUDSection'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function ExperiencePage() {
  const [items, setItems] = useState([])
  useEffect(() => { api.get('/profile').then(r => setItems(r.data.profile.experience || [])) }, [])

  const add = async (data) => { const r = await api.post('/profile/experience', data); setItems(r.data.experience); toast.success('Experience added!') }
  const upd = async (id, data) => { const r = await api.put(`/profile/experience/${id}`, data); setItems(r.data.experience); toast.success('Updated!') }
  const del = async (id) => { const r = await api.delete(`/profile/experience/${id}`); setItems(r.data.experience); toast.success('Deleted') }

  return (
    <CRUDSection
      title="Experience"
      icon="💼"
      items={items}
      fields={{
        company:      { label: 'Company', placeholder: 'Google', required: true },
        role:         { label: 'Role / Title', placeholder: 'Senior Developer', required: true },
        location:     { label: 'Location', placeholder: 'Remote / New York' },
        startDate:    { label: 'Start Date', placeholder: 'Jan 2020' },
        endDate:      { label: 'End Date', placeholder: 'Dec 2023' },
        isCurrent:    { label: '', type: 'checkbox', placeholder: 'I currently work here' },
        description:  { label: 'Description', type: 'textarea', placeholder: 'Key responsibilities and achievements...', span: 2 },
        technologies: { label: 'Technologies (comma separated)', placeholder: 'React, Node.js, AWS', span: 2 },
      }}
      onAdd={add}
      onUpdate={upd}
      onDelete={del}
      renderItem={item => (
        <>
          <div className="entry-item-title">{item.role}</div>
          <div className="entry-item-subtitle">{item.company}{item.location ? ` · ${item.location}` : ''}</div>
          <div className="entry-item-meta">{item.startDate} {item.isCurrent ? '– Present' : item.endDate ? `– ${item.endDate}` : ''}</div>
          {item.description && <div className="entry-item-body">{item.description}</div>}
          {item.technologies && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
              {(Array.isArray(item.technologies) ? item.technologies : String(item.technologies).split(',')).map((t, i) => (
                <span key={i} className="skill-chip" style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem' }}>{String(t).trim()}</span>
              ))}
            </div>
          )}
        </>
      )}
    />
  )
}
