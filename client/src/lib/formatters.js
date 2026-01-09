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
  return {
    id: event._id || event.id,
    title: event.title,
    time: new Date(event.startDateTime).toLocaleString(undefined, {
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    venue: event.venue,
    dateDay,
    dateMonth,
    tags: event.tags || [],
  };
}

export function toMiniCard(event) {
  return {
    id: event._id || event.id,
    title: event.title,
    subtitle: new Date(event.startDateTime).toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    venue: event.venue,
    price:
      event.isFree || event.price === 0
        ? 'Free'
        : typeof event.price === 'number'
          ? `$${event.price.toFixed(2)}`
          : event.price,
  };
}
