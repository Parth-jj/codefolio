import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import api from '../utils/api';
import { getTemplate } from '../utils/templateMap';

// Hostnames that belong to the CodeFolio platform itself
const PLATFORM_HOSTS = new Set(['localhost', 'codefolio.app', 'www.codefolio.app']);

export default function PublicPortfolio() {
  const { username: paramUsername } = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const hostname = window.location.hostname;
    const isCustomDomain = !PLATFORM_HOSTS.has(hostname);

    const fetchPortfolio = async () => {
      try {
        let username = paramUsername;

        if (isCustomDomain) {
          // Resolve which user owns this custom domain
          const { data: resolved } = await api.get(`/p/resolve-host?host=${hostname}`);
          username = resolved.username;
        }

        if (!username) {
          setNotFound(true);
          return;
        }

        const { data } = await api.get(`/p/${username}`);
        setUserData(data);
      } catch (err) {
        if (err.response?.status === 404) setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [paramUsername]);

  if (loading) {
    return (
      <div className="cf-loading-screen">
        <div className="cf-spinner" />
        <p>Loading portfolio…</p>
      </div>
    );
  }

  if (notFound || !userData) {
    return (
      <div className="cf-not-found">
        <h1>404</h1>
        <p>Portfolio <strong>/{paramUsername}</strong> not found.</p>
        <a href="/" className="cf-btn cf-btn-primary">← Back to CodeFolio</a>
      </div>
    );
  }

  // ── Core Template Engine Logic ────────────────────────────────────────────
  const PortfolioLayout = getTemplate(userData.portfolio?.templateId);
  const profile = userData.portfolio?.profile || {};
  const pageTitle = `${profile.name || userData.username} | ${profile.role || 'Portfolio'} — CodeFolio`;
  const metaDescription = profile.bio || `Check out ${profile.name || userData.username}'s developer portfolio on CodeFolio.`;

  return (
    <>
      {/* SEO — React Helmet */}
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        {profile.avatarUrl && <meta property="og:image" content={profile.avatarUrl} />}
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${window.location.origin}/${userData.username}`} />
      </Helmet>

      <PortfolioLayout data={{ ...userData.portfolio, username: userData.username }} />
    </>
  );
}

