import DiscoverPage from './DiscoverPage.jsx';

const tabs = ['Search Location', 'Discover', 'Meetups', 'Tech', 'Cultural'];

const featuredEvents = [1, 2, 3].map((id) => ({
  id,
  title: 'Protothon 6.0',
  time: 'November 22nd 5:00 PM',
  venue: 'Curry Student Center',
  dateDay: '12',
  dateMonth: 'May',
  tags: ['Physical', 'Free'],
}));

const upcomingEvents = [1, 2, 3].map((id) => ({
  id,
  title: 'Dance party at the top of the town',
  subtitle: 'Thur 26 May, 10pm',
  venue: id === 1 ? 'Google meet' : 'Lekki lagos',
  price: id === 1 ? 'Free' : '$30.00',
}));

const suggestedEvents = [1, 2, 3].map((id) => ({
  id,
  title: 'Dance party at the top of the town - 2022',
  subtitle: 'Thur 26 May, 10pm',
  venue: 'Lekki lagos',
  price: '$30.00',
}));

const studentUser = {
  name: 'Joy Collins',
  subtitle: 'Computer Science, Class of 2025',
  avatarColor: '#0f172a',
  greeting: 'Welcome back',
  badges: [
    { label: 'Saved events', value: '12' },
    { label: 'Tickets', value: '03' },
  ],
};

function StudentHome() {
  return (
    <DiscoverPage
      user={studentUser}
      tabs={tabs}
      activeTabIndex={1}
      featuredEvents={featuredEvents}
      upcomingEvents={upcomingEvents}
      suggestedEvents={suggestedEvents}
    />
  );
}

export default StudentHome;
