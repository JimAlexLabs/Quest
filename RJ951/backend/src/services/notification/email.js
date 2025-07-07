import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (to, subject, html, text = null) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''), // Strip HTML tags for text version
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

export const sendWelcomeEmail = async (email, name) => {
  const subject = 'Welcome to Fiberix';
  const html = `
    <h1>Welcome to Fiberix!</h1>
    <p>Hi ${name},</p>
    <p>Thank you for joining Fiberix. You can now manage your WiFi hotspot with ease.</p>
    <p>Best regards,<br>The Fiberix Team</p>
  `;

  return sendEmail(email, subject, html);
};

export const sendPaymentReceipt = async (email, payment) => {
  const subject = 'Payment Receipt - Fiberix';
  const html = `
    <h1>Payment Receipt</h1>
    <p>Thank you for your payment.</p>
    <p><strong>Amount:</strong> $${payment.amount}</p>
    <p><strong>Method:</strong> ${payment.method}</p>
    <p><strong>Date:</strong> ${new Date(payment.created_at).toLocaleDateString()}</p>
    <p>Best regards,<br>The Fiberix Team</p>
  `;

  return sendEmail(email, subject, html);
};

export const sendSessionExpiryAlert = async (email, session) => {
  const subject = 'Session Expiring Soon - Fiberix';
  const html = `
    <h1>Session Expiring Soon</h1>
    <p>Your WiFi session will expire in 5 minutes.</p>
    <p><strong>Package:</strong> ${session.Package?.name}</p>
    <p><strong>Start Time:</strong> ${new Date(session.start_time).toLocaleString()}</p>
    <p>Visit our portal to purchase more time.</p>
    <p>Best regards,<br>The Fiberix Team</p>
  `;

  return sendEmail(email, subject, html);
}; 