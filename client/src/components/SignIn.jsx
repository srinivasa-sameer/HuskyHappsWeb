import { useNavigate } from 'react-router-dom';
import './SignIn.css';

function SignIn({ variant = 'student', onCreateAccount }) {
  const isCommunity = variant === 'community';
  const navigate = useNavigate();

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

        <form className="signin-form" onSubmit={(e) => e.preventDefault()}>
          <label className="signin-field">
            <input type="email" name="email" placeholder="Email" />
          </label>

          <label className="signin-field muted-field">
            <input type="password" name="password" placeholder="Password" />
          </label>

          {isCommunity && (
            <label className="signin-field">
              <input type="text" name="code" placeholder="Enter Code" />
            </label>
          )}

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
