import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb/client';
import User from '@/lib/mongodb/models/User';
import { PasswordReset } from '@/lib/mongodb/models/PasswordReset';
import { sendPasswordResetEmail } from '@/lib/utils/email';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const { email } = await request.json();

    // Validation
    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if user exists
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      // Don't reveal that user doesn't exist for security
      return NextResponse.json(
        { success: true, message: 'If an account exists with this email, an OTP has been sent.' },
        { status: 200 }
      );
    }

    // Create password reset request with OTP
    const resetRequest = await PasswordReset.createResetRequest(email.toLowerCase());

    // Send OTP email
    try {
      await sendPasswordResetEmail(email, resetRequest.otp);
      // console.log('✅ Password reset OTP sent to:', email); // Development only
    } catch (emailError) {
      console.error('❌ Failed to send password reset email:', emailError);
      
      // If email fails, delete the reset request
      await PasswordReset.findByIdAndDelete(resetRequest._id);
      
      return NextResponse.json(
        { success: false, error: 'Failed to send OTP email. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'OTP has been sent to your email address',
        expiresAt: resetRequest.expiresAt
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Forgot password error:', error);
    
    // Handle specific MongoDB errors
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Database constraint violation' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'An error occurred while processing your request',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}
