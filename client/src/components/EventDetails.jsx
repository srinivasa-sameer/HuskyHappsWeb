import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import './EventDetails.css';
import { useEventStore } from '../state/EventStore.jsx';

function Badge({ children }) {
  return <span className="detail-badge">{children}</span>;
}

function HostPill({ name }) {
  return (
    <div className="host-pill">
      <span className="host-icon" aria-hidden="true">
        🧭
      </span>
      Hosted by {name}
    </div>
  );
}

function AttendingPill({ attendees }) {
  if (!attendees) return null;
  const avatars = attendees.avatars || [];
  const top = avatars.slice(0, 4);
  const remaining = Math.max(0, (attendees.total || 0) - avatars.length);
  return (
    <div className="attending-pill">
      <div className="attendee-stack">
        {top.map((src, idx) => (
          <img key={src} src={src} alt="" style={{ zIndex: 5 - idx }} />
        ))}
        <span className="attendee-count">+{remaining}</span>
      </div>
      <span className="attending-text">Attending</span>
    </div>
  );
}

function EventDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [params] = useSearchParams();
  const {
    state,
    ensureEvent,
    registrationIdSet,
    registerEvent,
    deleteEventAndSync,
    refreshRegistrations,
    savedIdSet,
    toggleSave,
  } = useEventStore();
  const [rsvpStatus, setRsvpStatus] = useState('idle'); // idle | loading | done
  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const viewer = params.get('viewer') || 'creator';
  const isCreator = viewer === 'creator';
  const isOwner = params.get('owner') !== 'false';
  const rsvped = params.get('rsvp') === 'true';

  const event = state.eventsById[id] || null;
  const isVirtual =
    event?.tags?.some((tag) => tag?.toLowerCase() === 'virtual') || event?.type === 'virtual';
  const canSeeMeetingLink = isCreator || registrationIdSet.has(id) || rsvped;
  const priceLabel =
    event?.isFree || event?.price === 0
      ? 'Free'
      : typeof event?.price === 'number'
        ? `$${event.price.toFixed(2)}`
        : event?.price || 'Free';
  const createdBy =
    event?.createdBy && typeof event.createdBy === 'object' ? event.createdBy : null;
  const hostName =
    createdBy?.name ||
    createdBy?.subtitle ||
    createdBy?.clubDescription ||
    (!event?.createdBy ? event?.host?.name : null) ||
    'Host';
  const creatorId =
    createdBy?._id || createdBy?.id || (typeof event?.createdBy === 'string' ? event.createdBy : null);
  const attendeeTotal = event?.attendees?.total ?? event?.registrationCount;

  const dateDisplay = useMemo(() => {
    if (!event?.startDateTime) return '';
    const start = new Date(event.startDateTime);
    const end = event.endDateTime ? new Date(event.endDateTime) : null;
    const datePart = start.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
    const startTime = start.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    const endTime =
      end && end.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    const timeRange = endTime ? `${startTime} - ${endTime}` : startTime;
    return `${datePart} ${timeRange}`;
  }, [event]);

  useEffect(() => {
    async function load() {
      try {
        await ensureEvent(id);
      } catch (err) {
        console.error('Failed to load event', err);
      }
      try {
        await refreshRegistrations();
      } catch {
        // ignore unauthenticated errors
      }
    }
    load();
  }, [ensureEvent, id, refreshRegistrations]);

  const actions = useMemo(() => {
    if (isCreator) {
      if (isOwner) {
        return (
          <div className="action-row">
            <button
              type="button"
              className="action-btn dark"
              onClick={() => navigate('/creator/create', { state: { eventId: id } })}
            >
              Edit Event
            </button>
            <button
              type="button"
              className="action-btn outline"
              disabled={isDeleting}
              onClick={async () => {
                const confirmed = window.confirm('Delete this event? This cannot be undone.');
                if (!confirmed) return;
                setDeleteError('');
                setIsDeleting(true);
                try {
                  await deleteEventAndSync(id);
                  navigate('/creator/home');
                } catch (err) {
                  setDeleteError(err.response?.data?.message || 'Failed to delete event');
                  setIsDeleting(false);
                }
              }}
            >
              Delete Event
            </button>
          </div>
        );
      }
      return null;
    }

    return (
      <div className="action-row single">
        {!registrationIdSet.has(id) && (
          <button
            type="button"
            className={`icon-btn heart ${savedIdSet.has(id) ? 'heart-saved' : ''}`}
            aria-label={savedIdSet.has(id) ? 'Unsave event' : 'Save event'}
            onClick={async () => {
              try {
                await toggleSave(id);
              } catch (err) {
                console.error('Failed to toggle saved event', err);
              }
            }}
          >
            {savedIdSet.has(id) ? (
              <svg
                className="heart-icon heart-icon-filled"
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="100%"
                viewBox="0 0 22 22"
                fill="none"
                aria-hidden="true"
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
            ) : (
              <svg
                className="heart-icon heart-icon-outline"
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="100%"
                viewBox="0 0 22 22"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M11.3748 18.7567C11.0684 18.8648 10.5636 18.8648 10.2572 18.7567C7.64331 17.8644 1.80267 14.1419 1.80267 7.83252C1.80267 5.0474 4.04699 2.79407 6.81409 2.79407C8.45451 2.79407 9.90566 3.58724 10.816 4.81305C11.7264 3.58724 13.1865 2.79407 14.8179 2.79407C17.585 2.79407 19.8293 5.0474 19.8293 7.83252C19.8293 14.1419 13.9887 17.8644 11.3748 18.7567Z"
                  fill="none"
                  stroke="#111827"
                  strokeWidth="1.6224"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        )}
        <button
          type="button"
          className={`action-btn primary ${rsvped || registrationIdSet.has(id) ? 'disabled' : ''}`}
          disabled={rsvped || registrationIdSet.has(id) || rsvpStatus === 'loading'}
          onClick={async () => {
            setError('');
            setRsvpStatus('loading');
            try {
              await registerEvent(id);
              setRsvpStatus('done');
            } catch (err) {
              if (err.code === 'AUTH_REQUIRED') {
                setError('Please sign in to register.');
              } else {
                setError(err.response?.data?.message || 'Could not register. Please sign in.');
              }
              setRsvpStatus('idle');
            }
          }}
        >
          {rsvped || registrationIdSet.has(id) || rsvpStatus === 'done'
            ? 'Registered'
            : rsvpStatus === 'loading'
              ? 'Registering...'
              : 'Register'}
        </button>
        {error && <p className="rsvp-error">{error}</p>}
      </div>
    );
  }, [
    isCreator,
    isOwner,
    navigate,
    rsvped,
    rsvpStatus,
    id,
    error,
    isDeleting,
    registrationIdSet,
    registerEvent,
    deleteEventAndSync,
    savedIdSet,
    toggleSave,
  ]);

  if (!event) {
    return (
      <section className="event-details-page">
        <p>Loading event...</p>
      </section>
    );
  }

  return (
    <section className="event-details-page">
      {isCreator ? (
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
            <button
              type="button"
              className="tab-pill"
              onClick={() => navigate('/creator/home')}
            >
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
      ) : (
        <button type="button" className="back-link" onClick={() => navigate(-1)}>
          ← Back
        </button>
      )}

      <div className="detail-hero">
        {event.coverImage && <img src={event.coverImage} alt={event.title} />}
      </div>

      <div className="detail-meta">
        <div className="detail-header">
          <Badge>{event.tags?.[0] || event.type || 'Event'}</Badge>
          <button
            type="button"
            className="host-link"
            onClick={() => {
              if (!creatorId) return;
              navigate(`/clubs/${creatorId}`, { state: { creator: createdBy } });
            }}
          >
            <HostPill name={hostName} />
          </button>
        </div>

        <div className="detail-title-row">
          <div>
            <h3>{event.title}</h3>
            <p className="detail-description">{event.description}</p>
          </div>
          {isCreator && attendeeTotal !== undefined && (
            <AttendingPill attendees={{ total: attendeeTotal, avatars: event.attendees?.avatars }} />
          )}
        </div>

        <div className="detail-info single-row">
          <div className="info-item">
            <span aria-hidden="true">📅</span>
            <div>
              <p>{dateDisplay}</p>
            </div>
          </div>
          <div className="info-item">
            <span aria-hidden="true">📍</span>
            <div>
              {isVirtual && !canSeeMeetingLink ? (
                <p>Register to view meeting link</p>
              ) : (
                <p>{event.venue}</p>
              )}
            </div>
          </div>
          <div className="info-item">
            <span aria-hidden="true">🎟️</span>
            <div>
              <p>{priceLabel}</p>
            </div>
          </div>
        </div>

        {actions}
        {deleteError && <p className="rsvp-error">{deleteError}</p>}
      </div>
    </section>
  );
}

export default EventDetails;
