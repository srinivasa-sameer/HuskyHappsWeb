import { useEffect, useMemo, useState } from 'react';
import './StudentProfile.css';
import { fetchProfile, getStoredUser } from '../lib/api.js';
import { toMiniCard } from '../lib/formatters.js';
import { useNavigate } from 'react-router-dom';
import { useEventStore } from '../state/EventStore.jsx';

function initialsFor(name = '', email = '') {
  const source = name || email || '';
  const parts = source.split(' ').filter(Boolean);
  if (!parts.length) return '?';
  return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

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

function ProfileEventCard({
  title,
  subtitle,
  venue,
  ctaLabel,
  image,
  ctaTone,
  onCta,
  onCardClick,
  hideVenue = false,
}) {
  return (
    <article className="profile-event-card" onClick={onCardClick} role="button" tabIndex={0}>
      <div
        className="profile-event-media"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div className="profile-event-body">
        <h4>{title}</h4>
        <p className="profile-event-sub">{subtitle}</p>
        {!hideVenue && (
          <div className="profile-event-meta">
            <LocationIcon />
            <span>{venue}</span>
          </div>
        )}
      </div>
      <button
        type="button"
        className={`profile-event-cta ${ctaTone === 'primary' ? 'primary' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onCta?.();
        }}
      >
        {ctaLabel}
      </button>
    </article>
  );
}

function StudentProfile() {
  const {
    state,
    refreshRegistrations,
    refreshSavedEvents,
    registerEvent,
  } = useEventStore();
  const [user, setUser] = useState(() => getStoredUser());
  const navigate = useNavigate();

  const handleRegisterSaved = async (event) => {
    if (!event?.id) return;
    try {
      await registerEvent(event.id);
    } catch (err) {
      if (err.code === 'AUTH_REQUIRED') {
        navigate('/signin/student');
        return;
      }
      console.error('Failed to register saved event', err);
    }
  };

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
    loadUser();
  }, []);

  useEffect(() => {
    async function loadEvents() {
      try {
        await refreshRegistrations();
        await refreshSavedEvents();
      } catch (err) {
        console.error('Failed to load profile events', err);
      }
    }
    loadEvents();
  }, [refreshRegistrations, refreshSavedEvents]);

  const registeredEvents = useMemo(() => {
    return (state.registrations || [])
      .filter((item) => item.event)
      .map((item) => ({
        ...toMiniCard(item.event),
        ctaLabel: item.status === 'pending' ? 'Registered' : item.status || 'View',
        id: item.event?._id || item.event?.id || item.event,
        status: item.status,
        image: item.event?.coverImage,
      }));
  }, [state.registrations]);

  const savedEvents = useMemo(() => {
    return (state.savedEventIds || [])
      .map((id) => state.eventsById[id])
      .filter(Boolean)
      .map((evt) => ({
        ...toMiniCard(evt),
        id: evt._id || evt.id,
        ctaLabel: 'Register',
        ctaTone: 'primary',
        image: evt.coverImage,
        hideVenue: evt.tags?.some((tag) => tag?.toLowerCase() === 'virtual'),
      }));
  }, [state.eventsById, state.savedEventIds]);

  return (
    <section className="profile-page">
      <aside className="profile-card">
        <div className="profile-avatar">
          {user?.avatarUrl ? (
            <img src={user.avatarUrl} alt={user?.name || 'Student avatar'} />
          ) : (
            <div className="avatar-fallback">
              {initialsFor(user?.name, user?.email)}
            </div>
          )}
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
                <ProfileEventCard
                  key={event.id}
                  {...event}
                  onCardClick={() => navigate(`/events/${event.id}?viewer=student`)}
                />
              ))
            ) : (
              <p className="no-results">No registrations yet.</p>
            )}
          </div>
        </div>

        <div className="profile-section">
          <div className="section-heading with-icon">
            <span className="heart-icon" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
              >
                <path
                  d="M11.3748 18.7567C11.0684 18.8648 10.5636 18.8648 10.2572 18.7567C7.64331 17.8644 1.80267 14.1419 1.80267 7.83252C1.80267 5.0474 4.04699 2.79407 6.81409 2.79407C8.45451 2.79407 9.90566 3.58724 10.816 4.81305C11.7264 3.58724 13.1865 2.79407 14.8179 2.79407C17.585 2.79407 19.8293 5.0474 19.8293 7.83252C19.8293 14.1419 13.9887 17.8644 11.3748 18.7567Z"
                  fill="#F70D0D"
                  stroke="#F70D0D"
                  strokeWidth="1.6224"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3>Saved Events</h3>
          </div>
          <div className="profile-event-grid">
            {savedEvents.length ? (
              savedEvents.map((event) => (
                <ProfileEventCard
                  key={event.id}
                  {...event}
                  onCardClick={() => navigate(`/events/${event.id}?viewer=student`)}
                  onCta={() => handleRegisterSaved(event)}
                />
              ))
            ) : (
              <p className="no-results">No saved events yet.</p>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

export default StudentProfile;
