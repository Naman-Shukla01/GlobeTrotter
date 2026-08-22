import models from '../models/index.js';
import sequelize from '../config/database.js';

/**
 * Gathers aggregate statistics for the admin dashboard.
 * Separating this from the controller keeps core logic clean.
 */
export const getAdminAnalytics = async () => {
  // 1. Total counts
  const totalUsers = await models.User.count();
  const totalTrips = await models.Trip.count();

  // 2. User Engagement (Average trips per user)
  const averageTripsPerUser = totalUsers > 0 ? (totalTrips / totalUsers).toFixed(2) : 0;

  // 3. Trips created over time (group by month-year)
  // Note: PostgreSQL requires specific date truncation, SQLite differs.
  // Using a more framework-agnostic Sequelize approach (if possible) or raw queries.
  // Since we know we are using PostgreSQL (based on earlier context), we can use DATE_TRUNC.
  const tripsOverTimeRaw = await models.Trip.findAll({
    attributes: [
      [sequelize.fn('date_trunc', 'month', sequelize.col('createdAt')), 'month'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'count']
    ],
    group: ['month'],
    order: [['month', 'ASC']]
  });

  const tripsOverTime = tripsOverTimeRaw.map(t => ({
    date: t.get('month').toISOString().slice(0, 7), // YYYY-MM
    count: parseInt(t.get('count'), 10)
  }));

  // 4. Popular Cities (based on SavedDestinations as a proxy for popularity/interest)
  const popularCitiesRaw = await models.SavedDestination.findAll({
    attributes: [
      'cityId',
      [sequelize.fn('COUNT', sequelize.col('cityId')), 'count']
    ],
    include: [{ model: models.City, as: 'city', attributes: ['name', 'country'] }],
    group: ['cityId', 'city.id'], // grouping by associated city id as well for PG
    order: [[sequelize.fn('COUNT', sequelize.col('cityId')), 'DESC']],
    limit: 5
  });

  const popularCities = popularCitiesRaw.map(c => ({
    id: c.cityId,
    name: c.city ? c.city.name : 'Unknown',
    country: c.city ? c.city.country : 'Unknown',
    count: parseInt(c.get('count'), 10)
  }));

  // 5. Popular Activities
  const popularActivitiesRaw = await models.TripActivity.findAll({
    attributes: [
      'activityId',
      [sequelize.fn('COUNT', sequelize.col('activityId')), 'count']
    ],
    include: [{ model: models.Activity, as: 'activity', attributes: ['name', 'type'] }],
    group: ['activityId', 'activity.id'],
    order: [[sequelize.fn('COUNT', sequelize.col('activityId')), 'DESC']],
    limit: 5
  });

  const popularActivities = popularActivitiesRaw.map(a => ({
    id: a.activityId,
    name: a.activity ? a.activity.name : 'Unknown',
    type: a.activity ? a.activity.type : 'Unknown',
    count: parseInt(a.get('count'), 10)
  }));

  // 6. Trip Statistics (average length in days)
  // We can approximate this by looking at Trips with startDate and endDate
  const tripsWithDates = await models.Trip.findAll({
    attributes: ['startDate', 'endDate'],
    where: {
      startDate: { [models.Sequelize.Op.ne]: null },
      endDate: { [models.Sequelize.Op.ne]: null }
    }
  });

  let totalDays = 0;
  let validTripsCount = 0;
  tripsWithDates.forEach(t => {
    const start = new Date(t.startDate);
    const end = new Date(t.endDate);
    if (end >= start) {
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      totalDays += diffDays;
      validTripsCount++;
    }
  });
  
  const averageTripDuration = validTripsCount > 0 ? (totalDays / validTripsCount).toFixed(1) : 0;

  return {
    totalUsers,
    totalTrips,
    userEngagement: { averageTripsPerUser },
    tripStatistics: { averageTripDurationDays: averageTripDuration },
    tripsOverTime,
    popularCities,
    popularActivities
  };
};
