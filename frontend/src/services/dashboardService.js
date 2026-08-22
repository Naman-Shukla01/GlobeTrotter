import client from '@/lib/axiosClient';

/** Dashboard service — maps to /api/dashboard (protected) */
export const dashboardService = {
  /** GET /api/dashboard */
  getSummary: () => client.get('/dashboard').then((r) => r.data),
};
