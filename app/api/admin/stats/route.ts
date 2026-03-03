// app/api/admin/stats/route.ts
// Returns live aggregate stats for the admin dashboard overview
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Bus from '@/lib/mongodb/models/Bus';
import Student from '@/lib/mongodb/models/Student';
import Payment from '@/lib/mongodb/models/Payment';
import Booking from '@/lib/mongodb/models/Booking';

export async function GET() {
    try {
        await connectDB();

        const [
            totalBuses,
            activeBuses,
            totalStudents,
            totalBookings,
            confirmedBookings,
            revenueAgg,
        ] = await Promise.all([
            Bus.countDocuments({}),
            Bus.countDocuments({ status: 'active' }),
            Student.countDocuments({}),
            Booking.countDocuments({}),
            Booking.countDocuments({ bookingStatus: 'confirmed' }),
            Payment.aggregate([
                { $match: { status: 'completed' } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
        ]);

        const totalRevenue = revenueAgg[0]?.total ?? 0;

        // Calculate trends (simple percentages for now)
        return NextResponse.json({
            success: true,
            data: {
                totalRevenue,
                totalBookings,
                confirmedBookings,
                activeBuses,
                totalBuses,
                totalPassengers: totalStudents,
            },
        });
    } catch (error) {
        console.error('GET /api/admin/stats error:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch stats' }, { status: 500 });
    }
}
