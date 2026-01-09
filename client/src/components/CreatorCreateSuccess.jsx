import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './CreatorCreateSuccess.css';
import { getEvent } from '../lib/api.js';

function CreatorCreateSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [event, setEvent] = useState(state?.event || null);

  useEffect(() => {
    async function hydrate() {
      const stored = localStorage.getItem('lastCreatedEvent');
      let evt = state?.event || (stored ? JSON.parse(stored) : null) || event;
      if (evt && (evt._id || evt.id)) {
        const fetched = await getEvent(evt._id || evt.id);
        evt = { ...fetched, ...evt };
      }
      setEvent(evt);
    }
    hydrate();
  }, [state?.event]);

  const hero =
    event?.coverImage ||
    'https://images.unsplash.com/photo-1459499362902-55a20553e082?auto=format&fit=crop&w=1600&q=80';
  const title = event?.title || 'Your new event';
  const dateText = event?.startDateTime
    ? new Date(event.startDateTime).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      })
    : 'Date TBA';
  const eventId = event?._id || event?.id;

  return (
    <section className="create-success-page">
      <div className="creator-top-row">
        <div className="creator-tabs">
          <button
            type="button"
            className="tab-pill tab-create tab-active"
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

      <div className="success-hero">
        <img src={hero} alt={title} />
      </div>

      <div className="success-content">
        <h3>Event created successfully!</h3>
        <div className="success-check" aria-hidden="true">
          <TickIcon />
        </div>
        <div className="success-meta">
          <p className="event-title">{title}</p>
          <p className="event-date">{dateText}</p>
        </div>

        <div className="success-actions">
          <button
            type="button"
            className="pill primary"
            onClick={() => navigate('/creator/home')}
          >
            Go to events
          </button>
          <button
            type="button"
            className="pill ghost light"
            onClick={() => {
              if (eventId) {
                navigate(`/events/${eventId}?viewer=creator&owner=true`);
              } else {
                navigate('/creator/home');
              }
            }}
          >
            View event details
          </button>
        </div>
      </div>
    </section>
  );
}

export default CreatorCreateSuccess;
function TickIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="104"
      height="104"
      viewBox="0 0 104 104"
      fill="none"
    >
      <g clipPath="url(#clip0_1135_3425)">
        <path
          d="M52 104C80.7188 104 104 80.7188 104 52C104 23.2812 80.7188 0 52 0C23.2812 0 0 23.2812 0 52C0 80.7188 23.2812 104 52 104Z"
          fill="#50B748"
        />
        <path
          d="M62.9416 102.774C63.9388 102.58 64.9301 102.358 65.9143 102.106C67.583 101.64 69.2274 101.09 70.8413 100.46C72.4572 99.8342 74.0408 99.1284 75.5863 98.3449C77.1321 97.5584 78.6377 96.695 80.0973 95.7579C81.5551 94.8207 82.9652 93.8113 84.3223 92.7333C85.6817 91.6538 86.9862 90.5069 88.2309 89.2969C89.4736 88.0899 90.6552 86.8216 91.7713 85.4966C92.8883 84.1705 93.9382 82.7893 94.9173 81.3583C95.896 79.9297 96.8028 78.453 97.6343 76.9339C98.4658 75.4126 99.2208 73.8507 99.8963 72.2539C100.572 70.6568 101.168 69.0269 101.682 67.3703C102.121 65.9198 102.497 64.4509 102.808 62.9676L71.9116 32.0753C69.3024 29.4545 66.2006 27.3756 62.7849 25.9581C59.3691 24.5406 55.7068 23.8126 52.0086 23.8159C48.3071 23.8119 44.6413 24.5395 41.2219 25.9569C37.8025 27.3744 34.697 29.4536 32.0839 32.0753C29.4643 34.6892 27.3859 37.7941 25.9678 41.2123C24.5498 44.6306 23.8198 48.2949 23.8198 51.9956C23.8198 55.6963 24.5498 59.3606 25.9678 62.7789C27.3859 66.1971 29.4643 69.302 32.0839 71.9159L62.9416 102.774Z"
          fill="#10A711"
        />
        <path
          d="M52.0044 23.8201C59.2064 23.8201 66.4085 26.5718 71.9204 32.0794C74.5401 34.6933 76.6185 37.7983 78.0366 41.2165C79.4546 44.6347 80.1846 48.2991 80.1846 51.9998C80.1846 55.7004 79.4546 59.3648 78.0366 62.783C76.6185 66.2012 74.5401 69.3062 71.9204 71.9201C69.3065 74.5397 66.2016 76.6181 62.7834 78.0362C59.3652 79.4543 55.7008 80.1842 52.0001 80.1842C48.2994 80.1842 44.6351 79.4543 41.2169 78.0362C37.7986 76.6181 34.6937 74.5397 32.0798 71.9201C29.4601 69.3062 27.3818 66.2012 25.9637 62.783C24.5456 59.3648 23.8157 55.7004 23.8157 51.9998C23.8157 48.2991 24.5456 44.6347 25.9637 41.2165C27.3818 37.7983 29.4601 34.6933 32.0798 32.0794C34.6929 29.4578 37.7984 27.3785 41.2178 25.9611C44.6371 24.5437 48.3029 23.816 52.0044 23.8201ZM64.8311 43.3288C64.4209 43.368 64.0303 43.5228 63.7045 43.7751L47.8705 55.6484L40.5341 48.3164C38.9438 46.6611 35.8108 49.7897 37.4705 51.3801L46.1371 60.0467C46.5128 60.402 46.9999 60.6164 47.5156 60.6535C48.0314 60.6907 48.5441 60.5482 48.9668 60.2504L66.3001 47.2504C67.7561 46.1888 66.8591 43.3591 65.0564 43.3331C64.9828 43.3293 64.9091 43.3293 64.8354 43.3331L64.8311 43.3288Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_1135_3425">
          <rect width="104" height="104" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
