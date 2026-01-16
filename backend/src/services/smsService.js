const axios = require('axios');
require('dotenv').config();

// Africa's Talking SMS Service
const sendSMSViaAfricasTalking = async (phoneNumber, message) => {
    try {
        const response = await axios.post(
            'https://api.sandbox.africastalking.com/version1/messaging',
            new URLSearchParams({
                username: process.env.AT_USERNAME,
                message: message,
                recipients: phoneNumber
            }),
            {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'apiKey': process.env.AT_API_KEY
                }
            }
        );
        return { success: true, data: response.data };
    } catch (error) {
        console.error('Africa\'s Talking SMS Error:', error.message);
        throw error;
    }
};

// Twilio SMS Service (Backup)
const sendSMSViaTwilio = async (phoneNumber, message) => {
    try {
        const twilio = require('twilio');
        const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
        
        const result = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: phoneNumber
        });
        return { success: true, data: result };
    } catch (error) {
        console.error('Twilio SMS Error:', error.message);
        throw error;
    }
};

// Generic send OTP function
const sendOTP = async (phoneNumber, otp) => {
    const message = `Your IPOO verification code is: ${otp}. Valid for 5 minutes. Do not share this code.`;
    
    try {
        // Try Africa's Talking first
        return await sendSMSViaAfricasTalking(phoneNumber, message);
    } catch (error) {
        console.warn('Africa\'s Talking failed, trying Twilio...');
        try {
            return await sendSMSViaTwilio(phoneNumber, message);
        } catch (twilioError) {
            // In development, just log
            if (process.env.NODE_ENV === 'development') {
                console.log(`[DEV] SMS would be sent to ${phoneNumber}: ${otp}`);
                return { success: true, isDev: true };
            }
            throw twilioError;
        }
    }
};

module.exports = {
    sendOTP,
    sendSMSViaAfricasTalking,
    sendSMSViaTwilio
};
