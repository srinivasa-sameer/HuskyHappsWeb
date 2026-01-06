import { Outlet } from 'react-router-dom';
import './App.css';
import HeroSection from './components/HeroSection';
import Header from './components/Header';
import Footer from './components/Footer';
import UserTypeChooser from './components/UserTypeChooser';
import StudentSignup from './components/StudentSignup';
import CommunitySignup from './components/CommunitySignup';
import SignIn from './components/SignIn';

function App() {
  return (
    <div className="page">
      <div className="page-inner">
        <Header />
        <div className="header-divider" aria-hidden="true" />
        <main>
          <Outlet />
        </main>
        <div className="footer-divider" aria-hidden="true" />
        <Footer />
      </div>
    </div>
  );
}

export default App;
