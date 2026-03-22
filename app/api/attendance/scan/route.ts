// app/api/attendance/scan/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import { getAuthSession } from '@/lib/auth/session';
import BusQRCode from '@/lib/mongodb/models/BusQRCode';
import Attendance from '@/lib/mongodb/models/Attendance';
import Student from '@/lib/mongodb/models/Student';

// ─── POST: Student scans QR code ─────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    // Verify student is logged in
    const session = await getAuthSession();
    if (!session || session.role !== 'student') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Student login required.' },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();
    const { qrData } = body;

    if (!qrData) {
      return NextResponse.json(
        { success: false, message: 'QR data is required' },
        { status: 400 }
      );
    }

    // Parse the QR payload
    let parsed: {
      type?: string;
      routeId?: string;
      routeNumber?: string;
      routeName?: string;
      token?: string;
    };

    try {
      parsed = JSON.parse(qrData);
    } catch {
      return NextResponse.json(
        { success: false, message: 'Invalid QR code format' },
        { status: 400 }
      );
    }

    if (parsed.type !== 'btmp_attendance' || !parsed.routeId || !parsed.token) {
      return NextResponse.json(
        { success: false, message: 'This is not a valid BTMP attendance QR code' },
        { status: 400 }
      );
    }

    // Validate QR code exists and is active in the database
    const qrCode = await BusQRCode.findOne({
      routeId: parsed.routeId,
      isActive: true,
      qrData: qrData,
    }).lean().exec();

    if (!qrCode) {
      return NextResponse.json(
        { success: false, message: 'QR code is invalid or has been deactivated' },
        { status: 400 }
      );
    }

    // Fetch student profile
    const student = await Student.findOne({ userId: session.userId }).lean().exec();
    if (!student) {
      return NextResponse.json(
        { success: false, message: 'Student profile not found' },
        { status: 404 }
      );
    }

    // Prevent duplicate scans — same student + same route within 1 hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const existingScan = await Attendance.findOne({
      studentId: student._id,
      routeId: parsed.routeId,
      scannedAt: { $gte: oneHourAgo },
    }).lean().exec();

    if (existingScan) {
      return NextResponse.json(
        { success: false, message: 'You have already scanned this route within the last hour' },
        { status: 409 }
      );
    }

    // Record attendance
    const attendance = await Attendance.create({
      studentId: student._id,
      routeId: parsed.routeId,
      routeName: parsed.routeName || qrCode.routeName,
      busNumber: parsed.routeNumber || qrCode.routeNumber,
      studentName: `${student.firstName} ${student.lastName}`,
      enrollmentNumber: student.enrollmentNumber,
      scannedAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Attendance recorded successfully!',
        data: {
          routeName: attendance.routeName,
          scannedAt: attendance.scannedAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/attendance/scan error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to record attendance' },
      { status: 500 }
    );
  }
}
