// app/api/buses/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Bus from '@/lib/mongodb/models/Bus';

// ─── PUT: Update bus ──────────────────────────────────────────────────────────
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const { id } = await params;
        const body = await request.json();

        const bus = await Bus.findByIdAndUpdate(id, { $set: body }, { new: true, runValidators: true });
        if (!bus) {
            return NextResponse.json({ success: false, message: 'Bus not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: bus });
    } catch (error) {
        console.error('PUT /api/buses/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to update bus' }, { status: 500 });
    }
}

// ─── DELETE: Remove bus ───────────────────────────────────────────────────────
export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const { id } = await params;
        const bus = await Bus.findByIdAndDelete(id);
        if (!bus) {
            return NextResponse.json({ success: false, message: 'Bus not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, message: 'Bus deleted successfully' });
    } catch (error) {
        console.error('DELETE /api/buses/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete bus' }, { status: 500 });
    }
}
