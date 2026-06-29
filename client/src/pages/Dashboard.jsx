import { useState, useCallback, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import ProfileForm from '../components/dashboard/ProfileForm';
import ProjectsForm from '../components/dashboard/ProjectsForm';
import SkillsForm from '../components/dashboard/SkillsForm';
import ThemeSelector from '../components/dashboard/ThemeSelector';
import LivePreview from '../components/dashboard/LivePreview';
import CustomDomainForm from '../components/dashboard/CustomDomainForm';

const TABS = [
  { id: 'profile', label: '👤 Profile' },
  { id: 'projects', label: '🚀 Projects' },
  { id: 'skills', label: '⚡ Skills' },
  { id: 'theme', label: '🎨 Theme' },
  { id: 'settings', label: '⚙️ Settings' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [portfolioData, setPortfolioData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load portfolio on mount
  useEffect(() => {
    api.get('/portfolio')
      .then(({ data }) => setPortfolioData(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Merge partial updates from forms into portfolioData (live preview)
  const handleChange = useCallback((partial) => {
    setPortfolioData((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleThemeChange = useCallback((templateId) => {
    setPortfolioData((prev) => ({ ...prev, templateId }));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/portfolio', portfolioData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert('Failed to save: ' + (err.response?.data?.error || err.message));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="cf-loading-screen">
        <div className="cf-spinner" />
        <p>Loading dashboard…</p>
      </div>
    );
  }

  const previewData = { ...portfolioData, username: user?.username };

  return (
    <>
      <Helmet>
        <title>Dashboard — CodeFolio</title>
      </Helmet>

      <div className="cf-dashboard">
        {/* Dashboard Header */}
        <div className="cf-dashboard-header">
          <div>
            <h1 className="cf-dashboard-title">Portfolio Builder</h1>
            <p className="cf-dashboard-subtitle">
              Your public URL:{' '}
              <a href={`/${user?.username}`} target="_blank" rel="noopener noreferrer" className="cf-dashboard-url">
                codefolio.app/{user?.username}
              </a>
            </p>
          </div>
          <div className="cf-dashboard-actions">
            <a href={`/${user?.username}`} target="_blank" rel="noopener noreferrer" className="cf-btn cf-btn-outline">
              Preview ↗
            </a>
            <button
              className={`cf-btn cf-btn-primary ${saving ? 'cf-btn-loading' : ''}`}
              onClick={handleSave}
              disabled={saving}
              id="save-btn"
            >
              {saving ? 'Saving…' : saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="cf-dashboard-body">
          {/* Left Panel — Editor */}
          <div className="cf-dashboard-editor">
            {/* Tabs */}
            <div className="cf-tabs">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  className={`cf-tab ${activeTab === t.id ? 'cf-tab--active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                  id={`tab-${t.id}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Form Panels */}
            <div className="cf-form-panel">
              {activeTab === 'profile' && (
                <ProfileForm data={portfolioData} onChange={handleChange} />
              )}
              {activeTab === 'projects' && (
                <ProjectsForm data={portfolioData} onChange={handleChange} />
              )}
              {activeTab === 'skills' && (
                <SkillsForm data={portfolioData} onChange={handleChange} />
              )}
              {activeTab === 'theme' && (
                <ThemeSelector current={portfolioData?.templateId} onChange={handleThemeChange} />
              )}
              {activeTab === 'settings' && (
                <CustomDomainForm />
              )}
            </div>
          </div>

          {/* Right Panel — Live Preview */}
          <div className="cf-dashboard-preview">
            <LivePreview portfolioData={previewData} />
          </div>
        </div>
      </div>
    </>
  );
}
