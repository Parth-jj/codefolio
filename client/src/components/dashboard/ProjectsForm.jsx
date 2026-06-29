import { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';

const emptyProject = {
  title: '', description: '', techStack: [], repoLink: '', liveLink: '', screenshot: '',
};

export default function ProjectsForm({ data, onChange }) {
  const { register, watch, control, setValue } = useForm({
    defaultValues: { projects: data?.projects?.length ? data.projects : [emptyProject] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'projects' });

  useEffect(() => {
    const sub = watch((values) => onChange({ projects: values.projects }));
    return () => sub.unsubscribe();
  }, [watch, onChange]);

  const handleTechInput = (index, e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = e.target.value.trim().replace(/,$/, '');
      if (!val) return;
      const current = watch(`projects.${index}.techStack`) || [];
      if (!current.includes(val)) {
        setValue(`projects.${index}.techStack`, [...current, val]);
      }
      e.target.value = '';
    }
  };

  const removeTech = (projectIdx, techIdx) => {
    const current = watch(`projects.${projectIdx}.techStack`) || [];
    setValue(`projects.${projectIdx}.techStack`, current.filter((_, i) => i !== techIdx));
  };

  return (
    <div className="cf-form-section">
      <div className="cf-form-header">
        <h3 className="cf-form-title">Projects</h3>
        <button type="button" className="cf-btn cf-btn-primary cf-btn-sm" onClick={() => append(emptyProject)}>
          + Add Project
        </button>
      </div>

      {fields.map((field, idx) => (
        <div key={field.id} className="cf-project-card">
          <div className="cf-project-card-header">
            <span className="cf-project-num">Project {idx + 1}</span>
            {fields.length > 1 && (
              <button type="button" className="cf-btn-remove" onClick={() => remove(idx)}>✕ Remove</button>
            )}
          </div>

          <div className="cf-field-row">
            <div className="cf-field">
              <label>Title *</label>
              <input {...register(`projects.${idx}.title`)} placeholder="My Awesome Project" />
            </div>
            <div className="cf-field">
              <label>Screenshot URL</label>
              <input {...register(`projects.${idx}.screenshot`)} placeholder="https://..." type="url" />
            </div>
          </div>

          <div className="cf-field">
            <label>Description</label>
            <textarea {...register(`projects.${idx}.description`)} rows={3} placeholder="What does this project do?" />
          </div>

          <div className="cf-field">
            <label>Tech Stack <span className="cf-hint">(press Enter or comma to add)</span></label>
            <div className="cf-tag-input">
              {(watch(`projects.${idx}.techStack`) || []).map((tech, ti) => (
                <span key={ti} className="cf-tag">
                  {tech}
                  <button type="button" onClick={() => removeTech(idx, ti)}>×</button>
                </span>
              ))}
              <input
                placeholder="React, Node.js…"
                onKeyDown={(e) => handleTechInput(idx, e)}
                className="cf-tag-input-field"
              />
            </div>
          </div>

          <div className="cf-field-row">
            <div className="cf-field">
              <label>Repo Link</label>
              <input {...register(`projects.${idx}.repoLink`)} placeholder="https://github.com/..." type="url" />
            </div>
            <div className="cf-field">
              <label>Live Link</label>
              <input {...register(`projects.${idx}.liveLink`)} placeholder="https://myapp.com" type="url" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
