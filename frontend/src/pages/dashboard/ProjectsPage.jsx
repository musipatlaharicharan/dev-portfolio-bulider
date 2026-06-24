import { useState, useEffect } from 'react'
import CRUDSection from '../../components/CRUDSection'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function ProjectsPage() {
  const [items, setItems] = useState([])
  useEffect(() => { api.get('/profile').then(r => setItems(r.data.profile.projects || [])) }, [])

  const add = async (data) => { const r = await api.post('/profile/projects', data); setItems(r.data.projects); toast.success('Project added!') }
  const upd = async (id, data) => { const r = await api.put(`/profile/projects/${id}`, data); setItems(r.data.projects); toast.success('Updated!') }
  const del = async (id) => { const r = await api.delete(`/profile/projects/${id}`); setItems(r.data.projects); toast.success('Deleted') }

  return (
    <CRUDSection
      title="Projects"
      icon="🚀"
      items={items}
      fields={{
        title:       { label: 'Project Title', placeholder: 'My Awesome App', required: true, span: 2 },
        description: { label: 'Description', type: 'textarea', placeholder: 'What does it do? What problems does it solve?', span: 2 },
        techStack:   { label: 'Tech Stack (comma separated)', placeholder: 'React, Node.js, MongoDB', span: 2 },
        liveUrl:     { label: 'Live URL', type: 'url', placeholder: 'https://myapp.com' },
        repoUrl:     { label: 'GitHub Repo', type: 'url', placeholder: 'https://github.com/...' },
        featured:    { label: '', type: 'checkbox', placeholder: 'Mark as featured project' },
      }}
      onAdd={add}
      onUpdate={upd}
      onDelete={del}
      renderItem={item => (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div className="entry-item-title">{item.title}</div>
            {item.featured && <span className="badge badge-warning">⭐ Featured</span>}
          </div>
          {item.description && <div className="entry-item-body">{item.description}</div>}
          {item.techStack && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
              {(Array.isArray(item.techStack) ? item.techStack : String(item.techStack).split(',')).map((t, i) => (
                <span key={i} className="skill-chip" style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem' }}>{String(t).trim()}</span>
              ))}
            </div>
          )}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            {item.liveUrl && <a href={item.liveUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" onClick={e => e.stopPropagation()}>🌐 Live</a>}
            {item.repoUrl && <a href={item.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" onClick={e => e.stopPropagation()}>📁 Repo</a>}
          </div>
        </>
      )}
    />
  )
}
