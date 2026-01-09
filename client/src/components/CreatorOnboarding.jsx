import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CommunitySignup.css';
import { updateProfile } from '../lib/api.js';

function CreatorOnboarding() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    level: 'undergrad',
    avatarUrl: '',
    clubDescription: '',
  });
  const [error, setError] = useState('');

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await updateProfile({
        subtitle: form.level === 'grad' ? 'Graduate Club' : 'Undergraduate Club',
        level: form.level,
        avatarUrl: form.avatarUrl,
        clubDescription: form.clubDescription,
      });
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/creator/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile');
    }
  };

  return (
    <section className="community-signup">
      <div className="community-card">
        <div className="community-header">
          <h1>Club profile</h1>
          <p>Tell students about your club and add a profile picture</p>
        </div>

        <form className="community-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Club level</span>
            <select
              name="level"
              value={form.level}
              onChange={(e) => update('level', e.target.value)}
            >
              <option value="undergrad">Undergrad Student Club</option>
              <option value="grad">Grad Student Club</option>
            </select>
          </label>

          <label className="field">
            <span className="field-label">Profile picture URL</span>
            <input
              type="url"
              name="avatarUrl"
              placeholder="https://..."
              value={form.avatarUrl}
              onChange={(e) => update('avatarUrl', e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field-label">About the club</span>
            <textarea
              name="clubDescription"
              placeholder="Tell students what your club is about"
              value={form.clubDescription}
              onChange={(e) => update('clubDescription', e.target.value)}
              rows={4}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="create-btn">
            Save and Continue
          </button>
        </form>
      </div>
    </section>
  );
}

export default CreatorOnboarding;
