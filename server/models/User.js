const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// ── Sub-schemas ──────────────────────────────────────────────────────────────
const projectSchema = new mongoose.Schema(
  {
    title:       { type: String, default: '' },
    description: { type: String, default: '' },
    techStack:   [{ type: String }],
    repoLink:    { type: String, default: '' },
    liveLink:    { type: String, default: '' },
    screenshot:  { type: String, default: '' },
  },
  { _id: true }
);

const portfolioSchema = new mongoose.Schema({
  profile: {
    name:      { type: String, default: '' },
    bio:       { type: String, default: '' },
    role:      { type: String, default: '' },
    avatarUrl: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    socials: {
      github:   { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter:  { type: String, default: '' },
      email:    { type: String, default: '' },
    },
  },
  projects: [projectSchema],
  skills: {
    frontend: [{ type: String }],
    backend:  [{ type: String }],
    devops:   [{ type: String }],
    other:    [{ type: String }],
  },
  templateId: { type: String, default: 'minimalist', enum: ['minimalist', 'cyberpunk'] },
});

// ── Main User Schema ─────────────────────────────────────────────────────────
const userSchema = new mongoose.Schema(
  {
    username:     { type: String, required: true, unique: true, lowercase: true, trim: true, minlength: 3, maxlength: 30 },
    email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    isPro:        { type: Boolean, default: false },
    customDomain: { type: String, default: '', trim: true, lowercase: true },
    portfolio:    { type: portfolioSchema, default: () => ({}) },
  },
  { timestamps: true }
);

// ── Sparse unique index on customDomain ──────────────────────────────────────
// sparse: true means the unique constraint only applies to documents where
// customDomain is set (non-empty), so many users can have '' without conflict.
userSchema.index(
  { customDomain: 1 },
  { unique: true, sparse: true, partialFilterExpression: { customDomain: { $gt: '' } } }
);

// ── Hash password before save ────────────────────────────────────────────────
userSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  this.passwordHash = await bcrypt.hash(this.passwordHash, 12);
  next();
});

// ── Instance method ──────────────────────────────────────────────────────────
userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

module.exports = mongoose.model('User', userSchema);
