import { Session, User, Package, Router } from '../models/index.js';
import { getActiveUsers as getActiveUsersFromMikrotik, disconnectUser } from '../services/mikrotik/index.js';

export const getSessions = async (req, res) => {
  try {
    const { user } = req;
    const { status = 'active' } = req.query;

    const whereClause = { tenant_id: user.tenant_id };
    if (status === 'active') {
      whereClause.status = 'active';
    } else if (status === 'expired') {
      whereClause.status = 'expired';
    } else if (status === 'disconnected') {
      whereClause.status = 'disconnected';
    }

    const sessions = await Session.findAll({
      where: whereClause,
      include: [
        {
          model: User,
          attributes: ['email']
        },
        {
          model: Package,
          attributes: ['name', 'type', 'time_limit', 'data_limit']
        },
        {
          model: Router,
          attributes: ['name', 'ip']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const session = await Session.findOne({
      where: { id, tenant_id: user.tenant_id },
      include: [
        {
          model: User,
          attributes: ['email']
        },
        {
          model: Package,
          attributes: ['name', 'type', 'time_limit', 'data_limit']
        },
        {
          model: Router,
          attributes: ['name', 'ip']
        }
      ]
    });

    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json({ session });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const disconnectSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const session = await Session.findOne({
      where: { id, tenant_id: user.tenant_id },
      include: [{ model: Router }]
    });

    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    // Remove user from MikroTik hotspot
    if (session.Router) {
      try {
        const { connectToRouter } = await import('../services/mikrotik/index.js');
        const api = await connectToRouter({
          host: session.Router.ip,
          user: session.Router.api_user,
          password: session.Router.api_pass
        });

        await disconnectUser(api, `user_${session.id}`);
      } catch (error) {
        console.error('Failed to remove user from hotspot:', error);
      }
    }

    // Update session status
    await session.update({
      status: 'disconnected',
      end_time: new Date()
    });

    res.json({ message: 'Session disconnected successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getActiveUsers = async (req, res) => {
  try {
    const { user } = req;
    const { router_id } = req.query;

    let router;
    if (router_id) {
      router = await Router.findOne({
        where: { id: router_id, tenant_id: user.tenant_id }
      });
    } else {
      router = await Router.findOne({
        where: { tenant_id: user.tenant_id }
      });
    }

    if (!router) {
      return res.status(404).json({ error: 'Router not found' });
    }

    try {
      const { connectToRouter } = await import('../services/mikrotik/index.js');
      const api = await connectToRouter({
        host: router.ip,
        user: router.api_user,
        password: router.api_pass
      });

      const activeUsers = await getActiveUsersFromMikrotik(api);
      res.json({ activeUsers });
    } catch (error) {
      res.status(500).json({ error: 'Failed to connect to router' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const disconnectUserFromRouter = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { user } = req;
    const { router_id } = req.query;

    let router;
    if (router_id) {
      router = await Router.findOne({
        where: { id: router_id, tenant_id: user.tenant_id }
      });
    } else {
      router = await Router.findOne({
        where: { tenant_id: user.tenant_id }
      });
    }

    if (!router) {
      return res.status(404).json({ error: 'Router not found' });
    }

    try {
      const { connectToRouter } = await import('../services/mikrotik/index.js');
      const api = await connectToRouter({
        host: router.ip,
        user: router.api_user,
        password: router.api_pass
      });

      await disconnectUser(api, user_id);
      res.json({ message: 'User disconnected successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to disconnect user' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 