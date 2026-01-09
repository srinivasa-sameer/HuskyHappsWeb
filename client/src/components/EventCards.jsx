import { useLocation, useNavigate } from 'react-router-dom';
import './EventCards.css';

export function FeaturedEventCard({
  id = 1,
  title,
  time,
  venue,
  dateDay,
  dateMonth,
  tags = [],
  ctaLabel = 'Register',
  image,
  secondary,
  rsvped = false,
  isSaved = false,
  onToggleSave,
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

  return (
    <article className="event-card" onClick={goToDetails} role="button" tabIndex={0}>
      <div className="event-media" style={mediaStyle} />
      <div className="event-meta">
        <div className="date-badge">
          <span className="date-day">{dateDay}</span>
          <span className="date-month">{dateMonth}</span>
        </div>
        {viewer === 'student' && (
          <button
            type="button"
            className={`icon-btn heart ${isSaved ? 'heart-saved' : ''}`}
            aria-label="Save event"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave?.(id, isSaved);
            }}
          >
            {isSaved ? '♥' : '♡'}
          </button>
        )}
        <button type="button" className="icon-btn share" aria-label="Share" />
      </div>
      <div className="event-body">
        <h4>{title}</h4>
        <p className="event-time">{time}</p>
        <p className="event-venue">{venue}</p>
        <div className="pill-row">
          {tags.map((tag) => (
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

export function MiniEventCard({ id = 1, title, subtitle, venue, price, image, status }) {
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

  return (
    <article className="mini-card" onClick={goToDetails} role="button" tabIndex={0}>
      <div className="mini-media" style={mediaStyle} />
      <div className="mini-body">
        <h5>{title}</h5>
        <p className="mini-sub">{subtitle}</p>
        <p className="mini-venue">{venue}</p>
      </div>
      <div className={`mini-price ${status ? 'mini-status' : ''}`}>
        {status || price}
      </div>
    </article>
  );
}
