const User = require('../auth/auth.model');
const Portfolio = require('../portfolio/portfolio.model');

// GET /api/admin/stats
exports.getStats = async (req, res) => {
  try {
    const [totalUsers, activeUsers, publishedPortfolios, portfolios] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      User.countDocuments({ role: 'user', isActive: true }),
      Portfolio.countDocuments({ isPublished: true }),
      Portfolio.find().select('selectedTemplate isPublished createdAt'),
    ]);

    // Template usage
    const templateUsage = portfolios.reduce((acc, p) => {
      const t = p.selectedTemplate || 'horizon';
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {});

    // Recent registrations (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentUsers = await User.countDocuments({ createdAt: { $gte: sevenDaysAgo }, role: 'user' });

    // Recent users list
    const recentUsersList = await User.find({ role: 'user' })
      .select('email isActive lastLogin createdAt')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      stats: {
        totalUsers,
        activeUsers,
        publishedPortfolios,
        recentUsers,
        templateUsage,
      },
      recentUsersList,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/users
exports.getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find({ role: 'user' }).select('-passwordHash -refreshToken').sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments({ role: 'user' }),
    ]);

    res.json({ users, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/users/:id/toggle
exports.toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ message: `User ${user.isActive ? 'activated' : 'deactivated'}`, user: user.toJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
