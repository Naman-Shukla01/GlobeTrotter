import models from '../models/index.js';
import { calculateTripBudget } from '../services/budgetService.js';

// Helper to verify user owns the trip
const checkTripOwnership = async (tripId, userId) => {
  const trip = await models.Trip.findByPk(tripId);
  if (!trip) throw { status: 404, message: 'Trip not found' };
  if (trip.userId !== userId && !trip.isPublic) {
    throw { status: 403, message: 'Not authorized to access this trip' };
  }
  return trip;
};

// @desc    Get automatic budget calculation for a trip
// @route   GET /api/trips/:tripId/budget
// @access  Private
export const getTripBudget = async (req, res, next) => {
  try {
    const { tripId } = req.params;

    // Verify trip exists and user can access it
    await checkTripOwnership(tripId, req.user.id);

    const budgetData = await calculateTripBudget(tripId);

    res.status(200).json({ success: true, data: budgetData });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ success: false, message: error.message });
    next(error);
  }
};

// @desc    Update planned budget for a trip
// @route   PUT /api/trips/:tripId/budget
// @access  Private
export const updateTripBudget = async (req, res, next) => {
  try {
    const { tripId } = req.params;
    const { plannedBudget } = req.body;

    if (plannedBudget === undefined) {
      return res.status(400).json({ success: false, message: 'Please provide plannedBudget' });
    }

    const trip = await models.Trip.findByPk(tripId);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });

    if (trip.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this trip' });
    }

    await trip.update({ plannedBudget });

    const budgetData = await calculateTripBudget(tripId);

    res.status(200).json({ success: true, data: budgetData });
  } catch (error) {
    next(error);
  }
};
