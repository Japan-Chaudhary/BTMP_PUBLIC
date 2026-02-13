// ============================================
// FILE: app/(dashboard)/admin/page.tsx
// PURPOSE: Admin dashboard with server-side rendering + client dashboard
// ============================================

import AdminDashboardTailwind from "@/components/dashboard/AdminDashboardTailwind";

interface AdminDashboardPageProps {
  searchParams: {
    menu?: string;
    search?: string;
  };
}

export default function AdminDashboardPage({ searchParams }: AdminDashboardPageProps) {
  // Server-side processing of URL parameters
  const initialActiveMenu = getInitialActiveMenu(searchParams.menu);
  const initialSearchQuery = searchParams.search || "";

  return (
    <AdminDashboardTailwind 
      initialActiveMenu={initialActiveMenu}
      initialSearchQuery={initialSearchQuery}
    />
  );

  // Server-side menu processing
  function getInitialActiveMenu(menuParam?: string): "Dashboard" | "Buses" | "Routes" | "Schedules" | "Bookings" | "Passengers" | "Payments" | "Reports" | "Settings" {
    switch (menuParam) {
      case "buses":
        return "Buses";
      case "routes":
        return "Routes";
      case "schedules":
        return "Schedules";
      case "bookings":
        return "Bookings";
      case "passengers":
        return "Passengers";
      case "payments":
        return "Payments";
      case "reports":
        return "Reports";
      case "settings":
        return "Settings";
      default:
        return "Dashboard";
    }
  }
}
