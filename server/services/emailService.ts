import nodemailer from 'nodemailer';
import { storage } from '../storage';

interface EmailOptions {
  to: string;
  subject: string;
  html?: string;
  text?: string;
}

interface OTPEmailOptions {
  to: string;
  name: string;
  otpCode: string;
}

class EmailService {
  private transporter: nodemailer.Transporter | null = null;

  async initialize() {
    try {
      const gmailUser = await storage.getSecret('GMAIL_USER');
      const gmailPassword = await storage.getSecret('GMAIL_APP_PASSWORD');

      if (!gmailUser || !gmailPassword) {
        console.warn('Gmail credentials not configured. Email service disabled.');
        return false;
      }

      this.transporter = nodemailer.createTransporter({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPassword,
        },
      });

      // Verify connection
      await this.transporter.verify();
      console.log('Gmail SMTP connection verified successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize email service:', error);
      return false;
    }
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    if (!this.transporter) {
      await this.initialize();
      if (!this.transporter) return false;
    }

    try {
      const gmailUser = await storage.getSecret('GMAIL_USER');
      const info = await this.transporter.sendMail({
        from: `"Shivam Singh Portfolio" <${gmailUser}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
      });

      console.log('Email sent successfully:', info.messageId);
      return true;
    } catch (error) {
      console.error('Failed to send email:', error);
      return false;
    }
  }

  async sendOTPEmail(options: OTPEmailOptions): Promise<boolean> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #0a0a0f 0%, #16d9e7 100%); padding: 30px; text-align: center; color: white; }
          .content { background: #f9f9f9; padding: 30px; }
          .otp-code { background: #16d9e7; color: white; font-size: 32px; font-weight: bold; padding: 20px; text-align: center; margin: 20px 0; border-radius: 8px; letter-spacing: 4px; }
          .footer { background: #333; color: white; padding: 20px; text-align: center; }
          .warning { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; margin: 20px 0; border-radius: 4px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Email Verification</h1>
            <p>Shivam Singh Portfolio</p>
          </div>
          <div class="content">
            <h2>Hello ${options.name},</h2>
            <p>Thank you for contacting me through my portfolio website. To verify your email address and ensure secure communication, please use the following verification code:</p>
            
            <div class="otp-code">${options.otpCode}</div>
            
            <p>This verification code will expire in <strong>10 minutes</strong>. If you didn't request this verification, please ignore this email.</p>
            
            <div class="warning">
              <strong>Security Notice:</strong> Never share this code with anyone. I will never ask for your verification code via email or phone.
            </div>
            
            <p>Once verified, I'll receive your message and respond as soon as possible.</p>
            
            <p>Best regards,<br>Shivam Singh<br>Software Engineer</p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Shivam Singh Portfolio. All rights reserved.</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: options.to,
      subject: `Verification Code: ${options.otpCode} - Shivam Singh Portfolio`,
      html,
      text: `Hello ${options.name},\n\nYour verification code is: ${options.otpCode}\n\nThis code will expire in 10 minutes.\n\nBest regards,\nShivam Singh`,
    });
  }

  async sendContactNotification(submission: any): Promise<boolean> {
    const gmailUser = await storage.getSecret('GMAIL_USER');
    if (!gmailUser) return false;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #16d9e7; padding: 20px; text-align: center; color: white; }
          .content { background: #f9f9f9; padding: 30px; }
          .field { margin: 15px 0; }
          .label { font-weight: bold; color: #555; }
          .value { background: white; padding: 10px; border-radius: 4px; margin-top: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Contact Form Submission</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Name:</div>
              <div class="value">${submission.name}</div>
            </div>
            <div class="field">
              <div class="label">Email:</div>
              <div class="value">${submission.email}</div>
            </div>
            <div class="field">
              <div class="label">Phone:</div>
              <div class="value">${submission.phone || 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">Subject:</div>
              <div class="value">${submission.subject || 'No subject'}</div>
            </div>
            <div class="field">
              <div class="label">Message:</div>
              <div class="value">${submission.message}</div>
            </div>
            <div class="field">
              <div class="label">Submitted:</div>
              <div class="value">${new Date().toLocaleString()}</div>
            </div>
            <div class="field">
              <div class="label">IP Address:</div>
              <div class="value">${submission.ipAddress || 'Unknown'}</div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: gmailUser,
      subject: `New Contact: ${submission.name} - ${submission.subject || 'Portfolio Contact'}`,
      html,
    });
  }

  async testConnection(): Promise<{ success: boolean; message: string }> {
    try {
      if (!this.transporter) {
        const initialized = await this.initialize();
        if (!initialized) {
          return {
            success: false,
            message: 'Gmail credentials not configured. Please add GMAIL_USER and GMAIL_APP_PASSWORD.',
          };
        }
      }

      await this.transporter!.verify();
      return {
        success: true,
        message: 'Gmail SMTP connection successful!',
      };
    } catch (error) {
      return {
        success: false,
        message: `Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }
}

export const emailService = new EmailService();