import { useEffect, useState } from 'react';
import './StudentProfile.css';
import {
  fetchProfile,
  getStoredUser,
  listMyRegistrations,
  listSavedEvents,
} from '../lib/api.js';
import { toMiniCard } from '../lib/formatters.js';
import { useNavigate } from 'react-router-dom';

function LocationIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="21"
      height="21"
      viewBox="0 0 21 21"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.4 11.6393C11.8934 11.6393 13.104 10.4287 13.104 8.93532C13.104 7.44195 11.8934 6.23132 10.4 6.23132C8.90667 6.23132 7.69604 7.44195 7.69604 8.93532C7.69604 10.4287 8.90667 11.6393 10.4 11.6393Z"
        stroke="#B0B8C3"
        strokeWidth="1.56"
      />
      <path
        d="M3.13739 7.35794C4.84472 -0.147388 15.9641 -0.138721 17.6627 7.36661C18.6594 11.7693 15.9207 15.4959 13.5201 17.8013C11.7781 19.4826 9.02206 19.4826 7.27139 17.8013C4.87939 15.4959 2.14072 11.7606 3.13739 7.35794Z"
        stroke="#B0B8C3"
        strokeWidth="1.56"
      />
    </svg>
  );
}

function ProfileEventCard({ title, subtitle, venue, ctaLabel, image, ctaTone }) {
  return (
    <article className="profile-event-card">
      <div
        className="profile-event-media"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div className="profile-event-body">
        <h4>{title}</h4>
        <p className="profile-event-sub">{subtitle}</p>
        <div className="profile-event-meta">
          <LocationIcon />
          <span>{venue}</span>
        </div>
      </div>
      <button
        type="button"
        className={`profile-event-cta ${ctaTone === 'primary' ? 'primary' : ''}`}
      >
        {ctaLabel}
      </button>
    </article>
  );
}

function StudentProfile() {
  const [user, setUser] = useState(() => getStoredUser());
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [savedEvents, setSavedEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadUser() {
      try {
        const me = await fetchProfile();
        setUser(me);
        localStorage.setItem('user', JSON.stringify(me));
      } catch (err) {
        console.error('Failed to load user', err);
      }
    }
    if (!user) {
      loadUser();
    }
  }, [user]);

  useEffect(() => {
    async function loadEvents() {
      try {
        const regs = await listMyRegistrations();
        setRegisteredEvents(
          (regs || []).map((item) => ({
            ...toMiniCard(item.event),
            ctaLabel: item.status ? item.status : 'View',
            id: item.id,
            status: item.status,
            image:
              item.event?.coverImage ||
              'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=600&q=60',
          })),
        );

        const saved = await listSavedEvents();
        setSavedEvents(
          (saved || []).map((evt) => ({
            ...toMiniCard(evt),
            ctaLabel: 'Register',
            ctaTone: 'primary',
            image:
              evt.coverImage ||
              'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=600&q=60',
          })),
        );
      } catch (err) {
        console.error('Failed to load events', err);
      }
    }
    loadEvents();
  }, []);

  return (
    <section className="profile-page">
      <aside className="profile-card">
        <div className="profile-avatar">
          <img
            src={
              user?.avatarUrl ||
              'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=60'
            }
            alt={user?.name || 'Student avatar'}
          />
        </div>
        <div className="profile-identity">
          <h3>{user?.name || '@Husky'}</h3>
          <p className="profile-role">
            {user?.subtitle || user?.course || user?.email || 'Student'}
          </p>
          {user?.gradDate && <p className="profile-role">Graduation: {user.gradDate}</p>}
        </div>

        <div className="profile-divider" aria-hidden="true" />

        <div className="profile-stats">
          <div className="stat">
            <span className="stat-label">Followers</span>
            <span className="stat-value">{user?.followersCount ?? '—'}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Following</span>
            <span className="stat-value">{user?.followingCount ?? '—'}</span>
          </div>
        </div>
      </aside>

      <div className="profile-content">
        <div className="profile-section">
          <div className="section-heading">
            <h3>Registered Events</h3>
          </div>
          <div className="profile-event-grid">
            {registeredEvents.length ? (
              registeredEvents.map((event) => (
                <ProfileEventCard key={event.id} {...event} />
              ))
            ) : (
              <p className="no-results">No registrations yet.</p>
            )}
          </div>
        </div>

        <div className="profile-section">
          <div className="section-heading with-icon">
            <span className="heart-icon" aria-hidden="true">
              ♥
            </span>
            <h3>Saved Events</h3>
          </div>
          <div className="profile-event-grid">
            {savedEvents.length ? (
              savedEvents.map((event) => (
                <ProfileEventCard key={event.id} {...event} />
              ))
            ) : (
              <p className="no-results">No saved events yet.</p>
            )}
          </div>
        </div>

        <a href="/student/home" className="back-link">
          ← Go Back to Events Page
        </a>
      </div>
    </section>
  );
}

export default StudentProfile;
