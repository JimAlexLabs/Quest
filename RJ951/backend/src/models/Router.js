import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Router = sequelize.define('Router', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  tenant_id: { type: DataTypes.UUID, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  ip: { type: DataTypes.STRING, allowNull: false },
  api_user: { type: DataTypes.STRING, allowNull: false },
  api_pass: { type: DataTypes.STRING, allowNull: false },
  site: { type: DataTypes.STRING },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

export default Router; 