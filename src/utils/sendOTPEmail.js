// src/utils/sendOTPEmail.js
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  pool: true,
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App password, not Gmail password
  },
});

const sendOTPEmail = async (to, otp) => {
  if (!to || !otp) throw new Error("Recipient email or OTP missing");

  try {
    const message = {
      from: process.env.EMAIL_USER,
      to,
      subject: "OTP for Registration/Password Reset",
      text: `Your OTP is ${otp}. It will expire shortly and can only be used once.`,
    };

    const info = await transporter.sendMail(message);
    console.log("OTP email sent:", info.messageId);
    return info.messageId;
  } catch (err) {
    console.error("Failed to send OTP email:", err);
    throw new Error("Failed to send OTP email. Check SMTP settings or App Password.");
  }
};

module.exports = sendOTPEmail;
