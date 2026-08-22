import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const City = sequelize.define('City', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  region: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  costIndex: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  popularity: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0,
  },
  latitude: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  longitude: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
}, {
  tableName: 'Cities',
  timestamps: false,
});

City.associate = (models) => {
  City.hasMany(models.TripStop, { foreignKey: 'cityId', as: 'tripStops' });
  City.hasMany(models.Activity, { foreignKey: 'cityId', as: 'activities' });
  City.hasMany(models.SavedDestination, { foreignKey: 'cityId', as: 'savedByUsers' });
};

export default City;
