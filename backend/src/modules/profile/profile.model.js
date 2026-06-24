const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  school: { type: String, required: true },
  degree: { type: String, required: true },
  field: { type: String },
  startYear: { type: String },
  endYear: { type: String },
  grade: { type: String },
  description: { type: String },
});

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate',
  },
  category: { type: String, default: 'General' },
});

const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  location: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  isCurrent: { type: Boolean, default: false },
  description: { type: String },
  technologies: [{ type: String }],
});

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  techStack: [{ type: String }],
  liveUrl: { type: String },
  repoUrl: { type: String },
  image: { type: String },
  featured: { type: Boolean, default: false },
});

const certificationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  issuer: { type: String },
  issueDate: { type: String },
  expiryDate: { type: String },
  credentialId: { type: String },
  credentialUrl: { type: String },
});

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    name: { type: String, default: '' },
    headline: { type: String, default: '' },
    bio: { type: String, default: '' },
    photo: { type: String, default: '' },
    contact: {
      phone: { type: String, default: '' },
      email: { type: String, default: '' },
      location: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    social: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      devto: { type: String, default: '' },
    },
    education: [educationSchema],
    skills: [skillSchema],
    experience: [experienceSchema],
    projects: [projectSchema],
    certifications: [certificationSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
