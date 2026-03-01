// app/api/passengers/route.ts
// Returns Student documents joined with their most recent BusPass
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Student from '@/lib/mongodb/models/Student';
import BusPass from '@/lib/mongodb/models/BusPass';
import Bus from '@/lib/mongodb/models/Bus';
import Route from '@/lib/mongodb/models/Route';

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '200');

        // Fetch all students
        const students = await Student.find({}).limit(limit).lean().exec();

        if (students.length === 0) {
            return NextResponse.json({ success: true, data: [], count: 0 });
        }

        const studentIds = students.map((s: any) => s._id);

        // Fetch all bus passes for these students (most recent per student)
        const busPasses = await BusPass.find({ studentId: { $in: studentIds } })
            .sort({ createdAt: -1 })
            .lean()
            .exec();

        // Build a map: studentId -> latest BusPass
        const passMap = new Map<string, any>();
        for (const pass of busPasses) {
            const key = pass.studentId.toString();
            if (!passMap.has(key)) passMap.set(key, pass);
        }

        // Fetch all buses and routes for lookup
        const [allBuses, allRoutes] = await Promise.all([
            Bus.find({}).lean().exec(),
            Route.find({}).lean().exec(),
        ]);

        const busMap = new Map(allBuses.map((b: any) => [b._id.toString(), b]));
        const routeMap = new Map(allRoutes.map((r: any) => [r._id.toString(), r]));

        // Combine student + pass data into passenger shape
        const passengers = students.map((student: any) => {
            const pass = passMap.get(student._id.toString()) || null;
            const bus = pass ? busMap.get(pass.routeAccess) : null;
            const route = pass && bus ? routeMap.get((bus as any).routeId?.toString()) : null;

            return {
                _id: student._id.toString(),
                id: student._id.toString(),
                name: `${student.firstName} ${student.lastName}`,
                enrollmentNo: student.enrollmentNumber,
                email: student.userId?.toString() ?? '',
                phone: student.mobileNumber,
                department: student.department || 'N/A',
                semester: student.academicYear || 'N/A',
                city: student.city || '',
                // Pass info
                passNumber: pass?.passNumber ?? null,
                passType: pass?.passType ?? null,
                passStatus: pass?.status ?? 'no pass',
                issueDate: pass?.issueDate ?? null,
                expiryDate: pass?.validUntil ?? null,
                validFrom: pass?.validFrom ?? null,
                routeAccess: pass?.routeAccess ?? 'N/A',
                totalTrips: pass?.totalTrips ?? 0,
                lastUsed: pass?.lastUsed ?? null,
                // Route info
                routeName: (route as any)?.routeName ?? 'N/A',
                routeNumber: (route as any)?.routeNumber ?? 'N/A',
                // Bus info
                busNumber: (bus as any)?.busNumber ?? 'N/A',
                boardingStop: student.city || 'N/A',
                createdAt: student.createdAt,
            };
        });

        return NextResponse.json({ success: true, data: passengers, count: passengers.length });
    } catch (error) {
        console.error('GET /api/passengers error:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch passengers' }, { status: 500 });
    }
}
