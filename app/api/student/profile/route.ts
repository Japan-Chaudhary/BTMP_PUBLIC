// app/api/student/profile/route.ts
// SERVER-SIDE: GET and PUT student profile, authenticated via JWT cookie

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Student from '@/lib/mongodb/models/Student';
import User from '@/lib/mongodb/models/User';
import { getAuthSession } from '@/lib/auth/session';

// GET /api/student/profile — returns the logged-in student's profile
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

        const student = await Student.findOne({ userId: session.userId })
            .lean()
            .exec();

        if (!student) {
            return NextResponse.json(
                { success: false, message: 'Student profile not found' },
                { status: 404 }
            );
        }

        // Also fetch user email from User model
        const user = await User.findById(session.userId).select('email').lean().exec();

        return NextResponse.json({
            success: true,
            data: {
                ...student,
                email: user ? (user as { email?: string }).email : undefined,
            },
        });
    } catch (error) {
        console.error('GET /api/student/profile error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch student profile' },
            { status: 500 }
        );
    }
}

// PUT /api/student/profile — updates the logged-in student's profile
export async function PUT(request: NextRequest) {
    try {
        const session = await getAuthSession();

        if (!session) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        await connectDB();

        const body = await request.json();

        // Only allow updating safe fields
        const allowedFields = ['firstName', 'lastName', 'mobileNumber', 'city', 'department', 'address', 'emailAlerts', 'darkMode'];
        const updateData: Record<string, string> = {};
        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                updateData[field] = body[field];
            }
        }

        const updatedStudent = await Student.findOneAndUpdate(
            { userId: session.userId },
            { $set: updateData },
            { new: true, lean: true }
        ).exec();

        if (!updatedStudent) {
            return NextResponse.json(
                { success: false, message: 'Student profile not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: updatedStudent,
            message: 'Profile updated successfully',
        });
    } catch (error) {
        console.error('PUT /api/student/profile error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to update student profile' },
            { status: 500 }
        );
    }
}
