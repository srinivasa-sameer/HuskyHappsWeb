import { useNavigate } from 'react-router-dom';
import './HeroSection.css';
import heroImage from '../assets/hero.png';

function HeroSection({ onGetStarted }) {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
      return;
    }
    navigate('/choose');
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>
          <span className="light">Your University</span>
          <span className="accent">Event Companion!</span>
        </h1>
        <p className="subhead">
          Launch your event, connect your circle, and manage tickets all in one
          place.
        </p>
        <button
          id="get-started"
          className="pill primary large"
          type="button"
          onClick={handleGetStarted}
        >
          Get Started
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
