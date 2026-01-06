import { useMemo, useState } from 'react';
import './DiscoverPage.css';
import { FeaturedEventCard, MiniEventCard } from './EventCards.jsx';
import SearchIcon from './icons/SearchIcon.jsx';

function SearchBar({ placeholder, value, onChange }) {
  return (
    <div className="discover-search">
      <button type="button" className="search-icon" aria-label="Search">
        <SearchIcon />
      </button>
      <input
        type="text"
        placeholder={placeholder}
        aria-label="Search events"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}

function TabBar({ tabs = [], activeTabIndex = 0 }) {
  if (!tabs.length) return null;

  return (
    <div className="discover-tabs">
      {tabs.map((tab, idx) => (
        <button
          key={tab}
          type="button"
          className={`tab ${idx === activeTabIndex ? 'tab-active' : ''}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function SectionHeader({ title, actionLabel = 'See all' }) {
  return (
    <div className="discover-section-header">
      <h3>{title}</h3>
      <button type="button" className="link-btn">
        {actionLabel}
      </button>
    </div>
  );
}

function UserSummary({ user }) {
  if (!user) return null;

  const initials =
    user.initials ||
    user.name
      ?.split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  return (
    <div className="user-summary">
      <div className="user-primary">
        <div
          className="user-avatar"
          style={{
            background: user.avatarColor || '#0f172a',
          }}
        >
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name} />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div>
          <p className="eyebrow">{user.greeting || 'Welcome back'}</p>
          <h2 className="user-name">{user.name}</h2>
          {user.subtitle && <p className="user-subtitle">{user.subtitle}</p>}
        </div>
      </div>

      {Array.isArray(user.badges) && user.badges.length > 0 && (
        <div className="user-badges">
          {user.badges.map((badge) => (
            <div key={badge.label} className="user-badge">
              <span className="badge-label">{badge.label}</span>
              <span className="badge-value">{badge.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DiscoverSection({ section }) {
  if (!section.items?.length) return null;

  return (
    <div className="discover-section">
      <SectionHeader title={section.title} actionLabel={section.actionLabel} />

      {section.type === 'featured' ? (
        <div className="featured-grid">
          {section.items.map((item) => (
            <FeaturedEventCard key={item.id} {...item} />
          ))}
        </div>
      ) : (
        <div className="upcoming-row">
          {section.items.map((item) => (
            <MiniEventCard key={item.id} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}

function DiscoverPage({
  user,
  searchPlaceholder = 'Search Events, Clubs, Student Organisations...',
  tabs = ['Search Location', 'Discover', 'Meetups', 'Tech', 'Cultural'],
  activeTabIndex = 0,
  sections,
  featuredEvents = [],
  upcomingEvents = [],
  suggestedEvents = [],
}) {
  const computedSections =
    sections ||
    [
      {
        key: 'featured',
        title: 'Happening this week',
        actionLabel: 'See all',
        type: 'featured',
        items: featuredEvents,
      },
      {
        key: 'upcoming',
        title: 'Upcoming Events',
        actionLabel: 'See all',
        type: 'mini',
        items: upcomingEvents,
      },
      {
        key: 'suggested',
        title: 'Suggested for you',
        actionLabel: 'See all',
        type: 'mini',
        items: suggestedEvents,
      },
    ].filter((section) => section.items?.length);

  const [searchTerm, setSearchTerm] = useState('');
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return computedSections;

    const matchesQuery = (item) =>
      [item.title, item.subtitle, item.venue]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(normalizedQuery));

    return computedSections
      .map((section) => ({
        ...section,
        items: section.items?.filter(matchesQuery) || [],
      }))
      .filter((section) => section.items.length);
  }, [computedSections, normalizedQuery]);

  const sectionsToRender = normalizedQuery
    ? filteredSections
    : computedSections;

  return (
    <section className="discover">
      <SearchBar
        placeholder={searchPlaceholder}
        value={searchTerm}
        onChange={setSearchTerm}
      />

      <TabBar tabs={tabs} activeTabIndex={activeTabIndex} />

      <UserSummary user={user} />

      {sectionsToRender.map((section) => (
        <DiscoverSection key={section.key || section.title} section={section} />
      ))}

      {normalizedQuery && sectionsToRender.length === 0 && (
        <p className="discover-empty">No matches found for this search.</p>
      )}
    </section>
  );
}

export default DiscoverPage;
