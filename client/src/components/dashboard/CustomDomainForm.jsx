import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

export default function CustomDomainForm() {
  const { user } = useAuth();
  const [domain, setDomain] = useState('');
  const [saved, setSaved] = useState('');   // currently saved value from DB
  const [status, setStatus] = useState(null); // 'saving' | 'saved' | 'clearing' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  // Load current domain on mount
  useEffect(() => {
    if (!user?.isPro) return;
    api.get('/portfolio/domain')
      .then(({ data }) => {
        setDomain(data.customDomain || '');
        setSaved(data.customDomain || '');
      })
      .catch(() => {});
  }, [user]);

  const handleSave = async () => {
    setStatus('saving');
    setErrorMsg('');
    try {
      const { data } = await api.put('/portfolio/domain', { customDomain: domain.trim() });
      setSaved(data.customDomain);
      setDomain(data.customDomain);
      setStatus('saved');
      setTimeout(() => setStatus(null), 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to save domain.');
      setStatus('error');
    }
  };

  const handleClear = async () => {
    setStatus('clearing');
    setErrorMsg('');
    try {
      await api.put('/portfolio/domain', { customDomain: '' });
      setDomain('');
      setSaved('');
      setStatus('saved');
      setTimeout(() => setStatus(null), 2000);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to clear domain.');
      setStatus('error');
    }
  };

  // ── Pro gate ─────────────────────────────────────────────────────────────────
  if (!user?.isPro) {
    return (
      <div className="cf-form-section">
        <h3 className="cf-form-title">⚙️ Settings</h3>

        <div className="cf-pro-gate">
          <div className="cf-pro-gate-icon">🌐</div>
          <h4 className="cf-pro-gate-title">Custom Domain</h4>
          <p className="cf-pro-gate-desc">
            Map your own domain (e.g. <code>john.com</code>) directly to your portfolio.
            Visitors who go to your domain will see your CodeFolio — no redirects, no branding.
          </p>
          <div className="cf-pro-gate-features">
            <span>✓ Point any domain you own</span>
            <span>✓ Works via CNAME / A record</span>
            <span>✓ Custom domain hides CodeFolio branding</span>
          </div>
          <div className="cf-pro-badge-row">
            <span className="cf-pro-badge">PRO</span>
            <span className="cf-pro-gate-note">Upgrade to unlock custom domains</span>
          </div>
          <button
            className="cf-btn cf-btn-primary"
            id="upgrade-cta"
            onClick={() => alert('Upgrade flow coming soon! Contact us at hello@codefolio.app')}
          >
            Upgrade to Pro →
          </button>
        </div>

        {/* Contact Form SMTP notice */}
        <SmtpNotice />
      </div>
    );
  }

  // ── Pro user UI ───────────────────────────────────────────────────────────────
  return (
    <div className="cf-form-section">
      <h3 className="cf-form-title">⚙️ Settings</h3>

      {/* ── Custom Domain ─────────────────────────────────── */}
      <div className="cf-settings-card">
        <div className="cf-settings-card-header">
          <div>
            <h4 className="cf-settings-card-title">🌐 Custom Domain</h4>
            <p className="cf-settings-card-desc">
              Point your own domain to your portfolio using a CNAME record.
            </p>
          </div>
          <span className="cf-pro-badge">PRO</span>
        </div>

        {saved && (
          <div className="cf-domain-active">
            <span className="cf-domain-active-dot" />
            <span>Active: <strong>{saved}</strong></span>
          </div>
        )}

        <div className="cf-domain-input-row">
          <div className="cf-field" style={{ flex: 1 }}>
            <label>Your Domain</label>
            <input
              id="custom-domain-input"
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value.trim().toLowerCase())}
              placeholder="john.com or portfolio.john.com"
              disabled={status === 'saving' || status === 'clearing'}
            />
          </div>
          <div className="cf-domain-actions">
            <button
              id="save-domain-btn"
              className="cf-btn cf-btn-primary"
              onClick={handleSave}
              disabled={status === 'saving' || status === 'clearing' || domain === saved}
            >
              {status === 'saving' ? 'Saving…' : status === 'saved' && domain === saved ? '✓ Saved!' : 'Save'}
            </button>
            {saved && (
              <button
                id="clear-domain-btn"
                className="cf-btn cf-btn-ghost"
                onClick={handleClear}
                disabled={status === 'saving' || status === 'clearing'}
              >
                {status === 'clearing' ? 'Clearing…' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        {status === 'error' && (
          <div className="cf-alert cf-alert-error" style={{ marginTop: 12 }}>{errorMsg}</div>
        )}

        {/* DNS Instructions */}
        <div className="cf-dns-instructions">
          <h5 className="cf-dns-title">📋 DNS Setup Instructions</h5>
          <ol className="cf-dns-steps">
            <li>Go to your domain registrar (Namecheap, GoDaddy, Cloudflare, etc.)</li>
            <li>
              Add a <strong>CNAME record</strong>:
              <div className="cf-dns-record">
                <div className="cf-dns-row">
                  <span className="cf-dns-col cf-dns-label">Type</span>
                  <span className="cf-dns-col cf-dns-val">CNAME</span>
                </div>
                <div className="cf-dns-row">
                  <span className="cf-dns-col cf-dns-label">Name / Host</span>
                  <span className="cf-dns-col cf-dns-val">@ (or www)</span>
                </div>
                <div className="cf-dns-row">
                  <span className="cf-dns-col cf-dns-label">Value / Target</span>
                  <span className="cf-dns-col cf-dns-val">codefolio.app</span>
                </div>
                <div className="cf-dns-row">
                  <span className="cf-dns-col cf-dns-label">TTL</span>
                  <span className="cf-dns-col cf-dns-val">3600 (or Auto)</span>
                </div>
              </div>
            </li>
            <li>Enter your domain above and click <strong>Save</strong></li>
            <li>DNS changes can take up to 24 hours to propagate worldwide</li>
          </ol>
          <p className="cf-dns-note">
            💡 Visitors to <code>{domain || 'john.com'}</code> will see your portfolio automatically.
            Your email is never exposed.
          </p>
        </div>
      </div>

      {/* SMTP Notice */}
      <SmtpNotice />
    </div>
  );
}

// ── Shared SMTP notice ────────────────────────────────────────────────────────
function SmtpNotice() {
  return (
    <div className="cf-settings-card cf-settings-card-info" style={{ marginTop: 24 }}>
      <h4 className="cf-settings-card-title">📬 Contact Form Email</h4>
      <p className="cf-settings-card-desc">
        Your portfolio's contact form sends messages to your email address via CodeFolio's mailer.
        To enable this, a platform administrator must configure the Gmail SMTP credentials in
        <code> server/.env</code> (<code>SMTP_USER</code> + <code>SMTP_PASS</code>).
      </p>
      <div className="cf-smtp-steps">
        <p><strong>To set up email delivery:</strong></p>
        <ol>
          <li>Go to <a href="https://myaccount.google.com/security" target="_blank" rel="noopener noreferrer">Google Account → Security → App Passwords</a></li>
          <li>Generate a 16-character App Password for "Mail"</li>
          <li>
            Add to <code>server/.env</code>:
            <pre className="cf-code-block">SMTP_USER=your@gmail.com{'\n'}SMTP_PASS=your16charpassword</pre>
          </li>
          <li>Restart the server — contact forms will deliver instantly</li>
        </ol>
      </div>
    </div>
  );
}
