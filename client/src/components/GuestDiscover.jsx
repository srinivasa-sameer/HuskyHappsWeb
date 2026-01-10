import { useEffect, useMemo } from 'react';
import { toFeaturedCard, toMiniCard } from '../lib/formatters.js';
import DiscoverPage from './DiscoverPage.jsx';
import { useEventStore } from '../state/EventStore.jsx';

const tabs = ['Discover', 'Meetups', 'Tech', 'Cultural'];

function GuestDiscover() {
  const { state, refreshPublicEvents } = useEventStore();

  useEffect(() => {
    async function load() {
      try {
        await refreshPublicEvents({ status: 'published', limit: 20 });
      } catch (err) {
        console.error('Failed to load events', err);
      }
    }
    load();
  }, [refreshPublicEvents]);

  const publicEvents = useMemo(
    () =>
      state.publicEventIds
        .map((id) => state.eventsById[id])
        .filter(Boolean),
    [state.eventsById, state.publicEventIds],
  );

  const { featuredEvents, upcomingEvents } = useMemo(() => {
    const now = new Date();
    const weekFromNow = new Date(now);
    weekFromNow.setDate(now.getDate() + 7);
    const futureEvents = publicEvents
      .filter((evt) => new Date(evt.startDateTime) > now)
      .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
    return {
      featuredEvents: futureEvents
        .filter((evt) => {
          const start = new Date(evt.startDateTime);
          return start >= now && start <= weekFromNow;
        })
        .map(toFeaturedCard),
      upcomingEvents: futureEvents.slice(0, 2).map(toMiniCard),
    };
  }, [publicEvents]);

  return (
      <DiscoverPage
      tabs={tabs}
      activeTabIndex={0}
      featuredEvents={featuredEvents}
      upcomingEvents={upcomingEvents}
    />
  );
}

export default GuestDiscover;
