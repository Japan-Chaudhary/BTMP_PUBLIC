// app/api/admin/export/route.ts
// Exports all main collections as a single JSON download.

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Student from '@/lib/mongodb/models/Student';
import Bus from '@/lib/mongodb/models/Bus';
import Route from '@/lib/mongodb/models/Route';
import Booking from '@/lib/mongodb/models/Booking';
import Payment from '@/lib/mongodb/models/Payment';
import Schedule from '@/lib/mongodb/models/schedule';
import BusPass from '@/lib/mongodb/models/BusPass';
import AdminSettings from '@/lib/mongodb/models/AdminSettings';

export async function GET() {
    try {
        await connectDB();

        const [students, buses, routes, bookings, payments, schedules, busPasses, settings] =
            await Promise.all([
                Student.find({}).lean().exec(),
                Bus.find({}).lean().exec(),
                Route.find({}).lean().exec(),
                Booking.find({}).lean().exec(),
                Payment.find({}).lean().exec(),
                Schedule.find({}).lean().exec(),
                BusPass.find({}).lean().exec(),
                AdminSettings.findOne({}).lean().exec(),
            ]);

        const exportData = {
            exportedAt: new Date().toISOString(),
            students,
            buses,
            routes,
            bookings,
            payments,
            schedules,
            busPasses,
            settings,
        };

        return new NextResponse(JSON.stringify(exportData, null, 2), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Content-Disposition': `attachment; filename="btmp_export_${new Date().toISOString().slice(0, 10)}.json"`,
            },
        });
    } catch (error) {
        console.error('GET /api/admin/export error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to export data' },
            { status: 500 }
        );
    }
}
