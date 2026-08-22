import React, { createContext, useContext, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useMe } from '@/hooks/useAuth';

/**
 * AuthContext — provides the authenticated user and helper flags to the entire
 * component tree without each component needing to call useMe() individually.
 *
 * The context also listens for the global 'gt:unauthorized' event dispatched by
 * the Axios interceptor when a 401 response is received, and clears the cache.
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useMe();

  // Clear all cached queries when a 401 event is dispatched from axiosClient
  useEffect(() => {
    const handleUnauthorized = () => {
      queryClient.clear();
    };
    window.addEventListener('gt:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('gt:unauthorized', handleUnauthorized);
  }, [queryClient]);

  const user = data?.data ?? null;
  const isAuthenticated = !!user && !!localStorage.getItem('gt_token');

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, isError }}>
      {children}
    </AuthContext.Provider>
  );
}

/** Hook to consume auth state anywhere in the tree */
export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used inside <AuthProvider>');
  return ctx;
}

export default AuthContext;
