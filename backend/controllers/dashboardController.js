import models from '../models/index.js';
import { Op } from 'sequelize';
import { calculateTripBudget } from '../services/budgetService.js';

// @desc    Get dashboard summary
// @route   GET /api/dashboard
// @access  Private
export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const now = new Date();

    // 1. Trip Count
    const tripCount = await models.Trip.count({ where: { userId } });

    // 2. Upcoming Trips
    const upcomingTrips = await models.Trip.findAll({
      where: {
        userId,
        startDate: {
          [Op.gte]: now
        }
      },
      order: [['startDate', 'ASC']],
      limit: 5,
    });

    // 3. Recent Trips (recently created or updated)
    const recentTrips = await models.Trip.findAll({
      where: { userId },
      order: [['updatedAt', 'DESC']],
      limit: 3,
    });

    // 4. Recommended/Popular Cities
    const popularCities = await models.City.findAll({
      order: [['popularity', 'DESC']],
      limit: 5,
    });

    // 5. Budget Highlights (calculate for the first upcoming trip as a highlight)
    let budgetHighlights = null;
    if (upcomingTrips.length > 0) {
      try {
        const nextTripBudget = await calculateTripBudget(upcomingTrips[0].id);
        budgetHighlights = {
          tripId: upcomingTrips[0].id,
          tripName: upcomingTrips[0].name,
          totalEstimatedCost: nextTripBudget.total,
          plannedBudget: nextTripBudget.plannedBudget,
          isOverBudget: nextTripBudget.total > nextTripBudget.plannedBudget && nextTripBudget.plannedBudget > 0
        };
      } catch (err) {
        // Ignore budget calc errors for dashboard to prevent total failure
        console.error("Error calculating budget highlight:", err);
      }
    }

    res.status(200).json({
      success: true,
      data: {
        tripCount,
        upcomingTrips,
        recentTrips,
        popularCities,
        budgetHighlights
      }
    });
  } catch (error) {
    next(error);
  }
};
