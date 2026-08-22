import models from '../models/index.js';

// Helper to verify user owns the trip
const checkTripOwnership = async (tripId, userId) => {
  const trip = await models.Trip.findByPk(tripId);
  if (!trip) throw { status: 404, message: 'Trip not found' };
  if (trip.userId !== userId) throw { status: 403, message: 'Not authorized to modify this trip' };
  return trip;
};

// @desc    Add a stop to a trip
// @route   POST /api/trips/:tripId/stops
// @access  Private
export const addTripStop = async (req, res, next) => {
  try {
    const { tripId } = req.params;
    const { cityId, startDate, endDate, stopOrder } = req.body;

    if (!cityId) {
      return res.status(400).json({ success: false, message: 'Please provide a cityId' });
    }

    await checkTripOwnership(tripId, req.user.id);

    // Verify city exists
    const city = await models.City.findByPk(cityId);
    if (!city) {
      return res.status(404).json({ success: false, message: 'City not found' });
    }

    const tripStop = await models.TripStop.create({
      tripId,
      cityId,
      startDate,
      endDate,
      stopOrder: stopOrder || 1,
    });

    res.status(201).json({ success: true, data: tripStop });
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// @desc    Get all stops for a trip
// @route   GET /api/trips/:tripId/stops
// @access  Private
export const getTripStops = async (req, res, next) => {
  try {
    const { tripId } = req.params;

    const trip = await models.Trip.findByPk(tripId);
    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found' });
    }

    if (trip.userId !== req.user.id && !trip.isPublic) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this trip' });
    }

    const stops = await models.TripStop.findAll({
      where: { tripId },
      include: [{ model: models.City, as: 'city' }],
      order: [['stopOrder', 'ASC']],
    });

    res.status(200).json({ success: true, count: stops.length, data: stops });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a trip stop
// @route   PUT /api/trips/:tripId/stops/:stopId
// @access  Private
export const updateTripStop = async (req, res, next) => {
  try {
    const { tripId, stopId } = req.params;
    const { startDate, endDate, stopOrder } = req.body;

    await checkTripOwnership(tripId, req.user.id);

    const tripStop = await models.TripStop.findOne({
      where: { id: stopId, tripId }
    });

    if (!tripStop) {
      return res.status(404).json({ success: false, message: 'Trip stop not found' });
    }

    await tripStop.update({
      startDate: startDate !== undefined ? startDate : tripStop.startDate,
      endDate: endDate !== undefined ? endDate : tripStop.endDate,
      stopOrder: stopOrder !== undefined ? stopOrder : tripStop.stopOrder,
    });

    res.status(200).json({ success: true, data: tripStop });
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// @desc    Delete a trip stop
// @route   DELETE /api/trips/:tripId/stops/:stopId
// @access  Private
export const deleteTripStop = async (req, res, next) => {
  try {
    const { tripId, stopId } = req.params;

    await checkTripOwnership(tripId, req.user.id);

    const tripStop = await models.TripStop.findOne({
      where: { id: stopId, tripId }
    });

    if (!tripStop) {
      return res.status(404).json({ success: false, message: 'Trip stop not found' });
    }

    await tripStop.destroy();

    res.status(200).json({ success: true, message: 'Trip stop removed' });
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    next(error);
  }
};
