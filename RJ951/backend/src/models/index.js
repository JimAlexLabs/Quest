import User from './User.js';
import Tenant from './Tenant.js';
import Router from './Router.js';
import Package from './Package.js';
import Session from './Session.js';
import Voucher from './Voucher.js';
import Payment from './Payment.js';
import Log from './Log.js';

// Define associations
Tenant.hasMany(User, { foreignKey: 'tenant_id' });
User.belongsTo(Tenant, { foreignKey: 'tenant_id' });

Tenant.hasMany(Router, { foreignKey: 'tenant_id' });
Router.belongsTo(Tenant, { foreignKey: 'tenant_id' });

Tenant.hasMany(Package, { foreignKey: 'tenant_id' });
Package.belongsTo(Tenant, { foreignKey: 'tenant_id' });

Tenant.hasMany(Voucher, { foreignKey: 'tenant_id' });
Voucher.belongsTo(Tenant, { foreignKey: 'tenant_id' });

Tenant.hasMany(Payment, { foreignKey: 'tenant_id' });
Payment.belongsTo(Tenant, { foreignKey: 'tenant_id' });

Tenant.hasMany(Log, { foreignKey: 'tenant_id' });
Log.belongsTo(Tenant, { foreignKey: 'tenant_id' });

User.hasMany(Session, { foreignKey: 'user_id' });
Session.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Payment, { foreignKey: 'user_id' });
Payment.belongsTo(User, { foreignKey: 'user_id' });

Router.hasMany(Session, { foreignKey: 'router_id' });
Session.belongsTo(Router, { foreignKey: 'router_id' });

Package.hasMany(Session, { foreignKey: 'package_id' });
Session.belongsTo(Package, { foreignKey: 'package_id' });

Package.hasMany(Voucher, { foreignKey: 'package_id' });
Voucher.belongsTo(Package, { foreignKey: 'package_id' });

User.hasMany(Voucher, { foreignKey: 'used_by', as: 'UsedVouchers' });
Voucher.belongsTo(User, { foreignKey: 'used_by', as: 'UsedBy' });

export { User, Tenant, Router, Package, Session, Voucher, Payment, Log }; 