const User = require('../modules/auth/auth.model');

const seedAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@devportfolio.com';
    const existing = await User.findOne({ email: adminEmail });
    if (!existing) {
      const admin = new User({
        email: adminEmail,
        passwordHash: process.env.ADMIN_PASSWORD || 'Admin@1234',
        role: 'admin',
      });
      await admin.save();
      console.log(`✅ Admin user seeded: ${adminEmail}`);
    }
  } catch (err) {
    console.error('Seed admin error:', err.message);
  }
};

module.exports = seedAdmin;
