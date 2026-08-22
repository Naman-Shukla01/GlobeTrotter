import models from '../models/index.js';

export const getItineraryForTrip = async (tripId) => {
  return await models.Trip.findByPk(tripId, {
    include: [
      {
        model: models.TripStop,
        as: 'tripStops',
        include: [
          {
            model: models.City,
            as: 'city',
          },
          {
            model: models.TripActivity,
            as: 'tripActivities',
            include: [
              {
                model: models.Activity,
                as: 'activity',
              }
            ]
          }
        ],
      },
    ],
    order: [
      [{ model: models.TripStop, as: 'tripStops' }, 'stopOrder', 'ASC'],
      [{ model: models.TripStop, as: 'tripStops' }, { model: models.TripActivity, as: 'tripActivities' }, 'activityOrder', 'ASC']
    ],
  });
};
