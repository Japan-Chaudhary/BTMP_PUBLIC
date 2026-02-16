// ============================================
// FILE: app/(dashboard)/student/page.tsx
// PURPOSE: Student dashboard with server-side rendering + client dashboard
// ============================================

import StudentDashboard from "@/components/dashboard/StudentDashboard";
import "./dashboard.css";

interface StudentDashboardPageProps {
  searchParams: {
    tab?: string;
    search?: string;
  };
}

export default function StudentDashboardPage({ searchParams }: StudentDashboardPageProps) {
  // Server-side processing of URL parameters
  const initialTab = getInitialTab(searchParams.tab);
  const initialSearchQuery = searchParams.search || "";

  return (
    <StudentDashboard 
      initialTab={initialTab}
      initialSearchQuery={initialSearchQuery}
    />
  );

  // Server-side tab processing
  function getInitialTab(tabParam?: string): "dashboard" | "profile" | "schedule" | "pass" | "routes" | "settings" | "help" {
    switch (tabParam) {
      case "profile":
        return "profile";
      case "schedule":
        return "schedule";
      case "pass":
        return "pass";
      case "routes":
        return "routes";
      case "settings":
        return "settings";
      case "help":
        return "help";
      default:
        return "dashboard";
    }
  }
}
