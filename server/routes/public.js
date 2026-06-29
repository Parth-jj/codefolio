const express = require('express');
const User = require('../models/User');
const { sendContactEmail } = require('../utils/mailer');

const router = express.Router();

// ── GET /api/p/resolve-host?host=john.com ── look up user by customDomain ───
// Used by the Host-header middleware in index.js
router.get('/resolve-host', async (req, res) => {
  try {
    const host = (req.query.host || '').trim().toLowerCase().replace(/:\d+$/, '');
    if (!host) return res.status(400).json({ error: 'host query param required' });

    const user = await User.findOne({ customDomain: host }).select('-passwordHash');
    if (!user) return res.status(404).json({ error: 'No portfolio found for this domain' });

    res.json({
      username: user.username,
      isPro: user.isPro,
      customDomain: user.customDomain,
      portfolio: user.portfolio,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/p/:username ── public portfolio fetch ───────────────────────────
router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({
      username: req.params.username.toLowerCase(),
    }).select('-passwordHash');

    if (!user) return res.status(404).json({ error: 'Portfolio not found' });

    res.json({
      username: user.username,
      isPro: user.isPro,
      portfolio: user.portfolio,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/p/:username/contact ── send contact email ─────────────────────
router.post('/:username/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ error: 'name, email and message are required' });

    const user = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!user) return res.status(404).json({ error: 'User not found' });

    await sendContactEmail({
      to: user.email,
      senderName: name,
      senderEmail: email,
      message,
      recipientName: user.portfolio.profile.name || user.username,
      recipientUsername: user.username,
    });

    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Contact email error:', err.message);
    // Don't expose mailer errors to the client in production
    res.status(500).json({ error: 'Failed to send message. Please try again later.' });
  }
});

module.exports = router;
