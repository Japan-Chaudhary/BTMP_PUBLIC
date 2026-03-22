// app/api/qr-codes/route.ts
import { NextRequest, NextResponse } from 'next/server';
import QRCode from 'qrcode';
import crypto from 'crypto';
import connectDB from '@/lib/mongodb/client';
import BusQRCode from '@/lib/mongodb/models/BusQRCode';
import Route from '@/lib/mongodb/models/Route';

// ─── GET: List all QR codes ──────────────────────────────────────────────────
export async function GET() {
  try {
    await connectDB();
    const qrCodes = await BusQRCode.find()
      .sort({ createdAt: -1 })
      .lean()
      .exec();
    return NextResponse.json({ success: true, data: qrCodes });
  } catch (error) {
    console.error('GET /api/qr-codes error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch QR codes' },
      { status: 500 }
    );
  }
}

// ─── POST: Generate a new QR code for a route ────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { routeId } = body;

    if (!routeId) {
      return NextResponse.json(
        { success: false, message: 'routeId is required' },
        { status: 400 }
      );
    }

    // Validate the route exists
    const route = await Route.findById(routeId).lean().exec();
    if (!route) {
      return NextResponse.json(
        { success: false, message: 'Route not found' },
        { status: 404 }
      );
    }

    // Generate a unique token for this QR code
    const token = crypto.randomUUID();

    // QR payload — this is what gets embedded in the QR image
    const qrPayload = JSON.stringify({
      type: 'btmp_attendance',
      routeId: route._id.toString(),
      routeNumber: route.routeNumber,
      routeName: route.routeName,
      token,
    });

    // Generate QR code as PNG data URL
    const qrImageDataUrl = await QRCode.toDataURL(qrPayload, {
      width: 400,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });

    // Save to DB
    const qrCode = await BusQRCode.create({
      routeId: route._id,
      routeName: route.routeName,
      routeNumber: route.routeNumber,
      qrData: qrPayload,
      qrImageDataUrl,
      isActive: true,
    });

    return NextResponse.json({ success: true, data: qrCode }, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/qr-codes error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to generate QR code' },
      { status: 500 }
    );
  }
}
