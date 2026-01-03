const EmailService = require("../services/email.service");

const emailService = new EmailService();

module.exports = {
  async handleContactSubmission(req, res) {
    try {
      const { name, email, message } = req.body;

      // Validate input
      if (!name || !email || !message) {
        return res.status(400).json({
          success: false,
          message: "Please provide name, email, and message",
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid email address",
        });
      }

      // Send emails
      await emailService.sendContactEmails(name, email, message);

      res.status(200).json({
        success: true,
        message: "Emails sent successfully!",
      });
    } catch (error) {
      console.error("Error in contact controller:", error);
      res.status(500).json({
        success: false,
        message: "Failed to send email. Please try again.",
      });
    }
  },

  healthCheck(req, res) {
    res.json({
      status: "OK",
      message: "Server is running",
      timestamp: new Date().toISOString(),
    });
  },

  root(req, res) {
    res.json({
      message: "Contact Form API",
      version: "1.0.0",
      endpoints: {
        contact: "POST /api/contact",
        health: "GET /api/health",
      },
    });
  },
};
