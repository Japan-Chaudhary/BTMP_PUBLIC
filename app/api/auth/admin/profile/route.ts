// app/api/admin/profile/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb/client';
import Admin from '@/lib/mongodb/models/Admin';
import { getAuthSession } from '@/lib/auth/session';

export async function GET(request: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Verify user is admin
    if (session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Access denied' },
        { status: 403 }
      );
    }

    await connectDB();

    const admin = await Admin.findOne({ userId: session.userId }).lean();

    if (!admin) {
      return NextResponse.json(
        { success: false, error: 'Admin profile not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: admin,
    });
  } catch (error: any) {
    console.error('Fetch admin profile error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch admin profile' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Verify user is admin
    if (session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Access denied' },
        { status: 403 }
      );
    }

    await connectDB();

    const body = await request.json();
    const { firstName, lastName, mobileNumber, department, designation } = body;

    const admin = await Admin.findOneAndUpdate(
      { userId: session.userId },
      {
        firstName,
        lastName,
        mobileNumber,
        department,
        designation,
      },
      { new: true, runValidators: true }
    );

    if (!admin) {
      return NextResponse.json(
        { success: false, error: 'Admin profile not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: admin,
      message: 'Profile updated successfully',
    });
  } catch (error: any) {
    console.error('Update admin profile error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}