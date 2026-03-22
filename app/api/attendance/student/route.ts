// app/api/attendance/student/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import { getAuthSession } from '@/lib/auth/session';
import Attendance from '@/lib/mongodb/models/Attendance';
import Student from '@/lib/mongodb/models/Student';

// ─── GET: Student's own attendance records ───────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'student') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    const student = await Student.findOne({ userId: session.userId }).lean().exec();
    if (!student) {
      return NextResponse.json(
        { success: false, message: 'Student profile not found' },
        { status: 404 }
      );
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '50');

    const records = await Attendance.find({ studentId: student._id })
      .sort({ scannedAt: -1 })
      .limit(limit)
      .lean()
      .exec();

    return NextResponse.json({ success: true, data: records, count: records.length });
  } catch (error) {
    console.error('GET /api/attendance/student error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch attendance records' },
      { status: 500 }
    );
  }
}
