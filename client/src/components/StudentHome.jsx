import { useEffect, useMemo, useState } from 'react';
import { fetchMe, getStoredUser } from '../lib/api.js';
import { toFeaturedCard, toMiniCard } from '../lib/formatters.js';
import DiscoverPage from './DiscoverPage.jsx';
import { useEventStore } from '../state/EventStore.jsx';

const tabs = ['Discover', 'Meetups', 'Tech', 'Cultural'];

function StudentHome() {
  const {
    state,
    savedIdSet,
    registrationIdSet,
    refreshPublicEvents,
    refreshRegistrations,
    refreshSavedEvents,
    registerEvent,
    toggleSave,
  } = useEventStore();
  const [user, setUser] = useState(() => getStoredUser());

  useEffect(() => {
    async function load() {
      try {
        await refreshPublicEvents({ status: 'published', limit: 30 });
        try {
          await Promise.all([refreshRegistrations(), refreshSavedEvents()]);
        } catch {
          // ignore if not logged in
        }
      } catch (err) {
        console.error('Failed to load events', err);
      }
    }
    load();
  }, [refreshPublicEvents, refreshRegistrations, refreshSavedEvents]);

  useEffect(() => {
    async function loadUser() {
      try {
        const me = await fetchMe();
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

  const greeting = useMemo(() => {
    if (!user) return 'Welcome';
    const key = `hasSeenWelcome:${user.id || user._id || user.email}`;
    return localStorage.getItem(key) ? 'Welcome back' : 'Welcome';
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const key = `hasSeenWelcome:${user.id || user._id || user.email}`;
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, 'true');
    }
  }, [user]);

  const publicEvents = useMemo(
    () =>
      state.publicEventIds
        .map((id) => state.eventsById[id])
        .filter(Boolean),
    [state.eventsById, state.publicEventIds],
  );

  const { featuredEvents, upcomingEvents, suggestedEvents } = useMemo(() => {
    const now = new Date();
    const weekFromNow = new Date(now);
    weekFromNow.setDate(now.getDate() + 7);
    const futureEvents = publicEvents
      .filter((evt) => new Date(evt.startDateTime) > now)
      .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
    const featured = publicEvents
      .filter((evt) => {
        const start = new Date(evt.startDateTime);
        return start >= now && start <= weekFromNow;
      })
      .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime))
      .map((evt) => ({
        ...toFeaturedCard(evt),
        rsvped: registrationIdSet.has(evt._id || evt.id),
        isSaved: savedIdSet.has(evt._id || evt.id),
      }));
    const upcoming = futureEvents.slice(0, 2).map((evt) => ({
      ...toMiniCard(evt),
      status: registrationIdSet.has(evt._id || evt.id) ? 'Registered' : undefined,
      isRegistered: registrationIdSet.has(evt._id || evt.id),
      isSaved: savedIdSet.has(evt._id || evt.id),
    }));
    const suggested = futureEvents.slice(2, 8).map((evt) => ({
      ...toMiniCard(evt),
      status: registrationIdSet.has(evt._id || evt.id) ? 'Registered' : undefined,
      isRegistered: registrationIdSet.has(evt._id || evt.id),
      isSaved: savedIdSet.has(evt._id || evt.id),
    }));
    return { featuredEvents: featured, upcomingEvents: upcoming, suggestedEvents: suggested };
  }, [publicEvents, registrationIdSet, savedIdSet]);

  return (
    <DiscoverPage
      user={
        user && {
          name: user.name,
          subtitle: user.subtitle || '',
          avatarColor: user.avatarColor || '#0f172a',
          greeting,
          badges: [
            { label: 'Saved events', value: savedIdSet.size },
            { label: 'Tickets', value: registrationIdSet.size },
          ],
        }
      }
      tabs={tabs}
      activeTabIndex={0}
      featuredEvents={featuredEvents.map((evt) => ({
        ...evt,
        onRegister: async (eventId) => {
          try {
            await registerEvent(eventId);
          } catch (err) {
            console.error('Failed to register from card', err);
          }
        },
        onToggleSave: async () => {
          try {
            await toggleSave(evt.id);
          } catch (err) {
            console.error('Failed to toggle saved event', err);
          }
        },
        isSaved: savedIdSet.has(evt.id),
      }))}
      upcomingEvents={upcomingEvents.map((evt) => ({
        ...evt,
        onToggleSave: async () => {
          try {
            await toggleSave(evt.id);
          } catch (err) {
            console.error('Failed to toggle saved event', err);
          }
        },
        isSaved: savedIdSet.has(evt.id),
      }))}
      suggestedEvents={suggestedEvents.map((evt) => ({
        ...evt,
        onToggleSave: async () => {
          try {
            await toggleSave(evt.id);
          } catch (err) {
            console.error('Failed to toggle saved event', err);
          }
        },
        isSaved: savedIdSet.has(evt.id),
      }))}
    />
  );
}

export default StudentHome;
