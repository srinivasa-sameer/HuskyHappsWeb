import { useNavigate } from 'react-router-dom';
import './CommunitySignup.css';

function CommunitySignup({ onLogin }) {
  const navigate = useNavigate();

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

        <form className="community-form" onSubmit={(e) => e.preventDefault()}>
          <label className="field">
            <input
              type="text"
              name="clubName"
              placeholder="Name of your club/community"
            />
          </label>

          <label className="field">
            <input type="email" name="email" placeholder="Email" />
          </label>

          <label className="field muted-field">
            <input type="password" name="password" placeholder="Password" />
          </label>

          <label className="field muted-field">
            <input
              type="password"
              name="confirm"
              placeholder="Re-type Password"
            />
          </label>

          <p className="code-note">
            A code will be sent to your @northeastern.edu email if you are a creator
            to verify.
          </p>

          <label className="field">
            <input type="text" name="code" placeholder="Enter Code" />
          </label>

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
