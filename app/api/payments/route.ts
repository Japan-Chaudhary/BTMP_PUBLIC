// app/api/payments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Payment from '@/lib/mongodb/models/Payment';

// ─── GET: List payments ────────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '50');
        const status = searchParams.get('status');
        const studentId = searchParams.get('studentId');

        const query: Record<string, unknown> = {};
        if (status) query.status = status;
        if (studentId) query.studentId = studentId;

        const payments = await Payment.find(query)
            .populate('studentId', 'firstName lastName enrollmentNumber')
            .sort({ createdAt: -1 })
            .limit(limit)
            .lean()
            .exec();

        // Aggregate summary stats
        const [totalRevenue, statusCounts] = await Promise.all([
            Payment.aggregate([
                { $match: { status: 'completed' } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            Payment.aggregate([
                { $group: { _id: '$status', count: { $sum: 1 } } },
            ]),
        ]);

        const stats = {
            totalRevenue: totalRevenue[0]?.total ?? 0,
            byStatus: Object.fromEntries(
                statusCounts.map((s: { _id: string; count: number }) => [s._id, s.count])
            ),
        };

        return NextResponse.json({
            success: true,
            data: payments,
            count: payments.length,
            stats,
        });
    } catch (error) {
        console.error('GET /api/payments error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch payments' },
            { status: 500 }
        );
    }
}

// ─── POST: Create payment ──────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
    try {
        await connectDB();

        const body = await request.json();
        const {
            studentId,
            passId,
            amount,
            paymentMethod,
            status = 'pending',
            description,
        } = body;

        if (!studentId || !amount || !paymentMethod) {
            return NextResponse.json(
                { success: false, message: 'studentId, amount, and paymentMethod are required' },
                { status: 400 }
            );
        }

        // Generate receipt number
        const receiptNumber = `RCP-${Date.now()}-${Math.floor(Math.random() * 1000)
            .toString()
            .padStart(3, '0')}`;

        const payment = await Payment.create({
            studentId,
            passId: passId || undefined,
            amount,
            paymentMethod,
            status,
            receiptNumber,
            description,
            paidAt: status === 'completed' ? new Date() : undefined,
        });

        return NextResponse.json(
            { success: true, data: payment },
            { status: 201 }
        );
    } catch (error) {
        console.error('POST /api/payments error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to create payment' },
            { status: 500 }
        );
    }
}
