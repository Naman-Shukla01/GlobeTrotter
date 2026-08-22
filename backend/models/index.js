import sequelize from '../config/database.js';

import User from './User.js';
import City from './City.js';
import Activity from './Activity.js';
import Trip from './Trip.js';
import TripStop from './TripStop.js';
import TripActivity from './TripActivity.js';
import SavedDestination from './SavedDestination.js';

const models = {
  User,
  City,
  Activity,
  Trip,
  TripStop,
  TripActivity,
  SavedDestination,
};

// Initialize associations
Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

models.sequelize = sequelize;
models.Sequelize = sequelize.Sequelize;

export default models;
