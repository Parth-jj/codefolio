import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

export default function ProfileForm({ data, onChange }) {
  const { register, watch, formState: { errors } } = useForm({
    defaultValues: data?.profile || {},
  });

  // Stream live changes to parent
  useEffect(() => {
    const sub = watch((values) => onChange({ profile: values }));
    return () => sub.unsubscribe();
  }, [watch, onChange]);

  return (
    <div className="cf-form-section">
      <h3 className="cf-form-title">Profile Information</h3>

      <div className="cf-field-row">
        <div className="cf-field">
          <label>Full Name *</label>
          <input {...register('name', { required: true })} placeholder="Parth Jobanputra" />
          {errors.name && <span className="cf-error">Name is required</span>}
        </div>
        <div className="cf-field">
          <label>Role / Tagline *</label>
          <input {...register('role', { required: true })} placeholder="Full Stack Developer" />
        </div>
      </div>

      <div className="cf-field">
        <label>Bio</label>
        <textarea {...register('bio')} rows={4} placeholder="A short bio about yourself..." />
      </div>

      <div className="cf-field-row">
        <div className="cf-field">
          <label>Avatar URL</label>
          <input {...register('avatarUrl')} placeholder="https://..." type="url" />
        </div>
        <div className="cf-field">
          <label>Resume URL</label>
          <input {...register('resumeUrl')} placeholder="https://drive.google.com/..." type="url" />
        </div>
      </div>

      <div className="cf-form-divider" />
      <h4 className="cf-form-subtitle">Social Links</h4>

      <div className="cf-field-row">
        <div className="cf-field">
          <label>GitHub</label>
          <input {...register('socials.github')} placeholder="https://github.com/username" type="url" />
        </div>
        <div className="cf-field">
          <label>LinkedIn</label>
          <input {...register('socials.linkedin')} placeholder="https://linkedin.com/in/username" type="url" />
        </div>
      </div>

      <div className="cf-field-row">
        <div className="cf-field">
          <label>Twitter / X</label>
          <input {...register('socials.twitter')} placeholder="https://twitter.com/username" type="url" />
        </div>
        <div className="cf-field">
          <label>Contact Email</label>
          <input {...register('socials.email')} placeholder="you@email.com" type="email" />
        </div>
      </div>
    </div>
  );
}
