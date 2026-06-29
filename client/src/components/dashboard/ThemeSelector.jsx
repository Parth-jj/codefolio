import { templateOptions } from '../../utils/templateMap';

export default function ThemeSelector({ current, onChange }) {
  return (
    <div className="cf-form-section">
      <h3 className="cf-form-title">Choose Your Template</h3>
      <p className="cf-form-hint">This controls how your public portfolio looks to visitors.</p>

      <div className="cf-theme-grid">
        {templateOptions.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`cf-theme-card ${current === t.id ? 'cf-theme-card--active' : ''}`}
            onClick={() => onChange(t.id)}
            style={{ '--theme-color': t.color }}
          >
            <div className="cf-theme-preview" data-theme={t.id}>
              <div className="cf-theme-preview-bar" />
              <div className="cf-theme-preview-content">
                <div className="cf-theme-preview-line cf-line-title" />
                <div className="cf-theme-preview-line cf-line-sub" />
                <div className="cf-theme-preview-line cf-line-sub" />
                <div className="cf-theme-preview-btn" />
              </div>
            </div>
            <div className="cf-theme-info">
              <span className="cf-theme-name">{t.label}</span>
              <span className="cf-theme-desc">{t.description}</span>
            </div>
            {current === t.id && <span className="cf-theme-badge">✓ Active</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
