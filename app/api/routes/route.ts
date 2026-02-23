// app/api/routes/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Route from '@/lib/mongodb/models/Route';

// ─── GET: List routes ─────────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const { searchParams } = new URL(request.url);
        const active = searchParams.get('active');
        const limit = parseInt(searchParams.get('limit') || '100');

        const query: Record<string, unknown> = {};
        if (active === 'true') query.isActive = true;
        else if (active === 'false') query.isActive = false;

        const routes = await Route.find(query).limit(limit).sort({ routeNumber: 1 }).lean().exec();
        return NextResponse.json({ success: true, data: routes, count: routes.length });
    } catch (error) {
        console.error('GET /api/routes error:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch routes' }, { status: 500 });
    }
}

// ─── POST: Create route ───────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { routeNumber, routeName, description, color, stops, startTime, endTime, frequency } = body;

        if (!routeNumber || !routeName || !description || !startTime || !endTime) {
            return NextResponse.json(
                { success: false, message: 'routeNumber, routeName, description, startTime, and endTime are required' },
                { status: 400 }
            );
        }

        const route = await Route.create({
            routeNumber,
            routeName,
            description,
            color: color || '#6366f1',
            stops: stops || [],
            startTime,
            endTime,
            frequency: frequency || 30,
            isActive: true,
        });
        return NextResponse.json({ success: true, data: route }, { status: 201 });
    } catch (error: any) {
        console.error('POST /api/routes error:', error);
        const msg = error.code === 11000 ? 'Route number already exists' : 'Failed to create route';
        return NextResponse.json({ success: false, message: msg }, { status: 500 });
    }
}
