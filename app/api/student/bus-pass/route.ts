// app/api/student/bus-pass/route.ts
// SERVER-SIDE: GET the logged-in student's bus pass from MongoDB

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Student from '@/lib/mongodb/models/Student';
import BusPass from '@/lib/mongodb/models/BusPass';
import { getAuthSession } from '@/lib/auth/session';

// GET /api/student/bus-pass — returns the active bus pass for the logged-in student
export async function GET() {
    try {
        const session = await getAuthSession();

        if (!session) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        await connectDB();

        // First find the student record to get the _id
        const student = await Student.findOne({ userId: session.userId })
            .select('_id')
            .lean()
            .exec();

        if (!student) {
            return NextResponse.json(
                { success: false, message: 'Student not found' },
                { status: 404 }
            );
        }

        // Find the most recent bus pass for this student
        const busPass = await BusPass.findOne({ studentId: student._id })
            .sort({ createdAt: -1 })
            .lean()
            .exec();

        if (!busPass) {
            return NextResponse.json({
                success: true,
                data: null,
                message: 'No bus pass found for this student',
            });
        }

        return NextResponse.json({
            success: true,
            data: busPass,
        });
    } catch (error) {
        console.error('GET /api/student/bus-pass error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch bus pass' },
            { status: 500 }
        );
    }
}
