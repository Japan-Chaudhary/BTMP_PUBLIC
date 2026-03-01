// app/api/routes/public/route.ts
// Public endpoint — returns all active routes with bus counts. No auth required.

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Route from '@/lib/mongodb/models/Route';
import Bus from '@/lib/mongodb/models/Bus';

export async function GET() {
    try {
        await connectDB();

        const [routes, buses] = await Promise.all([
            Route.find({ isActive: true }).sort({ routeNumber: 1 }).lean().exec(),
            Bus.find({ status: 'active' }).lean().exec(),
        ]);

        // Count buses per route
        const busCountMap: Record<string, number> = {};
        for (const bus of buses) {
            const rid = String((bus as { routeId?: unknown }).routeId ?? '');
            if (rid) busCountMap[rid] = (busCountMap[rid] || 0) + 1;
        }

        const data = routes.map((r) => {
            const route = r as {
                _id: unknown;
                routeNumber?: string;
                routeName?: string;
                description?: string;
                color?: string;
                stops?: string[];
                startTime?: string;
                endTime?: string;
                frequency?: number;
                isActive?: boolean;
            };
            return {
                _id: String(route._id),
                routeNumber: route.routeNumber ?? '',
                routeName: route.routeName ?? '',
                description: route.description ?? '',
                color: route.color ?? '#6366f1',
                stops: route.stops ?? [],
                startTime: route.startTime ?? '',
                endTime: route.endTime ?? '',
                frequency: route.frequency ?? 30,
                isActive: route.isActive ?? true,
                assignedBuses: busCountMap[String(route._id)] ?? 0,
            };
        });

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('GET /api/routes/public error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch routes' },
            { status: 500 }
        );
    }
}
