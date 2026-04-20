const sendEmail = require('../utils/sendEmail');

const emailService = {
  sendWelcomeEmail: async (user) => {
    try {
      const subject = `Welcome to Gym Management System, ${user.firstName}!`;
      const html = `
        <h1>Welcome!</h1>
        <p>Hi ${user.firstName} ${user.lastName},</p>
        <p>Thank you for registering with our Gym Management System.</p>
        <p>You can now log in and start using our services.</p>
        <p>If you have any questions, please contact us.</p>
        <p>Best regards,<br/>Gym Management Team</p>
      `;

      await sendEmail(user.email, subject, html);
      return { success: true, message: 'Welcome email sent' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  sendPasswordResetEmail: async (user, resetLink) => {
    try {
      const subject = 'Password Reset Request';
      const html = `
        <h1>Password Reset</h1>
        <p>Hi ${user.firstName},</p>
        <p>You requested to reset your password. Click the link below to proceed:</p>
        <p><a href="${resetLink}" target="_blank">Reset Password</a></p>
        <p>This link will expire in 24 hours.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <p>Best regards,<br/>Gym Management Team</p>
      `;

      await sendEmail(user.email, subject, html);
      return { success: true, message: 'Password reset email sent' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  sendMembershipConfirmation: async (user, gym, membership) => {
    try {
      const subject = `Membership Confirmed - ${gym.name}`;
      const html = `
        <h1>Membership Confirmed</h1>
        <p>Hi ${user.firstName},</p>
        <p>Your membership at <strong>${gym.name}</strong> has been confirmed.</p>
        <p><strong>Membership Details:</strong></p>
        <ul>
          <li>Plan: ${membership.planType}</li>
          <li>Duration: ${membership.duration} months</li>
          <li>Valid Until: ${new Date(membership.expiryDate).toLocaleDateString()}</li>
          <li>Amount: $${membership.amount}</li>
        </ul>
        <p>You can now access the gym. Visit your dashboard to view more details.</p>
        <p>Best regards,<br/>Gym Management Team</p>
      `;

      await sendEmail(user.email, subject, html);
      return { success: true, message: 'Membership confirmation email sent' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  sendPaymentReceipt: async (user, payment, gym) => {
    try {
      const subject = `Payment Receipt - Transaction #${payment.transactionId}`;
      const html = `
        <h1>Payment Receipt</h1>
        <p>Hi ${user.firstName},</p>
        <p>Thank you for your payment to <strong>${gym.name}</strong>.</p>
        <p><strong>Payment Details:</strong></p>
        <ul>
          <li>Transaction ID: ${payment.transactionId}</li>
          <li>Amount: $${payment.amount}</li>
          <li>Method: ${payment.paymentMethod}</li>
          <li>Status: ${payment.status}</li>
          <li>Date: ${new Date(payment.createdAt).toLocaleDateString()}</li>
        </ul>
        <p>Keep this receipt for your records.</p>
        <p>Best regards,<br/>Gym Management Team</p>
      `;

      await sendEmail(user.email, subject, html);
      return { success: true, message: 'Receipt email sent' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  sendMembershipRenewalReminder: async (user, gym, membership) => {
    try {
      const subject = `Membership Renewal Reminder - ${gym.name}`;
      const daysLeft = Math.ceil((new Date(membership.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
      
      const html = `
        <h1>Membership Renewal Reminder</h1>
        <p>Hi ${user.firstName},</p>
        <p>Your membership at <strong>${gym.name}</strong> will expire in ${daysLeft} days.</p>
        <p>To continue enjoying gym benefits, please renew your membership.</p>
        <p><strong>Current Membership Details:</strong></p>
        <ul>
          <li>Plan: ${membership.planType}</li>
          <li>Expires: ${new Date(membership.expiryDate).toLocaleDateString()}</li>
        </ul>
        <p>Visit your dashboard to renew now!</p>
        <p>Best regards,<br/>Gym Management Team</p>
      `;

      await sendEmail(user.email, subject, html);
      return { success: true, message: 'Renewal reminder email sent' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  sendContactFormReply: async (contactEmail, subject, message) => {
    try {
      const html = `
        <h1>Response to Your Inquiry</h1>
        <p>Thank you for contacting us.</p>
        <p>${message}</p>
        <p>Best regards,<br/>Gym Management Team</p>
      `;

      await sendEmail(contactEmail, subject, html);
      return { success: true, message: 'Reply email sent' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },
};

module.exports = emailService;
