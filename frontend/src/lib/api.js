/**
 * api.js — centralized HTTP client for the GlobeTrotter backend.
 *
 * Wraps fetch with:
 *  - Base URL from env variable (falls back to localhost:3000)
 *  - JSON request/response handling
 *  - Consistent error extraction (never exposes raw stack traces)
 *  - Auth token injection from localStorage
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('gt_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Extract the friendliest available message; never forward raw DB errors
    const message =
      json?.message?.match(/sequelize|database|sql|postgres/i)
        ? 'A server error occurred. Please try again later.'
        : json?.message || `Request failed with status ${response.status}`;

    const err = new Error(message);
    err.status = response.status;
    err.data = json;
    throw err;
  }

  return json;
}

export const api = {
  get: (path, options) => request(path, { method: 'GET', ...options }),

  post: (path, body, options) =>
    request(path, { method: 'POST', body: JSON.stringify(body), ...options }),

  put: (path, body, options) =>
    request(path, { method: 'PUT', body: JSON.stringify(body), ...options }),

  patch: (path, body, options) =>
    request(path, { method: 'PATCH', body: JSON.stringify(body), ...options }),

  delete: (path, options) => request(path, { method: 'DELETE', ...options }),
};

export default api;
