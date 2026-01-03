const nodemailer = require("nodemailer");

const createTransporter = () => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SENDER_EMAIL,
      pass: process.env.EMAIL_PASS,
    },
  });

  // Verify transporter
  transporter.verify((error, success) => {
    if (error) {
      console.error("❌ Transporter verification failed:", error);
    } else {
      console.log("✅ Email transporter is ready");
    }
  });

  return transporter;
};

module.exports = { createTransporter };
