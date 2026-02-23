// ============================================
// FILE: app/(dashboard)/student/routes/page.tsx
// PURPOSE: SERVER component for Bus Routes page.
//          Fetches all active routes from MongoDB on the server.
// ============================================

import { redirect } from 'next/navigation';
import { getAuthSession } from '@/lib/auth/session';
import connectDB from '@/lib/mongodb/client';
import Route from '@/lib/mongodb/models/Route';
import Bus from '@/lib/mongodb/models/Bus';
import BusRoutesClient from '@/components/dashboard/BusRoutesClient';
import '../dashboard.css';

export const dynamic = 'force-dynamic'; // Always fresh data

export interface RouteData {
    _id: string;
    routeNumber: string;
    routeName: string;
    description: string;
    color: string;
    stops: string[];
    startTime: string;
    endTime: string;
    frequency: number;
    isActive: boolean;
}

export interface BusData {
    _id: string;
    busNumber: string;
    routeId: string;
    routeName: string;
    nextStop: string;
    status: string;
    estimatedTime: string;
    capacity: number;
    currentPassengers?: number;
}

export default async function BusRoutesPage() {
    // ── Auth check ───────────────────────────────────────────────────────
    const session = await getAuthSession();

    if (!session || session.role !== 'student') {
        redirect('/login');
    }

    // ── Server-side DB fetch ─────────────────────────────────────────────
    await connectDB();

    // Fetch all active routes
    const routeDocs = await Route.find({ isActive: true })
        .sort({ routeNumber: 1 })
        .lean()
        .exec();

    // Fetch all active buses
    const busDocs = await Bus.find({ status: 'active' }).lean().exec();

    // Serialize for client
    const routes: RouteData[] = JSON.parse(JSON.stringify(routeDocs));
    const buses: BusData[] = JSON.parse(JSON.stringify(busDocs));

    return (
        <BusRoutesClient routes={routes} buses={buses} />
    );
}
