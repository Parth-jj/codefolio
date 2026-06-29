const express = require('express');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
router.use(authMiddleware); // All portfolio routes require auth

// ── GET /api/portfolio ── get own portfolio ───────────────────────────────────
router.get('/', async (req, res) => {
  try {
    res.json(req.user.portfolio);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PUT /api/portfolio ── update full portfolio ──────────────────────────────
router.put('/', async (req, res) => {
  try {
    const { profile, projects, skills, templateId } = req.body;
    const update = {};
    if (profile !== undefined)    update['portfolio.profile'] = profile;
    if (projects !== undefined)   update['portfolio.projects'] = projects;
    if (skills !== undefined)     update['portfolio.skills'] = skills;
    if (templateId !== undefined) update['portfolio.templateId'] = templateId;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: update },
      { new: true, runValidators: true }
    );
    res.json(user.portfolio);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PUT /api/portfolio/template ── change template only ─────────────────────
router.put('/template', async (req, res) => {
  try {
    const { templateId } = req.body;
    if (!['minimalist', 'cyberpunk'].includes(templateId))
      return res.status(400).json({ error: 'Invalid templateId' });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { 'portfolio.templateId': templateId } },
      { new: true }
    );
    res.json({ templateId: user.portfolio.templateId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/portfolio/domain ── get current custom domain ───────────────────
router.get('/domain', async (req, res) => {
  try {
    res.json({ customDomain: req.user.customDomain || '' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PUT /api/portfolio/domain ── set / clear custom domain (Pro only) ────────
const DOMAIN_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;

router.put('/domain', async (req, res) => {
  try {
    if (!req.user.isPro)
      return res.status(403).json({ error: 'Custom domains are a Pro feature. Upgrade to unlock.' });

    const raw = (req.body.customDomain || '').trim().toLowerCase();

    // Allow clearing the domain
    if (raw === '') {
      await User.findByIdAndUpdate(req.user._id, { $set: { customDomain: '' } });
      return res.json({ customDomain: '' });
    }

    // Strip protocol/path if accidentally included
    const cleaned = raw.replace(/^https?:\/\//, '').replace(/\/.*$/, '');

    if (!DOMAIN_RE.test(cleaned))
      return res.status(400).json({ error: 'Invalid domain format. Enter a plain domain like john.com' });

    // Check for conflicts with another user
    const conflict = await User.findOne({
      customDomain: cleaned,
      _id: { $ne: req.user._id },
    });
    if (conflict)
      return res.status(409).json({ error: 'This domain is already registered by another user.' });

    await User.findByIdAndUpdate(req.user._id, { $set: { customDomain: cleaned } });
    res.json({ customDomain: cleaned });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
