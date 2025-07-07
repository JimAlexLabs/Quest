import { Payment, Package, User, Session } from '../models/index.js';
import { initiateSTKPush, verifySTKPush } from '../services/mpesa/index.js';
import { addHotspotUser, removeHotspotUser } from '../services/mikrotik/index.js';
import { Router } from '../models/index.js';

export const initiatePayment = async (req, res) => {
  try {
    const { phone, package_id, mac_address } = req.body;

    // Validate package exists
    const packageData = await Package.findByPk(package_id);
    if (!packageData) {
      return res.status(404).json({ error: 'Package not found' });
    }

    // Create or find user (for customer payments)
    let user = await User.findOne({ where: { email: `customer_${mac_address}@fiberix.com` } });
    if (!user) {
      user = await User.create({
        tenant_id: packageData.tenant_id,
        email: `customer_${mac_address}@fiberix.com`,
        password: 'customer', // In real implementation, generate proper password
        role: 'customer'
      });
    }

    // Create payment record
    const payment = await Payment.create({
      user_id: user.id,
      tenant_id: packageData.tenant_id,
      amount: packageData.price,
      method: 'mpesa',
      status: 'pending'
    });

    // Initiate STK Push
    const stkResponse = await initiateSTKPush(phone, packageData.price, payment.id);
    
    if (stkResponse.success) {
      res.json({
        success: true,
        message: 'STK Push sent successfully',
        checkout_request_id: stkResponse.checkout_request_id,
        payment_id: payment.id
      });
    } else {
      await payment.update({ status: 'failed' });
      res.status(400).json({ error: stkResponse.error });
    }
  } catch (error) {
    console.error('Payment initiation error:', error);
    res.status(500).json({ error: 'Payment initiation failed' });
  }
};

export const webhookCallback = async (req, res) => {
  try {
    const { Body } = req.body;
    
    if (Body.stkCallback.ResultCode === 0) {
      // Payment successful
      const checkoutRequestId = Body.stkCallback.CheckoutRequestID;
      const mpesaReceiptNumber = Body.stkCallback.CallbackMetadata.Item.find(
        item => item.Name === 'MpesaReceiptNumber'
      )?.Value;
      
      // Find payment by checkout request ID
      const payment = await Payment.findOne({
        where: { mpesa_ref: checkoutRequestId }
      });

      if (payment) {
        await payment.update({
          status: 'success',
          mpesa_ref: mpesaReceiptNumber
        });

        // Create session and add user to hotspot
        await createSessionFromPayment(payment);
      }
    } else {
      // Payment failed
      const checkoutRequestId = Body.stkCallback.CheckoutRequestID;
      const payment = await Payment.findOne({
        where: { mpesa_ref: checkoutRequestId }
      });

      if (payment) {
        await payment.update({ status: 'failed' });
      }
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
};

const createSessionFromPayment = async (payment) => {
  try {
    // Get package details
    const packageData = await Package.findOne({
      where: { id: payment.package_id }
    });

    if (!packageData) {
      throw new Error('Package not found');
    }

    // Get router (use first available router for now)
    const router = await Router.findOne({
      where: { tenant_id: payment.tenant_id }
    });

    if (!router) {
      throw new Error('No router available');
    }

    // Create session
    const session = await Session.create({
      user_id: payment.user_id,
      router_id: router.id,
      package_id: packageData.id,
      mac_address: payment.mac_address,
      start_time: new Date(),
      end_time: packageData.time_limit ? 
        new Date(Date.now() + packageData.time_limit * 60 * 1000) : null
    });

    // Add user to MikroTik hotspot
    try {
      const { connectToRouter } = await import('../services/mikrotik/index.js');
      const api = await connectToRouter({
        host: router.ip,
        user: router.api_user,
        password: router.api_pass
      });

      await addHotspotUser(api, {
        username: `user_${session.id}`,
        password: Math.random().toString(36).slice(-8),
        profile: packageData.name.replace(/\s+/g, '_'),
        time_limit: packageData.time_limit,
        data_limit: packageData.data_limit
      });
    } catch (error) {
      console.error('Failed to add user to hotspot:', error);
      // Continue anyway, session is created
    }

    return session;
  } catch (error) {
    console.error('Session creation error:', error);
    throw error;
  }
};

export const getPayments = async (req, res) => {
  try {
    const { user } = req;
    const { status = 'all' } = req.query;

    const whereClause = { tenant_id: user.tenant_id };
    if (status !== 'all') {
      whereClause.status = status;
    }

    const payments = await Payment.findAll({
      where: whereClause,
      include: [
        {
          model: User,
          attributes: ['email']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    res.json({ payments });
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

        await removeHotspotUser(api, `user_${session.id}`);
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