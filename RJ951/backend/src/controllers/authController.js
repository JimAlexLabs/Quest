import bcrypt from 'bcrypt';
import { User, Tenant } from '../models/index.js';
import { generateTokens } from '../utils/jwt.js';
import { sendEmail } from '../services/notification/email.js';

export const register = async (req, res) => {
  try {
    const { tenantName, contactEmail, adminEmail, adminPassword } = req.body;

    // Create tenant
    const tenant = await Tenant.create({
      name: tenantName,
      contact_email: contactEmail
    });

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    // Create superadmin user
    const user = await User.create({
      tenant_id: tenant.id,
      email: adminEmail,
      password: hashedPassword,
      role: 'superadmin'
    });

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user.id, user.role, tenant.id);

    res.status(201).json({
      message: 'Tenant and superadmin created successfully',
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        tenant_id: tenant.id
      },
      tenant: {
        id: tenant.id,
        name: tenant.name
      },
      accessToken,
      refreshToken
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Get tenant info
    const tenant = await Tenant.findByPk(user.tenant_id);

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user.id, user.role, user.tenant_id);

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        tenant_id: user.tenant_id
      },
      tenant: {
        id: tenant.id,
        name: tenant.name
      },
      accessToken,
      refreshToken
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const me = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });

    const tenant = await Tenant.findByPk(user.tenant_id);

    res.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        tenant_id: user.tenant_id
      },
      tenant: {
        id: tenant.id,
        name: tenant.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const invite = async (req, res) => {
  try {
    const { email, role } = req.body;
    const { user } = req;

    // Only superadmin and staff can invite
    if (!['superadmin', 'staff'].includes(user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Generate temporary password
    const tempPassword = Math.random().toString(36).slice(-8);
    const hashedPassword = await bcrypt.hash(tempPassword, 12);

    // Create user
    const newUser = await User.create({
      tenant_id: user.tenant_id,
      email,
      password: hashedPassword,
      role: role || 'staff'
    });

    // Send invitation email
    await sendEmail(email, 'Fiberix Invitation', 
      `You've been invited to join Fiberix. Your temporary password is: ${tempPassword}`);

    res.status(201).json({
      message: 'User invited successfully',
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 