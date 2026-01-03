const ownerEmailTemplate = (name, email, message) => `
  <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
    <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
      <h2 style="color: #333; border-bottom: 3px solid #00d9ff; padding-bottom: 10px;">New Contact Form Submission</h2>
      
      <div style="margin: 20px 0;">
        <p style="margin: 10px 0;"><strong style="color: #555;">Name:</strong> <span style="color: #333;">${name}</span></p>
        <p style="margin: 10px 0;"><strong style="color: #555;">Email:</strong> <span style="color: #333;">${email}</span></p>
      </div>
      
      <div style="margin-top: 20px;">
        <h3 style="color: #555; margin-bottom: 10px;">Message:</h3>
        <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #00d9ff; border-radius: 5px;">
          <p style="color: #333; line-height: 1.6; margin: 0;">${message}</p>
        </div>
      </div>
      
      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
        <p style="color: #888; font-size: 12px; margin: 0;">
          Reply directly to this email or contact them at: <a href="mailto:${email}" style="color: #00d9ff;">${email}</a>
        </p>
      </div>
    </div>
  </div>
`;

const senderAutoReplyTemplate = (name, message) => `
  <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
    <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
      <h2 style="color: #333; border-bottom: 3px solid #00d9ff; padding-bottom: 10px;">Thank You for Your Message!</h2>
      
      <p style="color: #555; line-height: 1.6; margin: 20px 0;">Hi ${name},</p>
      
      <p style="color: #555; line-height: 1.6; margin: 20px 0;">
        Thank you for reaching out! I've received your message and I'll get back to you as soon as possible, usually within 24-48 hours.
      </p>
      
      <div style="background-color: #f0f9ff; padding: 15px; border-left: 4px solid #00d9ff; border-radius: 5px; margin: 20px 0;">
        <p style="color: #333; margin: 0; font-weight: bold;">Your message:</p>
        <p style="color: #666; margin: 10px 0 0 0; line-height: 1.6;">${message}</p>
      </div>
      
      <p style="color: #555; line-height: 1.6; margin: 20px 0;">
        In the meantime, feel free to check out my work on 
        <a href="https://github.com/mihirpoojara100" style="color: #00d9ff; text-decoration: none;">GitHub</a> or connect with me on 
        <a href="https://www.linkedin.com/in/mihir-poojara/" style="color: #00d9ff; text-decoration: none;">LinkedIn</a>.
      </p>
      
      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
        <p style="color: #333; margin: 5px 0; font-weight: bold;">Best regards,</p>
        <p style="color: #555; margin: 5px 0;">Mihir Poojara</p>
      </div>
    </div>
    
    <div style="max-width: 600px; margin: 20px auto; text-align: center;">
      <p style="color: #888; font-size: 11px; margin: 0;">
        This is an automated message. Please do not reply directly to this email.
      </p>
    </div>
  </div>
`;

module.exports = {
  ownerEmailTemplate,
  senderAutoReplyTemplate,
};
