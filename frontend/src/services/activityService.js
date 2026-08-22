import client from '@/lib/axiosClient';

/**
 * Activity service.
 *
 * Two mount points in the backend:
 *  - /api/stops/:stopId/activities  (trip-scoped, protected)
 *  - /api/activities                (public read-only catalog)
 */
export const activityService = {
  // ── Trip-scoped activities (protected) ─────────────────────────────────────

  /** GET /api/stops/:stopId/activities */
  getByStop: (stopId) =>
    client.get(`/stops/${stopId}/activities`).then((r) => r.data),

  /** POST /api/stops/:stopId/activities */
  create: (stopId, data) =>
    client.post(`/stops/${stopId}/activities`, data).then((r) => r.data),

  /** PUT /api/stops/:stopId/activities/:activityId */
  update: (stopId, activityId, data) =>
    client
      .put(`/stops/${stopId}/activities/${activityId}`, data)
      .then((r) => r.data),

  /** DELETE /api/stops/:stopId/activities/:activityId */
  delete: (stopId, activityId) =>
    client
      .delete(`/stops/${stopId}/activities/${activityId}`)
      .then((r) => r.data),

  /** POST /api/stops/:stopId/activities/reorder */
  reorder: (stopId, order) =>
    client
      .post(`/stops/${stopId}/activities/reorder`, { order })
      .then((r) => r.data),

  // ── Public activity catalog (no auth) ──────────────────────────────────────

  /** GET /api/activities — public catalog list */
  getCatalog: (params) =>
    client.get('/activities', { params }).then((r) => r.data),

  /** GET /api/activities/:id — public catalog detail */
  getCatalogItem: (activityId) =>
    client.get(`/activities/${activityId}`).then((r) => r.data),
};
