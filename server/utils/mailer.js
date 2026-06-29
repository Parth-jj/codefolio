const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Send a contact form email to the portfolio owner.
 * The owner's real email is never exposed to the sender.
 */
const sendContactEmail = async ({
  to,
  senderName,
  senderEmail,
  message,
  recipientName,
  recipientUsername,
}) => {
  const mailOptions = {
    from: `"CodeFolio" <${process.env.SMTP_USER}>`,
    to,
    replyTo: senderEmail,
    subject: `📬 New message from ${senderName} — via your CodeFolio`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f1117; border-radius: 12px; overflow: hidden;">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #00e5ff22, #bf00ff22); padding: 32px 32px 24px; border-bottom: 1px solid #00e5ff33;">
          <div style="font-size: 24px; font-weight: 900; color: #00e5ff; letter-spacing: 2px;">CODE<span style="color:#bf00ff">FOLIO</span></div>
          <p style="color: #6a8a9a; margin: 8px 0 0; font-size: 13px; letter-spacing: 1px;">CONTACT NOTIFICATION</p>
        </div>
        <!-- Body -->
        <div style="padding: 32px;">
          <h2 style="color: #fff; margin: 0 0 8px;">Hey ${recipientName}! 👋</h2>
          <p style="color: #6a8a9a; margin: 0 0 24px;">Someone reached out through your CodeFolio portfolio at <strong style="color:#00e5ff">codefolio.app/${recipientUsername}</strong></p>

          <div style="background: #0a1520; border: 1px solid #00e5ff33; border-left: 4px solid #00e5ff; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
            <p style="margin: 0 0 8px; color: #c8d8e4;"><strong style="color:#00e5ff;">From:</strong> ${senderName}</p>
            <p style="margin: 0 0 16px; color: #c8d8e4;"><strong style="color:#00e5ff;">Email:</strong> ${senderEmail}</p>
            <p style="margin: 0 0 8px; color: #c8d8e4;"><strong style="color:#00e5ff;">Message:</strong></p>
            <p style="color: #c8d8e4; white-space: pre-wrap; line-height: 1.7; margin: 0;">${message}</p>
          </div>

          <p style="color: #6a8a9a; font-size: 13px; margin: 0;">💡 Hit <strong>Reply</strong> to respond directly to ${senderName} at ${senderEmail}.</p>
        </div>
        <!-- Footer -->
        <div style="padding: 20px 32px; border-top: 1px solid #00e5ff22; text-align: center;">
          <p style="color: #3a4a5a; font-size: 11px; margin: 0;">Sent via CodeFolio · Your email was never shared with the sender.</p>
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = { sendContactEmail };
