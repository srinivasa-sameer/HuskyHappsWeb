import { useEffect, useMemo, useState } from 'react';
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

function TabBar({ tabs = [], activeTabIndex = 0, onSelect }) {
  if (!tabs.length) return null;

  return (
    <div className="discover-tabs">
      {tabs.map((tab, idx) => (
        <button
          key={tab}
          type="button"
          className={`tab ${idx === activeTabIndex ? 'tab-active' : ''}`}
          onClick={() => onSelect?.(idx)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function SectionHeader({
  title,
  actionLabel = 'See all',
  onAction,
  showAction = false,
}) {
  return (
    <div className="discover-section-header">
      <h3>{title}</h3>
      {showAction && (
        <button type="button" className="link-btn" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

function DiscoverSection({ section, onSeeAll }) {
  if (!section.items?.length) {
    return (
      <div className="discover-section">
        <SectionHeader title={section.title} />
        <p className="discover-empty">
          {section.key === 'featured'
            ? 'No events happening this week.'
            : 'No events in this section yet.'}
        </p>
      </div>
    );
  }

  const showAction = (section.items?.length || 0) > section.visibleCount;
  const itemsToShow = section.items.slice(0, section.visibleCount);

  return (
    <div className="discover-section">
      <SectionHeader
        title={section.title}
        actionLabel={section.actionLabel}
        showAction={showAction}
        onAction={() => onSeeAll?.(section)}
      />

      {section.type === 'featured' ? (
        <div className="featured-grid">
          {itemsToShow.map((item) => (
            <FeaturedEventCard key={item.id} {...item} />
          ))}
        </div>
      ) : (
        <div className="upcoming-row">
          {itemsToShow.map((item) => (
            <MiniEventCard key={item.id} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}

function DiscoverPage({
  searchPlaceholder = 'Search Events, Clubs, Student Organisations...',
  tabs = ['Discover', 'Meetups', 'Tech', 'Cultural'],
  activeTabIndex = 0,
  sections,
  featuredEvents = [],
  upcomingEvents = [],
  suggestedEvents = [],
}) {
  const [selectedTabIndex, setSelectedTabIndex] = useState(activeTabIndex);

  useEffect(() => {
    setSelectedTabIndex(activeTabIndex);
  }, [activeTabIndex]);

  const computedSections =
    sections ||
    [
      {
        key: 'featured',
        title: 'Happening this week',
        actionLabel: 'See all',
        type: 'featured',
        items: featuredEvents,
        visibleCount: 3,
        showWhenEmpty: true,
      },
      {
        key: 'upcoming',
        title: 'Upcoming Events',
        actionLabel: 'See all',
        type: 'mini',
        items: upcomingEvents,
        visibleCount: 6,
      },
      {
        key: 'suggested',
        title: 'Suggested for you',
        actionLabel: 'See all',
        type: 'mini',
        items: suggestedEvents,
        visibleCount: 6,
      },
    ].filter((section) => section.items?.length || section.showWhenEmpty);

  const [searchTerm, setSearchTerm] = useState('');
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    const activeTab = tabs[selectedTabIndex]?.toLowerCase();
    const categoryFilter =
      activeTab && activeTab !== 'discover' ? activeTab : null;

    const filterByCategory = (items) => {
      if (!categoryFilter) return items || [];
      return (items || []).filter((item) => {
        const tags = Array.isArray(item.tags)
          ? item.tags
          : item.tags
            ? [item.tags]
            : [];
        return tags.some((tag) => tag?.toLowerCase() === categoryFilter);
      });
    };

    if (!normalizedQuery) {
      return computedSections
        .map((section) => ({
          ...section,
          items: filterByCategory(section.items),
        }))
        .filter((section) => section.items?.length || section.showWhenEmpty);
    }

    const matchesQuery = (item) =>
      [item.title, item.subtitle, item.venue]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(normalizedQuery));

    return computedSections
      .map((section) => ({
        ...section,
        items: filterByCategory(section.items)?.filter(matchesQuery) || [],
      }))
      .filter((section) => section.items.length || section.showWhenEmpty);
  }, [computedSections, normalizedQuery, selectedTabIndex, tabs]);

  const sectionsToRender = filteredSections;

  const handleSeeAll = (section) => {
    // Placeholder: navigate or expand; currently logs for visibility.
    // This can be hooked up to a dedicated route if needed.
    console.log('See all clicked for section', section.key || section.title);
  };

  return (
    <section className="discover">
      <div className="discover-top-row">
        <SearchBar
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={setSearchTerm}
        />
        <TabBar
          tabs={tabs}
          activeTabIndex={selectedTabIndex}
          onSelect={setSelectedTabIndex}
        />
      </div>

      {sectionsToRender.length ? (
        sectionsToRender.map((section) => (
          <DiscoverSection
            key={section.key || section.title}
            section={section}
            onSeeAll={handleSeeAll}
          />
        ))
      ) : (
        <p className="discover-empty">No events to show yet.</p>
      )}

      {normalizedQuery && sectionsToRender.length === 0 && (
        <p className="discover-empty">No matches found for this search.</p>
      )}
    </section>
  );
}

export default DiscoverPage;
