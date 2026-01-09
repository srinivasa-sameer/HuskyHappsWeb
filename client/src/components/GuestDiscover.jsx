import { useEffect, useState } from 'react';
import { listEvents } from '../lib/api.js';
import { toFeaturedCard, toMiniCard } from '../lib/formatters.js';
import DiscoverPage from './DiscoverPage.jsx';

const tabs = ['Search Location', 'Discover', 'Meetups', 'Tech', 'Cultural'];

function GuestDiscover() {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const events = await listEvents({ status: 'published', limit: 20 });
        const now = new Date();
        const futureEvents = events
          .filter((evt) => new Date(evt.startDateTime) > now)
          .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
        setFeaturedEvents(futureEvents.slice(0, 3).map(toFeaturedCard));
        setUpcomingEvents(futureEvents.slice(0, 2).map(toMiniCard));
      } catch (err) {
        console.error('Failed to load events', err);
      }
    }
    load();
  }, []);

  return (
    <DiscoverPage
      tabs={tabs}
      activeTabIndex={1}
      featuredEvents={featuredEvents}
      upcomingEvents={upcomingEvents}
    />
  );
}

export default GuestDiscover;
