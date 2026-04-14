"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Bus,
  Calendar,
  MapPin,
  DollarSign,
  PieChart,
  Settings,
  Bell,
  Search,
  LogOut,
  ChevronRight,
  Plus,
  TrendingUp,
  Clock,
  Menu,
  CreditCard,
  FileText,
  QrCode,
  ScanLine,
  Ticket
} from "lucide-react";
import "./admin.css";

// Import sub-pages as components
import BusesPage from "./buses/page";
import RoutesPage from "./routes/page";
import BookingsPage from "./bookings/page";
import PassengersPage from "./passengers/page";
import SettingsPage from "./settings/page";
import SchedulesPage from "./schedules/page";
import PaymentsPage from "./payments/page";
import ReportsPage from "./reports/page";
import QRCodesPage from "./qr-codes/page";
import AttendancePage from "./attendance/page";
import BookingControlPage from "./booking-control/page";



interface Activity {
  id: string;
  type: string;
  user: string;
  info: string;
  time: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [liveStats, setLiveStats] = useState<{
    totalRevenue: number;
    totalBookings: number;
    confirmedBookings: number;
    activeBuses: number;
    totalBuses: number;
    totalPassengers: number;
  } | null>(null);
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const [adminName, setAdminName] = useState("Admin User");
  const [adminRole, setAdminRole] = useState("System Administrator");

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const json = await res.json();
      if (json.success) setLiveStats(json.data);
    } catch { /* silently fail */ }
  }, []);

  const fetchRecentActivity = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/recent-activity");
      const json = await res.json();
      if (json.success) setRecentActivities(json.data);
    } catch { /* silently fail */ }
  }, []);

  const fetchAdminInfo = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/admin/profile");
      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        const name = `${d.firstName ?? ""} ${d.lastName ?? ""}`.trim();
        if (name) setAdminName(name);
        if (d.designation) setAdminRole(d.designation);
      }
    } catch { /* silently fail */ }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/admin-login");
    }
  }, [router]);

  useEffect(() => {
    fetchStats();
    fetchRecentActivity();
    fetchAdminInfo();
  }, [fetchStats, fetchRecentActivity, fetchAdminInfo]);

  const navItems = [
    { name: "Dashboard", icon: <PieChart className="w-5 h-5" />, color: "#6366f1" },
    { name: "Buses", icon: <Bus className="w-5 h-5" />, color: "#10b981" },
    { name: "Routes", icon: <MapPin className="w-5 h-5" />, color: "#f59e0b" },
    { name: "Bookings", icon: <Calendar className="w-5 h-5" />, color: "#ec4899" },
    { name: "Passengers", icon: <Users className="w-5 h-5" />, color: "#a855f7" },
    { name: "Schedules", icon: <Clock className="w-5 h-5" />, color: "#06b6d4" },
    { name: "Payments", icon: <CreditCard className="w-5 h-5" />, color: "#8b5cf6" },
    { name: "Reports", icon: <FileText className="w-5 h-5" />, color: "#f43f5e" },
    { name: "QR Codes", icon: <QrCode className="w-5 h-5" />, color: "#14b8a6" },
    { name: "Attendance", icon: <ScanLine className="w-5 h-5" />, color: "#f97316" },
    { name: "Booking Control", icon: <Ticket className="w-5 h-5" />, color: "#e879f9" },
    { name: "Settings", icon: <Settings className="w-5 h-5" />, color: "#64748b" },
  ];

  const stats = [
    {
      label: "Total Revenue",
      value: liveStats ? `₹${liveStats.totalRevenue.toLocaleString("en-IN")}` : "—",
      trend: "+12.5%",
      icon: <DollarSign />,
      color: "blue",
    },
    {
      label: "Total Bookings",
      value: liveStats ? liveStats.totalBookings.toLocaleString() : "—",
      trend: `${liveStats?.confirmedBookings ?? 0} confirmed`,
      icon: <Calendar />,
      color: "pink",
    },
    {
      label: "Active Buses",
      value: liveStats ? `${liveStats.activeBuses}/${liveStats.totalBuses}` : "—",
      trend: "Live",
      icon: <Bus />,
      color: "green",
    },
    {
      label: "Total Passengers",
      value: liveStats ? liveStats.totalPassengers.toLocaleString() : "—",
      trend: "Registered",
      icon: <Users />,
      color: "purple",
    },
  ];

  // recentActivities is fetched from /api/admin/recent-activity

  const renderDashboard = () => (
    <div className="dashboard-view">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Welcome back, {adminName.split(" ")[0]}. Here's what's happening today.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            Add New Schedule
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card stat-${stat.color}`}>
            <div className="stat-header">
              <div className="stat-icon">{stat.icon}</div>
              <div className={`stat-trend ${stat.trend.startsWith('+') ? 'trend-up' : ''}`}>
                {stat.trend}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="content-grid-main">
        <div className="card activity-card">
          <div className="card-header">
            <h3 className="card-title">Recent Activity</h3>
            <button className="text-btn">View All</button>
          </div>
          <div className="activity-list">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon-small icon-${activity.type}`}>
                  {activity.type === 'booking' && <Calendar className="w-4 h-4" />}
                  {activity.type === 'bus' && <Bus className="w-4 h-4" />}
                  {activity.type === 'payment' && <DollarSign className="w-4 h-4" />}
                  {activity.type === 'route' && <MapPin className="w-4 h-4" />}
                </div>
                <div className="activity-details">
                  <div className="activity-text">
                    <span className="activity-user">{activity.user}</span> {activity.info}
                  </div>
                  <div className="activity-time">{activity.time}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions">
          <h3 className="section-title">Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-card" onClick={() => setActiveMenu("Buses")}>
              <div className="action-icon bg-green-500/20 text-green-500"><Bus className="w-6 h-6" /></div>
              <span>Manage Fleet</span>
            </button>
            <button className="action-card" onClick={() => setActiveMenu("Routes")}>
              <div className="action-icon bg-yellow-500/20 text-yellow-500"><MapPin className="w-6 h-6" /></div>
              <span>Edit Routes</span>
            </button>
            <button className="action-card" onClick={() => setActiveMenu("Schedules")}>
              <div className="action-icon bg-blue-500/20 text-blue-500"><Clock className="w-6 h-6" /></div>
              <span>Schedules</span>
            </button>
            <button className="action-card" onClick={() => setActiveMenu("Reports")}>
              <div className="action-icon bg-red-500/20 text-red-500"><FileText className="w-6 h-6" /></div>
              <span>Reports</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeMenu) {
      case "Dashboard":
        return renderDashboard();
      case "Buses":
        return <BusesPage />;
      case "Routes":
        return <RoutesPage />;
      case "Bookings":
        return <BookingsPage />;
      case "Passengers":
        return <PassengersPage />;
      case "Schedules":
        return <SchedulesPage />;
      case "Payments":
        return <PaymentsPage />;
      case "Reports":
        return <ReportsPage />;
      case "QR Codes":
        return <QRCodesPage />;
      case "Attendance":
        return <AttendancePage />;
      case "Booking Control":
        return <BookingControlPage />;
      case "Settings":
        return <SettingsPage />;
      default:
        return null;
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${!isSidebarOpen ? 'sidebar-closed' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-icon">
            <Bus className="w-6 h-6" />
          </div>
          <div className="logo-text">
            <div className="logo-title">BTMP</div>
            <div className="logo-subtitle">Admin Panel</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activeMenu === item.name ? "nav-item-active" : ""}`}
              onClick={() => setActiveMenu(item.name)}
            >
              <span className="nav-icon" style={{ color: activeMenu === item.name ? '#fff' : item.color }}>
                {item.icon}
              </span>
              <span className="nav-text">{item.name}</span>
              {activeMenu === item.name && <div className="active-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-divider" />
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-header">
          <div className="header-left">
            <button className="menu-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <Menu className="w-6 h-6" />
            </button>
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search buses, routes, passengers..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="header-actions-right">
            <button className="notification-btn">
              <Bell className="w-5 h-5" />
              <span className="notification-badge">{recentActivities.length || 0}</span>
            </button>
            <div className="user-menu">
              <div className="user-avatar">
                <Users className="w-5 h-5" />
              </div>
              <div className="user-info">
                <div className="user-name">{adminName}</div>
                <div className="user-role">{adminRole}</div>
              </div>
            </div>
          </div>
        </header>

        <section className="admin-content">
          {renderContent()}
        </section>
      </main>
    </div>
  );
}
