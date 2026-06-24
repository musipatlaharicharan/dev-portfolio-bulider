import { useState, useEffect } from 'react'
import CRUDSection from '../../components/CRUDSection'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function EducationPage() {
  const [items, setItems] = useState([])
  useEffect(() => { api.get('/profile').then(r => setItems(r.data.profile.education || [])) }, [])

  const add = async (data) => {
    const r = await api.post('/profile/education', data)
    setItems(r.data.education)
    toast.success('Education added!')
  }
  const upd = async (id, data) => {
    const r = await api.put(`/profile/education/${id}`, data)
    setItems(r.data.education)
    toast.success('Education updated!')
  }
  const del = async (id) => {
    const r = await api.delete(`/profile/education/${id}`)
    setItems(r.data.education)
    toast.success('Deleted')
  }

  return (
    <CRUDSection
      title="Education"
      icon="🎓"
      items={items}
      fields={{
        school:      { label: 'School / University', placeholder: 'MIT', required: true, span: 2 },
        degree:      { label: 'Degree', placeholder: 'Bachelor of Science', required: true },
        field:       { label: 'Field of Study', placeholder: 'Computer Science' },
        startYear:   { label: 'Start Year', placeholder: '2018' },
        endYear:     { label: 'End Year', placeholder: '2022 (or expected)' },
        grade:       { label: 'Grade / GPA', placeholder: '3.8 / 4.0' },
        description: { label: 'Description', type: 'textarea', placeholder: 'Activities, honors, thesis...', span: 2 },
      }}
      onAdd={add}
      onUpdate={upd}
      onDelete={del}
      renderItem={item => (
        <>
          <div className="entry-item-title">{item.degree}{item.field ? ` in ${item.field}` : ''}</div>
          <div className="entry-item-subtitle">{item.school}</div>
          <div className="entry-item-meta">{item.startYear}{item.endYear ? ` – ${item.endYear}` : ''}{item.grade ? ` · ${item.grade}` : ''}</div>
          {item.description && <div className="entry-item-body">{item.description}</div>}
        </>
      )}
    />
  )
}
