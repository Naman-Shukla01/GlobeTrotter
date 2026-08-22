import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const SavedDestination = sequelize.define('SavedDestination', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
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
    onDelete: 'CASCADE',
  },
}, {
  tableName: 'SavedDestinations',
  timestamps: false,
});

SavedDestination.associate = (models) => {
  SavedDestination.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  SavedDestination.belongsTo(models.City, { foreignKey: 'cityId', as: 'city' });
};

export default SavedDestination;
