import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const TripActivity = sequelize.define('TripActivity', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  tripStopId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'TripStops',
      key: 'id',
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
  activityId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Activities',
      key: 'id',
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT',
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  startTime: {
    type: DataTypes.TIME,
    allowNull: true,
  },
  endTime: {
    type: DataTypes.TIME,
    allowNull: true,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  customCost: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  activityOrder: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
}, {
  tableName: 'TripActivities',
  timestamps: false,
});

TripActivity.associate = (models) => {
  TripActivity.belongsTo(models.TripStop, { foreignKey: 'tripStopId', as: 'tripStop' });
  TripActivity.belongsTo(models.Activity, { foreignKey: 'activityId', as: 'activity' });
};

export default TripActivity;
