// app/api/seed/route.ts
// ⚠️  DEVELOPMENT ONLY — Seeds dummy routes, buses, and schedules into MongoDB
// Hit GET http://localhost:3000/api/seed to populate data
// Hit DELETE http://localhost:3000/api/seed to clear seeded data

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/client';
import Route from '@/lib/mongodb/models/Route';
import Bus from '@/lib/mongodb/models/Bus';
import Schedule from '@/lib/mongodb/models/schedule';

// Guard: only allow in development
function checkDev() {
    if (process.env.NODE_ENV !== 'development') {
        return NextResponse.json({ success: false, message: 'Seed route is only available in development' }, { status: 403 });
    }
    return null;
}

// ─── Seed Data ───────────────────────────────────────────────────────────────

const DUMMY_ROUTES = [
    {
        routeNumber: 'R1',
        routeName: 'Mehsana',
        description: 'Direct route from university to city centre with limited stops',
        color: '#6366f1',
        stops: ['GIDC2', 'Nirma', 'Modhera Chokdi', 'Palavasna Circle', 'Rampura Circle', 'Kherva'],
        startTime: '07:50',
        endTime: '08:30',
        isActive: true,
    },
    {
        routeNumber: 'R2',
        routeName: 'Palanpur',
        description: 'Circular route covering all north campus hostels and departments',
        color: '#10b981',
        stops: ['Aroma Circle', 'Unjha', 'Manav Ashram Circle', 'Lakhvad'],
        startTime: '05:30',
        endTime: '08:30',
        isActive: true,
    },
    {
        routeNumber: 'R3',
        routeName: 'Mehsana',
        description: 'Express service linking campus to the international airport terminal',
        color: '#f59e0b',
        stops: ['Gayatri Mandir', 'Wide Angle'],
        startTime: '05:00',
        endTime: '23:30',
        isActive: true,
    },
    {
        routeNumber: 'R4',
        routeName: 'Mehsana',
        description: 'Convenient route to the main shopping district and weekend market',
        color: '#ef4444',
        stops: ['D-Mart Circle', 'C-Link Road'],
        startTime: '08:00',
        endTime: '20:00',
        isActive: true,
    },
    {
        routeNumber: 'R5',
        routeName: 'Mehsana',
        description: 'Connects the campus to the main railway station — ideal for weekend travel',
        color: '#a855f7',
        stops: ['Kasi Vishvanath', 'Ayush Hospital', 'Radhanpur Circle'],
        startTime: '06:00',
        endTime: '22:30',
        isActive: true,
    },
    {
        routeNumber: 'R6',
        routeName: 'Cammpus Bus',
        description: 'Connects campus to the industrial zone — for internship and corporate visits',
        color: '#06b6d4',
        stops: ['Behind New Building', 'Marine Hostel', 'Shopping'],
        startTime: '07:30',
        endTime: '19:00',
        isActive: true,
    },
];

const DUMMY_BUSES = [
    { busNumber: 'BUS-001', routeName: 'City Centre Express', nextStop: 'Library Junction', status: 'active', estimatedTime: '5 min', capacity: 45, currentPassengers: 32 },
    { busNumber: 'BUS-002', routeName: 'City Centre Express', nextStop: 'City Square', status: 'active', estimatedTime: '12 min', capacity: 45, currentPassengers: 20 },
    { busNumber: 'BUS-003', routeName: 'North Campus Loop', nextStop: 'Girls Hostel', status: 'active', estimatedTime: '3 min', capacity: 35, currentPassengers: 18 },
    { busNumber: 'BUS-004', routeName: 'North Campus Loop', nextStop: 'Sports Complex', status: 'active', estimatedTime: '8 min', capacity: 35, currentPassengers: 9 },
    { busNumber: 'BUS-005', routeName: 'Mehsana', nextStop: 'Highway Junction', status: 'active', estimatedTime: '15 min', capacity: 50, currentPassengers: 41 },
    { busNumber: 'BUS-006', routeName: 'Market & Mall Route', nextStop: 'Old Market', status: 'active', estimatedTime: '7 min', capacity: 40, currentPassengers: 25 },
    { busNumber: 'BUS-007', routeName: 'Railway Station Link', nextStop: 'Old Bus Stand', status: 'active', estimatedTime: '10 min', capacity: 45, currentPassengers: 30 },
    { busNumber: 'BUS-008', routeName: 'Industrial Area Shuttle', nextStop: 'Phase 1 Industrial', status: 'active', estimatedTime: '20 min', capacity: 30, currentPassengers: 12 },
];

function buildSchedules(routeIdMap: Record<string, string>, busIdMap: Record<string, string>) {
    const now = new Date();

    // Helper: today at HH:MM
    function todayAt(h: number, m: number) {
        return new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
    }

    return [
        // City Centre Express
        { routeId: routeIdMap['R1'], routeName: 'City Centre Express', busId: busIdMap['BUS-001'], departureTime: todayAt(7, 0), arrivalTime: todayAt(7, 30), stopsDescription: 'University Gate → City Square → Central Station', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], isActive: true },
        { routeId: routeIdMap['R1'], routeName: 'City Centre Express', busId: busIdMap['BUS-002'], departureTime: todayAt(9, 0), arrivalTime: todayAt(9, 30), stopsDescription: 'University Gate → City Square → Central Station', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], isActive: true },
        { routeId: routeIdMap['R1'], routeName: 'City Centre Express', busId: busIdMap['BUS-001'], departureTime: todayAt(12, 0), arrivalTime: todayAt(12, 30), stopsDescription: 'University Gate → Library Junction → City Square → Central Station', status: 'delayed', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], isActive: true },
        { routeId: routeIdMap['R1'], routeName: 'City Centre Express', busId: busIdMap['BUS-002'], departureTime: todayAt(17, 30), arrivalTime: todayAt(18, 0), stopsDescription: 'University Gate → City Square → Central Station', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], isActive: true },

        // North Campus Loop
        { routeId: routeIdMap['R2'], routeName: 'North Campus Loop', busId: busIdMap['BUS-003'], departureTime: todayAt(6, 30), arrivalTime: todayAt(7, 15), stopsDescription: 'Main Gate → Boys Hostel A → Girls Hostel → Sports Complex', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], isActive: true },
        { routeId: routeIdMap['R2'], routeName: 'North Campus Loop', busId: busIdMap['BUS-004'], departureTime: todayAt(8, 0), arrivalTime: todayAt(8, 45), stopsDescription: 'Main Gate → Medical Block → Sports Complex → Main Gate', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], isActive: true },
        { routeId: routeIdMap['R2'], routeName: 'North Campus Loop', busId: busIdMap['BUS-003'], departureTime: todayAt(13, 0), arrivalTime: todayAt(13, 45), stopsDescription: 'Full loop — all stops', status: 'cancelled', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], isActive: true },

        // Mehsana
        { routeId: routeIdMap['R3'], routeName: 'Mehsana', busId: busIdMap['BUS-005'], departureTime: todayAt(5, 0), arrivalTime: todayAt(5, 50), stopsDescription: 'University Gate → Highway Junction → Airport T1 → Airport T2', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], isActive: true },
        { routeId: routeIdMap['R3'], routeName: 'Mehsana', busId: busIdMap['BUS-005'], departureTime: todayAt(14, 0), arrivalTime: todayAt(14, 50), stopsDescription: 'University Gate → Airport T1 → Airport T2', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], isActive: true },

        // Market & Mall
        { routeId: routeIdMap['R4'], routeName: 'Market & Mall Route', busId: busIdMap['BUS-006'], departureTime: todayAt(8, 0), arrivalTime: todayAt(9, 0), stopsDescription: 'Main Gate → Old Market → City Mall → Vegetable Market', status: 'on time', dayOfWeek: ['Monday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'], isActive: true },
        { routeId: routeIdMap['R4'], routeName: 'Market & Mall Route', busId: busIdMap['BUS-006'], departureTime: todayAt(16, 0), arrivalTime: todayAt(17, 0), stopsDescription: 'Main Gate → Old Market → City Mall → Return Hub', status: 'delayed', dayOfWeek: ['Monday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'], isActive: true },

        // Railway Station
        { routeId: routeIdMap['R5'], routeName: 'Railway Station Link', busId: busIdMap['BUS-007'], departureTime: todayAt(6, 0), arrivalTime: todayAt(6, 45), stopsDescription: 'Campus South Gate → Old Bus Stand → Railway Station', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], isActive: true },
        { routeId: routeIdMap['R5'], routeName: 'Railway Station Link', busId: busIdMap['BUS-007'], departureTime: todayAt(18, 30), arrivalTime: todayAt(19, 15), stopsDescription: 'Campus South Gate → Post Office Chowk → Railway Station', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], isActive: true },

        // Industrial
        { routeId: routeIdMap['R6'], routeName: 'Industrial Area Shuttle', busId: busIdMap['BUS-008'], departureTime: todayAt(7, 30), arrivalTime: todayAt(8, 30), stopsDescription: 'Admin Block → Campus East Gate → Phase 1 → Phase 2 → SEZ', status: 'on time', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], isActive: true },
    ];
}

// ─── GET: Seed ────────────────────────────────────────────────────────────────

export async function GET() {
    const devError = checkDev();
    if (devError) return devError;

    try {
        await connectDB();

        // Clear existing data
        await Route.deleteMany({});
        await Bus.deleteMany({});
        await Schedule.deleteMany({});

        // Insert routes
        const insertedRoutes = await Route.insertMany(DUMMY_ROUTES);
        const routeIdMap: Record<string, string> = {};
        for (const r of insertedRoutes) {
            routeIdMap[r.routeNumber] = r._id.toString();
        }

        // Insert buses (need routeId)
        const busesWithRouteId = DUMMY_BUSES.map((b) => {
            const route = insertedRoutes.find((r) => r.routeName === b.routeName);
            return { ...b, routeId: route?._id };
        }).filter((b) => b.routeId);

        const insertedBuses = await Bus.insertMany(busesWithRouteId);
        const busIdMap: Record<string, string> = {};
        for (const b of insertedBuses) {
            busIdMap[b.busNumber] = b._id.toString();
        }

        // Insert schedules
        const schedules = buildSchedules(routeIdMap, busIdMap);
        // Map routeId/busId strings back to ObjectIds via mongoose (insertMany handles this)
        await Schedule.insertMany(schedules);

        return NextResponse.json({
            success: true,
            message: '✅ Seed complete!',
            inserted: {
                routes: insertedRoutes.length,
                buses: insertedBuses.length,
                schedules: schedules.length,
            },
        });
    } catch (error) {
        console.error('Seed error:', error);
        return NextResponse.json(
            { success: false, message: 'Seed failed', error: String(error) },
            { status: 500 }
        );
    }
}

// ─── DELETE: Clear seeded data ────────────────────────────────────────────────

export async function DELETE() {
    const devError = checkDev();
    if (devError) return devError;

    try {
        await connectDB();

        const [r, b, s] = await Promise.all([
            Route.deleteMany({}),
            Bus.deleteMany({}),
            Schedule.deleteMany({}),
        ]);

        return NextResponse.json({
            success: true,
            message: '🗑️ All routes, buses, and schedules cleared.',
            deleted: { routes: r.deletedCount, buses: b.deletedCount, schedules: s.deletedCount },
        });
    } catch (error) {
        return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
    }
}
