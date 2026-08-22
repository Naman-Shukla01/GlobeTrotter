import client from '@/lib/axiosClient';

/** City service — maps to /api/cities (all public) */
export const cityService = {
  /** GET /api/cities — list with optional filters */
  getAll: (params) => client.get('/cities', { params }).then((r) => r.data),

  /** GET /api/cities/search?q=:query */
  search: (query, params) =>
    client.get('/cities/search', { params: { q: query, ...params } }).then((r) => r.data),

  /** GET /api/cities/:id — with coordinates and map info */
  getById: (cityId) => client.get(`/cities/${cityId}`).then((r) => r.data),

  /** GET /api/cities/:id/weather */
  getWeather: (cityId) =>
    client.get(`/cities/${cityId}/weather`).then((r) => r.data),
};
