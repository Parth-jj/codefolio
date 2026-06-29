import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="cf-nav">
      <div className="cf-nav-inner">
        <Link to="/" className="cf-nav-logo">
          Code<span>Folio</span>
        </Link>

        <div className="cf-nav-actions">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="cf-btn cf-btn-ghost">Dashboard</Link>
              <a
                href={`/${user?.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cf-btn cf-btn-ghost"
              >
                My Portfolio ↗
              </a>
              <button onClick={handleLogout} className="cf-btn cf-btn-outline">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="cf-btn cf-btn-ghost">Login</Link>
              <Link to="/register" className="cf-btn cf-btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
