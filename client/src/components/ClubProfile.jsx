import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getUserById, listEvents } from '../lib/api.js';
import { toFeaturedCard, toMiniCard } from '../lib/formatters.js';
import { FeaturedEventCard, MiniEventCard } from './EventCards.jsx';
import './CreatorHome.css';
import { useEventStore } from '../state/EventStore.jsx';

function ClubProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [club, setClub] = useState(state?.creator || null);
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const {
    savedIdSet,
    toggleSave,
    refreshSavedEvents,
    registrationIdSet,
    registerEvent,
  } = useEventStore();

  useEffect(() => {
    async function loadClub() {
      try {
        const user = await getUserById(id);
        setClub(user);
      } catch (err) {
        console.error('Failed to load club profile', err);
      }
    }
    loadClub();
  }, [id]);

  useEffect(() => {
    async function loadEvents() {
      try {
        const events = await listEvents({ createdBy: id, limit: 20, status: 'published' });
        const now = new Date();
        const futureEvents = events
          .filter((evt) => new Date(evt.startDateTime) > now)
          .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
        setFeaturedEvents(events.slice(0, 3).map((evt) => ({ ...toFeaturedCard(evt), ctaLabel: 'View' })));
        setUpcomingEvents(futureEvents.slice(0, 3).map(toMiniCard));
      } catch (err) {
        console.error('Failed to load club events', err);
      }
    }
    loadEvents();
  }, [id]);

  useEffect(() => {
    async function loadSaved() {
      try {
        await refreshSavedEvents();
      } catch (_err) {
        // ignore unauthenticated errors
      }
    }
    loadSaved();
  }, [refreshSavedEvents]);

  const clubName = club?.name || club?.subtitle || 'Club';
  const clubRole =
    club?.subtitle || club?.role === 'creator' ? 'Student Club' : club?.role || 'Creator';

  const featuredCards = useMemo(
    () =>
      featuredEvents.map((evt) => ({
        ...evt,
        isSaved: savedIdSet.has(evt.id),
        onToggleSave: () => toggleSave(evt.id),
        onRegister: async () => {
          try {
            await registerEvent(evt.id);
          } catch (err) {
            console.error('Failed to register from club profile', err);
          }
        },
        rsvped: registrationIdSet.has(evt.id),
      })),
    [featuredEvents, savedIdSet, toggleSave, registrationIdSet, registerEvent],
  );

  return (
    <section className="creator-page">
      <div className="creator-top-row">
        <button type="button" className="back-link" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>

      <div className="creator-main">
        <aside className="creator-card">
          <div className="creator-avatar">
            {club?.avatarUrl ? (
              <img src={club.avatarUrl} alt={clubName} />
            ) : (
              <div className="avatar-fallback">{clubName?.[0] || '?'}</div>
            )}
          </div>
          <div className="creator-identity">
            <h3>{clubName}</h3>
            <p className="creator-role">{clubRole}</p>
          </div>
          <div className="creator-divider" aria-hidden="true" />
          <div className="creator-stats">
            <div className="stat">
              <span className="stat-label">Followers</span>
              <span className="stat-value">{club?.followersCount ?? '—'}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Following</span>
              <span className="stat-value">{club?.followingCount ?? '—'}</span>
            </div>
          </div>
          <div className="creator-divider" aria-hidden="true" />
          <div className="creator-about">
            <h4>About</h4>
            <p>{club?.clubDescription || 'No club description yet.'}</p>
            {club?.level && <p className="creator-role">{club.level}</p>}
          </div>
        </aside>

        <div className="creator-content">
          <div className="section-header">
            <h3>Events</h3>
          </div>

          {featuredCards.length ? (
            <div className="featured-grid">
              {featuredCards.map((card) => (
                <FeaturedEventCard key={card.id} {...card} />
              ))}
            </div>
          ) : (
            <p className="no-results">No events created yet.</p>
          )}

          <div className="section-header">
            <h3>Upcoming Events</h3>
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

export default ClubProfile;
