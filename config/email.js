// config/email.js
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

// verify transporter (optional)
transporter.verify((error) => {
    if (error) console.error("Nodemailer error:", error);
    else console.log("Email server is ready");
});

module.exports = transporter;
