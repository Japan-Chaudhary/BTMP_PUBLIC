// app/api/routes/route.ts
// SERVER-SIDE: Fetches route data from MongoDB

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Route from '@/lib/mongodb/models/Route';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const active = searchParams.get('active');
        const limit = parseInt(searchParams.get('limit') || '100');

        // Build query
        const query: Record<string, unknown> = {};
        if (active === 'true') {
            query.isActive = true;
        } else if (active === 'false') {
            query.isActive = false;
        }

        const routes = await Route.find(query)
            .limit(limit)
            .sort({ routeNumber: 1 })
            .lean()
            .exec();

        return NextResponse.json({
            success: true,
            data: routes,
            count: routes.length,
        });
    } catch (error) {
        console.error('GET /api/routes error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch routes' },
            { status: 500 }
        );
    }
}
