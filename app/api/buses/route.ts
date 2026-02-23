// app/api/buses/route.ts
// SERVER-SIDE: Fetches bus data from MongoDB

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Bus from '@/lib/mongodb/models/Bus';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');

    // Build query
    const query: Record<string, unknown> = {};
    if (status) {
      query.status = status;
    }

    const buses = await Bus.find(query)
      .limit(limit)
      .lean()
      .exec();

    return NextResponse.json({
      success: true,
      data: buses,
      count: buses.length,
    });
  } catch (error) {
    console.error('GET /api/buses error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch buses' },
      { status: 500 }
    );
  }
}
