import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const FEATURES = [
  { icon: '⚡', title: 'No-Code Builder', desc: 'Fill a form, get a stunning portfolio — no CSS knowledge needed.' },
  { icon: '🎨', title: 'Multiple Templates', desc: 'Choose between Minimalist and Cyberpunk — or more coming soon.' },
  { icon: '🔗', title: 'Vanity URLs', desc: 'Get your own link: codefolio.app/your-name — share it everywhere.' },
  { icon: '🔍', title: 'SEO Optimized', desc: 'Dynamic meta tags mean Google finds you. Your next employer will too.' },
  { icon: '📬', title: 'Built-in Contact', desc: 'Recruiters can message you without ever seeing your real email.' },
  { icon: '🔄', title: 'Live Preview', desc: 'See your changes in real time as you type in the dashboard.' },
];

const DEMOS = [
  { username: 'demo1', template: 'Minimalist', role: 'Frontend Engineer', color: '#6366f1' },
  { username: 'demo2', template: 'Cyberpunk', role: 'Full Stack Engineer', color: '#00e5ff' },
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>CodeFolio — Portfolio Builder for Developers</title>
        <meta name="description" content="CodeFolio is the no-code portfolio CMS for developers. Fill in your details, choose a template, and get a beautiful SEO-ready portfolio with your own vanity URL." />
      </Helmet>

      {/* HERO */}
      <section className="cf-home-hero">
        <div className="cf-home-hero-bg" />
        <div className="cf-home-hero-content">
          <div className="cf-home-badge">🚀 The Developer Portfolio CMS</div>
          <h1 className="cf-home-title">
            Your portfolio,<br />
            <span className="cf-home-title-accent">built in minutes.</span>
          </h1>
          <p className="cf-home-subtitle">
            Stop procrastinating on your personal site. CodeFolio turns your GitHub links, bio, and skills into a stunning, interview-ready portfolio — no code required.
          </p>
          <div className="cf-home-cta">
            <Link to="/register" className="cf-btn cf-btn-primary cf-btn-lg" id="home-get-started">
              Get Started Free →
            </Link>
            <Link to="/demo2" className="cf-btn cf-btn-outline cf-btn-lg">
              See Live Demo
            </Link>
          </div>
          <p className="cf-home-note">Free forever · No credit card · Your URL in 5 minutes</p>
        </div>
      </section>

      {/* DEMO SHOWCASE */}
      <section className="cf-home-section">
        <div className="cf-home-container">
          <p className="cf-home-section-label">LIVE EXAMPLES</p>
          <h2 className="cf-home-section-title">See It In Action</h2>
          <div className="cf-demo-grid">
            {DEMOS.map((d) => (
              <a key={d.username} href={`/${d.username}`} target="_blank" rel="noopener noreferrer" className="cf-demo-card" style={{ '--demo-color': d.color }}>
                <div className="cf-demo-card-preview" data-template={d.username}>
                  <div className="cf-demo-mock-bar" />
                  <div className="cf-demo-mock-body">
                    <div className="cf-demo-mock-title" />
                    <div className="cf-demo-mock-sub" />
                    <div className="cf-demo-mock-tags">
                      <span /><span /><span />
                    </div>
                  </div>
                </div>
                <div className="cf-demo-card-info">
                  <span className="cf-demo-template-badge">{d.template}</span>
                  <h3>{d.role}</h3>
                  <p>View /{d.username} →</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="cf-home-section cf-home-section-alt">
        <div className="cf-home-container">
          <p className="cf-home-section-label">WHY CODEFOLIO</p>
          <h2 className="cf-home-section-title">Everything You Need</h2>
          <div className="cf-features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="cf-feature-card">
                <div className="cf-feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="cf-home-section">
        <div className="cf-home-container">
          <p className="cf-home-section-label">HOW IT WORKS</p>
          <h2 className="cf-home-section-title">3 Steps to Your Portfolio</h2>
          <div className="cf-steps">
            {[
              { n: '01', title: 'Sign Up Free', desc: 'Create your account and claim your vanity URL: codefolio.app/you' },
              { n: '02', title: 'Fill the Builder', desc: 'Add your bio, projects with GitHub links, skills, and certificates.' },
              { n: '03', title: 'Share & Get Hired', desc: 'Put your link on LinkedIn and your resume. Your portfolio is live.' },
            ].map((s) => (
              <div key={s.n} className="cf-step">
                <div className="cf-step-number">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cf-home-cta-banner">
        <div className="cf-home-container" style={{ textAlign: 'center' }}>
          <h2>Ready to get noticed?</h2>
          <p>Join developers who stopped procrastinating and started getting interviews.</p>
          <Link to="/register" className="cf-btn cf-btn-primary cf-btn-lg" id="home-cta-bottom">
            Build My Portfolio →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="cf-footer">
        <div className="cf-home-container">
          <div className="cf-footer-inner">
            <span className="cf-nav-logo">Code<span>Folio</span></span>
            <p className="cf-footer-copy">© 2025 CodeFolio · Built for developers, by developers</p>
          </div>
        </div>
      </footer>
    </>
  );
}
