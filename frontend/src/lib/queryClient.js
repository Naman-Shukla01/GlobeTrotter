/**
 * queryClient.js — TanStack Query global client configuration.
 *
 * Defaults:
 *  - staleTime: 60s  (data considered fresh for 60s; avoids redundant refetches)
 *  - gcTime:    5min (inactive queries stay in cache for 5 minutes)
 *  - retry:     1    (one automatic retry on failure; disabled for 4xx errors)
 *  - refetchOnWindowFocus: true (re-validates when user returns to tab)
 */

import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,           // 60 seconds
      gcTime: 5 * 60 * 1000,          // 5 minutes
      refetchOnWindowFocus: true,
      retry: (failureCount, error) => {
        // Never retry client errors (4xx) — only server/network errors
        if (error?.status >= 400 && error?.status < 500) return false;
        return failureCount < 1;
      },
    },
    mutations: {
      retry: 0,
    },
  },
});

export default queryClient;
