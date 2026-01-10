import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getStoredUser() {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.error('Failed to parse stored user', err);
    return null;
  }
}

export async function login(payload) {
  const { data } = await api.post('/auth/login', payload);
  return data;
}

export async function signup(payload) {
  const { data } = await api.post('/auth/signup', payload);
  return data;
}

export async function fetchMe() {
  const { data } = await api.get('/auth/me');
  return data.user;
}

export async function fetchProfile() {
  const { data } = await api.get('/users/me');
  return data.user;
}

export async function updateProfile(payload) {
  const { data } = await api.patch('/users/me', payload);
  return data.user;
}

export async function getUserById(id) {
  const { data } = await api.get(`/users/${id}`);
  return data.user;
}

export async function listSavedEvents() {
  const { data } = await api.get('/users/me/saved');
  return data.events;
}

export async function saveEvent(eventId) {
  const { data } = await api.post(`/users/me/saved/${eventId}`);
  return data;
}

export async function removeSavedEvent(eventId) {
  const { data } = await api.delete(`/users/me/saved/${eventId}`);
  return data;
}

export async function listMyRegistrations() {
  const { data } = await api.get('/users/me/registrations');
  return data.registrations;
}

export async function listEvents(params = {}) {
  const { data } = await api.get('/events', { params });
  return data.events;
}

export async function getEvent(id) {
  const { data } = await api.get(`/events/${id}`);
  return data.event;
}

export async function createEvent(payload) {
  const { data } = await api.post('/events', payload);
  return data.event;
}

export async function updateEvent(id, payload) {
  const { data } = await api.patch(`/events/${id}`, payload);
  return data.event;
}

export async function deleteEvent(id) {
  const { data } = await api.delete(`/events/${id}`);
  return data;
}

export async function createRegistration(eventId, payload) {
  const { data } = await api.post(`/registrations/${eventId}/registrations`, payload);
  return data.registration;
}

export async function listRegistrations(params = {}) {
  const { data } = await api.get('/registrations', { params });
  return data;
}

export default api;
