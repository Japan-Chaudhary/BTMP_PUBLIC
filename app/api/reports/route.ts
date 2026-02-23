// app/api/reports/route.ts
// Aggregates data across collections to power the Reports dashboard section.

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Bus from '@/lib/mongodb/models/Bus';
import Route from '@/lib/mongodb/models/Route';
import Schedule from '@/lib/mongodb/models/schedule';
import Student from '@/lib/mongodb/models/Student';
import BusPass from '@/lib/mongodb/models/BusPass';
import Payment from '@/lib/mongodb/models/Payment';

export async function GET() {
    try {
        await connectDB();

        const [
            totalStudents,
            totalBuses,
            activeBuses,
            totalRoutes,
            activeRoutes,
            totalSchedules,
            schedulesByStatus,
            totalBusPasses,
            passStatusCounts,
            revenueAgg,
            revenueByMethod,
            monthlyRevenue,
        ] = await Promise.all([
            // Counts
            Student.countDocuments(),
            Bus.countDocuments(),
            Bus.countDocuments({ status: 'active' }),
            Route.countDocuments(),
            Route.countDocuments({ isActive: true }),
            Schedule.countDocuments({ isActive: true }),

            // Schedules by status
            Schedule.aggregate([
                { $match: { isActive: true } },
                { $group: { _id: '$status', count: { $sum: 1 } } },
            ]),

            // Bus passes
            BusPass.countDocuments(),
            BusPass.aggregate([
                { $group: { _id: '$status', count: { $sum: 1 } } },
            ]),

            // Total revenue (completed payments)
            Payment.aggregate([
                { $match: { status: 'completed' } },
                { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
            ]),

            // Revenue by payment method
            Payment.aggregate([
                { $match: { status: 'completed' } },
                { $group: { _id: '$paymentMethod', total: { $sum: '$amount' }, count: { $sum: 1 } } },
                { $sort: { total: -1 } },
            ]),

            // Monthly revenue (last 6 months)
            Payment.aggregate([
                { $match: { status: 'completed' } },
                {
                    $group: {
                        _id: {
                            year: { $year: '$paidAt' },
                            month: { $month: '$paidAt' },
                        },
                        total: { $sum: '$amount' },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { '_id.year': 1, '_id.month': 1 } },
                { $limit: 6 },
            ]),
        ]);

        return NextResponse.json({
            success: true,
            data: {
                overview: {
                    totalStudents,
                    totalBuses,
                    activeBuses,
                    inactiveBuses: totalBuses - activeBuses,
                    totalRoutes,
                    activeRoutes,
                    totalSchedules,
                    totalBusPasses,
                },
                schedulesByStatus: Object.fromEntries(
                    schedulesByStatus.map((s: { _id: string; count: number }) => [s._id, s.count])
                ),
                passStatusCounts: Object.fromEntries(
                    passStatusCounts.map((s: { _id: string; count: number }) => [s._id, s.count])
                ),
                revenue: {
                    total: revenueAgg[0]?.total ?? 0,
                    completedPayments: revenueAgg[0]?.count ?? 0,
                    byMethod: revenueByMethod,
                    monthly: monthlyRevenue,
                },
            },
        });
    } catch (error) {
        console.error('GET /api/reports error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch reports' },
            { status: 500 }
        );
    }
}
