import { Package } from '../models/index.js';

export const createPackage = async (req, res) => {
  try {
    const { name, type, price, time_limit, data_limit, speed_limit } = req.body;
    const { user } = req;

    const packageData = await Package.create({
      tenant_id: user.tenant_id,
      name,
      type,
      price,
      time_limit,
      data_limit,
      speed_limit
    });

    res.status(201).json({
      message: 'Package created successfully',
      package: packageData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPackages = async (req, res) => {
  try {
    const { user } = req;
    
    const packages = await Package.findAll({
      where: { tenant_id: user.tenant_id },
      order: [['created_at', 'DESC']]
    });

    res.json({ packages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const packageData = await Package.findOne({
      where: { id, tenant_id: user.tenant_id }
    });

    if (!packageData) {
      return res.status(404).json({ error: 'Package not found' });
    }

    res.json({ package: packageData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, type, price, time_limit, data_limit, speed_limit } = req.body;
    const { user } = req;

    const packageData = await Package.findOne({
      where: { id, tenant_id: user.tenant_id }
    });

    if (!packageData) {
      return res.status(404).json({ error: 'Package not found' });
    }

    await packageData.update({
      name: name || packageData.name,
      type: type || packageData.type,
      price: price || packageData.price,
      time_limit: time_limit !== undefined ? time_limit : packageData.time_limit,
      data_limit: data_limit !== undefined ? data_limit : packageData.data_limit,
      speed_limit: speed_limit !== undefined ? speed_limit : packageData.speed_limit
    });

    res.json({
      message: 'Package updated successfully',
      package: packageData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const packageData = await Package.findOne({
      where: { id, tenant_id: user.tenant_id }
    });

    if (!packageData) {
      return res.status(404).json({ error: 'Package not found' });
    }

    await packageData.destroy();

    res.json({ message: 'Package deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 