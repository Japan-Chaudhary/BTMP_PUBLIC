// app/api/admin/settings/route.ts
// Singleton AdminSettings document — GET returns current settings, PUT updates them.

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import AdminSettings from '@/lib/mongodb/models/AdminSettings';

// GET /api/admin/settings — return the single settings document (auto-create with defaults if missing)
export async function GET() {
    try {
        await connectDB();

        const settings = await AdminSettings.findOneAndUpdate(
            {},
            { $setOnInsert: {} },
            { upsert: true, new: true, lean: true }
        ).exec();

        return NextResponse.json({ success: true, data: settings });
    } catch (error) {
        console.error('GET /api/admin/settings error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch settings' },
            { status: 500 }
        );
    }
}

// PUT /api/admin/settings — update fields on the singleton document
export async function PUT(request: NextRequest) {
    try {
        await connectDB();

        const body = await request.json();

        // Flatten nested objects into dot-notation for safe partial updates
        const updateData: Record<string, unknown> = {};

        const topLevelFields = [
            'organizationName', 'currentSemester', 'adminEmail',
            'adminPhone', 'address', 'timezone', 'language', 'dateFormat', 'currency',
        ];
        for (const field of topLevelFields) {
            if (body[field] !== undefined) updateData[field] = body[field];
        }

        // Nested groups
        for (const group of ['notifications', 'security', 'appearance']) {
            if (body[group] && typeof body[group] === 'object') {
                for (const [key, value] of Object.entries(body[group])) {
                    updateData[`${group}.${key}`] = value;
                }
            }
        }

        const updated = await AdminSettings.findOneAndUpdate(
            {},
            { $set: updateData },
            { upsert: true, new: true, lean: true }
        ).exec();

        return NextResponse.json({
            success: true,
            data: updated,
            message: 'Settings saved successfully',
        });
    } catch (error) {
        console.error('PUT /api/admin/settings error:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to save settings' },
            { status: 500 }
        );
    }
}
