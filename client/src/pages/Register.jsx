import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/register', form);
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet><title>Sign Up — CodeFolio</title></Helmet>
      <div className="cf-auth-page">
        <div className="cf-auth-card">
          <div className="cf-auth-logo">Code<span>Folio</span></div>
          <h1 className="cf-auth-title">Create your portfolio</h1>
          <p className="cf-auth-sub">Free forever. No credit card required.</p>

          {error && <div className="cf-alert cf-alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="cf-auth-form">
            <div className="cf-field">
              <label>Username <span className="cf-hint">(this becomes your URL: codefolio.app/username)</span></label>
              <input
                id="reg-username"
                type="text"
                value={form.username}
                onChange={(e) => setForm((p) => ({ ...p, username: e.target.value.toLowerCase().replace(/\s/g, '') }))}
                placeholder="your-username"
                minLength={3}
                maxLength={30}
                pattern="[-a-zA-Z0-9_]+"
                required
                autoFocus
              />
            </div>
            <div className="cf-field">
              <label>Email</label>
              <input
                id="reg-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="you@email.com"
                required
              />
            </div>
            <div className="cf-field">
              <label>Password</label>
              <input
                id="reg-password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="Minimum 6 characters"
                minLength={6}
                required
              />
            </div>
            <button
              id="reg-submit"
              type="submit"
              className="cf-btn cf-btn-primary cf-btn-full"
              disabled={loading}
            >
              {loading ? 'Creating account…' : 'Create Portfolio →'}
            </button>
          </form>

          <p className="cf-auth-switch">
            Already have an account? <Link to="/login">Log in →</Link>
          </p>
        </div>
      </div>
    </>
  );
}
