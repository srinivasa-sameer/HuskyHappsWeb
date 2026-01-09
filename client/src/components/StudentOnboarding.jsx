import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './StudentSignup.css';
import { updateProfile } from '../lib/api.js';

function StudentOnboarding() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    course: '',
    gradDate: '',
    avatarUrl: '',
  });
  const [error, setError] = useState('');

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await updateProfile({
        subtitle: form.course,
        course: form.course,
        gradDate: form.gradDate,
        avatarUrl: form.avatarUrl,
      });
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/student/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile');
    }
  };

  return (
    <section className="student-signup">
      <div className="student-card">
        <div className="student-header">
          <h1>Complete your profile</h1>
          <p>Add your program, graduation date, and a profile photo</p>
        </div>

        <form className="student-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Course / Major</span>
            <input
              type="text"
              name="course"
              placeholder="Course / Major"
              value={form.course}
              onChange={(e) => update('course', e.target.value)}
              required
            />
          </label>

          <label className="field">
            <span className="field-label">Graduation Date</span>
            <input
              type="month"
              name="gradDate"
              placeholder="Graduation Date (MM/YYYY)"
              value={form.gradDate}
              onChange={(e) => update('gradDate', e.target.value)}
              required
            />
          </label>

          <label className="field">
            <span className="field-label">Profile picture URL</span>
            <input
              type="url"
              name="avatarUrl"
              placeholder="Profile picture URL"
              value={form.avatarUrl}
              onChange={(e) => update('avatarUrl', e.target.value)}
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

export default StudentOnboarding;
