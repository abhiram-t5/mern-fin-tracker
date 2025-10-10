const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "live.smtp.mailtrap.io",
  port: 587,
  secure: false, // Mailtrap uses TLS on port 587
  auth: {
    user: process.env.MAILTRAP_USER, // Mailtrap SMTP user
    pass: process.env.MAILTRAP_PASS, // Mailtrap SMTP password
  },
});

/**
 * Send a password reset email
 * @param {string} to - Recipient email
 * @param {string} resetToken - Password reset token
 * @param {string} userName - User's full name
 */
const sendPasswordResetEmail = async (to, resetToken, userName) => {
  // Add fallback for CLIENT_URL to ensure URL is always complete
  const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
  console.log("CLIENT_URL from env:", process.env.CLIENT_URL);
  console.log("Using clientUrl:", clientUrl);
  
  const resetUrl = `${clientUrl}/reset-password/${resetToken}`;
  console.log("Generated reset URL:", resetUrl);

  const mailOptions = {
    from: `"Fin-Tracker" <no-reply@${process.env.CLIENT_URL.replace(/^https?:\/\//, '')}>`,
    to,
    subject: "Password Reset Request",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
        <h2 style="color: #333; text-align: center;">Password Reset Request</h2>
        <p>Hi ${userName},</p>
        <p>We received a request to reset your password for your Fin-Tracker account. If you didn't make this request, you can safely ignore this email.</p>
        <p>To reset your password, click the button below:</p>
        <div style="text-align: center; margin: 25px 0;">
          <a href="${resetUrl}" style="background-color: #4a7aff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
        </div>
        <p>Alternatively, you can copy and paste the following link into your browser:</p>
        <p style="word-break: break-all; color: #4a7aff;">${resetUrl}</p>
        <p>This link will expire in 1 hour for security reasons.</p>
        <p>Thank you,<br>The Fin-Tracker Team</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Password reset email sent to:", to);
    return true;
  } catch (error) {
    console.error("Error sending password reset email:", error);
    throw error;
  }
};

module.exports = {
  sendPasswordResetEmail,
};
