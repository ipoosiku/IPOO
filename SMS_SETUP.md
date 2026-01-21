# SMS Notifications Setup

## Overview
IPOO now sends SMS notifications to customers for:
- ✅ Order confirmation
- ✅ Payment received
- ✅ Order shipped
- ✅ Order delivered
- ✅ Order cancelled
- ✅ OTP verification

## Setup Instructions

### 1. Get Africa's Talking Account
1. Visit: https://africastalking.com
2. Sign up (free sandbox account available)
3. Go to API Credentials
4. Copy your **API Key** and **Username**

### 2. Configure Environment Variables
Update `backend/.env`:
```env
AFRICAS_TALKING_USERNAME=your_username
AFRICAS_TALKING_API_KEY=your_api_key_here
SMS_SENDER_ID=IPOO
```

### 3. Install Dependencies (if not already)
```bash
npm install axios
```

### 4. Test SMS Service
```bash
# In backend directory
node -e "
const SMSService = require('./src/services/smsNotificationService');
SMSService.sendOrderConfirmation('+254712345678', 'ORD-001', 5000, 3);
"
```

## SMS Templates

### Order Confirmation
```
IPOO: Order #ORD-001 confirmed! Items: 3, Amount: KES 5000. Status: Pending. Reply HELP for support.
```

### Payment Received
```
IPOO: Payment received for order #ORD-001. Amount: KES 5000. Your order is being prepared. Thank you!
```

### Order Shipped
```
IPOO: Order #ORD-001 is on the way! Thank you for shopping with us.
```

### Order Delivered
```
IPOO: Order #ORD-001 delivered! Thank you for shopping. Rate us in the app.
```

## Usage Examples

```javascript
const SMSService = require('./services/smsNotificationService');

// Send order confirmation
await SMSService.sendOrderConfirmation('+254712345678', 'ORD-001', 5000, 3);

// Send payment notification
await SMSService.sendPaymentReceived('+254712345678', 'ORD-001', 5000);

// Send shipment notification
await SMSService.sendOrderShipped('+254712345678', 'ORD-001');

// Send delivery confirmation
await SMSService.sendOrderDelivered('+254712345678', 'ORD-001');

// Send promotional SMS
await SMSService.sendPromo(['+254712345678', '+254798765432'], 'Get 20% off today!');
```

## Production Setup

### Upgrade to Production
1. Go to Africa's Talking Dashboard
2. Request Production Access (usually 1-2 days)
3. Get Production **API Key**
4. Update `.env` with production credentials
5. Change `AFRICAS_TALKING_USERNAME` from "sandbox" to your username

### SMS Costs
- Sandbox: Free (testing only)
- Production: Pay-as-you-go (approximately KES 1-2 per SMS)

## Troubleshooting

### SMS not sending?
- ✅ Check API credentials in `.env`
- ✅ Verify phone number format: `+254XXXXXXXXX`
- ✅ Check Africa's Talking account balance
- ✅ Check server logs: `node index.js`

### API Key Error?
```
Error: 401 Unauthorized
```
→ Verify your API Key and Username

### Invalid Phone Number?
```
Error: Invalid phone number format
```
→ Use format: `+254712345678` or `0712345678`

## Alternative: Twilio
If using Twilio instead:
```javascript
const twilio = require('twilio');
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

await client.messages.create({
  body: 'IPOO: Order confirmation...',
  from: process.env.TWILIO_PHONE_NUMBER,
  to: '+254712345678'
});
```

## Features

✅ **Automatic SMS Triggers**
- Order created
- Payment received
- Status updated (confirmed, shipped, delivered)
- Order cancelled

✅ **Bulk SMS Capability**
- Send to multiple recipients
- Promotional campaigns
- Admin notifications

✅ **Error Handling**
- Graceful failures (SMS errors don't break orders)
- Detailed logging
- Fallback options

✅ **Performance**
- Async sending (non-blocking)
- No impact on order response time
- Automatic retries available

## Next Steps
1. Configure Africa's Talking credentials
2. Test with sandbox account
3. Deploy and monitor
4. Upgrade to production when ready
