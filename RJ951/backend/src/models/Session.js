import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Session = sequelize.define('Session', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: false },
  router_id: { type: DataTypes.UUID, allowNull: false },
  package_id: { type: DataTypes.UUID, allowNull: false },
  mac_address: { type: DataTypes.STRING, allowNull: false },
  start_time: { type: DataTypes.DATE, allowNull: false },
  end_time: { type: DataTypes.DATE },
  data_used: { type: DataTypes.INTEGER, defaultValue: 0 }, // in MB
  status: { type: DataTypes.ENUM('active', 'expired', 'disconnected'), defaultValue: 'active' }
});

export default Session; 