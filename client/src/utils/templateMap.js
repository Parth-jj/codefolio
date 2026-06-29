import MinimalistTemplate from '../components/templates/MinimalistTemplate';
import CyberpunkTemplate from '../components/templates/CyberpunkTemplate';

export const templateMap = {
  minimalist: MinimalistTemplate,
  cyberpunk: CyberpunkTemplate,
};

export const templateOptions = [
  {
    id: 'minimalist',
    label: 'Minimalist',
    description: 'Clean, professional, light/dark',
    preview: '⬜',
    color: '#6366f1',
  },
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    description: 'Dark, neon, futuristic',
    preview: '🟦',
    color: '#00e5ff',
  },
];

export const getTemplate = (templateId) =>
  templateMap[templateId] || templateMap.minimalist;
