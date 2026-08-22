import models from '../models/index.js';
import sequelize from '../config/database.js';
import { getItineraryForTrip } from '../utils/itineraryHelper.js';

// @desc    Get a public trip by its share token
// @route   GET /api/public/trips/:shareToken
// @access  Public
export const getPublicTrip = async (req, res, next) => {
  try {
    const { shareToken } = req.params;

    // Find the trip ID first to ensure it's public
    const trip = await models.Trip.findOne({
      where: { shareToken, isPublic: true },
    });

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Public trip not found or unavailable' });
    }

    // Use itinerary helper to get the fully hydrated nested structure
    const itinerary = await getItineraryForTrip(trip.id);

    // Filter out private user info before returning
    const cleanedData = itinerary.toJSON();
    delete cleanedData.userId;
    delete cleanedData.user;
    
    res.status(200).json({ success: true, data: cleanedData });
  } catch (error) {
    next(error);
  }
};

// @desc    Copy a public trip to the authenticated user's account
// @route   POST /api/public/trips/:shareToken/copy
// @access  Private
export const copyPublicTrip = async (req, res, next) => {
  try {
    const { shareToken } = req.params;

    // Verify original trip exists and is public
    const originalTrip = await models.Trip.findOne({
      where: { shareToken, isPublic: true },
    });

    if (!originalTrip) {
      return res.status(404).json({ success: false, message: 'Public trip not found or unavailable' });
    }

    // Fetch the full itinerary so we can duplicate stops and activities
    const fullItinerary = await getItineraryForTrip(originalTrip.id);

    // Transaction to ensure atomic duplication
    const copiedTripId = await sequelize.transaction(async (t) => {
      // 1. Duplicate Trip
      const newTrip = await models.Trip.create({
        userId: req.user.id, // Current authenticated user
        name: `Copy of ${originalTrip.name}`,
        description: originalTrip.description,
        startDate: originalTrip.startDate,
        endDate: originalTrip.endDate,
        coverPhoto: originalTrip.coverPhoto,
        isPublic: false, // Default to private
        plannedBudget: originalTrip.plannedBudget,
      }, { transaction: t });

      // 2. Duplicate Stops & nested Activities
      if (fullItinerary.tripStops && fullItinerary.tripStops.length > 0) {
        for (const stop of fullItinerary.tripStops) {
          const newStop = await models.TripStop.create({
            tripId: newTrip.id,
            cityId: stop.cityId,
            startDate: stop.startDate,
            endDate: stop.endDate,
            stopOrder: stop.stopOrder,
          }, { transaction: t });

          // 3. Duplicate Activities for this stop
          if (stop.tripActivities && stop.tripActivities.length > 0) {
            for (const activity of stop.tripActivities) {
              await models.TripActivity.create({
                tripStopId: newStop.id,
                activityId: activity.activityId,
                date: activity.date,
                startTime: activity.startTime,
                endTime: activity.endTime,
                notes: activity.notes,
                customCost: activity.customCost,
                activityOrder: activity.activityOrder,
              }, { transaction: t });
            }
          }
        }
      }

      return newTrip.id;
    });

    // Fetch and return the newly created itinerary for the user
    const finalCopiedItinerary = await getItineraryForTrip(copiedTripId);

    res.status(201).json({ 
      success: true, 
      message: 'Trip copied successfully',
      data: finalCopiedItinerary 
    });
  } catch (error) {
    next(error);
  }
};
