import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute, GuestRoute } from './guards.jsx';
import {
  DashboardSkeleton,
  ProfileSkeleton,
  SearchResultsSkeleton,
  ItinerarySkeleton,
} from '@/components/ui';

/**
 * Page placeholder factory — renders the appropriate skeleton while the real
 * page is being built in later frontend phases.
 */
const makePlaceholder = (Skeleton, label) => {
  const Page = () => (
    <div style={{ padding: 'var(--gt-space-8)' }}>
      <Skeleton />
      <p style={{
        marginTop: 'var(--gt-space-6)',
        color: 'var(--gt-color-text-muted)',
        fontSize: 'var(--gt-text-xs)',
        textAlign: 'center',
      }}>
        <strong>{label}</strong> — page coming in the next sprint
      </p>
    </div>
  );
  Page.displayName = label;
  return Page;
};

// ── Lazy page modules ────────────────────────────────────────────────────────
// Showroom is the current App.jsx; real pages replace these placeholders.
const ShowroomPage       = lazy(() => import('../ShowroomApp.jsx'));
const DashboardPage      = lazy(() => import('../pages/DashboardPage.jsx'));
const TripsPage          = lazy(() => Promise.resolve({ default: makePlaceholder(SearchResultsSkeleton, 'My Trips') }));
const TripDetailPage     = lazy(() => Promise.resolve({ default: makePlaceholder(ItinerarySkeleton, 'Trip Detail') }));
const CitiesPage         = lazy(() => Promise.resolve({ default: makePlaceholder(SearchResultsSkeleton, 'Discover Cities') }));
const ProfilePage        = lazy(() => Promise.resolve({ default: makePlaceholder(ProfileSkeleton, 'Profile') }));
const SharedTripPage     = lazy(() => Promise.resolve({ default: makePlaceholder(ItinerarySkeleton, 'Shared Itinerary') }));
const LoginPage          = lazy(() => Promise.resolve({ default: makePlaceholder(ProfileSkeleton, 'Login') }));
const RegisterPage       = lazy(() => Promise.resolve({ default: makePlaceholder(ProfileSkeleton, 'Register') }));
const ForgotPasswordPage = lazy(() => Promise.resolve({ default: makePlaceholder(ProfileSkeleton, 'Forgot Password') }));

const Fallback = () => (
  <div style={{ padding: 'var(--gt-space-8)' }}>
    <DashboardSkeleton />
  </div>
);

const S = ({ children }) => <Suspense fallback={<Fallback />}>{children}</Suspense>;

export const router = createBrowserRouter([
  // ── Guest-only (redirect to /dashboard if already authenticated) ──────────
  { path: '/login',           element: <GuestRoute><S><LoginPage /></S></GuestRoute> },
  { path: '/register',        element: <GuestRoute><S><RegisterPage /></S></GuestRoute> },
  { path: '/forgot-password', element: <GuestRoute><S><ForgotPasswordPage /></S></GuestRoute> },

  // ── Public ───────────────────────────────────────────────────────────────
  { path: '/shared/:shareToken', element: <S><SharedTripPage /></S> },

  // ── Dev showroom (design system) — accessible without auth ───────────────
  { path: '/showroom', element: <S><ShowroomPage /></S> },

  // ── Protected ─────────────────────────────────────────────────────────────
  { path: '/dashboard',       element: <ProtectedRoute><S><DashboardPage /></S></ProtectedRoute> },
  { path: '/trips',           element: <ProtectedRoute><S><TripsPage /></S></ProtectedRoute> },
  { path: '/trips/:tripId',   element: <ProtectedRoute><S><TripDetailPage /></S></ProtectedRoute> },
  { path: '/cities',          element: <ProtectedRoute><S><CitiesPage /></S></ProtectedRoute> },
  { path: '/profile',         element: <ProtectedRoute><S><ProfilePage /></S></ProtectedRoute> },

  // ── Fallbacks ─────────────────────────────────────────────────────────────
  { path: '/',  element: <Navigate to="/showroom" replace /> },
  { path: '*',  element: <Navigate to="/showroom" replace /> },
]);

export default router;
