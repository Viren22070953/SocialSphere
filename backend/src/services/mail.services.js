const nodemailer = require("nodemailer");

// Create transporter (Gmail SMTP)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// Send Email function
async function sendMail(to, subject, text, html = null) {
  try {
    const mailOptions = {
      from: process.env.MAIL_USER,
      to: to,
      subject: subject,
      text: text,
      html: html,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Email sent: ", info.messageId);

    return info;

  } catch (error) {
    console.log("Mail Error:", error.message);
    throw new Error("Email sending failed");
  }
}

module.exports = sendMail;