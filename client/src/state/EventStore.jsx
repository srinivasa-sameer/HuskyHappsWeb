/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import {
  createRegistration,
  deleteEvent,
  getEvent,
  listEvents,
  listMyRegistrations,
  listSavedEvents,
  removeSavedEvent,
  saveEvent,
  updateEvent,
} from '../lib/api.js';

const EventStoreContext = createContext(null);

const getEventId = (event) => event?._id || event?.id;

const upsertEvents = (eventsById, events) => {
  const next = { ...eventsById };
  (events || []).forEach((event) => {
    const id = getEventId(event);
    if (id) next[id] = { ...next[id], ...event };
  });
  return next;
};

const initialState = {
  eventsById: {},
  publicEventIds: [],
  creatorEventIds: {},
  savedEventIds: [],
  registrations: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'set_public_events': {
      const ids = (action.events || []).map(getEventId).filter(Boolean);
      return {
        ...state,
        eventsById: upsertEvents(state.eventsById, action.events),
        publicEventIds: ids,
      };
    }
    case 'set_creator_events': {
      const ids = (action.events || []).map(getEventId).filter(Boolean);
      return {
        ...state,
        eventsById: upsertEvents(state.eventsById, action.events),
        creatorEventIds: {
          ...state.creatorEventIds,
          [action.creatorId]: ids,
        },
      };
    }
    case 'set_saved_events': {
      const ids = (action.events || []).map(getEventId).filter(Boolean);
      return {
        ...state,
        eventsById: upsertEvents(state.eventsById, action.events),
        savedEventIds: ids,
      };
    }
    case 'set_registrations': {
      const events = (action.registrations || [])
        .map((reg) => reg.event)
        .filter(Boolean);
      return {
        ...state,
        eventsById: upsertEvents(state.eventsById, events),
        registrations: action.registrations || [],
      };
    }
    case 'add_saved_event': {
      const id = getEventId(action.event);
      if (!id) return state;
      const exists = state.savedEventIds.includes(id);
      return {
        ...state,
        eventsById: upsertEvents(state.eventsById, [action.event]),
        savedEventIds: exists ? state.savedEventIds : [id, ...state.savedEventIds],
      };
    }
    case 'remove_saved_event': {
      return {
        ...state,
        savedEventIds: state.savedEventIds.filter((id) => id !== action.eventId),
      };
    }
    case 'add_registration': {
      return {
        ...state,
        eventsById: upsertEvents(state.eventsById, [action.registration.event]),
        registrations: [action.registration, ...state.registrations],
      };
    }
    case 'remove_registration': {
      return {
        ...state,
        registrations: state.registrations.filter(
          (reg) => getEventId(reg.event) !== action.eventId,
        ),
      };
    }
    case 'update_event': {
      return {
        ...state,
        eventsById: upsertEvents(state.eventsById, [action.event]),
      };
    }
    case 'remove_event': {
      const nextEventsById = { ...state.eventsById };
      delete nextEventsById[action.eventId];
      const nextCreatorEventIds = Object.fromEntries(
        Object.entries(state.creatorEventIds).map(([creatorId, ids]) => [
          creatorId,
          ids.filter((id) => id !== action.eventId),
        ]),
      );
      return {
        ...state,
        eventsById: nextEventsById,
        publicEventIds: state.publicEventIds.filter((id) => id !== action.eventId),
        creatorEventIds: nextCreatorEventIds,
        savedEventIds: state.savedEventIds.filter((id) => id !== action.eventId),
        registrations: state.registrations.filter(
          (reg) => getEventId(reg.event) !== action.eventId,
        ),
      };
    }
    default:
      return state;
  }
}

export function EventStoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const eventsByIdRef = useRef(state.eventsById);

  useEffect(() => {
    eventsByIdRef.current = state.eventsById;
  }, [state.eventsById]);

  const savedIdSet = useMemo(
    () => new Set(state.savedEventIds),
    [state.savedEventIds],
  );
  const registrationIdSet = useMemo(() => {
    const ids = state.registrations
      .map((reg) => getEventId(reg.event) || reg.event)
      .filter(Boolean);
    return new Set(ids);
  }, [state.registrations]);

  const refreshPublicEvents = useCallback(async (params = {}) => {
    const events = await listEvents(params);
    dispatch({ type: 'set_public_events', events });
    return events;
  }, []);

  const refreshCreatorEvents = useCallback(async (creatorId, params = {}) => {
    if (!creatorId) return [];
    const events = await listEvents({ createdBy: creatorId, ...params });
    dispatch({ type: 'set_creator_events', creatorId, events });
    return events;
  }, []);

  const refreshSavedEvents = useCallback(async () => {
    const events = await listSavedEvents();
    dispatch({ type: 'set_saved_events', events });
    return events;
  }, []);

  const refreshRegistrations = useCallback(async () => {
    const registrations = await listMyRegistrations();
    dispatch({ type: 'set_registrations', registrations });
    return registrations;
  }, []);

  const ensureEvent = useCallback(async (eventId, options = {}) => {
    if (!eventId) return null;
    const { force = false } = options;
    const existing = eventsByIdRef.current[eventId];
    const hasHost = Boolean(existing?.createdBy && existing.createdBy?.name);
    const hasAttendance =
      existing?.attendees?.total !== undefined || existing?.registrationCount !== undefined;
    if (existing && hasHost && hasAttendance && !force) return existing;
    const event = await getEvent(eventId);
    dispatch({ type: 'update_event', event });
    return event;
  }, []);

  const toggleSave = useCallback(
    async (eventId) => {
      if (!eventId) return;
      if (savedIdSet.has(eventId)) {
        await removeSavedEvent(eventId);
        dispatch({ type: 'remove_saved_event', eventId });
        return;
      }
      await saveEvent(eventId);
      const event = await ensureEvent(eventId);
      if (event) dispatch({ type: 'add_saved_event', event });
    },
    [ensureEvent, savedIdSet],
  );

  const registerEvent = useCallback(
    async (eventId) => {
      if (!eventId) return null;
      if (!localStorage.getItem('token')) {
        const err = new Error('Please sign in to register.');
        err.code = 'AUTH_REQUIRED';
        throw err;
      }
      if (registrationIdSet.has(eventId)) return null;

      const event = await ensureEvent(eventId);
      const optimistic = {
        id: `tmp-${eventId}`,
        status: 'pending',
        event,
      };
      dispatch({ type: 'add_registration', registration: optimistic });
      if (savedIdSet.has(eventId)) {
        dispatch({ type: 'remove_saved_event', eventId });
      }

      try {
        const { registration } = await createRegistration(eventId, {});
        dispatch({ type: 'remove_registration', eventId });
        const registrationEntry = {
          id: registration?._id || registration?.id || registration?.event || eventId,
          status: registration?.status || 'pending',
          event,
        };
        dispatch({ type: 'add_registration', registration: registrationEntry });
        if (savedIdSet.has(eventId)) {
          await removeSavedEvent(eventId);
        }
        await ensureEvent(eventId, { force: true });
        return registrationEntry;
      } catch (err) {
        dispatch({ type: 'remove_registration', eventId });
        if (savedIdSet.has(eventId)) {
          dispatch({ type: 'add_saved_event', event });
        }
        throw err;
      }
    },
    [ensureEvent, registrationIdSet, savedIdSet],
  );

  const deleteEventAndSync = useCallback(async (eventId) => {
    if (!eventId) return;
    await deleteEvent(eventId);
    dispatch({ type: 'remove_event', eventId });
  }, []);

  const updateEventAndSync = useCallback(async (eventId, payload) => {
    if (!eventId) return null;
    const event = await updateEvent(eventId, payload);
    dispatch({ type: 'update_event', event });
    return event;
  }, []);

  const value = useMemo(
    () => ({
      state,
      savedIdSet,
      registrationIdSet,
      refreshPublicEvents,
      refreshCreatorEvents,
      refreshSavedEvents,
      refreshRegistrations,
      ensureEvent,
      toggleSave,
      registerEvent,
      deleteEventAndSync,
      updateEventAndSync,
    }),
    [
      state,
      savedIdSet,
      registrationIdSet,
      refreshPublicEvents,
      refreshCreatorEvents,
      refreshSavedEvents,
      refreshRegistrations,
      ensureEvent,
      toggleSave,
      registerEvent,
      deleteEventAndSync,
      updateEventAndSync,
    ],
  );

  return <EventStoreContext.Provider value={value}>{children}</EventStoreContext.Provider>;
}

export function useEventStore() {
  const context = useContext(EventStoreContext);
  if (!context) {
    throw new Error('useEventStore must be used within EventStoreProvider');
  }
  return context;
}
