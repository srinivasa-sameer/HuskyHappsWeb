import { useNavigate } from 'react-router-dom';
import studentIcon from '../assets/student.svg';
import communityIcon from '../assets/community.svg';
import UserTypeCard from './UserTypeCard';
import './UserTypeChooser.css';

function UserTypeChooser({ onSelect }) {
  const navigate = useNavigate();

  const handleSelect = (value) => {
    if (onSelect) {
      onSelect(value);
      return;
    }
    if (value === 'student') {
      navigate('/signup/student');
    } else if (value === 'community') {
      navigate('/signup/community');
    }
  };

  const userTypes = [
    {
      title: 'Student',
      description: 'Can access events.',
      icon: studentIcon,
      accent: false,
      value: 'student',
    },
    {
      title: 'Community',
      description: 'Can create and post events.',
      icon: communityIcon,
      accent: true,
      value: 'community',
    },
  ];

  return (
    <section className="chooser">
      <div className="chooser-card">
        <div className="chooser-header">
          <h1>Welcome Husky!</h1>
          <p>Choose one</p>
        </div>

        <div className="user-type-grid">
          {userTypes.map((user) => (
            <UserTypeCard
              key={user.title}
              title={user.title}
              description={user.description}
              icon={user.icon}
              accent={user.accent}
              onSelect={() => handleSelect(user.value)}
            />
          ))}
        </div>

        <button
          className="guest-link"
          type="button"
          onClick={() => navigate('/guest')}
        >
          Continue as Guest
        </button>
      </div>
    </section>
  );
}

export default UserTypeChooser;
