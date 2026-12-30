// controllers/smsController.js
const smsService = require('../services/smsService');
const db = require('../db');

const smsController = {
  // Send weather alert SMS
  sendWeatherAlert: async (req, res) => {
    try {
      const { phoneNumber, weatherData, language = 'en' } = req.body;

      if (!phoneNumber || !weatherData) {
        return res.status(400).json({
          success: false,
          error: 'Phone number and weather data are required'
        });
      }

      const result = await smsService.sendWeatherAlert(phoneNumber, weatherData, language);

      res.json({
        success: result.success,
        data: result,
        message: result.success ? 'Weather alert sent successfully' : 'Failed to send weather alert'
      });

    } catch (error) {
      console.error('Error sending weather alert:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send weather alert',
        details: error.message
      });
    }
  },

  // Send pest alert SMS
  sendPestAlert: async (req, res) => {
    try {
      const { phoneNumber, pestData, language = 'en' } = req.body;

      if (!phoneNumber || !pestData) {
        return res.status(400).json({
          success: false,
          error: 'Phone number and pest data are required'
        });
      }

      const result = await smsService.sendPestAlert(phoneNumber, pestData, language);

      res.json({
        success: result.success,
        data: result,
        message: result.success ? 'Pest alert sent successfully' : 'Failed to send pest alert'
      });

    } catch (error) {
      console.error('Error sending pest alert:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send pest alert',
        details: error.message
      });
    }
  },

  // Send irrigation reminder SMS
  sendIrrigationReminder: async (req, res) => {
    try {
      const { phoneNumber, irrigationData, language = 'en' } = req.body;

      if (!phoneNumber || !irrigationData) {
        return res.status(400).json({
          success: false,
          error: 'Phone number and irrigation data are required'
        });
      }

      const result = await smsService.sendIrrigationReminder(phoneNumber, irrigationData, language);

      res.json({
        success: result.success,
        data: result,
        message: result.success ? 'Irrigation reminder sent successfully' : 'Failed to send irrigation reminder'
      });

    } catch (error) {
      console.error('Error sending irrigation reminder:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send irrigation reminder',
        details: error.message
      });
    }
  },

  // Send harvest reminder SMS
  sendHarvestReminder: async (req, res) => {
    try {
      const { phoneNumber, harvestData, language = 'en' } = req.body;

      if (!phoneNumber || !harvestData) {
        return res.status(400).json({
          success: false,
          error: 'Phone number and harvest data are required'
        });
      }

      const result = await smsService.sendHarvestReminder(phoneNumber, harvestData, language);

      res.json({
        success: result.success,
        data: result,
        message: result.success ? 'Harvest reminder sent successfully' : 'Failed to send harvest reminder'
      });

    } catch (error) {
      console.error('Error sending harvest reminder:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send harvest reminder',
        details: error.message
      });
    }
  },

  // Send agricultural tip SMS
  sendAgriculturalTip: async (req, res) => {
    try {
      const { phoneNumber, tipData, language = 'en' } = req.body;

      if (!phoneNumber || !tipData) {
        return res.status(400).json({
          success: false,
          error: 'Phone number and tip data are required'
        });
      }

      const result = await smsService.sendAgriculturalTip(phoneNumber, tipData, language);

      res.json({
        success: result.success,
        data: result,
        message: result.success ? 'Agricultural tip sent successfully' : 'Failed to send agricultural tip'
      });

    } catch (error) {
      console.error('Error sending agricultural tip:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send agricultural tip',
        details: error.message
      });
    }
  },

  // Send custom SMS
  sendCustomSMS: async (req, res) => {
    try {
      const { phoneNumber, message, alertType = 'general' } = req.body;

      if (!phoneNumber || !message) {
        return res.status(400).json({
          success: false,
          error: 'Phone number and message are required'
        });
      }

      const result = await smsService.sendSMS(phoneNumber, message, alertType);

      res.json({
        success: result.success,
        data: result,
        message: result.success ? 'SMS sent successfully' : 'Failed to send SMS'
      });

    } catch (error) {
      console.error('Error sending custom SMS:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send SMS',
        details: error.message
      });
    }
  },

  // Send bulk SMS
  sendBulkSMS: async (req, res) => {
    try {
      const { recipients, message, alertType = 'general' } = req.body;

      if (!recipients || !Array.isArray(recipients) || recipients.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Recipients array is required and must not be empty'
        });
      }

      if (!message) {
        return res.status(400).json({
          success: false,
          error: 'Message is required'
        });
      }

      const result = await smsService.sendBulkSMS(recipients, message, alertType);

      res.json({
        success: true,
        data: result,
        message: `Bulk SMS completed. ${result.totalSent} sent, ${result.totalFailed} failed.`
      });

    } catch (error) {
      console.error('Error sending bulk SMS:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send bulk SMS',
        details: error.message
      });
    }
  },

  // Subscribe user to SMS alerts
  subscribeToAlerts: async (req, res) => {
    try {
      const { userId, phoneNumber, alertTypes, language = 'en' } = req.body;

      if (!userId || !phoneNumber || !alertTypes) {
        return res.status(400).json({
          success: false,
          error: 'User ID, phone number, and alert types are required'
        });
      }

      // Validate phone number format
      const formattedNumber = smsService.formatPhoneNumber(phoneNumber);
      if (!formattedNumber) {
        return res.status(400).json({
          success: false,
          error: 'Invalid phone number format'
        });
      }

      // Save subscription to database (mock implementation)
      const subscription = {
        userId,
        phoneNumber: formattedNumber,
        alertTypes,
        language,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // In production, save to database
      console.log('SMS Subscription created:', subscription);

      // Send welcome SMS
      const welcomeMessage = {
        en: `Welcome to SmartPestControl SMS alerts! You'll receive notifications for: ${alertTypes.join(', ')}. Reply STOP to unsubscribe.`,
        hi: `SmartPestControl SMS अलर्ट में आपका स्वागत है! आपको इनके लिए सूचनाएं मिलेंगी: ${alertTypes.join(', ')}। रद्द करने के लिए STOP का जवाब दें।`,
        te: `SmartPestControl SMS హెచ్చరికలకు స్వాగతం! మీకు వీటి కోసం నోటిఫికేషన్లు వస్తాయి: ${alertTypes.join(', ')}. అన్‌సబ్‌స్క్రైబ్ చేయడానికి STOP అని రిప్లై చేయండి.`
      };

      const welcomeSMS = welcomeMessage[language] || welcomeMessage.en;
      await smsService.sendSMS(formattedNumber, welcomeSMS, 'subscription');

      res.json({
        success: true,
        data: subscription,
        message: 'Successfully subscribed to SMS alerts'
      });

    } catch (error) {
      console.error('Error subscribing to SMS alerts:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to subscribe to SMS alerts',
        details: error.message
      });
    }
  },

  // Unsubscribe user from SMS alerts
  unsubscribeFromAlerts: async (req, res) => {
    try {
      const { userId, phoneNumber } = req.body;

      if (!userId && !phoneNumber) {
        return res.status(400).json({
          success: false,
          error: 'Either user ID or phone number is required'
        });
      }

      // In production, update database to set isActive = false
      console.log('SMS Subscription deactivated for:', { userId, phoneNumber });

      if (phoneNumber) {
        const formattedNumber = smsService.formatPhoneNumber(phoneNumber);
        if (formattedNumber) {
          await smsService.sendSMS(
            formattedNumber,
            'You have been unsubscribed from SmartPestControl SMS alerts. Thank you for using our service!',
            'unsubscription'
          );
        }
      }

      res.json({
        success: true,
        message: 'Successfully unsubscribed from SMS alerts'
      });

    } catch (error) {
      console.error('Error unsubscribing from SMS alerts:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to unsubscribe from SMS alerts',
        details: error.message
      });
    }
  },

  // Get user's SMS subscription status
  getSubscriptionStatus: async (req, res) => {
    try {
      const { userId } = req.params;

      if (!userId) {
        return res.status(400).json({
          success: false,
          error: 'User ID is required'
        });
      }

      // In production, fetch from database
      const mockSubscription = {
        userId,
        phoneNumber: '+911234567890',
        alertTypes: ['weather', 'pest', 'irrigation'],
        language: 'en',
        isActive: true,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      };

      res.json({
        success: true,
        data: mockSubscription
      });

    } catch (error) {
      console.error('Error getting subscription status:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get subscription status',
        details: error.message
      });
    }
  },

  // Get SMS service status and configuration
  getServiceStatus: async (req, res) => {
    try {
      const status = smsService.getServiceStatus();

      res.json({
        success: true,
        data: status
      });

    } catch (error) {
      console.error('Error getting SMS service status:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get service status',
        details: error.message
      });
    }
  },

  // Handle incoming SMS webhooks (for two-way communication)
  handleIncomingSMS: async (req, res) => {
    try {
      const { From, Body, MessageSid } = req.body;

      console.log('Incoming SMS:', { From, Body, MessageSid });

      // Process incoming message
      const response = await smsController.processIncomingMessage(From, Body);

      // Respond with TwiML
      res.type('text/xml');
      res.send(`
        <?xml version="1.0" encoding="UTF-8"?>
        <Response>
          <Message>${response}</Message>
        </Response>
      `);

    } catch (error) {
      console.error('Error handling incoming SMS:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to handle incoming SMS',
        details: error.message
      });
    }
  },

  // Process incoming SMS messages
  processIncomingMessage: async (from, body) => {
    const message = body.toLowerCase().trim();

    // Handle common commands
    if (message === 'stop' || message === 'unsubscribe') {
      // Unsubscribe user
      await smsController.unsubscribeFromAlerts({ body: { phoneNumber: from } }, {
        json: () => console.log('User unsubscribed via SMS')
      });
      return 'You have been unsubscribed from SmartPestControl alerts. Thank you!';
    }

    if (message === 'start' || message === 'subscribe') {
      return 'Welcome to SmartPestControl! Please visit our app to complete your subscription setup.';
    }

    if (message === 'help') {
      return 'SmartPestControl SMS Commands:\n- STOP: Unsubscribe\n- START: Subscribe\n- HELP: Show this message\n\nVisit our app for more features!';
    }

    if (message === 'status') {
      return 'SmartPestControl is active and monitoring your farm. Check the app for detailed information.';
    }

    // Default response for unrecognized messages
    return 'Thank you for contacting SmartPestControl! For assistance, please use our mobile app or reply HELP for commands.';
  },

  // Send scheduled alerts (for cron jobs)
  sendScheduledAlerts: async (req, res) => {
    try {
      const { alertType, filters = {} } = req.body;

      // In production, fetch subscribers from database based on filters
      const mockSubscribers = [
        { userId: '1', phoneNumber: '+911234567890', language: 'en', alertTypes: ['weather', 'pest'] },
        { userId: '2', phoneNumber: '+919876543210', language: 'hi', alertTypes: ['irrigation', 'harvest'] }
      ];

      const results = [];

      for (const subscriber of mockSubscribers) {
        if (subscriber.alertTypes.includes(alertType)) {
          try {
            let result;
            
            switch (alertType) {
              case 'weather':
                result = await smsService.sendWeatherAlert(
                  subscriber.phoneNumber,
                  { condition: 'Rain', location: 'Your Farm', temp: 25 },
                  subscriber.language
                );
                break;
              case 'irrigation':
                result = await smsService.sendIrrigationReminder(
                  subscriber.phoneNumber,
                  { cropType: 'Tomato', zone: 'Zone A', duration: 30, soilMoisture: 45 },
                  subscriber.language
                );
                break;
              default:
                result = await smsService.sendSMS(
                  subscriber.phoneNumber,
                  'SmartPestControl scheduled update',
                  alertType
                );
            }

            results.push({ subscriber: subscriber.userId, ...result });
          } catch (error) {
            results.push({ subscriber: subscriber.userId, success: false, error: error.message });
          }
        }
      }

      res.json({
        success: true,
        data: {
          alertType,
          totalProcessed: results.length,
          successful: results.filter(r => r.success).length,
          failed: results.filter(r => !r.success).length,
          results
        }
      });

    } catch (error) {
      console.error('Error sending scheduled alerts:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send scheduled alerts',
        details: error.message
      });
    }
  }
};

module.exports = smsController;
