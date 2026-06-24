/* ================================================================
   HORIZON TEMPLATE — Dark Glassmorphism
   ================================================================ */
export default function HorizonTemplate({ profile, portfolio }) {
  const primary = portfolio?.colorTheme?.primary || '#6366f1'
  const secondary = portfolio?.colorTheme?.secondary || '#8b5cf6'
  const accent = portfolio?.colorTheme?.accent || '#06b6d4'

  const skills = profile?.skills || []
  const experience = profile?.experience || []
  const projects = profile?.projects || []
  const education = profile?.education || []
  const certs = profile?.certifications || []
  const featured = projects.filter(p => p.featured)

  return (
    <div style={{
      fontFamily: "'Inter', sans-serif",
      background: `radial-gradient(ellipse at 20% 0%, ${primary}22 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, ${secondary}22 0%, transparent 50%), linear-gradient(135deg, #0a0a0f 0%, #13131f 50%, #0a0a0f 100%)`,
      minHeight: '100vh',
      color: '#f1f5f9',
    }}>
      {/* Hero */}
      <header style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow effects */}
        <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 400, background: `radial-gradient(ellipse, ${primary}25 0%, transparent 70%)`, pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: 700 }}>
          {profile?.photo && (
            <img
              src={profile.photo}
              alt={profile.name}
              style={{ width: 120, height: 120, borderRadius: '50%', border: `3px solid ${primary}`, objectFit: 'cover', marginBottom: '1.5rem', boxShadow: `0 0 30px ${primary}50` }}
            />
          )}
          {!profile?.photo && (
            <div style={{ width: 120, height: 120, borderRadius: '50%', background: `linear-gradient(135deg, ${primary}, ${secondary})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 700, margin: '0 auto 1.5rem', boxShadow: `0 0 30px ${primary}50` }}>
              {profile?.name?.[0] || '?'}
            </div>
          )}
          <div style={{ display: 'inline-block', background: `${primary}20`, border: `1px solid ${primary}40`, borderRadius: 999, padding: '0.3rem 1rem', fontSize: '0.8rem', color: primary, fontWeight: 600, marginBottom: '1rem', letterSpacing: '0.05em' }}>
            ● Available for opportunities
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem', fontFamily: "'Outfit', sans-serif" }}>
            {profile?.name || 'Your Name'}
          </h1>
          {profile?.headline && (
            <div style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', color: primary, fontWeight: 600, marginBottom: '1.5rem' }}>
              {profile.headline}
            </div>
          )}
          {profile?.bio && (
            <p style={{ color: '#94a3b8', lineHeight: 1.8, maxWidth: 600, margin: '0 auto 2rem', fontSize: '1.05rem' }}>
              {profile.bio}
            </p>
          )}

          {/* Contact row */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.5rem' }}>
            {profile?.contact?.email && <a href={`mailto:${profile.contact.email}`} style={linkStyle(primary)}>✉ {profile.contact.email}</a>}
            {profile?.contact?.location && <span style={tagStyle}> 📍 {profile.contact.location}</span>}
            {profile?.contact?.website && <a href={profile.contact.website} target="_blank" rel="noreferrer" style={linkStyle(primary)}>🌐 Website</a>}
          </div>

          {/* Social */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            {profile?.social?.github && <a href={profile.social.github} target="_blank" rel="noreferrer" className="social-btn" style={socialBtn(primary)}>GitHub</a>}
            {profile?.social?.linkedin && <a href={profile.social.linkedin} target="_blank" rel="noreferrer" style={socialBtn(primary)}>LinkedIn</a>}
            {profile?.social?.twitter && <a href={profile.social.twitter} target="_blank" rel="noreferrer" style={socialBtn(primary)}>Twitter</a>}
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2rem 6rem' }}>
        {/* Skills */}
        {skills.length > 0 && (
          <section style={sectionStyle}>
            <h2 style={sectionHeading(primary)}>Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {skills.map(s => (
                <span key={s._id} style={{
                  background: `${primary}15`,
                  border: `1px solid ${primary}30`,
                  color: '#c7d2fe',
                  padding: '0.4rem 1rem',
                  borderRadius: 999,
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}>
                  {s.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Featured Projects */}
        {(featured.length > 0 ? featured : projects.slice(0, 3)).length > 0 && (
          <section style={sectionStyle}>
            <h2 style={sectionHeading(primary)}>Featured Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {(featured.length > 0 ? featured : projects.slice(0, 3)).map(p => (
                <div key={p._id} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${primary}25`,
                  borderRadius: 16,
                  padding: '1.5rem',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.3s ease',
                }}>
                  <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#f1f5f9' }}>{p.title}</h3>
                  {p.description && <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1rem' }}>{p.description}</p>}
                  {p.techStack?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                      {(Array.isArray(p.techStack) ? p.techStack : String(p.techStack).split(',')).map((t, i) => (
                        <span key={i} style={{ background: `${accent}15`, border: `1px solid ${accent}30`, color: accent, padding: '0.15rem 0.6rem', borderRadius: 999, fontSize: '0.75rem' }}>{String(t).trim()}</span>
                      ))}
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" style={{ ...linkStyle(primary), fontSize: '0.82rem' }}>🌐 Live Demo</a>}
                    {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" style={{ ...linkStyle(accent), fontSize: '0.82rem' }}>📁 GitHub</a>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section style={sectionStyle}>
            <h2 style={sectionHeading(primary)}>Experience</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {experience.map(e => (
                <div key={e._id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '1.5rem', borderLeft: `3px solid ${primary}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{e.role}</div>
                      <div style={{ color: primary, fontWeight: 600, fontSize: '0.9rem' }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                    </div>
                    <div style={{ color: '#64748b', fontSize: '0.82rem' }}>{e.startDate}{e.isCurrent ? ' – Present' : e.endDate ? ` – ${e.endDate}` : ''}</div>
                  </div>
                  {e.description && <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7 }}>{e.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section style={sectionStyle}>
            <h2 style={sectionHeading(primary)}>Education</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {education.map(e => (
                <div key={e._id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '1.25rem', borderLeft: `3px solid ${secondary}` }}>
                  <div style={{ fontWeight: 700 }}>{e.degree}{e.field ? ` in ${e.field}` : ''}</div>
                  <div style={{ color: secondary, fontWeight: 600, fontSize: '0.9rem' }}>{e.school}</div>
                  <div style={{ color: '#64748b', fontSize: '0.82rem', marginTop: '0.25rem' }}>{e.startYear}{e.endYear ? ` – ${e.endYear}` : ''}{e.grade ? ` · ${e.grade}` : ''}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {certs.length > 0 && (
          <section style={sectionStyle}>
            <h2 style={sectionHeading(primary)}>Certifications</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {certs.map(c => (
                <div key={c._id} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${accent}25`, borderRadius: 12, padding: '1rem 1.25rem', minWidth: 220 }}>
                  <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>🏆 {c.name}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{c.issuer}</div>
                  {c.issueDate && <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '0.25rem' }}>{c.issueDate}</div>}
                  {c.credentialUrl && <a href={c.credentialUrl} target="_blank" rel="noreferrer" style={{ ...linkStyle(accent), fontSize: '0.78rem', display: 'block', marginTop: '0.4rem' }}>Verify →</a>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '2rem', textAlign: 'center', color: '#475569', fontSize: '0.8rem' }}>
        Built with <span style={{ color: primary }}>♥</span> using DevFolio
      </footer>
    </div>
  )
}

const sectionStyle = { marginBottom: '4rem' }
const sectionHeading = (color) => ({
  fontFamily: "'Outfit', sans-serif",
  fontSize: '1.75rem',
  fontWeight: 800,
  marginBottom: '1.5rem',
  position: 'relative',
  paddingBottom: '0.75rem',
  borderBottom: `2px solid ${color}30`,
  display: 'inline-block',
})
const linkStyle = (color) => ({
  color,
  textDecoration: 'none',
  fontSize: '0.875rem',
  fontWeight: 500,
  borderBottom: `1px solid ${color}50`,
  paddingBottom: '1px',
  transition: 'opacity 0.2s',
})
const tagStyle = {
  fontSize: '0.82rem',
  color: '#94a3b8',
  display: 'flex',
  alignItems: 'center',
  gap: '0.3rem',
}
const socialBtn = (color) => ({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '0.5rem 1.25rem',
  borderRadius: 999,
  background: `${color}15`,
  border: `1px solid ${color}40`,
  color: '#c7d2fe',
  fontSize: '0.875rem',
  fontWeight: 600,
  textDecoration: 'none',
  transition: 'all 0.2s',
})
