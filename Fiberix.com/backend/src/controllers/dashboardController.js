import { Router, Package, Voucher, Session } from '../models/index.js';
import { Op } from 'sequelize';

export const getDashboardStats = async (req, res) => {
  try {
    const { tenant_id } = req.user;

    const routers = await Router.count({ where: { tenant_id } });
    const packages = await Package.count({ where: { tenant_id } });
    const activeVouchers = await Voucher.count({
      where: {
        tenant_id,
        is_used: false,
        expires_at: { [Op.gt]: new Date() }
      }
    });
    const activeSessions = await Session.count({
      where: {
        tenant_id,
        end_time: { [Op.gt]: new Date() }
      }
    });

    res.json({
      routers,
      packages,
      activeVouchers,
      activeSessions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 