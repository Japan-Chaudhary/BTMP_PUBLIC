// app/api/attendance/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Attendance from '@/lib/mongodb/models/Attendance';

// ─── GET: List attendance records (admin) ────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const routeId = searchParams.get('routeId');
    const limit = parseInt(searchParams.get('limit') || '100');

    const query: Record<string, unknown> = {};
    if (routeId) query.routeId = routeId;

    const records = await Attendance.find(query)
      .sort({ scannedAt: -1 })
      .limit(limit)
      .lean()
      .exec();

    return NextResponse.json({ success: true, data: records, count: records.length });
  } catch (error) {
    console.error('GET /api/attendance error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch attendance records' },
      { status: 500 }
    );
  }
}
