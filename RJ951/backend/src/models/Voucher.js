import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Voucher = sequelize.define('Voucher', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  tenant_id: { type: DataTypes.UUID, allowNull: false },
  code: { type: DataTypes.STRING, unique: true, allowNull: false },
  package_id: { type: DataTypes.UUID, allowNull: false },
  is_used: { type: DataTypes.BOOLEAN, defaultValue: false },
  used_by: { type: DataTypes.UUID },
  used_at: { type: DataTypes.DATE },
  expires_at: { type: DataTypes.DATE },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

export default Voucher; 