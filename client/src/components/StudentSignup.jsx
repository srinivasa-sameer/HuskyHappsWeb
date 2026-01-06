import { useNavigate } from 'react-router-dom';
import './StudentSignup.css';

function StudentSignup({ onLogin }) {
  const navigate = useNavigate();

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

        <form className="student-form" onSubmit={(e) => e.preventDefault()}>
          <label className="field">
            <input type="text" name="name" placeholder="Name" />
          </label>

          <label className="field">
            <input type="email" name="email" placeholder="Email" />
          </label>

          <label className="field">
            <input type="password" name="password" placeholder="Password" />
          </label>

          <label className="field">
            <input
              type="password"
              name="confirm"
              placeholder="Re-type Password"
            />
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

export default StudentSignup;
