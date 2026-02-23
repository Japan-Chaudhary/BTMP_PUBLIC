// app/api/buses/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Bus from '@/lib/mongodb/models/Bus';

// ─── GET: List buses ──────────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');

    const query: Record<string, unknown> = {};
    if (status) query.status = status;

    const buses = await Bus.find(query).limit(limit).lean().exec();
    return NextResponse.json({ success: true, data: buses, count: buses.length });
  } catch (error) {
    console.error('GET /api/buses error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch buses' }, { status: 500 });
  }
}

// ─── POST: Create bus ─────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { busNumber, routeId, routeName, nextStop, status, estimatedTime, capacity } = body;

    if (!busNumber || !routeId || !routeName || !nextStop || !estimatedTime || !capacity) {
      return NextResponse.json(
        { success: false, message: 'busNumber, routeId, routeName, nextStop, estimatedTime, and capacity are required' },
        { status: 400 }
      );
    }

    const bus = await Bus.create({ busNumber, routeId, routeName, nextStop, status: status || 'active', estimatedTime, capacity });
    return NextResponse.json({ success: true, data: bus }, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/buses error:', error);
    const msg = error.code === 11000 ? 'Bus number already exists' : 'Failed to create bus';
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
