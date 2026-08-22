import client from '@/lib/axiosClient';

/** Auth service — maps to /api/auth */
export const authService = {
  /** POST /api/auth/register */
  register: (data) => client.post('/auth/register', data).then((r) => r.data),

  /** POST /api/auth/login */
  login: (data) => client.post('/auth/login', data).then((r) => r.data),

  /** GET /api/auth/me — returns current user from token */
  getMe: () => client.get('/auth/me').then((r) => r.data),

  /** POST /api/auth/forgot-password */
  forgotPassword: (email) =>
    client.post('/auth/forgot-password', { email }).then((r) => r.data),

  /** POST /api/auth/reset-password */
  resetPassword: (token, password) =>
    client.post('/auth/reset-password', { token, password }).then((r) => r.data),
};
