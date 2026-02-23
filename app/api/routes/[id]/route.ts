// app/api/routes/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Route from '@/lib/mongodb/models/Route';

// ─── PUT: Update route ────────────────────────────────────────────────────────
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const { id } = await params;
        const body = await request.json();

        const route = await Route.findByIdAndUpdate(id, { $set: body }, { new: true, runValidators: true });
        if (!route) {
            return NextResponse.json({ success: false, message: 'Route not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: route });
    } catch (error) {
        console.error('PUT /api/routes/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to update route' }, { status: 500 });
    }
}

// ─── DELETE: Remove route ─────────────────────────────────────────────────────
export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const { id } = await params;
        const route = await Route.findByIdAndDelete(id);
        if (!route) {
            return NextResponse.json({ success: false, message: 'Route not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, message: 'Route deleted successfully' });
    } catch (error) {
        console.error('DELETE /api/routes/[id] error:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete route' }, { status: 500 });
    }
}
