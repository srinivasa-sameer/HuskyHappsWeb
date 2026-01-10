export function formatDateParts(isoString) {
  if (!isoString) return { dateDay: '', dateMonth: '' };
  const d = new Date(isoString);
  return {
    dateDay: d.getDate().toString().padStart(2, '0'),
    dateMonth: d.toLocaleString('default', { month: 'short' }),
  };
}

export function toFeaturedCard(event) {
  const { dateDay, dateMonth } = formatDateParts(event.startDateTime);
  const createdBy = event?.createdBy && typeof event.createdBy === 'object' ? event.createdBy : null;
  const hostName =
    createdBy?.name ||
    createdBy?.subtitle ||
    createdBy?.clubDescription ||
    event?.host?.name ||
    'Club';
  return {
    id: event._id || event.id,
    title: event.title,
    hostName,
    time: new Date(event.startDateTime).toLocaleString(undefined, {
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    venue: event.venue,
    image: event.coverImage,
    price:
      event.isFree || event.price === 0
        ? 'Free'
        : typeof event.price === 'number'
          ? `$${event.price.toFixed(2)}`
          : event.price,
    dateDay,
    dateMonth,
    tags: event.tags || [],
  };
}

export function toMiniCard(event) {
  const createdBy = event?.createdBy && typeof event.createdBy === 'object' ? event.createdBy : null;
  const hostName =
    createdBy?.name ||
    createdBy?.subtitle ||
    createdBy?.clubDescription ||
    event?.host?.name ||
    'Club';
  return {
    id: event._id || event.id,
    title: event.title,
    hostName,
    subtitle: new Date(event.startDateTime).toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    venue: event.venue,
    image: event.coverImage,
    tags: event.tags || [],
    price:
      event.isFree || event.price === 0
        ? 'Free'
        : typeof event.price === 'number'
          ? `$${event.price.toFixed(2)}`
          : event.price,
  };
}
