const { createTransporter } = require("../config/email.config");
const {
  ownerEmailTemplate,
  senderAutoReplyTemplate,
} = require("../templates/emailTemplates");

class EmailService {
  constructor() {
    this.transporter = createTransporter();
  }

  async sendOwnerNotification(name, email, message) {
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: process.env.SENDER_EMAIL,
      subject: `New Contact Form Submission from ${name}`,
      html: ownerEmailTemplate(name, email, message),
      replyTo: email,
    };

    return await this.transporter.sendMail(mailOptions);
  }

  async sendAutoReply(name, email, message) {
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: email,
      subject: "Thanks for reaching out! - Mihir Poojara",
      html: senderAutoReplyTemplate(name, message),
    };

    return await this.transporter.sendMail(mailOptions);
  }

  async sendContactEmails(name, email, message) {
    try {
      await this.sendOwnerNotification(name, email, message);
      await this.sendAutoReply(name, email, message);
      return { success: true };
    } catch (error) {
      console.error("Error sending emails:", error);
      throw error;
    }
  }
}

module.exports = EmailService;
