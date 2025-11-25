// config/sendEmail.js
const transporter = require("./email");

const sendEmail = async ({ to, subject, html }) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_FROM || process.env.SMTP_USER,
            to,
            subject,
            html,
        });
        return true;
    } catch (err) {
        console.error("Email error:", err);
        return false;
    }
};

module.exports = sendEmail;
