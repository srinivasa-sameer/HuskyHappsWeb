import DiscoverPage from './DiscoverPage.jsx';

const tabs = ['Search Location', 'Discover', 'Meetups', 'Tech', 'Cultural'];

const featuredCards = [1, 2, 3].map((id) => ({
  id,
  title: 'Protothon 6.0',
  time: 'November 22nd 5:00 PM',
  venue: 'Curry Student Center',
  dateDay: '12',
  dateMonth: 'May',
  tags: ['Physical', 'Free'],
}));

const upcomingCards = [1, 2, 3].map((id) => ({
  id,
  title: 'Dance party at the top of the town',
  subtitle: 'Thur 26 May, 10pm',
  venue: id === 1 ? 'Google meet' : 'Lekki lagos',
  price: id === 1 ? 'Free' : '$30.00',
}));

function GuestDiscover() {
  return (
    <DiscoverPage
      tabs={tabs}
      activeTabIndex={1}
      featuredEvents={featuredCards}
      upcomingEvents={upcomingCards}
    />
  );
}

export default GuestDiscover;
