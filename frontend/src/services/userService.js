import client from '@/lib/axiosClient';

/** User service — maps to /api/users (all protected) */
export const userService = {
  /** GET /api/users/me */
  getProfile: () => client.get('/users/me').then((r) => r.data),

  /** PUT /api/users/me */
  updateProfile: (data) => client.put('/users/me', data).then((r) => r.data),

  /** GET /api/users/me/destinations */
  getSavedDestinations: () =>
    client.get('/users/me/destinations').then((r) => r.data),

  /** POST /api/users/me/destinations */
  saveDestination: (cityId) =>
    client.post('/users/me/destinations', { cityId }).then((r) => r.data),

  /** DELETE /api/users/me/destinations/:cityId */
  removeDestination: (cityId) =>
    client.delete(`/users/me/destinations/${cityId}`).then((r) => r.data),
};
