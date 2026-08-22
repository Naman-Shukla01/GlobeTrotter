import { getAdminAnalytics } from '../services/analyticsService.js';

// @desc    Get complete admin analytics dashboard
// @route   GET /api/admin/analytics
// @access  Private/Admin
export const getAnalytics = async (req, res, next) => {
  try {
    const analytics = await getAdminAnalytics();
    res.status(200).json({ success: true, data: analytics });
  } catch (error) {
    next(error);
  }
};
