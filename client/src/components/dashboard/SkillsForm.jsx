import { useState } from 'react';

const CATEGORIES = ['frontend', 'backend', 'devops', 'other'];
const CATEGORY_LABELS = {
  frontend: '⚡ Frontend',
  backend: '🖥 Backend',
  devops: '☁ DevOps & Cloud',
  other: '🔧 Other',
};

export default function SkillsForm({ data, onChange }) {
  const [skills, setSkills] = useState(
    data?.skills || { frontend: [], backend: [], devops: [], other: [] }
  );
  const [inputs, setInputs] = useState({ frontend: '', backend: '', devops: '', other: '' });

  const addSkill = (cat, value) => {
    const val = value.trim();
    if (!val || skills[cat].includes(val)) return;
    const updated = { ...skills, [cat]: [...skills[cat], val] };
    setSkills(updated);
    onChange({ skills: updated });
  };

  const removeSkill = (cat, idx) => {
    const updated = { ...skills, [cat]: skills[cat].filter((_, i) => i !== idx) };
    setSkills(updated);
    onChange({ skills: updated });
  };

  const handleKeyDown = (cat, e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill(cat, inputs[cat]);
      setInputs((p) => ({ ...p, [cat]: '' }));
    }
  };

  return (
    <div className="cf-form-section">
      <h3 className="cf-form-title">Skills &amp; Technologies</h3>
      <p className="cf-form-hint">Press <kbd>Enter</kbd> or <kbd>,</kbd> after each skill to add it</p>

      <div className="cf-skills-grid">
        {CATEGORIES.map((cat) => (
          <div key={cat} className="cf-skill-category">
            <label className="cf-skill-cat-label">{CATEGORY_LABELS[cat]}</label>
            <div className="cf-tag-input">
              {skills[cat].map((skill, idx) => (
                <span key={idx} className="cf-tag cf-tag-skill">
                  {skill}
                  <button type="button" onClick={() => removeSkill(cat, idx)}>×</button>
                </span>
              ))}
              <input
                value={inputs[cat]}
                onChange={(e) => setInputs((p) => ({ ...p, [cat]: e.target.value }))}
                onKeyDown={(e) => handleKeyDown(cat, e)}
                onBlur={() => { if (inputs[cat]) { addSkill(cat, inputs[cat]); setInputs((p) => ({ ...p, [cat]: '' })); } }}
                placeholder={`Add ${cat} skill…`}
                className="cf-tag-input-field"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
