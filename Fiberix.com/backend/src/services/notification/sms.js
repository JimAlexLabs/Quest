import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const sendSMS = async (to, message) => {
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to
    });

    console.log('SMS sent:', result.sid);
    return { success: true, sid: result.sid };
  } catch (error) {
    console.error('SMS sending failed:', error);
    return { success: false, error: error.message };
  }
};

export const sendPaymentConfirmation = async (phone, amount, packageName) => {
  const message = `Payment of $${amount} for ${packageName} confirmed. Your WiFi is now active. Thank you for using Fiberix!`;
  return sendSMS(phone, message);
};

export const sendSessionExpiryAlert = async (phone, minutesLeft) => {
  const message = `Your Fiberix WiFi session will expire in ${minutesLeft} minutes. Visit our portal to purchase more time.`;
  return sendSMS(phone, message);
};

export const sendWelcomeMessage = async (phone) => {
  const message = 'Welcome to Fiberix! Your WiFi hotspot is ready. Enjoy your connection!';
  return sendSMS(phone, message);
}; 