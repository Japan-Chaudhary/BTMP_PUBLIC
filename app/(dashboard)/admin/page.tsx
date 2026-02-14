"use client";

import { useState, useEffect } from "react";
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
  ArrowUpRight,
  TrendingUp,
  Clock,
  Shield,
  Menu,
  X,
  CreditCard,
  FileText
} from "lucide-react";
import "./admin.css";

// Import sub-pages as components
import BusesPage from "./buses/page";
import RoutesPage from "./routes/page";
import BookingsPage from "./bookings/page";
import PassengersPage from "./passengers/page";
import SettingsPage from "./settings/page";

// Placeholder for missing pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="placeholder-page" style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>{title}</h2>
    <p>This section is under development.</p>
  </div>
);

export default function AdminDashboardPage() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { name: "Dashboard", icon: <PieChart className="w-5 h-5" />, color: "#6366f1" },
    { name: "Buses", icon: <Bus className="w-5 h-5" />, color: "#10b981" },
    { name: "Routes", icon: <MapPin className="w-5 h-5" />, color: "#f59e0b" },
    { name: "Bookings", icon: <Calendar className="w-5 h-5" />, color: "#ec4899" },
    { name: "Passengers", icon: <Users className="w-5 h-5" />, color: "#a855f7" },
    { name: "Schedules", icon: <Clock className="w-5 h-5" />, color: "#06b6d4" },
    { name: "Payments", icon: <CreditCard className="w-5 h-5" />, color: "#8b5cf6" },
    { name: "Reports", icon: <FileText className="w-5 h-5" />, color: "#f43f5e" },
    { name: "Settings", icon: <Settings className="w-5 h-5" />, color: "#64748b" },
  ];

  const stats = [
    { label: "Total Revenue", value: "₹45,231", trend: "+12.5%", icon: <DollarSign />, color: "blue" },
    { label: "Total Bookings", value: "1,205", trend: "+8.2%", icon: <Calendar />, color: "pink" },
    { label: "Active Buses", value: "48/52", trend: "Normal", icon: <Bus />, color: "green" },
    { label: "Total Passengers", value: "12,450", trend: "+15.3%", icon: <Users />, color: "purple" },
  ];

  const recentActivities = [
    { id: 1, type: 'booking', user: 'Rahul Sharma', info: 'Booked Deesa to Palanpur', time: '2 mins ago' },
    { id: 2, type: 'bus', user: 'BUS-004', info: 'Maintenance Completed', time: '15 mins ago' },
    { id: 3, type: 'payment', user: 'Priya Patel', info: 'Payment Verified (₹450)', time: '45 mins ago' },
    { id: 4, type: 'route', user: 'System', info: 'New Route Added: Mehsana Express', time: '2 hours ago' },
  ];

  const renderDashboard = () => (
    <div className="dashboard-view">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Welcome back, Administrator. Here's what's happening today.</p>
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
      case "Settings":
        return <SettingsPage />;
      default:
        return <PlaceholderPage title={activeMenu} />;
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
          <button className="logout-btn">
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
              <span className="notification-badge">3</span>
            </button>
            <div className="user-menu">
              <div className="user-avatar">
                <Users className="w-5 h-5" />
              </div>
              <div className="user-info">
                <div className="user-name">Admin User</div>
                <div className="user-role">System Administrator</div>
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
