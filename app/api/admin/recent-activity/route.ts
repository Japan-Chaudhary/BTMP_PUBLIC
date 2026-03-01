// app/api/admin/recent-activity/route.ts
// Returns the last N events across Bookings, Payments, and Bus status changes
// so the admin dashboard can show a real activity feed.

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Booking from '@/lib/mongodb/models/Booking';
import Payment from '@/lib/mongodb/models/Payment';
import Bus from '@/lib/mongodb/models/Bus';

function timeAgo(date: Date): string {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min${minutes !== 1 ? 's' : ''} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    const days = Math.floor(hours / 24);
    return `${days} day${days !== 1 ? 's' : ''} ago`;
}

export async function GET() {
    try {
        await connectDB();

        const [recentBookings, recentPayments, recentBusUpdates] = await Promise.all([
            Booking.find({})
                .populate('studentId', 'firstName lastName')
                .populate('routeId', 'routeName')
                .sort({ createdAt: -1 })
                .limit(4)
                .lean()
                .exec(),

            Payment.find({})
                .populate('studentId', 'firstName lastName')
                .sort({ createdAt: -1 })
                .limit(3)
                .lean()
                .exec(),

            Bus.find({})
                .sort({ updatedAt: -1 })
                .limit(2)
                .lean()
                .exec(),
        ]);

        type Activity = { id: string; type: string; user: string; info: string; time: string; _ts: number };
        const activities: Activity[] = [];

        for (const b of recentBookings) {
            const booking = b as {
                _id: unknown;
                createdAt?: Date;
                studentId?: { firstName?: string; lastName?: string } | null;
                routeId?: { routeName?: string } | null;
                bookingNumber?: string;
            };
            const studentName = booking.studentId
                ? `${booking.studentId.firstName ?? ''} ${booking.studentId.lastName ?? ''}`.trim()
                : 'A student';
            const routeName = booking.routeId?.routeName ?? 'a route';
            activities.push({
                id: String(booking._id),
                type: 'booking',
                user: studentName || 'Unknown Student',
                info: `Booked ${routeName}`,
                time: timeAgo(booking.createdAt ?? new Date()),
                _ts: booking.createdAt?.getTime() ?? 0,
            });
        }

        for (const p of recentPayments) {
            const payment = p as {
                _id: unknown;
                createdAt?: Date;
                studentId?: { firstName?: string; lastName?: string } | null;
                amount?: number;
                status?: string;
            };
            const studentName = payment.studentId
                ? `${payment.studentId.firstName ?? ''} ${payment.studentId.lastName ?? ''}`.trim()
                : 'A student';
            activities.push({
                id: String(payment._id),
                type: 'payment',
                user: studentName || 'Unknown Student',
                info: `Payment ₹${payment.amount?.toLocaleString('en-IN') ?? 0} — ${payment.status ?? 'pending'}`,
                time: timeAgo(payment.createdAt ?? new Date()),
                _ts: payment.createdAt?.getTime() ?? 0,
            });
        }

        for (const bus of recentBusUpdates) {
            const b = bus as { _id: unknown; updatedAt?: Date; busNumber?: string; status?: string };
            activities.push({
                id: String(b._id),
                type: 'bus',
                user: `BUS-${b.busNumber ?? '?'}`,
                info: `Status: ${b.status ?? 'unknown'}`,
                time: timeAgo(b.updatedAt ?? new Date()),
                _ts: b.updatedAt?.getTime() ?? 0,
            });
        }

        // Sort all activities newest-first and return top 6
        activities.sort((a, b) => b._ts - a._ts);
        const result = activities.slice(0, 6).map(({ _ts, ...rest }) => rest);

        return NextResponse.json({ success: true, data: result });
    } catch (error) {
        console.error('GET /api/admin/recent-activity error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch recent activity' },
            { status: 500 }
        );
    }
}
