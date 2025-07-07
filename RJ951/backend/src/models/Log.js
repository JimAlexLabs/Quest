import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Log = sequelize.define('Log', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  tenant_id: { type: DataTypes.UUID, allowNull: false },
  type: { type: DataTypes.ENUM('session', 'payment', 'router', 'system'), allowNull: false },
  message: { type: DataTypes.STRING, allowNull: false },
  meta: { type: DataTypes.JSON },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

export default Log; 