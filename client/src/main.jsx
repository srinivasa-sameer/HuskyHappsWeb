import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import HeroSection from './components/HeroSection.jsx';
import UserTypeChooser from './components/UserTypeChooser.jsx';
import StudentSignup from './components/StudentSignup.jsx';
import CommunitySignup from './components/CommunitySignup.jsx';
import SignIn from './components/SignIn.jsx';
import GuestDiscover from './components/GuestDiscover.jsx';
import StudentHome from './components/StudentHome.jsx';
import StudentProfile from './components/StudentProfile.jsx';
import StudentOnboarding from './components/StudentOnboarding.jsx';
import CreatorHome from './components/CreatorHome.jsx';
import CreatorAnalytics from './components/CreatorAnalytics.jsx';
import CreatorRegistrations from './components/CreatorRegistrations.jsx';
import CreatorCreateEvent from './components/CreatorCreateEvent.jsx';
import CreatorCreateSuccess from './components/CreatorCreateSuccess.jsx';
import EventDetails from './components/EventDetails.jsx';
import CreatorOnboarding from './components/CreatorOnboarding.jsx';
import ClubProfile from './components/ClubProfile.jsx';
import { EventStoreProvider } from './state/EventStore.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HeroSection /> },
      { path: 'choose', element: <UserTypeChooser /> },
      { path: 'signup/student', element: <StudentSignup /> },
      { path: 'signup/community', element: <CommunitySignup /> },
      { path: 'signin/student', element: <SignIn variant="student" /> },
      { path: 'signin/community', element: <SignIn variant="community" /> },
      { path: 'guest', element: <GuestDiscover /> },
      { path: 'student/home', element: <StudentHome /> },
      { path: 'student/onboarding', element: <StudentOnboarding /> },
      { path: 'student/profile', element: <StudentProfile /> },
      { path: 'creator/create', element: <CreatorCreateEvent /> },
      { path: 'creator/create/success', element: <CreatorCreateSuccess /> },
      { path: 'creator/onboarding', element: <CreatorOnboarding /> },
      { path: 'clubs/:id', element: <ClubProfile /> },
      { path: 'events/:id', element: <EventDetails /> },
      { path: 'creator/home', element: <CreatorHome /> },
      { path: 'creator/profile', element: <CreatorHome /> },
      { path: 'creator/registrations', element: <CreatorRegistrations /> },
      { path: 'creator/analytics', element: <CreatorAnalytics /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EventStoreProvider>
      <RouterProvider router={router} />
    </EventStoreProvider>
  </StrictMode>,
);
