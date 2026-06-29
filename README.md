# CodeFolio 🚀

> **No-Code Portfolio CMS for Developers** — Build a stunning, SEO-ready portfolio in minutes.

## System Design — Routing Decision

**Hybrid approach: Frontend catch-all + Backend API**

- React Router v6 handles `/`, `/login`, `/register`, `/dashboard` as standard SPA routes.
- `/:username` is the **last route** in `App.jsx` — a React route that fetches `GET /api/p/:username` from the backend.
- Express serves the React SPA (`index.html`) for all non-`/api` routes in production, so vanity URLs work on hard refresh too.
- This means: `/demo1` → React Router matches `/:username` → fetches backend → renders template.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Forms | React Hook Form (with field arrays) |
| SEO | React Helmet Async |
| Routing | React Router v6 |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Email | Nodemailer (Gmail) |
| HTTP Client | Axios |

## Project Structure

```
codefolio/
├── client/                   # React + Vite SPA
│   └── src/
│       ├── components/
│       │   ├── common/       Navbar, ProtectedRoute
│       │   ├── dashboard/    ProfileForm, ProjectsForm, SkillsForm, ThemeSelector, LivePreview
│       │   └── templates/    MinimalistTemplate, CyberpunkTemplate
│       ├── context/          AuthContext (JWT)
│       ├── pages/            Home, Login, Register, Dashboard, PublicPortfolio
│       └── utils/            api.js (axios), templateMap.js
│
└── server/                   # Node.js + Express API
    ├── models/               User.js (Mongoose schema)
    ├── routes/               auth.js, portfolio.js, public.js
    ├── middleware/           auth.js (JWT verify)
    └── utils/                mailer.js, seed.js
```

## Getting Started

### 1. Clone & Install
```bash
git clone <repo-url>
cd codefolio

# Install root devDependencies
npm install

# Install server + client
npm run install:all
```

### 2. Environment Setup
```bash
# Copy the example env file
cp server/.env.example server/.env

# Edit server/.env and fill in:
# - MONGO_URI (MongoDB Atlas connection string)
# - JWT_SECRET (any random string)
# - SMTP_USER + SMTP_PASS (Gmail app password)
```

### 3. Seed Demo Profiles
```bash
npm run seed
# Creates /demo1 (Minimalist) and /demo2 (Cyberpunk) showcase profiles
```

### 4. Run Development
```bash
npm run dev
# Starts both server (port 5000) and client (port 5173) concurrently
```

### 5. Visit
- **App**: http://localhost:5173
- **Demo 1** (Minimalist): http://localhost:5173/demo1
- **Demo 2** (Cyberpunk): http://localhost:5173/demo2
- **API Health**: http://localhost:5000/health

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | ❌ | Create account |
| POST | `/api/auth/login` | ❌ | Login, returns JWT |
| GET | `/api/auth/me` | ✅ | Get current user |
| GET | `/api/portfolio` | ✅ | Get own portfolio |
| PUT | `/api/portfolio` | ✅ | Update portfolio |
| PUT | `/api/portfolio/template` | ✅ | Change template |
| GET | `/api/p/:username` | ❌ | Public portfolio fetch |
| POST | `/api/p/:username/contact` | ❌ | Send contact email |

## Templates

| Template | Theme | Preview URL |
|---|---|---|
| `minimalist` | Clean, white, Inter font | `/demo1` |
| `cyberpunk` | Dark, neon, particle canvas | `/demo2` |

The Template Engine:
```js
// PublicPortfolio.jsx
const PortfolioLayout = templateMap[user.portfolio.templateId] || MinimalistTemplate;
return <PortfolioLayout data={userData} />;
```

## Deployment

- **Frontend**: Vercel (`cd client && npm run build`)
- **Backend**: Render.com (Node.js service, set all env vars)
- **Database**: MongoDB Atlas (free tier)
