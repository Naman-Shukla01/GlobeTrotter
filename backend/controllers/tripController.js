import models from '../models/index.js';

// @desc    Create a new trip
// @route   POST /api/trips
// @access  Private
export const createTrip = async (req, res, next) => {
  try {
    const { name, description, startDate, endDate, coverPhoto, isPublic } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Please provide a trip name' });
    }

    // Validate dates if both are provided
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (end < start) {
        return res.status(400).json({ success: false, message: 'End date cannot be before start date' });
      }
    }

    const trip = await models.Trip.create({
      userId: req.user.id,
      name,
      description,
      startDate,
      endDate,
      coverPhoto,
      isPublic: isPublic || false,
    });

    res.status(201).json({ success: true, data: trip });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all trips for the authenticated user
// @route   GET /api/trips
// @access  Private
export const getTrips = async (req, res, next) => {
  try {
    const trips = await models.Trip.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({ success: true, count: trips.length, data: trips });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single trip by ID
// @route   GET /api/trips/:id
// @access  Private
export const getTripById = async (req, res, next) => {
  try {
    const tripId = req.params.id;

    const trip = await models.Trip.findByPk(tripId, {
      include: [
        {
          model: models.TripStop,
          as: 'tripStops',
          include: [
            {
              model: models.City,
              as: 'city',
            },
          ],
        },
      ],
      order: [[{ model: models.TripStop, as: 'tripStops' }, 'stopOrder', 'ASC']],
    });

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found' });
    }

    // Check authorization: user owns it OR it's public
    if (trip.userId !== req.user.id && !trip.isPublic) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this trip' });
    }

    res.status(200).json({ success: true, data: trip });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a trip
// @route   PUT /api/trips/:id
// @access  Private
export const updateTrip = async (req, res, next) => {
  try {
    const tripId = req.params.id;
    const { name, description, startDate, endDate, coverPhoto, isPublic } = req.body;

    const trip = await models.Trip.findByPk(tripId);

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found' });
    }

    // Check authorization: must be owner
    if (trip.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this trip' });
    }

    // Validate dates
    const finalStartDate = startDate !== undefined ? startDate : trip.startDate;
    const finalEndDate = endDate !== undefined ? endDate : trip.endDate;
    if (finalStartDate && finalEndDate) {
      const start = new Date(finalStartDate);
      const end = new Date(finalEndDate);
      if (end < start) {
        return res.status(400).json({ success: false, message: 'End date cannot be before start date' });
      }
    }

    await trip.update({
      name: name !== undefined ? name : trip.name,
      description: description !== undefined ? description : trip.description,
      startDate: finalStartDate,
      endDate: finalEndDate,
      coverPhoto: coverPhoto !== undefined ? coverPhoto : trip.coverPhoto,
      isPublic: isPublic !== undefined ? isPublic : trip.isPublic,
    });

    res.status(200).json({ success: true, data: trip });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a trip
// @route   DELETE /api/trips/:id
// @access  Private
export const deleteTrip = async (req, res, next) => {
  try {
    const tripId = req.params.id;
    const trip = await models.Trip.findByPk(tripId);

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found' });
    }

    // Check authorization: must be owner
    if (trip.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this trip' });
    }

    await trip.destroy();

    res.status(200).json({ success: true, message: 'Trip deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle public sharing for a trip
// @route   POST /api/trips/:id/share
// @access  Private
export const toggleShare = async (req, res, next) => {
  try {
    const tripId = req.params.id;
    const { isPublic } = req.body;

    const trip = await models.Trip.findByPk(tripId);

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found' });
    }

    if (trip.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this trip' });
    }

    await trip.update({
      isPublic: isPublic !== undefined ? isPublic : !trip.isPublic,
    });

    res.status(200).json({ 
      success: true, 
      message: trip.isPublic ? 'Trip is now public' : 'Trip is now private',
      data: { isPublic: trip.isPublic, shareToken: trip.shareToken } 
    });
  } catch (error) {
    next(error);
  }
};
