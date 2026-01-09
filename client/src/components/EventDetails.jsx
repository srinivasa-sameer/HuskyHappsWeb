import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { createRegistration, getEvent, listMyRegistrations } from '../lib/api.js';
import './EventDetails.css';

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
  return (
    <div className="attending-pill">
      <div className="attendee-stack">
        {top.map((src, idx) => (
          <img key={src} src={src} alt="" style={{ zIndex: 5 - idx }} />
        ))}
        <span className="attendee-count">+{attendees.total}</span>
      </div>
      <span className="attending-text">Attending</span>
    </div>
  );
}

function EventDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [params] = useSearchParams();
  const [event, setEvent] = useState(null);
  const [rsvpStatus, setRsvpStatus] = useState('idle'); // idle | loading | done
  const [error, setError] = useState('');

  const viewer = params.get('viewer') || 'creator';
  const isCreator = viewer === 'creator';
  const isOwner = params.get('owner') !== 'false';
  const rsvped = params.get('rsvp') === 'true';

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
        const evt = await getEvent(id);
        setEvent(evt);
      } catch (err) {
        console.error('Failed to load event', err);
      }
    }
    load();
  }, [id]);

  useEffect(() => {
    async function checkRegistration() {
      try {
        const regs = await listMyRegistrations();
        const has = regs?.some((r) => (r.event?._id || r.event?.id || r.event) === id);
        if (has) setRsvpStatus('done');
      } catch (err) {
        // ignore unauthenticated errors
      }
    }
    checkRegistration();
  }, [id]);

  const actions = useMemo(() => {
    if (isCreator) {
      if (isOwner) {
        return (
          <div className="action-row">
            <button
              type="button"
              className="action-btn dark"
              onClick={() => navigate('/creator/create')}
            >
              Edit Event
            </button>
            <button type="button" className="action-btn outline">
              Delete Event
            </button>
          </div>
        );
      }
      return null;
    }

    return (
      <div className="action-row single">
        <button
          type="button"
          className={`action-btn primary ${rsvped || rsvpStatus === 'done' ? 'disabled' : ''}`}
          disabled={rsvped || rsvpStatus === 'done' || rsvpStatus === 'loading'}
          onClick={async () => {
            setError('');
            setRsvpStatus('loading');
            try {
              await createRegistration(id, {});
              setRsvpStatus('done');
            } catch (err) {
              setError(err.response?.data?.message || 'Could not register. Please sign in.');
              setRsvpStatus('idle');
            }
          }}
        >
          {rsvped || rsvpStatus === 'done'
            ? 'Registered'
            : rsvpStatus === 'loading'
              ? 'Registering...'
              : 'Register'}
        </button>
        {error && <p className="rsvp-error">{error}</p>}
      </div>
    );
  }, [isCreator, isOwner, navigate, rsvped, rsvpStatus, id, error]);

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
        <img
          src={
            event.coverImage ||
            'https://images.unsplash.com/photo-1459499362902-55a20553e082?auto=format&fit=crop&w=1600&q=80'
          }
          alt={event.title}
        />
      </div>

      <div className="detail-meta">
        <div className="detail-header">
          <Badge>{event.tags?.[0] || event.type || 'Event'}</Badge>
          <HostPill name={event.createdBy?.name || event.host?.name || 'Host'} />
        </div>

        <div className="detail-title-row">
          <div>
            <h3>{event.title}</h3>
            <p className="detail-description">{event.description}</p>
          </div>
          {event.attendees && <AttendingPill attendees={event.attendees} />}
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
              <p>{event.venue}</p>
            </div>
          </div>
        </div>

        {actions}
      </div>
    </section>
  );
}

export default EventDetails;
