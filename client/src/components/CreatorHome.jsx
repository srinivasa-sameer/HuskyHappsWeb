import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatorHome.css';
import { FeaturedEventCard, MiniEventCard } from './EventCards.jsx';
import { fetchMe, getStoredUser, listEvents } from '../lib/api.js';
import { toFeaturedCard, toMiniCard } from '../lib/formatters.js';

function CreatorHome() {
  const navigate = useNavigate();
  const [creator, setCreator] = useState(() => getStoredUser());
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const user = await fetchMe();
        const userId = user.id || user._id;
        setCreator({
          name: user.name,
          role: user.role === 'creator' ? 'Student Club' : user.role,
          followers: user.followersCount ?? 0,
          following: user.followingCount ?? 0,
          about: user.clubDescription || user.subtitle || 'Welcome back!',
          level:
            user.level === 'grad'
              ? 'Graduate Student Club'
              : user.level === 'undergrad'
                ? 'Undergraduate Student Club'
                : '',
          avatar: user.avatarUrl,
          avatarColor: user.avatarColor,
        });
        localStorage.setItem('user', JSON.stringify(user));

        const events = await listEvents({ createdBy: userId, limit: 20, status: 'published' });
        const now = new Date();
        const futureEvents = events
          .filter((evt) => new Date(evt.startDateTime) > now)
          .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
        setFeaturedEvents(events.slice(0, 2).map((evt) => ({ ...toFeaturedCard(evt), ctaLabel: 'Edit', secondary: true })));
        setUpcomingEvents(futureEvents.slice(0, 2).map(toMiniCard));
      } catch (err) {
        console.error('Failed to load creator data', err);
      }
    }
    load();
  }, []);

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
            {creator?.avatar ? (
              <img src={creator.avatar} alt={creator.name} />
            ) : (
              <div className="avatar-fallback">{creator?.name?.[0] || '?'}</div>
            )}
          </div>
          <div className="creator-identity">
            <h3>{creator?.name || 'Your club'}</h3>
            <p className="creator-role">{creator?.role || 'Creator'}</p>
          </div>
          <div className="creator-divider" aria-hidden="true" />
          <div className="creator-stats">
            <div className="stat">
              <span className="stat-label">Followers</span>
              <span className="stat-value">{creator?.followers ?? '—'}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Following</span>
              <span className="stat-value">{creator?.following ?? '—'}</span>
            </div>
          </div>
          <div className="creator-divider" aria-hidden="true" />
          <div className="creator-about">
            <h4>About</h4>
            <p>{creator?.about || 'Tell students about your club or community.'}</p>
            {creator?.level && <p className="creator-role">{creator.level}</p>}
          </div>
        </aside>

        <div className="creator-content">
          <div className="section-header">
            <h3>Recently Created</h3>
            <button type="button" className="link-btn">
              See all
            </button>
          </div>

          {featuredEvents.length ? (
            <div className="featured-grid">
              {featuredEvents.map((card) => (
                <FeaturedEventCard key={card.id} {...card} />
              ))}
            </div>
          ) : (
            <p className="no-results">No events created yet.</p>
          )}

          <div className="section-header">
            <h3>Upcoming Events</h3>
            <button type="button" className="link-btn">
              See all
            </button>
          </div>

          {upcomingEvents.length ? (
            <div className="upcoming-row">
              {upcomingEvents.map((card) => (
                <MiniEventCard key={card.id} {...card} />
              ))}
            </div>
          ) : (
            <p className="no-results">No upcoming events.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default CreatorHome;
