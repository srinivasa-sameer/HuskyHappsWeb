import { useNavigate } from 'react-router-dom';
import './CreatorHome.css';
import { FeaturedEventCard, MiniEventCard } from './EventCards.jsx';

const creator = {
  name: '@Husky.club',
  role: 'Student Club',
  followers: 824,
  following: 24,
  about:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  avatar:
    'https://images.unsplash.com/photo-1582719478248-533c8d56c6b7?auto=format&fit=crop&w=400&q=60',
};

const featuredEvents = [
  {
    id: 1,
    title: 'Protothon 6.0',
    time: 'November 22nd 5:00 PM',
    venue: 'Curry Student Center',
    dateDay: '12',
    dateMonth: 'May',
    tags: ['Physical', 'Free'],
    ctaLabel: 'Edit',
    secondary: true,
  },
  {
    id: 2,
    title: 'Meteor 2025 Cohort',
    time: 'September 22nd 4:00 PM',
    venue: 'Curry Student Center',
    dateDay: '12',
    dateMonth: 'May',
    tags: ['Physical', 'Free'],
    ctaLabel: 'Edit',
    secondary: true,
  },
];

const upcomingEvents = [1, 2, 3].map((id) => ({
  id,
  title: 'Dance party at the top of the town',
  subtitle: 'Thur 26 May, 10pm',
  venue: id === 1 ? 'Google meet' : 'Lekki lagos',
  price: id === 1 ? 'Free' : '$30.00',
}));

function CreatorHome() {
  const navigate = useNavigate();

  return (
    <section className="creator-page">
      <div className="creator-top-row">
        <div className="creator-tabs">
          <button
            type="button"
            className="tab-pill tab-create"
            onClick={() => navigate('/creator/create')}
          >
            <span className="plus-icon" aria-hidden="true">
              +
            </span>
            Create Event
          </button>
          <button type="button" className="tab-pill tab-active">
            Home
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/registrations')}
          >
            Registrations
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/analytics')}
          >
            Analytics
          </button>
        </div>
      </div>

      <div className="creator-main">
        <aside className="creator-card">
          <div className="creator-avatar">
            <img src={creator.avatar} alt={creator.name} />
          </div>
          <div className="creator-identity">
            <h3>{creator.name}</h3>
            <p className="creator-role">{creator.role}</p>
          </div>
          <div className="creator-divider" aria-hidden="true" />
          <div className="creator-stats">
            <div className="stat">
              <span className="stat-label">Followers</span>
              <span className="stat-value">{creator.followers}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Following</span>
              <span className="stat-value">{creator.following}</span>
            </div>
          </div>
          <div className="creator-divider" aria-hidden="true" />
          <div className="creator-about">
            <h4>About</h4>
            <p>
              {creator.about}{' '}
              <button type="button" className="link-inline">
                Read More
              </button>
            </p>
          </div>
        </aside>

        <div className="creator-content">
          <div className="section-header">
            <h3>Recently Created</h3>
            <button type="button" className="link-btn">
              See all
            </button>
          </div>

          <div className="featured-grid">
            {featuredEvents.map((card) => (
              <FeaturedEventCard key={card.id} {...card} />
            ))}
          </div>

          <div className="section-header">
            <h3>Upcoming Events</h3>
            <button type="button" className="link-btn">
              See all
            </button>
          </div>

          <div className="upcoming-row">
            {upcomingEvents.map((card) => (
              <MiniEventCard key={card.id} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreatorHome;
