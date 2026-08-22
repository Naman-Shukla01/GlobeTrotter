import client from '@/lib/axiosClient';

/**
 * Sharing service — maps to /api/public
 *
 * GET  /api/public/trips/:shareToken  — public, no auth
 * POST /api/public/trips/:shareToken/copy — protected
 */
export const sharingService = {
  /** GET /api/public/trips/:shareToken */
  getSharedTrip: (shareToken) =>
    client.get(`/public/trips/${shareToken}`).then((r) => r.data),

  /** POST /api/public/trips/:shareToken/copy — protected */
  copySharedTrip: (shareToken) =>
    client.post(`/public/trips/${shareToken}/copy`).then((r) => r.data),
};
