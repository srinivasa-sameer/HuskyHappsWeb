import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../lib/api.js';
import './StudentSignup.css';

function StudentSignup({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    try {
      const { token, user } = await signup({
        name: form.name,
        email: form.email,
        password: form.password,
        role: 'student',
      });
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/student/onboarding');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  const handleLogin = () => {
    if (onLogin) {
      onLogin();
      return;
    }
    navigate('/signin/student');
  };

  return (
    <section className="student-signup">
      <div className="student-card">
        <div className="student-header">
          <h1>Welcome Husky!</h1>
          <p>Add your email and create a password</p>
        </div>

        <form className="student-form" onSubmit={handleSubmit}>
          <label className="field">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              required
            />
          </label>

          <label className="field">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              required
            />
          </label>

          <label className="field">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              required
            />
          </label>

          <label className="field">
            <input
              type="password"
              name="confirm"
              placeholder="Re-type Password"
              value={form.confirm}
              onChange={(e) => update('confirm', e.target.value)}
              required
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="create-btn">
            Create Account
          </button>
        </form>

        <div className="login-cta">
          <span>Already have an account?</span>
          <button type="button" className="login-link" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </section>
  );
}

export default StudentSignup;
