// ============================================
// FILE: app/(dashboard)/student/page.tsx
// PURPOSE: SERVER component — fetches initial student data from 
//          MongoDB before rendering, passes to client component.
// ============================================

import { redirect } from 'next/navigation';
import { getAuthSession } from '@/lib/auth/session';
import connectDB from '@/lib/mongodb/client';
import Student from '@/lib/mongodb/models/Student';
import BusPass from '@/lib/mongodb/models/BusPass';
import StudentDashboard from '@/components/dashboard/StudentDashboard';
import './dashboard.css';

// Allow searchParams for initial tab routing
interface StudentDashboardPageProps {
  searchParams: Promise<{
    tab?: string;
    search?: string;
  }>;
}

export default async function StudentDashboardPage({
  searchParams,
}: StudentDashboardPageProps) {
  // ── Auth check ───────────────────────────────────────────────────────
  const session = await getAuthSession();

  if (!session || session.role !== 'student') {
    redirect('/login');
  }

  // ── Server-side DB fetch ─────────────────────────────────────────────
  await connectDB();

  // Fetch student profile
  const studentDoc = await Student.findOne({ userId: session.userId })
    .lean()
    .exec();

  // Fetch bus pass (most recent)
  let busPassDoc = null;
  if (studentDoc) {
    busPassDoc = await BusPass.findOne({ studentId: studentDoc._id })
      .sort({ createdAt: -1 })
      .lean()
      .exec();
  }

  // ── Serialize (lean docs have _id as ObjectId, convert to plain string) 
  const student = studentDoc
    ? JSON.parse(JSON.stringify(studentDoc))
    : null;

  const busPass = busPassDoc
    ? JSON.parse(JSON.stringify(busPassDoc))
    : null;

  // ── URL param processing ─────────────────────────────────────────────
  const params = await searchParams;
  const initialTab = getInitialTab(params.tab);
  const initialSearchQuery = params.search || '';

  return (
    <StudentDashboard
      initialTab={initialTab}
      initialSearchQuery={initialSearchQuery}
      initialStudent={student}
      initialBusPass={busPass}
    />
  );
}

// Validate the tab param server-side
function getInitialTab(
  tabParam?: string
): 'dashboard' | 'profile' | 'schedule' | 'pass' | 'routes' | 'scan-qr' | 'settings' | 'help' {
  switch (tabParam) {
    case 'profile':
      return 'profile';
    case 'schedule':
      return 'schedule';
    case 'pass':
      return 'pass';
    case 'routes':
      return 'routes';
    case 'scan-qr':
      return 'scan-qr';
    case 'settings':
      return 'settings';
    case 'help':
      return 'help';
    default:
      return 'dashboard';
  }
}
