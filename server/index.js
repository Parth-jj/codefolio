require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const portfolioRoutes = require('./routes/portfolio');
const publicRoutes = require('./routes/public');
const User = require('./models/User');

const app = express();

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. curl / Postman)
    if (!origin) return callback(null, true);
    // In production, enforce CLIENT_URL exactly
    if (process.env.NODE_ENV === 'production') {
      return origin === process.env.CLIENT_URL
        ? callback(null, true)
        : callback(new Error('Not allowed by CORS'));
    }
    // In development, allow any localhost or 127.0.0.1 regardless of port
    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));

// ── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/p', publicRoutes);

// ── Custom Domain middleware ─────────────────────────────────────────────────
// Intercepts requests arriving on a non-platform Host (i.e. a user's own domain)
// and rewrites them so the public portfolio route handles it transparently.
const APP_HOSTS = new Set([
  'localhost',
  'codefolio.app',
  'www.codefolio.app',
]);

app.use(async (req, res, next) => {
  // Only intercept non-API, non-health requests from custom domains
  if (req.path.startsWith('/api/') || req.path === '/health') return next();

  const rawHost = (req.headers.host || '').split(':')[0].toLowerCase();
  if (!rawHost || APP_HOSTS.has(rawHost)) return next();

  try {
    const user = await User.findOne({ customDomain: rawHost }).select('username isPro portfolio');
    if (!user) {
      return res.status(404).send(`
        <!doctype html><html><head>
          <title>404 — CodeFolio</title>
          <style>body{font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f8fafc;color:#0f172a;text-align:center}</style>
        </head><body>
          <div><h1 style="font-size:5rem;color:#6366f1;margin:0">404</h1>
          <p style="color:#64748b">No portfolio found for <strong>${rawHost}</strong></p>
          <a href="https://codefolio.app" style="color:#6366f1">← Back to CodeFolio</a></div>
        </body></html>
      `);
    }
    // Rewrite to the public portfolio API endpoint and return JSON
    req.url = `/api/p/${user.username}`;
    return next();
  } catch (err) {
    return next(err);
  }
});

app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// ── 404 handler ─────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

// ── Error handler ───────────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// ── Connect & Start ─────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () =>
      console.log(`🚀 CodeFolio server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
