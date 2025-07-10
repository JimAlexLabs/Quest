import { Router } from '../models/index.js';
import { connectToRouter } from '../services/mikrotik/index.js';

export const createRouter = async (req, res) => {
  try {
    const { name, ip, api_user, api_pass, site } = req.body;
    const { user } = req;

    // Test MikroTik connection
    try {
      await connectToRouter({ host: ip, user: api_user, password: api_pass });
    } catch (error) {
      return res.status(400).json({ error: 'Failed to connect to MikroTik router' });
    }

    // Create router
    const router = await Router.create({
      tenant_id: user.tenant_id,
      name,
      ip,
      api_user,
      api_pass,
      site
    });

    res.status(201).json({
      message: 'Router added successfully',
      router: {
        id: router.id,
        name: router.name,
        ip: router.ip,
        site: router.site,
        created_at: router.created_at
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRouters = async (req, res) => {
  try {
    const { user } = req;
    
    const routers = await Router.findAll({
      where: { tenant_id: user.tenant_id },
      attributes: { exclude: ['api_user', 'api_pass'] }
    });

    res.json({ routers });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRouter = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const router = await Router.findOne({
      where: { id, tenant_id: user.tenant_id },
      attributes: { exclude: ['api_user', 'api_pass'] }
    });

    if (!router) {
      return res.status(404).json({ error: 'Router not found' });
    }

    res.json({ router });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateRouter = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, ip, api_user, api_pass, site } = req.body;
    const { user } = req;

    const router = await Router.findOne({
      where: { id, tenant_id: user.tenant_id }
    });

    if (!router) {
      return res.status(404).json({ error: 'Router not found' });
    }

    // Test new connection if credentials changed
    if (ip || api_user || api_pass) {
      try {
        await connectToRouter({ 
          host: ip || router.ip, 
          user: api_user || router.api_user, 
          password: api_pass || router.api_pass 
        });
      } catch (error) {
        return res.status(400).json({ error: 'Failed to connect to MikroTik router' });
      }
    }

    // Update router
    await router.update({
      name: name || router.name,
      ip: ip || router.ip,
      api_user: api_user || router.api_user,
      api_pass: api_pass || router.api_pass,
      site: site || router.site
    });

    res.json({
      message: 'Router updated successfully',
      router: {
        id: router.id,
        name: router.name,
        ip: router.ip,
        site: router.site,
        updated_at: router.updatedAt
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteRouter = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const router = await Router.findOne({
      where: { id, tenant_id: user.tenant_id }
    });

    if (!router) {
      return res.status(404).json({ error: 'Router not found' });
    }

    await router.destroy();

    res.json({ message: 'Router deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const testConnection = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const router = await Router.findOne({
      where: { id, tenant_id: user.tenant_id }
    });

    if (!router) {
      return res.status(404).json({ error: 'Router not found' });
    }

    // Test connection
    try {
      await connectToRouter({ 
        host: router.ip, 
        user: router.api_user, 
        password: router.api_pass 
      });
      
      res.json({ message: 'Connection successful', status: 'online' });
    } catch (error) {
      res.json({ message: 'Connection failed', status: 'offline', error: error.message });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 