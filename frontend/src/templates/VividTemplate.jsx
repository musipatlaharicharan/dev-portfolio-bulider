/* ================================================================
   VIVID TEMPLATE — Bold Colorful Card-based
   ================================================================ */
export default function VividTemplate({ profile, portfolio }) {
  const primary = portfolio?.colorTheme?.primary || '#a855f7'
  const secondary = portfolio?.colorTheme?.secondary || '#7c3aed'
  const accent = portfolio?.colorTheme?.accent || '#22d3ee'

  const skills = profile?.skills || []
  const experience = profile?.experience || []
  const projects = profile?.projects || []
  const education = profile?.education || []
  const certs = profile?.certifications || []

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#09090b', color: '#fafafa', minHeight: '100vh' }}>
      {/* Vivid Hero */}
      <header style={{ position: 'relative', overflow: 'hidden', padding: '5rem 2rem 4rem', textAlign: 'center' }}>
        {/* Background shapes */}
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: `${primary}30`, borderRadius: '50%', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: -100, left: -100, width: 350, height: 350, background: `${accent}20`, borderRadius: '50%', filter: 'blur(60px)' }} />

        <div style={{ position: 'relative' }}>
          {profile?.photo ? (
            <img src={profile.photo} alt={profile.name} style={{ width: 130, height: 130, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1.5rem', display: 'block', border: `4px solid ${primary}`, boxShadow: `0 0 40px ${primary}60` }} />
          ) : (
            <div style={{ width: 130, height: 130, borderRadius: '50%', background: `linear-gradient(135deg, ${primary}, ${accent})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', fontWeight: 800, margin: '0 auto 1.5rem', boxShadow: `0 0 40px ${primary}60` }}>
              {profile?.name?.[0] || '?'}
            </div>
          )}

          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '0.75rem', background: `linear-gradient(135deg, ${primary}, ${accent})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {profile?.name || 'Your Name'}
          </h1>

          {profile?.headline && (
            <div style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', fontWeight: 700, color: '#e4e4e7', marginBottom: '1rem', letterSpacing: '0.02em' }}>
              {profile.headline}
            </div>
          )}

          {/* Tags row */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.5rem' }}>
            {profile?.contact?.location && <span style={vTag('#18181b', '#3f3f46')}> 📍 {profile.contact.location}</span>}
            {profile?.contact?.email && <a href={`mailto:${profile.contact.email}`} style={{ ...vTag(primary + '20', primary + '50'), color: primary, textDecoration: 'none' }}>✉ {profile.contact.email}</a>}
            {profile?.contact?.website && <a href={profile.contact.website} target="_blank" rel="noreferrer" style={{ ...vTag(accent + '20', accent + '50'), color: accent, textDecoration: 'none' }}>🌐 Website</a>}
          </div>

          {/* Socials */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            {[['github', profile?.social?.github], ['linkedin', profile?.social?.linkedin], ['twitter', profile?.social?.twitter]].filter(([, url]) => url).map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.5rem 1.5rem',
                borderRadius: 999,
                background: `linear-gradient(135deg, ${primary}20, ${accent}20)`,
                border: `1px solid ${primary}40`,
                color: '#e4e4e7',
                fontSize: '0.875rem',
                fontWeight: 700,
                textDecoration: 'none',
                textTransform: 'capitalize',
              }}>{name}</a>
            ))}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 2rem 6rem' }}>
        {/* Bio */}
        {profile?.bio && (
          <div style={{ background: `linear-gradient(135deg, ${primary}12, ${accent}08)`, border: `1px solid ${primary}25`, borderRadius: 20, padding: '2rem', marginBottom: '3rem', textAlign: 'center', backdropFilter: 'blur(10px)' }}>
            <p style={{ color: '#a1a1aa', lineHeight: 1.9, fontSize: '1.05rem', maxWidth: 700, margin: '0 auto' }}>{profile.bio}</p>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section style={vs}>
            <h2 style={vh(primary, accent)}>⚡ Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {skills.map(s => (
                <span key={s._id} style={{
                  background: `linear-gradient(135deg, ${primary}20, ${accent}15)`,
                  border: `1px solid ${primary}35`,
                  color: '#e4e4e7',
                  padding: '0.5rem 1.125rem',
                  borderRadius: 999,
                  fontSize: '0.875rem',
                  fontWeight: 600,
                }}>
                  {s.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section style={vs}>
            <h2 style={vh(primary, accent)}>🚀 Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {projects.map(p => (
                <div key={p._id} style={{
                  background: '#111113',
                  border: `1px solid ${p.featured ? primary : '#27272a'}`,
                  borderRadius: 20,
                  padding: '1.75rem',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: p.featured ? `0 0 30px ${primary}25` : 'none',
                }}>
                  {p.featured && <div style={{ position: 'absolute', top: 16, right: 16, background: `linear-gradient(135deg, ${primary}, ${secondary})`, color: '#fff', padding: '0.2rem 0.6rem', borderRadius: 999, fontSize: '0.7rem', fontWeight: 700 }}>⭐ Featured</div>}
                  <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.1rem', color: '#fafafa', marginBottom: '0.6rem' }}>{p.title}</h3>
                  {p.description && <p style={{ color: '#71717a', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1rem' }}>{p.description}</p>}
                  {p.techStack?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                      {(Array.isArray(p.techStack) ? p.techStack : String(p.techStack).split(',')).map((t, i) => (
                        <span key={i} style={{ background: `${accent}15`, border: `1px solid ${accent}30`, color: accent, padding: '0.15rem 0.5rem', borderRadius: 6, fontSize: '0.72rem', fontWeight: 600 }}>{String(t).trim()}</span>
                      ))}
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" style={vLink(primary)}>🌐 Live</a>}
                    {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" style={vLink(accent)}>📁 Code</a>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section style={vs}>
            <h2 style={vh(primary, accent)}>💼 Experience</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {experience.map(e => (
                <div key={e._id} style={{ background: '#111113', border: '1px solid #27272a', borderRadius: 16, padding: '1.5rem', borderLeft: `4px solid ${primary}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1rem', color: '#fafafa' }}>{e.role}</div>
                      <div style={{ background: `linear-gradient(90deg, ${primary}, ${accent})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 700, fontSize: '0.9rem' }}>{e.company}</div>
                    </div>
                    <div style={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: 999, padding: '0.25rem 0.75rem', fontSize: '0.78rem', color: '#71717a' }}>
                      {e.startDate}{e.isCurrent ? ' – Present' : e.endDate ? ` – ${e.endDate}` : ''}
                    </div>
                  </div>
                  {e.description && <p style={{ color: '#71717a', fontSize: '0.875rem', lineHeight: 1.7 }}>{e.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section style={vs}>
            <h2 style={vh(primary, accent)}>🎓 Education</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
              {education.map(e => (
                <div key={e._id} style={{ background: '#111113', border: `1px solid ${secondary}30`, borderRadius: 16, padding: '1.25rem' }}>
                  <div style={{ fontWeight: 800, color: '#fafafa', marginBottom: '0.25rem' }}>{e.degree}</div>
                  {e.field && <div style={{ color: accent, fontWeight: 600, fontSize: '0.875rem' }}>{e.field}</div>}
                  <div style={{ color: primary, fontWeight: 500, fontSize: '0.875rem', marginTop: '0.15rem' }}>{e.school}</div>
                  <div style={{ color: '#52525b', fontSize: '0.78rem', marginTop: '0.4rem' }}>{e.startYear}{e.endYear ? ` – ${e.endYear}` : ''}{e.grade ? ` · ${e.grade}` : ''}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certs */}
        {certs.length > 0 && (
          <section style={vs}>
            <h2 style={vh(primary, accent)}>🏆 Certifications</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {certs.map(c => (
                <div key={c._id} style={{ background: '#111113', border: `1px solid ${accent}30`, borderRadius: 12, padding: '1rem 1.25rem' }}>
                  <div style={{ fontWeight: 700, color: '#fafafa', marginBottom: '0.25rem' }}>{c.name}</div>
                  <div style={{ color: '#71717a', fontSize: '0.82rem' }}>{c.issuer}</div>
                  {c.credentialUrl && <a href={c.credentialUrl} target="_blank" rel="noreferrer" style={{ ...vLink(accent), display: 'block', marginTop: '0.5rem', fontSize: '0.78rem' }}>Verify →</a>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer style={{ borderTop: '1px solid #27272a', padding: '2rem', textAlign: 'center', color: '#52525b', fontSize: '0.8rem' }}>
        Built with <span style={{ color: primary }}>♥</span> using DevFolio
      </footer>
    </div>
  )
}

const vs = { marginBottom: '4rem' }
const vh = (c1, c2) => ({
  fontFamily: "'Outfit', sans-serif",
  fontSize: '1.6rem',
  fontWeight: 900,
  marginBottom: '1.5rem',
  background: `linear-gradient(135deg, ${c1}, ${c2})`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
})
const vTag = (bg, border) => ({
  background: bg,
  border: `1px solid ${border}`,
  padding: '0.35rem 0.875rem',
  borderRadius: 999,
  fontSize: '0.82rem',
  fontWeight: 500,
  color: '#a1a1aa',
})
const vLink = (color) => ({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '0.35rem 0.875rem',
  borderRadius: 8,
  background: `${color}15`,
  border: `1px solid ${color}35`,
  color,
  fontSize: '0.82rem',
  fontWeight: 700,
  textDecoration: 'none',
})
