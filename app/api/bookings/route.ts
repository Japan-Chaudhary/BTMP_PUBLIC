// app/api/bookings/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Booking from '@/lib/mongodb/models/Booking';

// ─── GET: List bookings ─────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const limit = parseInt(searchParams.get('limit') || '100');

        const query: Record<string, unknown> = {};
        if (status && status !== 'all') query.bookingStatus = status;

        const bookings = await Booking.find(query)
            .limit(limit)
            .sort({ createdAt: -1 })
            .lean()
            .exec();

        return NextResponse.json({ success: true, data: bookings, count: bookings.length });
    } catch (error) {
        console.error('GET /api/bookings error:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch bookings' }, { status: 500 });
    }
}

// ─── POST: Create booking ────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { passengerName, route, date, seats, amount } = body;

        if (!passengerName || !route || !date || !seats || amount === undefined) {
            return NextResponse.json(
                { success: false, message: 'passengerName, route, date, seats, and amount are required' },
                { status: 400 }
            );
        }

        const booking = await Booking.create({
            passengerName: body.passengerName,
            passengerPhone: body.passengerPhone || '',
            route: body.route,
            busNumber: body.busNumber || '',
            date: body.date,
            time: body.time || '',
            seats: Number(body.seats),
            amount: Number(body.amount),
            paymentStatus: body.paymentStatus || 'pending',
            bookingStatus: body.bookingStatus || 'pending',
        });

        return NextResponse.json({ success: true, data: booking }, { status: 201 });
    } catch (error: any) {
        console.error('POST /api/bookings error:', error);
        const msg = error.code === 11000 ? 'Booking number already exists' : 'Failed to create booking';
        return NextResponse.json({ success: false, message: msg }, { status: 500 });
    }
}
