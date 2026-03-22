// app/api/qr-codes/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import BusQRCode from '@/lib/mongodb/models/BusQRCode';

// ─── DELETE: Remove a QR code ────────────────────────────────────────────────
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const deleted = await BusQRCode.findByIdAndDelete(id).exec();
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: 'QR code not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'QR code deleted' });
  } catch (error) {
    console.error('DELETE /api/qr-codes/[id] error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete QR code' },
      { status: 500 }
    );
  }
}
