import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const TripStop = sequelize.define('TripStop', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  tripId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Trips',
      key: 'id',
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
  cityId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Cities',
      key: 'id',
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT',
  },
  startDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  endDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  stopOrder: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
}, {
  tableName: 'TripStops',
  timestamps: false,
});

TripStop.associate = (models) => {
  TripStop.belongsTo(models.Trip, { foreignKey: 'tripId', as: 'trip' });
  TripStop.belongsTo(models.City, { foreignKey: 'cityId', as: 'city' });
  TripStop.hasMany(models.TripActivity, { foreignKey: 'tripStopId', as: 'tripActivities' });
};

export default TripStop;
