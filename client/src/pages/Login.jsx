import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet><title>Login — CodeFolio</title></Helmet>
      <div className="cf-auth-page">
        <div className="cf-auth-card">
          <div className="cf-auth-logo">Code<span>Folio</span></div>
          <h1 className="cf-auth-title">Welcome back</h1>
          <p className="cf-auth-sub">Log in to manage your portfolio</p>

          {error && <div className="cf-alert cf-alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="cf-auth-form">
            <div className="cf-field">
              <label>Email</label>
              <input
                id="login-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="you@email.com"
                required
                autoFocus
              />
            </div>
            <div className="cf-field">
              <label>Password</label>
              <input
                id="login-password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                required
              />
            </div>
            <button
              id="login-submit"
              type="submit"
              className="cf-btn cf-btn-primary cf-btn-full"
              disabled={loading}
            >
              {loading ? 'Logging in…' : 'Log In'}
            </button>
          </form>

          <p className="cf-auth-switch">
            Don't have an account? <Link to="/register">Sign up free →</Link>
          </p>

          <div className="cf-auth-demo">
            <p>Try a demo account:</p>
            <button className="cf-btn cf-btn-ghost cf-btn-sm" onClick={() => setForm({ email: 'demo1@codefolio.dev', password: 'Demo@1234' })}>
              Load Demo 1
            </button>
            <button className="cf-btn cf-btn-ghost cf-btn-sm" onClick={() => setForm({ email: 'demo2@codefolio.dev', password: 'Demo@1234' })}>
              Load Demo 2
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
