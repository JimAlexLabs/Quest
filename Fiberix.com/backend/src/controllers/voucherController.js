import { Voucher, Package, User, Session } from '../models/index.js';
import PDFDocument from 'pdfkit';
import { Op } from 'sequelize';

// Generate unique voucher code
const generateVoucherCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const generateVouchers = async (req, res) => {
  try {
    const { package_id, count = 1, expires_in_days = 30 } = req.body;
    const { user } = req;

    // Verify package exists and belongs to tenant
    const packageData = await Package.findOne({
      where: { id: package_id, tenant_id: user.tenant_id }
    });

    if (!packageData) {
      return res.status(404).json({ error: 'Package not found' });
    }

    const vouchers = [];
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + expires_in_days);

    // Generate vouchers
    for (let i = 0; i < count; i++) {
      let code;
      let isUnique = false;
      
      // Ensure unique code
      while (!isUnique) {
        code = generateVoucherCode();
        const existing = await Voucher.findOne({ where: { code } });
        if (!existing) isUnique = true;
      }

      const voucher = await Voucher.create({
        tenant_id: user.tenant_id,
        code,
        package_id,
        expires_at: expiryDate
      });

      vouchers.push({
        id: voucher.id,
        code: voucher.code,
        package_name: packageData.name,
        expires_at: voucher.expires_at
      });
    }

    res.status(201).json({
      message: `${count} vouchers generated successfully`,
      vouchers
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getVouchers = async (req, res) => {
  try {
    const { user } = req;
    const { status = 'all', page = 1, limit = 20 } = req.query;

    const whereClause = { tenant_id: user.tenant_id };
    
    if (status === 'active') {
      whereClause.is_used = false;
      whereClause.expires_at = { [Op.gt]: new Date() };
    } else if (status === 'used') {
      whereClause.is_used = true;
    } else if (status === 'expired') {
      whereClause.expires_at = { [Op.lt]: new Date() };
      whereClause.is_used = false;
    }

    const vouchers = await Voucher.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: Package,
          attributes: ['name', 'type', 'price']
        }
      ],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
      order: [['created_at', 'DESC']]
    });

    res.json({
      vouchers: vouchers.rows,
      total: vouchers.count,
      page: parseInt(page),
      totalPages: Math.ceil(vouchers.count / parseInt(limit))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getVoucher = async (req, res) => {
  try {
    const { code } = req.params;
    const { user } = req;

    const voucher = await Voucher.findOne({
      where: { code, tenant_id: user.tenant_id },
      include: [
        {
          model: Package,
          attributes: ['name', 'type', 'price', 'time_limit', 'data_limit']
        }
      ]
    });

    if (!voucher) {
      return res.status(404).json({ error: 'Voucher not found' });
    }

    res.json({ voucher });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const redeemVoucher = async (req, res) => {
  try {
    const { code, mac_address } = req.body;
    const { user } = req;

    // Find voucher
    const voucher = await Voucher.findOne({
      where: { code, tenant_id: user.tenant_id },
      include: [
        {
          model: Package,
          attributes: ['name', 'type', 'price', 'time_limit', 'data_limit']
        }
      ]
    });

    if (!voucher) {
      return res.status(404).json({ error: 'Voucher not found' });
    }

    if (voucher.is_used) {
      return res.status(400).json({ error: 'Voucher already used' });
    }

    if (voucher.expires_at < new Date()) {
      return res.status(400).json({ error: 'Voucher has expired' });
    }

    // Mark voucher as used
    await voucher.update({
      is_used: true,
      used_by: user.id,
      used_at: new Date()
    });

    // Create session (placeholder - will be implemented with router integration)
    const session = await Session.create({
      user_id: user.id,
      router_id: null, // Will be set when router integration is complete
      package_id: voucher.package_id,
      mac_address,
      start_time: new Date(),
      end_time: voucher.Package.time_limit ? 
        new Date(Date.now() + voucher.Package.time_limit * 60 * 1000) : null
    });

    res.json({
      message: 'Voucher redeemed successfully',
      session: {
        id: session.id,
        start_time: session.start_time,
        end_time: session.end_time,
        package: voucher.Package
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const exportVouchers = async (req, res) => {
  try {
    const { user } = req;
    const { status = 'active' } = req.query;

    const whereClause = { tenant_id: user.tenant_id };
    
    if (status === 'active') {
      whereClause.is_used = false;
      whereClause.expires_at = { [Op.gt]: new Date() };
    }

    const vouchers = await Voucher.findAll({
      where: whereClause,
      include: [
        {
          model: Package,
          attributes: ['name', 'type', 'price']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    // Create PDF
    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=vouchers-${status}.pdf`);
    
    doc.pipe(res);
    
    // PDF content
    doc.fontSize(20).text('Fiberix Vouchers', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Generated on: ${new Date().toLocaleDateString()}`);
    doc.moveDown();

    vouchers.forEach((voucher, index) => {
      doc.fontSize(14).text(`Voucher ${index + 1}: ${voucher.code}`);
      doc.fontSize(10).text(`Package: ${voucher.Package.name}`);
      doc.fontSize(10).text(`Price: $${voucher.Package.price}`);
      doc.fontSize(10).text(`Expires: ${voucher.expires_at.toLocaleDateString()}`);
      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 