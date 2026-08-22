import client from '@/lib/axiosClient';

/** Stop service — maps to /api/trips/:tripId/stops (all protected) */
export const stopService = {
  /** GET /api/trips/:tripId/stops */
  getAll: (tripId) =>
    client.get(`/trips/${tripId}/stops`).then((r) => r.data),

  /** POST /api/trips/:tripId/stops */
  create: (tripId, data) =>
    client.post(`/trips/${tripId}/stops`, data).then((r) => r.data),

  /** PUT /api/trips/:tripId/stops/:stopId */
  update: (tripId, stopId, data) =>
    client.put(`/trips/${tripId}/stops/${stopId}`, data).then((r) => r.data),

  /** DELETE /api/trips/:tripId/stops/:stopId */
  delete: (tripId, stopId) =>
    client.delete(`/trips/${tripId}/stops/${stopId}`).then((r) => r.data),

  /** POST /api/trips/:tripId/stops/reorder — body: { order: [stopId, ...] } */
  reorder: (tripId, order) =>
    client.post(`/trips/${tripId}/stops/reorder`, { order }).then((r) => r.data),
};
