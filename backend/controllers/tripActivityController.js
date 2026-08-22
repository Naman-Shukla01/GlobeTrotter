import models from '../models/index.js';
import { getItineraryForTrip } from '../utils/itineraryHelper.js';
import sequelize from '../config/database.js';

const checkTripStopOwnership = async (stopId, userId) => {
  const tripStop = await models.TripStop.findByPk(stopId, {
    include: [{ model: models.Trip, as: 'trip' }]
  });
  if (!tripStop) throw { status: 404, message: 'Trip stop not found' };
  if (tripStop.trip.userId !== userId) throw { status: 403, message: 'Not authorized to modify this trip' };
  return tripStop;
};

export const addTripActivity = async (req, res, next) => {
  try {
    const { stopId } = req.params;
    const { activityId, date, startTime, endTime, notes, customCost, activityOrder } = req.body;

    if (!activityId) return res.status(400).json({ success: false, message: 'Please provide an activityId' });

    const tripStop = await checkTripStopOwnership(stopId, req.user.id);

    const activity = await models.Activity.findByPk(activityId);
    if (!activity) return res.status(404).json({ success: false, message: 'Activity not found' });

    if (activity.cityId !== tripStop.cityId) {
      return res.status(400).json({ success: false, message: 'Activity does not belong to this city' });
    }

    if (date) {
      const actDate = new Date(date);
      const start = new Date(tripStop.startDate);
      const end = new Date(tripStop.endDate);
      if (actDate < start || actDate > end) {
        return res.status(400).json({ success: false, message: 'Activity date is outside the trip stop dates' });
      }
    }

    await models.TripActivity.create({
      tripStopId: stopId,
      activityId,
      date,
      startTime,
      endTime,
      notes,
      customCost,
      activityOrder: activityOrder || 1,
    });

    const itinerary = await getItineraryForTrip(tripStop.tripId);
    res.status(201).json({ success: true, data: itinerary });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ success: false, message: error.message });
    next(error);
  }
};

export const updateTripActivity = async (req, res, next) => {
  try {
    const { stopId, activityId } = req.params;
    const { date, startTime, endTime, notes, customCost, activityOrder } = req.body;

    const tripStop = await checkTripStopOwnership(stopId, req.user.id);

    const tripActivity = await models.TripActivity.findOne({ where: { id: activityId, tripStopId: stopId } });
    if (!tripActivity) return res.status(404).json({ success: false, message: 'Trip activity not found' });

    if (date) {
      const actDate = new Date(date);
      const start = new Date(tripStop.startDate);
      const end = new Date(tripStop.endDate);
      if (actDate < start || actDate > end) {
        return res.status(400).json({ success: false, message: 'Activity date is outside the trip stop dates' });
      }
    }

    await tripActivity.update({
      date: date !== undefined ? date : tripActivity.date,
      startTime: startTime !== undefined ? startTime : tripActivity.startTime,
      endTime: endTime !== undefined ? endTime : tripActivity.endTime,
      notes: notes !== undefined ? notes : tripActivity.notes,
      customCost: customCost !== undefined ? customCost : tripActivity.customCost,
      activityOrder: activityOrder !== undefined ? activityOrder : tripActivity.activityOrder,
    });

    const itinerary = await getItineraryForTrip(tripStop.tripId);
    res.status(200).json({ success: true, data: itinerary });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ success: false, message: error.message });
    next(error);
  }
};

export const deleteTripActivity = async (req, res, next) => {
  try {
    const { stopId, activityId } = req.params;

    const tripStop = await checkTripStopOwnership(stopId, req.user.id);

    const tripActivity = await models.TripActivity.findOne({ where: { id: activityId, tripStopId: stopId } });
    if (!tripActivity) return res.status(404).json({ success: false, message: 'Trip activity not found' });

    await tripActivity.destroy();

    const itinerary = await getItineraryForTrip(tripStop.tripId);
    res.status(200).json({ success: true, data: itinerary });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ success: false, message: error.message });
    next(error);
  }
};

export const reorderTripActivities = async (req, res, next) => {
  try {
    const { stopId } = req.params;
    const { activities } = req.body; // Array of { id, activityOrder }

    const tripStop = await checkTripStopOwnership(stopId, req.user.id);

    if (!Array.isArray(activities)) {
      return res.status(400).json({ success: false, message: 'Activities array is required' });
    }

    await sequelize.transaction(async (t) => {
      for (const act of activities) {
        await models.TripActivity.update(
          { activityOrder: act.activityOrder },
          { where: { id: act.id, tripStopId: stopId }, transaction: t }
        );
      }
    });

    const itinerary = await getItineraryForTrip(tripStop.tripId);
    res.status(200).json({ success: true, data: itinerary });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ success: false, message: error.message });
    next(error);
  }
};
