/**
 * queryKeys.js — Centralized, typed TanStack Query key factory.
 *
 * Every query key in the app is defined here.
 * This prevents typos and makes query invalidation predictable.
 *
 * Usage:
 *   queryClient.invalidateQueries({ queryKey: queryKeys.trips.all() });
 *   useQuery({ queryKey: queryKeys.trips.detail(tripId), ... });
 */

export const queryKeys = {
  // ── Auth ──────────────────────────────────────────────────────────────────
  auth: {
    me: () => ['auth', 'me'],
  },

  // ── Users ─────────────────────────────────────────────────────────────────
  users: {
    all: () => ['users'],
    detail: (userId) => ['users', userId],
  },

  // ── Dashboard ─────────────────────────────────────────────────────────────
  dashboard: {
    summary: () => ['dashboard', 'summary'],
  },

  // ── Trips ─────────────────────────────────────────────────────────────────
  trips: {
    all: (params) => ['trips', params ?? {}],
    detail: (tripId) => ['trips', tripId],
    shared: (shareToken) => ['trips', 'shared', shareToken],
  },

  // ── Stops ─────────────────────────────────────────────────────────────────
  stops: {
    byTrip: (tripId) => ['stops', 'byTrip', tripId],
    detail: (stopId) => ['stops', stopId],
  },

  // ── Activities ────────────────────────────────────────────────────────────
  activities: {
    byStop: (stopId) => ['activities', 'byStop', stopId],
    detail: (activityId) => ['activities', activityId],
  },

  // ── Cities ────────────────────────────────────────────────────────────────
  cities: {
    all: (params) => ['cities', params ?? {}],
    search: (query) => ['cities', 'search', query],
    detail: (cityId) => ['cities', cityId],
    weather: (cityId) => ['cities', cityId, 'weather'],
  },

  // ── Budget ────────────────────────────────────────────────────────────────
  budget: {
    byTrip: (tripId) => ['budget', tripId],
  },

  // ── Currency ──────────────────────────────────────────────────────────────
  currency: {
    rates: (base, quotes) => ['currency', 'rates', base, ...(quotes ?? [])],
  },
};
