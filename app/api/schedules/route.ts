// app/api/schedules/route.ts
// SERVER-SIDE: Fetches schedule data from MongoDB

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Schedule from '@/lib/mongodb/models/schedule';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '50');
        const routeId = searchParams.get('routeId');
        const active = searchParams.get('active');

        // Build query
        const query: Record<string, unknown> = {};
        if (routeId) {
            query.routeId = routeId;
        }
        if (active === 'true') {
            query.isActive = true;
        }

        const schedules = await Schedule.find(query)
            .limit(limit)
            .sort({ departureTime: 1 })
            .lean()
            .exec();

        return NextResponse.json({
            success: true,
            data: schedules,
            count: schedules.length,
        });
    } catch (error) {
        console.error('GET /api/schedules error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch schedules' },
            { status: 500 }
        );
    }
}
