import { useState, useEffect, useRef, useCallback } from 'react';
import api from '../../utils/api';

export default function CyberpunkTemplate({ data, isPreview }) {
  const { profile = {}, projects = [], skills = {} } = data || {};
  const username = data?.username;
  const canvasRef = useRef(null);
  const [typedRole, setTypedRole] = useState('');
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState(null);
  const [sending, setSending] = useState(false);

  // Typing animation
  useEffect(() => {
    if (isPreview) return;
    const role = profile.role || 'Full Stack Developer';
    let i = 0;
    const interval = setInterval(() => {
      setTypedRole(role.slice(0, ++i));
      if (i >= role.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, [profile.role, isPreview]);

  // Particle canvas
  useEffect(() => {
    if (isPreview || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    const particles = Array.from({ length: Math.floor((W * H) / 20000) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      // Grid
      ctx.strokeStyle = 'rgba(0,229,255,0.04)';
      for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      // Particles
      particles.forEach((p) => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff'; ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [isPreview]);

  const sendContact = useCallback(async (e) => {
    e.preventDefault();
    if (isPreview) return;
    setSending(true);
    setContactStatus(null);
    try {
      await api.post(`/p/${username}/contact`, contact);
      setContactStatus('success');
      setContact({ name: '', email: '', message: '' });
    } catch {
      setContactStatus('error');
    } finally {
      setSending(false);
    }
  }, [isPreview, username, contact]);

  return (
    <div className={`tmpl-cp ${isPreview ? 'tmpl-preview' : ''}`}>
      {!isPreview && <canvas ref={canvasRef} className="tmpl-cp-canvas" />}
      <div className="tmpl-cp-scanlines" />

      {/* NAV */}
      <nav className="tmpl-cp-nav">
        <span className="tmpl-cp-logo">{(profile.name || 'Portfolio').split(' ')[0].toUpperCase()}<span>.</span></span>
        <div className="tmpl-cp-nav-links">
          {['About', 'Projects', 'Skills', 'Contact'].map((s) => (
            <a key={s} href={`#cp-${s.toLowerCase()}`}>// {s.toLowerCase()}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="tmpl-cp-hero" id="cp-about">
        <div className="tmpl-cp-hero-content">
          <p className="tmpl-cp-greeting">// HELLO WORLD — I AM</p>
          <h1 className="tmpl-cp-name">
            {(profile.name || 'YOUR NAME').toUpperCase().split(' ').map((w, i) => (
              <span key={i} className="tmpl-cp-name-word" style={i === 1 ? { color: 'var(--cp-cyan)', textShadow: '0 0 20px var(--cp-cyan)' } : {}}>{w}</span>
            ))}
          </h1>
          <div className="tmpl-cp-role">
            {isPreview ? (profile.role || 'Full Stack Developer') : typedRole}
            {!isPreview && <span className="tmpl-cp-cursor" />}
          </div>
          <div className="tmpl-cp-status">
            <span className="tmpl-cp-status-dot" />
            Available for opportunities
          </div>
          <p className="tmpl-cp-bio">{profile.bio || 'Your bio goes here…'}</p>
          <div className="tmpl-cp-cta">
            <a href="#cp-projects" className="tmpl-cp-btn-primary">// VIEW PROJECTS</a>
            <a href="#cp-contact" className="tmpl-cp-btn-secondary">// HIRE ME</a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="tmpl-cp-btn-green">⬇ RESUME</a>
            )}
          </div>
          <div className="tmpl-cp-socials">
            {profile.socials?.github && (
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="tmpl-cp-social-icon" title="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </a>
            )}
            {profile.socials?.linkedin && (
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="tmpl-cp-social-icon" title="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      {projects.length > 0 && (
        <section className="tmpl-cp-section" id="cp-projects">
          <p className="tmpl-cp-section-label">// PROJECTS</p>
          <h2 className="tmpl-cp-section-title">Featured Work</h2>
          <div className="tmpl-cp-projects-grid">
            {projects.map((p, i) => (
              <div key={i} className="tmpl-cp-project-card">
                <div className="tmpl-cp-project-num">PROJECT_0{i + 1}</div>
                <h3 className="tmpl-cp-project-title">{p.title}</h3>
                <p className="tmpl-cp-project-desc">{p.description}</p>
                <div className="tmpl-cp-tech-tags">
                  {(p.techStack || []).map((t, ti) => <span key={ti} className="tmpl-cp-tech-tag">{t}</span>)}
                </div>
                <div className="tmpl-cp-project-links">
                  {p.repoLink && <a href={p.repoLink} target="_blank" rel="noopener noreferrer" className="tmpl-cp-project-link">⌥ Source</a>}
                  {p.liveLink && <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="tmpl-cp-project-link" style={{ color: 'var(--cp-cyan)' }}>↗ Live Demo</a>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SKILLS */}
      <section className="tmpl-cp-section" id="cp-skills">
        <p className="tmpl-cp-section-label">// TECH_STACK</p>
        <h2 className="tmpl-cp-section-title">Skills &amp; Technologies</h2>
        <div className="tmpl-cp-skills-grid">
          {Object.entries(skills).map(([cat, arr]) =>
            arr.length > 0 ? (
              <div key={cat} className="tmpl-cp-neon-card">
                <div className="tmpl-cp-skill-cat">{cat.toUpperCase()}</div>
                <div className="tmpl-cp-skill-tags">
                  {arr.map((s, i) => <span key={i} className="tmpl-cp-skill-tag">{s}</span>)}
                </div>
              </div>
            ) : null
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section className="tmpl-cp-section" id="cp-contact">
        <p className="tmpl-cp-section-label">// CONTACT</p>
        <h2 className="tmpl-cp-section-title">Get In Touch</h2>
        <div className="tmpl-cp-contact-grid">
          <div className="tmpl-cp-contact-info">
            <h3>Let's Build Something <span style={{ color: 'var(--cp-cyan)' }}>Together</span></h3>
            <p>{profile.socials?.email && <a href={`mailto:${profile.socials.email}`}>{profile.socials.email}</a>}</p>
            {profile.socials?.github && <p><a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub →</a></p>}
            {profile.socials?.linkedin && <p><a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn →</a></p>}
          </div>
          <form className="tmpl-cp-contact-form" onSubmit={sendContact}>
            <div className="tmpl-cp-field-row">
              <div className="tmpl-cp-field-group">
                <label>NAME</label>
                <input
                  value={contact.name}
                  onChange={(e) => setContact((p) => ({ ...p, name: e.target.value }))}
                  placeholder="John Doe"
                  required
                  disabled={sending || isPreview}
                />
              </div>
              <div className="tmpl-cp-field-group">
                <label>EMAIL</label>
                <input
                  value={contact.email}
                  onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))}
                  placeholder="john@company.com"
                  type="email"
                  required
                  disabled={sending || isPreview}
                />
              </div>
            </div>
            <div className="tmpl-cp-field-group">
              <label>MESSAGE</label>
              <textarea
                value={contact.message}
                onChange={(e) => setContact((p) => ({ ...p, message: e.target.value }))}
                rows={5}
                placeholder={isPreview ? 'Contact form — live on your portfolio' : 'Tell me about your project…'}
                required
                disabled={sending || isPreview}
              />
            </div>
            <button
              type="submit"
              className="tmpl-cp-btn-primary"
              disabled={sending || isPreview}
              style={isPreview ? { opacity: 0.5, cursor: 'default' } : undefined}
            >
              {sending ? '// SENDING…' : '// SEND MESSAGE'}
            </button>
            {contactStatus === 'success' && <p className="tmpl-cp-success">✅ Message sent! I'll reply soon.</p>}
            {contactStatus === 'error' && <p className="tmpl-cp-error">❌ Failed to send. Try again.</p>}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="tmpl-cp-footer">
        <span>{profile.name} · Built with <span style={{ color: 'var(--cp-cyan)' }}>CodeFolio</span></span>
      </footer>
    </div>
  );
}
