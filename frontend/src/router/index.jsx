import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute, GuestRoute } from './guards.jsx';
import { AppLayout, AuthLayout, PageContainer } from '@/components/layout';
import {
  DashboardSkeleton,
  ProfileSkeleton,
  SearchResultsSkeleton,
  ItinerarySkeleton,
} from '@/components/ui';

/**
 * Page placeholder factory
 */
const makePlaceholder = (Skeleton, label) => {
  const Page = () => (
    <PageContainer>
      <Skeleton />
      <p style={{
        marginTop: 'var(--gt-space-6)',
        color: 'var(--gt-color-text-muted)',
        fontSize: 'var(--gt-text-xs)',
        textAlign: 'center',
      }}>
        <strong>{label}</strong> — page coming in the next sprint
      </p>
    </PageContainer>
  );
  Page.displayName = label;
  return Page;
};

// ── Lazy page modules ────────────────────────────────────────────────────────
const ShowroomPage       = lazy(() => import('../ShowroomApp.jsx'));
const DashboardPage      = lazy(() => import('../pages/DashboardPage.jsx'));
const TripsPage          = lazy(() => Promise.resolve({ default: makePlaceholder(SearchResultsSkeleton, 'My Trips') }));
const CreateTripPage     = lazy(() => Promise.resolve({ default: makePlaceholder(ProfileSkeleton, 'Create Trip') }));
const TripDetailPage     = lazy(() => Promise.resolve({ default: makePlaceholder(ItinerarySkeleton, 'Itinerary View') }));
const TripBuilderPage    = lazy(() => Promise.resolve({ default: makePlaceholder(ItinerarySkeleton, 'Itinerary Builder') }));
const TripBudgetPage     = lazy(() => Promise.resolve({ default: makePlaceholder(DashboardSkeleton, 'Budget') }));
const TripCalendarPage   = lazy(() => Promise.resolve({ default: makePlaceholder(DashboardSkeleton, 'Calendar / Timeline') }));
const CitiesPage         = lazy(() => Promise.resolve({ default: makePlaceholder(SearchResultsSkeleton, 'City Search') }));
const ActivitiesPage     = lazy(() => Promise.resolve({ default: makePlaceholder(SearchResultsSkeleton, 'Activity Search') }));
const ProfilePage        = lazy(() => Promise.resolve({ default: makePlaceholder(ProfileSkeleton, 'Profile / Settings') }));
const AdminPage          = lazy(() => Promise.resolve({ default: makePlaceholder(DashboardSkeleton, 'Admin Dashboard') }));
const SharedTripPage     = lazy(() => Promise.resolve({ default: makePlaceholder(ItinerarySkeleton, 'Public Itinerary') }));
const LoginPage          = lazy(() => import('../pages/AuthPages.jsx').then(m => ({ default: m.LoginPage })));
const SignupPage         = lazy(() => import('../pages/AuthPages.jsx').then(m => ({ default: m.SignupPage })));
const ForgotPasswordPage = lazy(() => import('../pages/AuthPages.jsx').then(m => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage  = lazy(() => import('../pages/AuthPages.jsx').then(m => ({ default: m.ResetPasswordPage })));
const NotFoundPage       = lazy(() => Promise.resolve({ default: makePlaceholder(ProfileSkeleton, '404 - Page Not Found') }));

const Fallback = () => (
  <PageContainer>
    <DashboardSkeleton />
  </PageContainer>
);

const S = ({ children }) => <Suspense fallback={<Fallback />}>{children}</Suspense>;

export const router = createBrowserRouter([
  // ── Guest-only routes with AuthLayout ──────────────────────────────────────
  {
    element: <GuestRoute><AuthLayout /></GuestRoute>,
    children: [
      { path: '/login',           element: <S><LoginPage /></S> },
      { path: '/register',        element: <S><SignupPage /></S> },
      { path: '/forgot-password', element: <S><ForgotPasswordPage /></S> },
      { path: '/reset-password',  element: <S><ResetPasswordPage /></S> },
    ],
  },

  // ── Public routes ────────────────────────────────────────────────────────
  { path: '/shared/:shareToken', element: <S><SharedTripPage /></S> },
  
  // ── Dev showroom ─────────────────────────────────────────────────────────
  { path: '/showroom', element: <S><ShowroomPage /></S> },

  // ── Protected routes with AppLayout ───────────────────────────────────────
  {
    element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
    children: [
      { path: '/dashboard',             element: <S><DashboardPage /></S> },
      { path: '/trips',                 element: <S><TripsPage /></S> },
      { path: '/trips/new',             element: <S><CreateTripPage /></S> },
      { path: '/trips/:tripId',         element: <S><TripDetailPage /></S> },
      { path: '/trips/:tripId/build',   element: <S><TripBuilderPage /></S> },
      { path: '/trips/:tripId/budget',  element: <S><TripBudgetPage /></S> },
      { path: '/trips/:tripId/calendar',element: <S><TripCalendarPage /></S> },
      { path: '/cities',                element: <S><CitiesPage /></S> },
      { path: '/activities',            element: <S><ActivitiesPage /></S> },
      { path: '/profile',               element: <S><ProfilePage /></S> },
      { path: '/admin',                 element: <S><AdminPage /></S> },
    ],
  },

  // ── Fallbacks ─────────────────────────────────────────────────────────────
  { path: '/',  element: <Navigate to="/dashboard" replace /> },
  { path: '*',  element: <S><NotFoundPage /></S> },
]);

export default router;
