// ============================================
// FILE: lib/utils/email.ts
// PURPOSE: Email sending utilities
// ============================================

import nodemailer, { Transporter } from 'nodemailer';

// Create transporter instance
let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
      // Add these for better compatibility
      tls: {
        rejectUnauthorized: false,
      },
    });
  }
  return transporter;
}

export async function sendVerificationEmail(
  email: string,
  firstName: string,
  verificationUrl: string
) {
  const transporter = getTransporter();

  const mailOptions = {
    from: `"${process.env.NEXT_PUBLIC_APP_NAME || 'BusTrack Pro'}" <${process.env.SMTP_FROM}>`,
    to: email,
    subject: 'Verify Your Email Address',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #9333ea, #3b82f6); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
          .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; padding: 12px 30px; background: #9333ea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🚌 Welcome to Bus Transport System!</h1>
          </div>
          <div class="content">
            <p>Hi ${firstName},</p>
            <p>Thank you for registering with us. Please verify your email address to activate your account.</p>
            <p style="text-align: center;">
              <a href="${verificationUrl}" class="button">Verify Email Address</a>
            </p>
            <p>Or copy and paste this link in your browser:</p>
            <p style="word-break: break-all; color: #666;">${verificationUrl}</p>
            <p><strong>This link will expire in 24 hours.</strong></p>
            <p>If you didn't create an account, you can safely ignore this email.</p>
          </div>
          <div class="footer">
            <p>&copy; 2026 Bus Transportation Management System. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
      Hi ${firstName},

      Thank you for registering with Bus Transport System.
      
      Please verify your email address by clicking the link below:
      ${verificationUrl}

      This link will expire in 24 hours.

      If you didn't create an account, you can safely ignore this email.
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Verification email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw new Error('Failed to send verification email');
  }
}

export async function sendPasswordResetEmail(
  email: string,
  otp: string
) {
  const transporter = getTransporter();

  const mailOptions = {
    from: `"${process.env.NEXT_PUBLIC_APP_NAME || 'BusTrack Pro'}" <${process.env.SMTP_FROM}>`,
    to: email,
    subject: 'Password Reset OTP - BusTrack Pro',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #9333ea, #3b82f6); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
          .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
          .otp-box { background: #fff; border: 2px dashed #9333ea; padding: 20px; text-align: center; margin: 20px 0; border-radius: 10px; }
          .otp-code { font-size: 32px; font-weight: bold; color: #9333ea; letter-spacing: 5px; margin: 10px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Password Reset</h1>
          </div>
          <div class="content">
            <p>Hello,</p>
            <p>We received a request to reset your password for your BusTrack Pro account.</p>
            
            <div class="otp-box">
              <p>Your One-Time Password (OTP) is:</p>
              <div class="otp-code">${otp}</div>
              <p><small>This OTP will expire in 10 minutes.</small></p>
            </div>
            
            <p><strong>Important:</strong></p>
            <ul>
              <li>Never share this OTP with anyone</li>
              <li>Our staff will never ask for your OTP</li>
              <li>This OTP can only be used once</li>
            </ul>
            
            <p>If you didn't request a password reset, you can safely ignore this email. Your account remains secure.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from BusTrack Pro. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Password reset OTP email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending password reset OTP email:', error);
    throw new Error('Failed to send password reset OTP email');
  }
}

// Test email connection
export async function testEmailConnection(): Promise<boolean> {
  try {
    const transporter = getTransporter();
    await transporter.verify();
    console.log('✅ SMTP connection successful');
    return true;
  } catch (error) {
    console.error('❌ SMTP connection failed:', error);
    return false;
  }
}