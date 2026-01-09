import { useEffect, useState } from 'react';
import {
  fetchMe,
  getStoredUser,
  listEvents,
  listMyRegistrations,
  listSavedEvents,
  saveEvent,
  removeSavedEvent,
} from '../lib/api.js';
import { toFeaturedCard, toMiniCard } from '../lib/formatters.js';
import DiscoverPage from './DiscoverPage.jsx';

const tabs = ['Search Location', 'Discover', 'Meetups', 'Tech', 'Cultural'];

function StudentHome() {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [suggestedEvents, setSuggestedEvents] = useState([]);
  const [user, setUser] = useState(() => getStoredUser());
  const [greeting, setGreeting] = useState('Welcome');
  const [registrationIds, setRegistrationIds] = useState(new Set());
  const [savedIds, setSavedIds] = useState(new Set());

  useEffect(() => {
    async function load() {
      try {
        const events = await listEvents({ status: 'published', limit: 30 });
        const now = new Date();
        const futureEvents = events
          .filter((evt) => new Date(evt.startDateTime) > now)
          .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
        let regIds = new Set();
        let saved = new Set();
        try {
          const regs = await listMyRegistrations();
          regIds = new Set(
            (regs || []).map((r) => r.event?._id || r.event?.id || r.event),
          );
          setRegistrationIds(regIds);
          const savedEvents = await listSavedEvents();
          saved = new Set((savedEvents || []).map((e) => e._id || e.id));
          setSavedIds(saved);
        } catch (err) {
          // ignore if not logged in
        }
        setFeaturedEvents(
          events.slice(0, 3).map((evt) => ({
            ...toFeaturedCard(evt),
            rsvped: regIds.has(evt._id || evt.id),
            isSaved: saved.has(evt._id || evt.id),
          })),
        );
        setUpcomingEvents(
          futureEvents.slice(0, 2).map((evt) => ({
            ...toMiniCard(evt),
            status: regIds.has(evt._id || evt.id) ? 'Registered' : undefined,
            isSaved: saved.has(evt._id || evt.id),
          })),
        );
        setSuggestedEvents(
          futureEvents.slice(2, 8).map((evt) => ({
            ...toMiniCard(evt),
            status: regIds.has(evt._id || evt.id) ? 'Registered' : undefined,
            isSaved: saved.has(evt._id || evt.id),
          })),
        );
      } catch (err) {
        console.error('Failed to load events', err);
      }
    }
    load();
  }, []);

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

  useEffect(() => {
    if (!user) return;
    const key = `hasSeenWelcome:${user.id || user._id || user.email}`;
    const seen = localStorage.getItem(key);
    if (seen) {
      setGreeting('Welcome back');
    } else {
      setGreeting('Welcome');
      localStorage.setItem(key, 'true');
    }
  }, [user]);

  return (
    <DiscoverPage
      user={
        user && {
          name: user.name,
          subtitle: user.subtitle || '',
          avatarColor: user.avatarColor || '#0f172a',
          greeting,
          badges: [
            { label: 'Saved events', value: savedIds.size },
            { label: 'Tickets', value: registrationIds.size },
          ],
        }
      }
      tabs={tabs}
      activeTabIndex={1}
      featuredEvents={featuredEvents.map((evt) => ({
        ...evt,
        onToggleSave: async () => {
          try {
            if (savedIds.has(evt.id)) {
              await removeSavedEvent(evt.id);
              setSavedIds((prev) => {
                const next = new Set(prev);
                next.delete(evt.id);
                return next;
              });
            } else {
              await saveEvent(evt.id);
              setSavedIds((prev) => new Set(prev).add(evt.id));
            }
            setFeaturedEvents((prev) =>
              prev.map((e) =>
                e.id === evt.id ? { ...e, isSaved: !savedIds.has(evt.id) } : e,
              ),
            );
          } catch (err) {
            console.error('Failed to toggle saved event', err);
          }
        },
        isSaved: savedIds.has(evt.id),
      }))}
      upcomingEvents={upcomingEvents.map((evt) => ({
        ...evt,
        onToggleSave: async () => {
          try {
            if (savedIds.has(evt.id)) {
              await removeSavedEvent(evt.id);
              setSavedIds((prev) => {
                const next = new Set(prev);
                next.delete(evt.id);
                return next;
              });
            } else {
              await saveEvent(evt.id);
              setSavedIds((prev) => new Set(prev).add(evt.id));
            }
            setUpcomingEvents((prev) =>
              prev.map((e) =>
                e.id === evt.id ? { ...e, isSaved: !savedIds.has(evt.id) } : e,
              ),
            );
          } catch (err) {
            console.error('Failed to toggle saved event', err);
          }
        },
        isSaved: savedIds.has(evt.id),
      }))}
      suggestedEvents={suggestedEvents.map((evt) => ({
        ...evt,
        onToggleSave: async () => {
          try {
            if (savedIds.has(evt.id)) {
              await removeSavedEvent(evt.id);
              setSavedIds((prev) => {
                const next = new Set(prev);
                next.delete(evt.id);
                return next;
              });
            } else {
              await saveEvent(evt.id);
              setSavedIds((prev) => new Set(prev).add(evt.id));
            }
            setSuggestedEvents((prev) =>
              prev.map((e) =>
                e.id === evt.id ? { ...e, isSaved: !savedIds.has(evt.id) } : e,
              ),
            );
          } catch (err) {
            console.error('Failed to toggle saved event', err);
          }
        },
        isSaved: savedIds.has(evt.id),
      }))}
    />
  );
}

export default StudentHome;
