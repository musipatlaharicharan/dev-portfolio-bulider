const Profile = require('./profile.model');

const getOrCreate = async (userId) => {
  let profile = await Profile.findOne({ userId });
  if (!profile) profile = await Profile.create({ userId });
  return profile;
};

// GET /api/profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    res.json({ profile });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching profile', error: err.message });
  }
};

// PUT /api/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, headline, bio, photo, contact, social } = req.body;
    const profile = await getOrCreate(req.user.id);
    if (name !== undefined) profile.name = name;
    if (headline !== undefined) profile.headline = headline;
    if (bio !== undefined) profile.bio = bio;
    if (photo !== undefined) profile.photo = photo;
    if (contact !== undefined) profile.contact = { ...profile.contact.toObject?.() || profile.contact, ...contact };
    if (social !== undefined) profile.social = { ...profile.social.toObject?.() || profile.social, ...social };
    await profile.save();
    res.json({ message: 'Profile updated', profile });
  } catch (err) {
    res.status(500).json({ message: 'Error updating profile', error: err.message });
  }
};

// --- Education ---
exports.addEducation = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.education.push(req.body);
    await profile.save();
    res.status(201).json({ message: 'Education added', education: profile.education });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateEducation = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    const item = profile.education.id(req.params.id);
    if (!item) return res.status(404).json({ message: 'Education entry not found' });
    Object.assign(item, req.body);
    await profile.save();
    res.json({ message: 'Education updated', education: profile.education });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteEducation = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.education = profile.education.filter((e) => e._id.toString() !== req.params.id);
    await profile.save();
    res.json({ message: 'Education deleted', education: profile.education });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Skills ---
exports.addSkill = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.skills.push(req.body);
    await profile.save();
    res.status(201).json({ message: 'Skill added', skills: profile.skills });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSkill = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    const item = profile.skills.id(req.params.id);
    if (!item) return res.status(404).json({ message: 'Skill not found' });
    Object.assign(item, req.body);
    await profile.save();
    res.json({ message: 'Skill updated', skills: profile.skills });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSkill = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.skills = profile.skills.filter((s) => s._id.toString() !== req.params.id);
    await profile.save();
    res.json({ message: 'Skill deleted', skills: profile.skills });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Experience ---
exports.addExperience = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.experience.push(req.body);
    await profile.save();
    res.status(201).json({ message: 'Experience added', experience: profile.experience });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateExperience = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    const item = profile.experience.id(req.params.id);
    if (!item) return res.status(404).json({ message: 'Experience entry not found' });
    Object.assign(item, req.body);
    await profile.save();
    res.json({ message: 'Experience updated', experience: profile.experience });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteExperience = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.experience = profile.experience.filter((e) => e._id.toString() !== req.params.id);
    await profile.save();
    res.json({ message: 'Experience deleted', experience: profile.experience });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Projects ---
exports.addProject = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.projects.push(req.body);
    await profile.save();
    res.status(201).json({ message: 'Project added', projects: profile.projects });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    const item = profile.projects.id(req.params.id);
    if (!item) return res.status(404).json({ message: 'Project not found' });
    Object.assign(item, req.body);
    await profile.save();
    res.json({ message: 'Project updated', projects: profile.projects });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.projects = profile.projects.filter((p) => p._id.toString() !== req.params.id);
    await profile.save();
    res.json({ message: 'Project deleted', projects: profile.projects });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Certifications ---
exports.addCertification = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.certifications.push(req.body);
    await profile.save();
    res.status(201).json({ message: 'Certification added', certifications: profile.certifications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCertification = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    const item = profile.certifications.id(req.params.id);
    if (!item) return res.status(404).json({ message: 'Certification not found' });
    Object.assign(item, req.body);
    await profile.save();
    res.json({ message: 'Certification updated', certifications: profile.certifications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCertification = async (req, res) => {
  try {
    const profile = await getOrCreate(req.user.id);
    profile.certifications = profile.certifications.filter((c) => c._id.toString() !== req.params.id);
    await profile.save();
    res.json({ message: 'Certification deleted', certifications: profile.certifications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
