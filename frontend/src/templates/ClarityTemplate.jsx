/* ================================================================
   CLARITY TEMPLATE — Clean Minimal Light
   ================================================================ */
export default function ClarityTemplate({ profile, portfolio }) {
  const primary = portfolio?.colorTheme?.primary || '#0ea5e9'
  const secondary = portfolio?.colorTheme?.secondary || '#2563eb'

  const skills = profile?.skills || []
  const experience = profile?.experience || []
  const projects = profile?.projects || []
  const education = profile?.education || []
  const certs = profile?.certifications || []

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#f8fafc', color: '#0f172a', minHeight: '100vh' }}>
      {/* Top accent bar */}
      <div style={{ height: 6, background: `linear-gradient(90deg, ${primary}, ${secondary})` }} />

      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '3rem 0' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 2rem', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {profile?.photo ? (
            <img src={profile.photo} alt={profile.name} style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${primary}` }} />
          ) : (
            <div style={{ width: 100, height: 100, borderRadius: '50%', background: `linear-gradient(135deg, ${primary}, ${secondary})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
              {profile?.name?.[0] || '?'}
            </div>
          )}
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: '#0f172a', marginBottom: '0.35rem', fontFamily: "'Outfit', sans-serif" }}>
              {profile?.name || 'Your Name'}
            </h1>
            {profile?.headline && (
              <div style={{ fontSize: '1.1rem', color: primary, fontWeight: 600, marginBottom: '0.75rem' }}>{profile.headline}</div>
            )}
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', color: '#475569', fontSize: '0.875rem' }}>
              {profile?.contact?.email && <a href={`mailto:${profile.contact.email}`} style={{ color: primary, textDecoration: 'none' }}>✉ {profile.contact.email}</a>}
              {profile?.contact?.phone && <span>📱 {profile.contact.phone}</span>}
              {profile?.contact?.location && <span>📍 {profile.contact.location}</span>}
              {profile?.contact?.website && <a href={profile.contact.website} target="_blank" rel="noreferrer" style={{ color: primary, textDecoration: 'none' }}>🌐 Website</a>}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
              {profile?.social?.github && <a href={profile.social.github} target="_blank" rel="noreferrer" style={clarityLink(primary)}>GitHub</a>}
              {profile?.social?.linkedin && <a href={profile.social.linkedin} target="_blank" rel="noreferrer" style={clarityLink(primary)}>LinkedIn</a>}
              {profile?.social?.twitter && <a href={profile.social.twitter} target="_blank" rel="noreferrer" style={clarityLink(primary)}>Twitter</a>}
            </div>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 800, margin: '0 auto', padding: '3rem 2rem 6rem' }}>
        {/* Bio */}
        {profile?.bio && (
          <section style={cs}>
            <h2 style={ch(primary)}>About</h2>
            <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '1rem' }}>{profile.bio}</p>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section style={cs}>
            <h2 style={ch(primary)}>Skills</h2>
            <div>
              {Object.entries(skills.reduce((a, s) => { const k = s.category || 'General'; if (!a[k]) a[k] = []; a[k].push(s); return a }, {})).map(([cat, list]) => (
                <div key={cat} style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '0.5rem' }}>{cat}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {list.map(s => (
                      <span key={s._id} style={{ background: `${primary}12`, border: `1px solid ${primary}30`, color: secondary, padding: '0.35rem 0.875rem', borderRadius: 999, fontSize: '0.85rem', fontWeight: 500 }}>{s.name}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section style={cs}>
            <h2 style={ch(primary)}>Experience</h2>
            {experience.map((e, i) => (
              <div key={e._id} style={{ paddingBottom: '1.5rem', marginBottom: '1.5rem', borderBottom: i < experience.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: '#0f172a' }}>{e.role}</div>
                    <div style={{ color: primary, fontWeight: 600, fontSize: '0.9rem' }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                    {e.startDate}{e.isCurrent ? ' – Present' : e.endDate ? ` – ${e.endDate}` : ''}
                  </div>
                </div>
                {e.description && <p style={{ color: '#475569', lineHeight: 1.7, marginTop: '0.5rem', fontSize: '0.9rem' }}>{e.description}</p>}
                {e.technologies?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.75rem' }}>
                    {(Array.isArray(e.technologies) ? e.technologies : String(e.technologies).split(',')).map((t, i) => (
                      <span key={i} style={{ background: '#f1f5f9', color: '#64748b', padding: '0.15rem 0.6rem', borderRadius: 4, fontSize: '0.75rem' }}>{String(t).trim()}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section style={cs}>
            <h2 style={ch(primary)}>Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
              {projects.map(p => (
                <div key={p._id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '1.25rem', borderTop: `3px solid ${p.featured ? primary : '#e2e8f0'}` }}>
                  <h3 style={{ fontWeight: 700, marginBottom: '0.4rem', color: '#0f172a' }}>{p.title} {p.featured && <span style={{ fontSize: '0.7rem', color: primary, background: `${primary}15`, padding: '0.1rem 0.4rem', borderRadius: 4 }}>Featured</span>}</h3>
                  {p.description && <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>{p.description}</p>}
                  {p.techStack?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
                      {(Array.isArray(p.techStack) ? p.techStack : String(p.techStack).split(',')).map((t, i) => (
                        <span key={i} style={{ background: '#f1f5f9', color: '#475569', padding: '0.15rem 0.5rem', borderRadius: 4, fontSize: '0.75rem' }}>{String(t).trim()}</span>
                      ))}
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" style={clarityLink(primary)}>🌐 Live</a>}
                    {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" style={clarityLink(secondary)}>📁 Code</a>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section style={cs}>
            <h2 style={ch(primary)}>Education</h2>
            {education.map(e => (
              <div key={e._id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <div>
                  <div style={{ fontWeight: 700, color: '#0f172a' }}>{e.degree}{e.field ? ` in ${e.field}` : ''}</div>
                  <div style={{ color: primary, fontSize: '0.9rem', fontWeight: 500 }}>{e.school}</div>
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{e.startYear}{e.endYear ? ` – ${e.endYear}` : ''}{e.grade ? ` · ${e.grade}` : ''}</div>
              </div>
            ))}
          </section>
        )}

        {/* Certs */}
        {certs.length > 0 && (
          <section style={cs}>
            <h2 style={ch(primary)}>Certifications</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {certs.map(c => (
                <div key={c._id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '1rem', minWidth: 200 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>🏆 {c.name}</div>
                  <div style={{ color: '#64748b', fontSize: '0.82rem' }}>{c.issuer}</div>
                  {c.credentialUrl && <a href={c.credentialUrl} target="_blank" rel="noreferrer" style={{ ...clarityLink(primary), fontSize: '0.78rem', display: 'block', marginTop: '0.4rem' }}>Verify →</a>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer style={{ background: '#fff', borderTop: '1px solid #e2e8f0', padding: '1.5rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem' }}>
        Built with <span style={{ color: primary }}>♥</span> using DevFolio
      </footer>
    </div>
  )
}

const cs = { marginBottom: '3rem' }
const ch = (color) => ({
  fontFamily: "'Outfit', sans-serif",
  fontSize: '1.35rem',
  fontWeight: 800,
  color: '#0f172a',
  marginBottom: '1.25rem',
  paddingBottom: '0.5rem',
  borderBottom: `2px solid ${color}`,
  display: 'inline-block',
})
const clarityLink = (color) => ({
  color,
  textDecoration: 'none',
  fontSize: '0.82rem',
  fontWeight: 600,
  padding: '0.3rem 0.75rem',
  border: `1px solid ${color}40`,
  borderRadius: 6,
  background: `${color}08`,
})
