import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../lib/api.js';
import './SignIn.css';

function SignIn({ variant = 'student', onCreateAccount }) {
  const isCommunity = variant === 'community';
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { token, user } = await login({ email, password });
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      if (variant === 'community' || user.role === 'creator') {
        navigate('/creator/home');
      } else {
        navigate('/student/home');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  const handleCreateAccount = () => {
    if (onCreateAccount) {
      onCreateAccount();
      return;
    }
    navigate('/choose');
  };

  return (
    <section className="signin">
      <div className="signin-card">
        <div className="signin-header">
          <h1>Welcome Husky!</h1>
          <p>Add your email and create a password</p>
        </div>

        <form className="signin-form" onSubmit={handleSubmit}>
          <label className="signin-field">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="signin-field muted-field">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          {isCommunity && (
            <label className="signin-field">
              <input type="text" name="code" placeholder="Enter Code" />
            </label>
          )}

          {error && <p className="signin-error">{error}</p>}

          <button type="submit" className="signin-btn">
            Sign In
          </button>
        </form>

        <div className="signin-cta">
          <span>Don’t have an account yet?</span>
          <button type="button" className="signin-link" onClick={handleCreateAccount}>
            Create Account
          </button>
        </div>
      </div>
    </section>
  );
}

export default SignIn;
