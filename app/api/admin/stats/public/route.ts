// app/api/admin/stats/public/route.ts
// Public stats endpoint — returns bus/passenger/route counts for landing page. No auth required.

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Bus from '@/lib/mongodb/models/Bus';
import Student from '@/lib/mongodb/models/Student';
import Route from '@/lib/mongodb/models/Route';

export async function GET() {
    try {
        await connectDB();

        const [activeBuses, totalStudents, activeRoutes] = await Promise.all([
            Bus.countDocuments({ status: 'active' }),
            Student.countDocuments(),
            Route.countDocuments({ isActive: true }),
        ]);

        return NextResponse.json({
            success: true,
            data: {
                activeBuses,
                totalStudents,
                activeRoutes,
            },
        });
    } catch (error) {
        console.error('GET /api/admin/stats/public error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch stats' },
            { status: 500 }
        );
    }
}
