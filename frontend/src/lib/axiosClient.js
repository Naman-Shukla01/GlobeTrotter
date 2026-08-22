import axios from 'axios';

/**
 * Centralized Axios client for GlobeTrotter API.
 *
 * Responsibilities:
 *  - Base URL from VITE_API_URL env var
 *  - Attach Bearer token from localStorage on every request
 *  - Normalize API error shapes into { message, status, data }
 *  - On 401: clear stored credentials and redirect to /login
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// ── Request interceptor: inject auth token ────────────────────────────────────
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('gt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: normalise errors, handle 401 ───────────────────────
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const serverMessage = error.response?.data?.message;

    // Sanitise raw DB / ORM leak patterns
    const isTechnical = /sequelize|database|sql|postgres|typeorm/i.test(serverMessage || '');
    const userMessage = isTechnical
      ? 'A server error occurred. Please try again later.'
      : serverMessage || error.message || 'An unexpected error occurred.';

    // Expired / invalid token — clear session and force re-login
    if (status === 401) {
      localStorage.removeItem('gt_token');
      localStorage.removeItem('gt_user');
      // Avoid importing router here to keep this file side-effect-free.
      // The React Router <Navigate> in ProtectedRoute handles redirect on next render.
      window.dispatchEvent(new Event('gt:unauthorized'));
    }

    const normalized = new Error(userMessage);
    normalized.status = status;
    normalized.data = error.response?.data || null;

    return Promise.reject(normalized);
  }
);

export default axiosClient;
