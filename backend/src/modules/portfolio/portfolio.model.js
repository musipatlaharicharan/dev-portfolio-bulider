const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    selectedTemplate: {
      type: String,
      enum: ['horizon', 'clarity', 'vivid'],
      default: 'horizon',
    },
    colorTheme: {
      primary: { type: String, default: '#6366f1' },
      secondary: { type: String, default: '#8b5cf6' },
      accent: { type: String, default: '#06b6d4' },
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    slug: {
      type: String,
      unique: true,
      sparse: true,
    },
    publishedAt: {
      type: Date,
    },
    customDomain: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
