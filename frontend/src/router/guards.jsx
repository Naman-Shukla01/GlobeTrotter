import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '@/context/AuthContext';
import { DashboardSkeleton } from '@/components/ui';

/**
 * ProtectedRoute — renders children only when authenticated.
 * Shows a full-page skeleton while the session is being resolved.
 * Redirects to /login (preserving intended destination) on failure.
 */
export function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuthContext();
  const location = useLocation();

  if (isLoading) {
    return (
      <div style={{ padding: 'var(--gt-space-8)' }}>
        <DashboardSkeleton />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

/**
 * GuestRoute — renders children only when NOT authenticated.
 * Redirects authenticated users to their dashboard.
 */
export function GuestRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuthContext();

  if (isLoading) return null;

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
