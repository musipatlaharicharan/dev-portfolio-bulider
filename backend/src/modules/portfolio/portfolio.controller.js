const Portfolio = require('./portfolio.model');
const Profile = require('../profile/profile.model');

const TEMPLATES = [
  {
    id: 'horizon',
    name: 'Horizon',
    description: 'Dark glassmorphism with gradient hero section. Sleek and modern.',
    style: 'dark',
    preview: '/templates/horizon-preview.png',
    themes: [
      { name: 'Indigo', primary: '#6366f1', secondary: '#8b5cf6', accent: '#06b6d4' },
      { name: 'Rose', primary: '#f43f5e', secondary: '#ec4899', accent: '#f97316' },
      { name: 'Emerald', primary: '#10b981', secondary: '#059669', accent: '#3b82f6' },
    ],
  },
  {
    id: 'clarity',
    name: 'Clarity',
    description: 'Clean minimal design with excellent typography. Light and professional.',
    style: 'light',
    preview: '/templates/clarity-preview.png',
    themes: [
      { name: 'Ocean', primary: '#0ea5e9', secondary: '#2563eb', accent: '#06b6d4' },
      { name: 'Forest', primary: '#22c55e', secondary: '#16a34a', accent: '#eab308' },
      { name: 'Slate', primary: '#475569', secondary: '#334155', accent: '#6366f1' },
    ],
  },
  {
    id: 'vivid',
    name: 'Vivid',
    description: 'Bold, colorful card-based layout with striking typography. Stand out.',
    style: 'colorful',
    preview: '/templates/vivid-preview.png',
    themes: [
      { name: 'Neon', primary: '#a855f7', secondary: '#7c3aed', accent: '#22d3ee' },
      { name: 'Sunset', primary: '#f97316', secondary: '#ef4444', accent: '#facc15' },
      { name: 'Candy', primary: '#ec4899', secondary: '#8b5cf6', accent: '#06b6d4' },
    ],
  },
];

// GET /api/portfolio/templates
exports.getTemplates = (req, res) => {
  res.json({ templates: TEMPLATES });
};

// GET /api/portfolio
exports.getPortfolio = async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.user.id });
    if (!portfolio) {
      const slug = req.user.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '');
      portfolio = await Portfolio.create({ userId: req.user.id, slug });
    }
    res.json({ portfolio });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/portfolio/template
exports.selectTemplate = async (req, res) => {
  try {
    const { template, colorTheme } = req.body;
    const validTemplates = TEMPLATES.map((t) => t.id);
    if (template && !validTemplates.includes(template)) {
      return res.status(400).json({ message: 'Invalid template' });
    }
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: req.user.id },
      { ...(template && { selectedTemplate: template }), ...(colorTheme && { colorTheme }) },
      { new: true, upsert: true }
    );
    res.json({ message: 'Template updated', portfolio });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/portfolio/publish
exports.publish = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: req.user.id },
      { isPublished: true, publishedAt: new Date() },
      { new: true }
    );
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json({ message: 'Portfolio published!', slug: portfolio.slug, portfolio });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/portfolio/publish
exports.unpublish = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: req.user.id },
      { isPublished: false },
      { new: true }
    );
    res.json({ message: 'Portfolio unpublished', portfolio });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/portfolio/public/:slug (no auth required)
exports.getPublicPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ slug: req.params.slug, isPublished: true });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found or not published' });

    const profile = await Profile.findOne({ userId: portfolio.userId });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    res.json({ portfolio, profile });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/portfolio/preview (auth required, return own data)
exports.getPreview = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user.id });
    const profile = await Profile.findOne({ userId: req.user.id });
    res.json({ portfolio, profile });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
