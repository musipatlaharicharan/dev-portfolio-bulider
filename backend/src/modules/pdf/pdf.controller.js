const Profile = require('../profile/profile.model');
const Portfolio = require('../portfolio/portfolio.model');

// GET /api/pdf/resume — generates HTML for PDF and sends it
exports.generateResume = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    const portfolio = await Portfolio.findOne({ userId: req.user.id });
    const primary = portfolio?.colorTheme?.primary || '#6366f1';

    const html = buildResumeHTML(profile, primary);

    // Use puppeteer if available, otherwise return HTML for client-side PDF
    let puppeteer;
    try {
      puppeteer = require('puppeteer');
    } catch {
      // Puppeteer not available — send HTML for client-side printing
      res.setHeader('Content-Type', 'text/html');
      return res.send(html);
    }

    const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdf = await page.pdf({ format: 'A4', printBackground: true, margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' } });
    await browser.close();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${profile.name || 'resume'}-resume.pdf"`);
    res.send(pdf);
  } catch (err) {
    console.error('PDF error:', err);
    res.status(500).json({ message: 'Error generating PDF', error: err.message });
  }
};

function buildResumeHTML(profile, primary = '#6366f1') {
  const skills = (profile.skills || []).map(s => `<span class="skill-tag">${s.name} <small>(${s.level})</small></span>`).join('');
  const education = (profile.education || []).map(e => `
    <div class="entry">
      <div class="entry-header"><strong>${e.degree}${e.field ? ' in ' + e.field : ''}</strong> — ${e.school}</div>
      <div class="entry-meta">${e.startYear || ''} ${e.endYear ? '– ' + e.endYear : ''} ${e.grade ? '| ' + e.grade : ''}</div>
      ${e.description ? `<p>${e.description}</p>` : ''}
    </div>`).join('');

  const experience = (profile.experience || []).map(e => `
    <div class="entry">
      <div class="entry-header"><strong>${e.role}</strong> — ${e.company}</div>
      <div class="entry-meta">${e.startDate || ''} ${e.isCurrent ? '– Present' : e.endDate ? '– ' + e.endDate : ''} ${e.location ? '| ' + e.location : ''}</div>
      ${e.description ? `<p>${e.description}</p>` : ''}
      ${e.technologies?.length ? `<div class="tech-tags">${e.technologies.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    </div>`).join('');

  const projects = (profile.projects || []).map(p => `
    <div class="entry">
      <div class="entry-header"><strong>${p.title}</strong>${p.liveUrl ? ` — <a href="${p.liveUrl}">${p.liveUrl}</a>` : ''}</div>
      ${p.description ? `<p>${p.description}</p>` : ''}
      ${p.techStack?.length ? `<div class="tech-tags">${p.techStack.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    </div>`).join('');

  const certifications = (profile.certifications || []).map(c => `
    <div class="entry">
      <div class="entry-header"><strong>${c.name}</strong> — ${c.issuer || ''}</div>
      <div class="entry-meta">${c.issueDate || ''} ${c.credentialId ? '| ID: ' + c.credentialId : ''}</div>
    </div>`).join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${profile.name || 'Resume'}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; font-size: 13px; color: #1e293b; line-height: 1.6; padding: 32px; }
    h1 { font-size: 26px; font-weight: 700; color: ${primary}; }
    h2 { font-size: 14px; font-weight: 600; color: ${primary}; border-bottom: 2px solid ${primary}; padding-bottom: 4px; margin: 20px 0 10px; text-transform: uppercase; letter-spacing: 0.08em; }
    .headline { font-size: 15px; color: #475569; font-weight: 500; margin-top: 4px; }
    .contact-line { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 8px; font-size: 12px; color: #64748b; }
    .contact-line a { color: ${primary}; text-decoration: none; }
    .entry { margin-bottom: 12px; }
    .entry-header { font-weight: 600; }
    .entry-meta { font-size: 12px; color: #64748b; margin-bottom: 4px; }
    .entry p { color: #374151; }
    .skill-tag { display: inline-block; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 4px; padding: 2px 8px; margin: 2px; font-size: 11px; }
    .tech-tags span { display: inline-block; background: #ede9fe; color: #6d28d9; border-radius: 4px; padding: 1px 6px; margin: 2px; font-size: 11px; }
  </style>
</head>
<body>
  <h1>${profile.name || 'Your Name'}</h1>
  ${profile.headline ? `<div class="headline">${profile.headline}</div>` : ''}
  <div class="contact-line">
    ${profile.contact?.email ? `<span>✉ ${profile.contact.email}</span>` : ''}
    ${profile.contact?.phone ? `<span>📱 ${profile.contact.phone}</span>` : ''}
    ${profile.contact?.location ? `<span>📍 ${profile.contact.location}</span>` : ''}
    ${profile.contact?.website ? `<a href="${profile.contact.website}">${profile.contact.website}</a>` : ''}
    ${profile.social?.github ? `<a href="${profile.social.github}">GitHub</a>` : ''}
    ${profile.social?.linkedin ? `<a href="${profile.social.linkedin}">LinkedIn</a>` : ''}
  </div>

  ${profile.bio ? `<h2>Summary</h2><p>${profile.bio}</p>` : ''}
  ${skills ? `<h2>Skills</h2><div>${skills}</div>` : ''}
  ${experience ? `<h2>Experience</h2>${experience}` : ''}
  ${education ? `<h2>Education</h2>${education}` : ''}
  ${projects ? `<h2>Projects</h2>${projects}` : ''}
  ${certifications ? `<h2>Certifications</h2>${certifications}` : ''}
</body>
</html>`;
}
