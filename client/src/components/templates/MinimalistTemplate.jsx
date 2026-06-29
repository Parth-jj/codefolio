import { useState, useCallback } from 'react';
import api from '../../utils/api';

export default function MinimalistTemplate({ data, isPreview }) {
  const { profile = {}, projects = [], skills = {}, templateId } = data || {};
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState(null); // 'success' | 'error' | null
  const [sending, setSending] = useState(false);
  const username = data?.username;

  const sendContact = useCallback(async (e) => {
    e.preventDefault();
    if (isPreview) return; // never fire in dashboard preview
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

  const allSkills = [
    ...(skills.frontend || []),
    ...(skills.backend || []),
    ...(skills.devops || []),
    ...(skills.other || []),
  ];

  return (
    <div className={`tmpl-min ${isPreview ? 'tmpl-preview' : ''}`}>
      {/* NAV */}
      <nav className="tmpl-min-nav">
        <span className="tmpl-min-logo">{profile.name || 'Portfolio'}</span>
        <div className="tmpl-min-nav-links">
          {['About', 'Projects', 'Skills', 'Contact'].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="tmpl-min-hero" id="about">
        {profile.avatarUrl && (
          <img src={profile.avatarUrl} alt={profile.name} className="tmpl-min-avatar" />
        )}
        <div className="tmpl-min-hero-text">
          <p className="tmpl-min-greeting">Hello, I'm</p>
          <h1 className="tmpl-min-name">{profile.name || 'Your Name'}</h1>
          <h2 className="tmpl-min-role">{profile.role || 'Full Stack Developer'}</h2>
          <p className="tmpl-min-bio">{profile.bio || 'Your bio here…'}</p>
          <div className="tmpl-min-actions">
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="tmpl-min-btn-primary">
                Download Resume
              </a>
            )}
            <a href="#contact" className="tmpl-min-btn-outline">Get In Touch</a>
          </div>
          <div className="tmpl-min-socials">
            {profile.socials?.github && (
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" title="GitHub">
                <GithubIcon />
              </a>
            )}
            {profile.socials?.linkedin && (
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <LinkedInIcon />
              </a>
            )}
            {profile.socials?.twitter && (
              <a href={profile.socials.twitter} target="_blank" rel="noopener noreferrer" title="Twitter">
                <TwitterIcon />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      {projects.length > 0 && (
        <section className="tmpl-min-section" id="projects">
          <h2 className="tmpl-min-section-title">Projects</h2>
          <p className="tmpl-min-section-sub">A selection of my recent work</p>
          <div className="tmpl-min-projects-grid">
            {projects.map((p, i) => (
              <div key={i} className="tmpl-min-project-card">
                {p.screenshot && (
                  <img src={p.screenshot} alt={p.title} className="tmpl-min-project-img" />
                )}
                <div className="tmpl-min-project-body">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tmpl-min-tech-tags">
                    {(p.techStack || []).map((t, ti) => (
                      <span key={ti} className="tmpl-min-tech-tag">{t}</span>
                    ))}
                  </div>
                  <div className="tmpl-min-project-links">
                    {p.repoLink && <a href={p.repoLink} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
                    {p.liveLink && <a href={p.liveLink} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SKILLS */}
      {allSkills.length > 0 && (
        <section className="tmpl-min-section tmpl-min-section-alt" id="skills">
          <h2 className="tmpl-min-section-title">Skills</h2>
          <div className="tmpl-min-skills-wrap">
            {Object.entries(skills).map(([cat, arr]) =>
              arr.length > 0 ? (
                <div key={cat} className="tmpl-min-skill-group">
                  <h4 className="tmpl-min-skill-cat">{cat.charAt(0).toUpperCase() + cat.slice(1)}</h4>
                  <div className="tmpl-min-skill-tags">
                    {arr.map((s, i) => <span key={i} className="tmpl-min-skill-tag">{s}</span>)}
                  </div>
                </div>
              ) : null
            )}
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section className="tmpl-min-section" id="contact">
        <h2 className="tmpl-min-section-title">Get In Touch</h2>
        <p className="tmpl-min-section-sub">Have a project or opportunity? I'd love to hear from you.</p>
        <form className="tmpl-min-contact-form" onSubmit={sendContact}>
          <div className="tmpl-min-field-row">
            <input
              value={contact.name}
              onChange={(e) => setContact((p) => ({ ...p, name: e.target.value }))}
              placeholder="Your Name"
              required
              disabled={sending || isPreview}
            />
            <input
              value={contact.email}
              onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))}
              placeholder="Your Email"
              type="email"
              required
              disabled={sending || isPreview}
            />
          </div>
          <textarea
            value={contact.message}
            onChange={(e) => setContact((p) => ({ ...p, message: e.target.value }))}
            placeholder={isPreview ? 'Contact form — live on your portfolio' : 'Your message…'}
            rows={5}
            required
            disabled={sending || isPreview}
          />
          <button
            type="submit"
            className="tmpl-min-btn-primary"
            disabled={sending || isPreview}
            style={isPreview ? { opacity: 0.5, cursor: 'default' } : undefined}
          >
            {sending ? 'Sending…' : 'Send Message'}
          </button>
          {contactStatus === 'success' && <p className="tmpl-min-success">✅ Message sent! I'll reply soon.</p>}
          {contactStatus === 'error' && <p className="tmpl-min-error">❌ Something went wrong. Please try again.</p>}
        </form>
      </section>

      {/* FOOTER */}
      <footer className="tmpl-min-footer">
        <p>Built with <strong>CodeFolio</strong> · {profile.name}</p>
        <p className="tmpl-min-footer-sub">
          {profile.socials?.email && <a href={`mailto:${profile.socials.email}`}>{profile.socials.email}</a>}
        </p>
      </footer>
    </div>
  );
}

// Icon components
const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);
