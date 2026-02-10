
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb/client';
import User from '@/lib/mongodb/models/User';
import Student from '@/lib/mongodb/models/Student';
import Admin from '@/lib/mongodb/models/Admin';
import { generateVerificationToken, hashToken } from '@/lib/auth/password';
import { sendVerificationEmail } from '@/lib/utils/email';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      password,
      mobileNumber,
      enrollmentNumber,
      city,
      userType,
    } = body;

    // Validation
    if (!firstName || !lastName || !email || !password || !mobileNumber || !city || !userType) {
      return NextResponse.json(
        { success: false, error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    // Check if student and enrollment number is missing
    if (userType === 'student' && !enrollmentNumber) {
      return NextResponse.json(
        { success: false, error: 'Enrollment number is required for students' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Check if enrollment number already exists (for students)
    if (userType === 'student') {
      const existingStudent = await Student.findOne({ enrollmentNumber });
      if (existingStudent) {
        return NextResponse.json(
          { success: false, error: 'Enrollment number already registered' },
          { status: 400 }
        );
      }
    }

    // Generate email verification token
    const verificationToken = generateVerificationToken();
    const hashedToken = hashToken(verificationToken);
    const tokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Create user
    const user = await User.create({
      email: email.toLowerCase(),
      password,
      role: userType,
      emailVerified: false,
      emailVerificationToken: hashedToken,
      emailVerificationExpires: tokenExpiry,
    });

    // Create profile based on user type
    if (userType === 'student') {
      await Student.create({
        userId: user._id,
        firstName,
        lastName,
        enrollmentNumber,
        mobileNumber,
        city,
      });
    } else if (userType === 'admin') {
      await Admin.create({
        userId: user._id,
        firstName,
        lastName,
        mobileNumber,
      });
    }

    // Send verification email
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify-email?token=${verificationToken}`;
    
    try {
      await sendVerificationEmail(email, firstName, verificationUrl);
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError);
      // Continue even if email fails
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful. Please check your email to verify your account.',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration error:', error);
    
    // Clean up if error occurs
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
