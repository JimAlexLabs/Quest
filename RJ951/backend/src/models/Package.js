import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Package = sequelize.define('Package', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  tenant_id: { type: DataTypes.UUID, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM('hourly', 'daily', 'monthly', 'data'), allowNull: false },
  price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  time_limit: { type: DataTypes.INTEGER }, // in minutes
  data_limit: { type: DataTypes.INTEGER }, // in MB
  speed_limit: { type: DataTypes.INTEGER }, // in kbps
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

export default Package; 