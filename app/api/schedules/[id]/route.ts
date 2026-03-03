// app/api/schedules/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Schedule from '@/lib/mongodb/models/schedule';

// ─── GET: Single schedule ─────────────────────────────────────────────────────
export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const { id } = await params;
        const schedule = await Schedule.findById(id).lean().exec();
        if (!schedule) {
            return NextResponse.json({ success: false, message: 'Schedule not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: schedule });
    } catch (error) {
        console.error('GET /api/schedules/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch schedule' }, { status: 500 });
    }
}

// ─── PUT: Update schedule ─────────────────────────────────────────────────────
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const { id } = await params;
        const body = await request.json();

        // Convert date strings to Date objects if provided
        const updateData: Record<string, unknown> = { ...body };
        if (body.departureTime) updateData.departureTime = new Date(body.departureTime);
        if (body.arrivalTime) updateData.arrivalTime = new Date(body.arrivalTime);

        const updated = await Schedule.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
        if (!updated) {
            return NextResponse.json({ success: false, message: 'Schedule not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: updated });
    } catch (error) {
        console.error('PUT /api/schedules/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to update schedule' }, { status: 500 });
    }
}

// ─── DELETE: Delete schedule ──────────────────────────────────────────────────
export async function DELETE(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const { id } = await params;
        const deleted = await Schedule.findByIdAndDelete(id);
        if (!deleted) {
            return NextResponse.json({ success: false, message: 'Schedule not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, message: 'Schedule deleted' });
    } catch (error) {
        console.error('DELETE /api/schedules/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete schedule' }, { status: 500 });
    }
}
