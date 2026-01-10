import { useLocation, useNavigate } from 'react-router-dom';
import locationIcon from '../assets/location.svg';
import './EventCards.css';

export function FeaturedEventCard({
  id = 1,
  title,
  time,
  hostName,
  venue,
  dateDay,
  dateMonth,
  tags = [],
  price,
  ctaLabel = 'Register',
  image,
  secondary,
  rsvped = false,
  isSaved = false,
  onToggleSave,
  onRegister,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const viewer = location.pathname.startsWith('/creator') ? 'creator' : 'student';
  const owner = viewer === 'creator';

  const goToDetails = () => {
    const params = new URLSearchParams();
    params.set('viewer', viewer);
    if (owner) params.set('owner', 'true');
    navigate(`/events/${id}?${params.toString()}`);
  };

  const mediaStyle = image
    ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : undefined;
  const isVirtual = tags.some((tag) => tag?.toLowerCase() === 'virtual');
  const showVenue = viewer === 'creator' || !isVirtual || rsvped;
  const venueLabel = showVenue ? venue : 'Register to view';

  return (
    <article className="event-card" onClick={goToDetails} role="button" tabIndex={0}>
      <div className="event-media" style={mediaStyle} />
      <div className="event-meta">
        <div className="date-badge">
          <span className="date-day">{dateDay}</span>
          <span className="date-month">{dateMonth}</span>
        </div>
        {viewer === 'student' && !rsvped && (
          <button
            type="button"
            className={`icon-btn heart ${isSaved ? 'heart-saved' : ''}`}
            aria-label="Save event"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave?.(id, isSaved);
            }}
          >
            {isSaved ? (
              <svg
                className="heart-icon heart-icon-filled"
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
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
                width="22"
                height="22"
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
      </div>
      <div className="event-body">
        <h4>{title}</h4>
        {hostName && <p className="event-host">Hosted by {hostName}</p>}
        <p className="event-time">{time}</p>
        {(showVenue || isVirtual) && (
          <p className="event-venue">
            <span className="event-venue-icon" aria-hidden="true">
              <img src={locationIcon} alt="" />
            </span>
            <span className="event-venue-text">{venueLabel}</span>
          </p>
        )}
        <div className="pill-row">
          {price && (
            <span className="pill-tag">
              {price === 'Free' ? 'Free' : price}
            </span>
          )}
          {tags
            .filter((tag) => tag?.toLowerCase() !== 'free')
            .map((tag) => (
              <span key={tag} className="pill-tag">
                {tag}
              </span>
            ))}
        <button
          type="button"
          className={`pill-cta ${secondary ? 'pill-cta-secondary' : ''} ${rsvped ? 'pill-cta-disabled' : ''}`}
          disabled={rsvped}
          onClick={(e) => {
            e.stopPropagation();
            if (onRegister && !rsvped) {
              onRegister(id);
              return;
            }
            goToDetails();
          }}
        >
          {rsvped ? 'Registered' : ctaLabel}
        </button>
      </div>
    </div>
  </article>
  );
}

export function MiniEventCard({
  id = 1,
  title,
  subtitle,
  hostName,
  venue,
  price,
  image,
  status,
  tags = [],
  isRegistered = false,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const viewer = location.pathname.startsWith('/creator') ? 'creator' : 'student';
  const owner = viewer === 'creator';

  const goToDetails = () => {
    const params = new URLSearchParams();
    params.set('viewer', viewer);
    if (owner) params.set('owner', 'true');
    navigate(`/events/${id}?${params.toString()}`);
  };

  const mediaStyle = image
    ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : undefined;
  const isVirtual = tags.some((tag) => tag?.toLowerCase() === 'virtual');
  const showVenue = viewer === 'creator' || !isVirtual || isRegistered;
  const venueLabel = showVenue ? venue : 'Register to view';

  return (
    <article className="mini-card" onClick={goToDetails} role="button" tabIndex={0}>
      <div className="mini-media" style={mediaStyle} />
      <div className="mini-body">
        <h5>{title}</h5>
        {hostName && <p className="mini-host">Hosted by {hostName}</p>}
        <p className="mini-sub">{subtitle}</p>
        {(showVenue || isVirtual) && (
          <p className="mini-venue">
            <span className="mini-venue-icon" aria-hidden="true">
              <img src={locationIcon} alt="" />
            </span>
            <span className="mini-venue-text">{venueLabel}</span>
          </p>
        )}
      </div>
      <div className={`mini-price ${status ? 'mini-status' : ''}`}>
        {status || price}
      </div>
    </article>
  );
}
