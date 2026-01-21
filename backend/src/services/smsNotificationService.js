// SMS Service using Africa's Talking API
const axios = require('axios');

const API_USERNAME = process.env.AFRICAS_TALKING_USERNAME || 'sandbox';
const API_KEY = process.env.AFRICAS_TALKING_API_KEY;
const SENDER_ID = process.env.SMS_SENDER_ID || 'IPOO';

// Use sandbox API for development, production for live
const IS_SANDBOX = API_USERNAME === 'sandbox' || process.env.NODE_ENV === 'development';
const africasTalkingAPI = IS_SANDBOX 
  ? 'https://api.sandbox.africastalking.com/version1/messaging'
  : 'https://api.africastalking.com/version1/messaging';

class SMSService {
  
  /**
   * Send SMS to single or multiple recipients
   * @param {string|array} recipients - Phone numbers (format: +254XXXXXXXXX)
   * @param {string} message - SMS message (max 160 chars for single SMS)
   */
  static async sendSMS(recipients, message) {
    try {
      if (!API_KEY) {
        console.warn('⚠️ Africa\'s Talking API Key not configured - SMS not sent');
        return { success: false, message: 'SMS service not configured' };
      }

      const recipientList = Array.isArray(recipients) ? recipients : [recipients];
      
      const payload = new URLSearchParams({
        username: API_USERNAME,
        to: recipientList.join(','),
        message: message,
        from: SENDER_ID
      });

      console.log(`📨 Sending SMS to ${recipientList.length} recipient(s)...`);

      const response = await axios.post(africasTalkingAPI, payload, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Bearer ${API_KEY}`
        },
        auth: {
          username: API_USERNAME,
          password: API_KEY
        }
      });

      console.log(`✅ SMS sent to ${recipientList.length} recipient(s)`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('❌ SMS Error:', error.response?.data || error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send order confirmation SMS
   */
  static async sendOrderConfirmation(phone, orderNumber, totalAmount, itemCount) {
    const message = `IPOO: Order #${orderNumber} confirmed! Items: ${itemCount}, Amount: KES ${totalAmount}. Status: Pending. Reply HELP for support.`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send payment received SMS
   */
  static async sendPaymentReceived(phone, orderNumber, amount) {
    const message = `IPOO: Payment received for order #${orderNumber}. Amount: KES ${amount}. Your order is being prepared. Thank you!`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send order shipped SMS
   */
  static async sendOrderShipped(phone, orderNumber, trackingLink = null) {
    const trackingText = trackingLink ? ` Track: ${trackingLink}` : '';
    const message = `IPOO: Order #${orderNumber} is on the way!${trackingText} Thank you for shopping with us.`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send order delivered SMS
   */
  static async sendOrderDelivered(phone, orderNumber) {
    const message = `IPOO: Order #${orderNumber} delivered! Thank you for shopping. Rate us in the app.`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send low stock alert SMS
   */
  static async sendLowStockAlert(phone, productName, currentStock) {
    const message = `IPOO: Alert! "${productName}" stock low (${currentStock} units). Reorder now to avoid stockouts.`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send OTP SMS
   */
  static async sendOTP(phone, otp, expiryMinutes = 10) {
    const message = `IPOO: Your OTP is ${otp}. Valid for ${expiryMinutes} minutes. Do not share.`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send order cancellation SMS
   */
  static async sendOrderCancelled(phone, orderNumber, reason = 'Cancelled by user') {
    const message = `IPOO: Order #${orderNumber} cancelled. Reason: ${reason}. Refund will be processed.`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send promotional SMS
   */
  static async sendPromo(recipients, promoMessage) {
    return this.sendSMS(recipients, promoMessage);
  }

  /**
   * Send bulk SMS to multiple users
   */
  static async sendBulkSMS(recipients, message) {
    console.log(`📢 Sending bulk SMS to ${recipients.length} recipients...`);
    return this.sendSMS(recipients, message);
  }
}

module.exports = SMSService;
