// app/api/bookings/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Booking from '@/lib/mongodb/models/Booking';

// ─── PUT: Update booking ──────────────────────────────────────────────────────
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const { id } = await params;
        const body = await request.json();

        const updated = await Booking.findByIdAndUpdate(id, body, { new: true, runValidators: true });
        if (!updated) {
            return NextResponse.json({ success: false, message: 'Booking not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: updated });
    } catch (error) {
        console.error('PUT /api/bookings/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to update booking' }, { status: 500 });
    }
}

// ─── DELETE: Delete booking ───────────────────────────────────────────────────
export async function DELETE(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const { id } = await params;

        const deleted = await Booking.findByIdAndDelete(id);
        if (!deleted) {
            return NextResponse.json({ success: false, message: 'Booking not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, message: 'Booking deleted' });
    } catch (error) {
        console.error('DELETE /api/bookings/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete booking' }, { status: 500 });
    }
}
