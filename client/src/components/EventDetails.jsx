import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './EventDetails.css';

const event = {
  id: 1,
  title: 'Meet and Greet',
  description:
    'Event DescriptionEvent DescriptionEvent DescriptionEvent Description. Read more',
  dateRange: 'May 23 - May 34 2:00 - 4:00 PM',
  time: '2:00 - 4:00 PM',
  location: 'Location',
  type: 'Physical Event',
  hero:
    'https://images.unsplash.com/photo-1459499362902-55a20553e082?auto=format&fit=crop&w=1600&q=80',
  host: {
    name: 'APMC',
  },
  attendees: {
    total: 53,
    avatars: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=60',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=60',
      'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=100&q=60',
    ],
  },
};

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
  return (
    <div className="attending-pill">
      <div className="attendee-stack">
        {attendees.avatars.map((src, idx) => (
          <img key={src} src={src} alt="" style={{ zIndex: 3 - idx }} />
        ))}
        <span className="attendee-count">+{attendees.total}</span>
      </div>
      <span className="attending-text">Attending</span>
    </div>
  );
}

function EventDetails() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const viewer = params.get('viewer') || 'creator';
  const isCreator = viewer === 'creator';
  const isOwner = params.get('owner') !== 'false';
  const rsvped = params.get('rsvp') === 'true';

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
          className={`action-btn primary ${rsvped ? 'disabled' : ''}`}
        >
          {rsvped ? 'RSVPed' : 'RSVP'}
        </button>
      </div>
    );
  }, [isCreator, isOwner, navigate, rsvped]);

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
        <img src={event.hero} alt={event.title} />
      </div>

      <div className="detail-meta">
        <div className="detail-header">
          <Badge>{event.type}</Badge>
          <HostPill name={event.host.name} />
        </div>

        <div className="detail-title-row">
          <div>
            <h3>{event.title}</h3>
            <p className="detail-description">{event.description}</p>
          </div>
          <AttendingPill attendees={event.attendees} />
        </div>

        <div className="detail-info">
          <div className="info-item">
            <span aria-hidden="true">📅</span>
            <div>
              <p>{event.dateRange}</p>
              <p>{event.time}</p>
            </div>
          </div>
          <div className="info-item">
            <span aria-hidden="true">📍</span>
            <div>
              <p>{event.location}</p>
            </div>
          </div>
        </div>

        {actions}
      </div>
    </section>
  );
}

export default EventDetails;
