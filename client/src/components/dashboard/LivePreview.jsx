import { getTemplate } from '../../utils/templateMap';

export default function LivePreview({ portfolioData }) {
  const TemplateComponent = getTemplate(portfolioData?.templateId);

  return (
    <div className="cf-live-preview-wrapper">
      <div className="cf-live-preview-header">
        <span className="cf-preview-dot red" />
        <span className="cf-preview-dot yellow" />
        <span className="cf-preview-dot green" />
        <span className="cf-preview-url">
          codefolio.app/{portfolioData?.username || 'your-username'}
        </span>
      </div>
      <div className="cf-live-preview-viewport">
        <div className="cf-live-preview-scale">
          <TemplateComponent data={portfolioData} isPreview />
        </div>
      </div>
      <div className="cf-live-preview-footer">
        <span className="cf-live-badge">● LIVE PREVIEW</span>
      </div>
    </div>
  );
}
