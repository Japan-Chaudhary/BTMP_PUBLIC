import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb/client';
import User from '@/lib/mongodb/models/User';
import Student from '@/lib/mongodb/models/Student';
import Admin from '@/lib/mongodb/models/Admin';
import { generateVerificationToken, hashToken } from '@/lib/auth/password';
import { sendVerificationEmail } from '@/lib/utils/email';

export async function POST(request: NextRequest) {
  try {
    // Connect to database with error handling
    try {
      await connectDB();
    } catch (dbError: any) {
      console.error('Database connection failed:', dbError);
      return NextResponse.json(
        { 
          success: false, 
          error: 'Database connection failed. Please try again later.',
          details: process.env.NODE_ENV === 'development' ? dbError.message : undefined
        },
        { status: 503 }
      );
    }
    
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

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Password validation
    if (password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters' },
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

    // Check if email already exists (removed .lean() as it's not needed for simple checks)
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'This email is already registered. Please login instead.' },
        { status: 400 }
      );
    }

    // Check if enrollment number already exists (for students)
    if (userType === 'student') {
      const existingStudent = await Student.findOne({ enrollmentNumber });
      if (existingStudent) {
        return NextResponse.json(
          { success: false, error: 'This enrollment number is already registered.' },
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
      password, // Will be hashed by the pre-save hook in the User model
      role: userType,
      emailVerified: false,
      isActive: true, // ← ADDED: Set user as active by default
      emailVerificationToken: hashedToken,
      emailVerificationExpires: tokenExpiry,
    });

    // Create profile based on user type
    try {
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
    } catch (profileError: any) {
      // Rollback user creation if profile creation fails
      await User.findByIdAndDelete(user._id);
      console.error('Profile creation error:', profileError);
      return NextResponse.json(
        { success: false, error: 'Failed to create user profile' },
        { status: 500 }
      );
    }

    // Send verification email
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify-email?token=${verificationToken}`;
    
    try {
      await sendVerificationEmail(email, firstName, verificationUrl);
      console.log('✅ Verification email sent to:', email);
    } catch (emailError) {
      console.error('❌ Failed to send verification email:', emailError);
      // Continue even if email fails - user can request resend
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful. Please check your email to verify your account.',
        userId: user._id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration error:', error);
    
    // Handle specific MongoDB errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return NextResponse.json(
        { success: false, error: `This ${field} is already registered` },
        { status: 400 }
      );
    }
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json(
        { success: false, error: messages.join(', ') },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'An error occurred during registration',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}