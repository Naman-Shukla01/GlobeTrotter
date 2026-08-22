import client from '@/lib/axiosClient';

/** Trip service — maps to /api/trips (all protected) */
export const tripService = {
  /** GET /api/trips — list current user's trips; accepts filter params */
  getAll: (params) => client.get('/trips', { params }).then((r) => r.data),

  /** GET /api/trips/:id */
  getById: (tripId) => client.get(`/trips/${tripId}`).then((r) => r.data),

  /** POST /api/trips */
  create: (data) => client.post('/trips', data).then((r) => r.data),

  /** PUT /api/trips/:id */
  update: (tripId, data) =>
    client.put(`/trips/${tripId}`, data).then((r) => r.data),

  /** DELETE /api/trips/:id */
  delete: (tripId) => client.delete(`/trips/${tripId}`).then((r) => r.data),

  /** POST /api/trips/:id/share — toggles sharing on/off */
  toggleShare: (tripId) =>
    client.post(`/trips/${tripId}/share`).then((r) => r.data),

  /** GET /api/trips/:tripId/budget */
  getBudget: (tripId) =>
    client.get(`/trips/${tripId}/budget`).then((r) => r.data),

  /** PUT /api/trips/:tripId/budget */
  updateBudget: (tripId, data) =>
    client.put(`/trips/${tripId}/budget`, data).then((r) => r.data),
};
