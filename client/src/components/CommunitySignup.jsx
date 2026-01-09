import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../lib/api.js';
import './CommunitySignup.css';

function CommunitySignup({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    clubName: '',
    email: '',
    password: '',
    confirm: '',
    code: '',
  });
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
        name: form.clubName,
        email: form.email,
        password: form.password,
        role: 'creator',
        code: form.code,
      });
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/creator/onboarding');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  const handleLogin = () => {
    if (onLogin) {
      onLogin();
      return;
    }
    navigate('/signin/community');
  };

  return (
    <section className="community-signup">
      <div className="community-card">
        <div className="community-header">
          <h1>Welcome Husky!</h1>
          <p>Add your email and create a password</p>
        </div>

        <form className="community-form" onSubmit={handleSubmit}>
          <label className="field">
            <input
              type="text"
              name="clubName"
              placeholder="Name of your club/community"
              value={form.clubName}
              onChange={(e) => update('clubName', e.target.value)}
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

          <label className="field muted-field">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              required
            />
          </label>

          <label className="field muted-field">
            <input
              type="password"
              name="confirm"
              placeholder="Re-type Password"
              value={form.confirm}
              onChange={(e) => update('confirm', e.target.value)}
              required
            />
          </label>

          <p className="code-note">
            A code will be sent to your @northeastern.edu email if you are a creator
            to verify.
          </p>

          <label className="field">
            <input
              type="text"
              name="code"
              placeholder="Enter Code"
              value={form.code}
              onChange={(e) => update('code', e.target.value)}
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

export default CommunitySignup;
