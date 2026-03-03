import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb/client';
import User from '@/lib/mongodb/models/User';
import Student from '@/lib/mongodb/models/Student';
import { setAuthCookie } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email/Enrollment ID and password are required' },
        { status: 400 }
      );
    }

    let user = null;

    // First try to find user by email (standard login)
    user = await User.findOne({ email: email.toLowerCase() });
    
    // If not found by email, try to find by enrollment number (student login)
    if (!user) {
      // Check if the input looks like an enrollment number (not email format)
      if (!email.includes('@')) {
        const student = await Student.findOne({ enrollmentNumber: email.trim().toUpperCase() });
        if (student) {
          user = await User.findById(student.userId);
        }
      }
    }
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid email/enrollment ID or password' },
        { status: 401 }
      );
    }

    // Check password
    console.log('🔍 Login Debug - User found:', user ? 'YES' : 'NO');
    console.log('🔍 Login Debug - User email:', user?.email);
    console.log('🔍 Login Debug - User role:', user?.role);
    console.log('🔍 Login Debug - Email verified:', user?.emailVerified);
    console.log('🔍 Login Debug - Account active:', user?.isActive);
    
    const isPasswordValid = await user.comparePassword(password);
    console.log('🔍 Login Debug - Password valid:', isPasswordValid);
    
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, error: 'Invalid email/enrollment ID or password' },
        { status: 401 }
      );
    }

    // Check if account is active (uncomment when isActive field is added)
    if (user.isActive === false) {
      return NextResponse.json(
        { success: false, error: 'Account is deactivated' },
        { status: 403 }
      );
    }

    // Check if email is verified - TEMPORARILY DISABLED FOR TESTING
    if (!user.emailVerified) {
      console.log('🔍 Login Debug - Email not verified, but allowing login for testing');
      // return NextResponse.json(
      //   { success: false, error: 'Please verify your email first' },
      //   { status: 403 }
      // );
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Create session - sets cookie named 'token'
    await setAuthCookie({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    // Determine redirect URL based on role - FULL PATH including /dashboard
    let redirectTo = '/student';
    if (user.role === 'admin') {
      redirectTo = '/admin';
    }

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user._id,
          email: user.email,
          role: user.role,
        },
        redirectTo,
      },
      message: 'Login successful',
    });
  } catch (error: unknown) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}