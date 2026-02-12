"use client";

import { useState } from "react";
import {
  Bus,
  Calendar,
  MapPin,
  IndianRupee,
  Activity,
  FileText,
  CreditCard,
  UserCheck,
  Settings,
  BookOpen,
  Search,
  User,
  LogOut,
} from "lucide-react";
import "./admin.css";
import BusesPage from "./buses/[id]/page";
import RoutesPage from "./routes/[id]/page";
import BookingsPage from "./bookings/page";
import SettingsPage from "./settings/page";
import PassengersPage from "./passengers/page";


type MenuName =
  | "Dashboard"
  | "Buses"
  | "Routes"
  | "Schedules"
  | "Bookings"
  | "Passengers"
  | "Payments"
  | "Reports"
  | "Settings";

interface MenuItem {
  name: MenuName;
  icon: React.ElementType;
}

interface Stat {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
}

export default function AdminPanel() {
  const [activeMenu, setActiveMenu] = useState<MenuName>("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  const menuItems: MenuItem[] = [
    { name: "Dashboard", icon: Activity },
    { name: "Buses", icon: Bus },
    { name: "Routes", icon: MapPin },
    { name: "Schedules", icon: Calendar },
    { name: "Bookings", icon: FileText },
    { name: "Passengers", icon: UserCheck },
    { name: "Payments", icon: CreditCard },
    { name: "Reports", icon: BookOpen },
    { name: "Settings", icon: Settings },
  ];

  const stats: Stat[] = [
    {
      title: "TOTAL BUSES",
      value: "45",
      subtitle: "40 active • 5 inactive",
      icon: Bus,
      color: "#6366f1",
    },
    {
      title: "TOTAL ROUTES",
      value: "28",
      subtitle: "22 active • 6 inactive",
      icon: MapPin,
      color: "#a855f7",
    },
    {
      title: "TODAY'S TRIPS",
      value: "156",
      subtitle: "132 completed • 24 ongoing",
      icon: Calendar,
      color: "#10b981",
    },
    {
      title: "TODAY'S BOOKINGS",
      value: "342",
      subtitle: "298 confirmed • 44 pending",
      icon: FileText,
      color: "#f59e0b",
    },
    {
      title: "REVENUE TODAY",
      value: "₹ 160",
      subtitle: "₹ 1,50,000 this month",
      icon: IndianRupee,
      color: "#14b8a6",
    },
  ];

  const renderDashboard = () => (
    <div className="admin-content">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">
            Real-time insights into your bus transportation system
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-outline">
            <FileText className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="stat-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-header">
                <div className="stat-info">
                  <h3 className="stat-title">{stat.title}</h3>
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-subtitle">{stat.subtitle}</p>
                </div>
                <div
                  className="stat-icon"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon size={28} style={{ color: stat.color }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-card">
            <Bus className="w-6 h-6" />
            <span>Add New Bus</span>
          </button>
          <button className="action-card">
            <MapPin className="w-6 h-6" />
            <span>Create Route</span>
          </button>
          <button className="action-card">
            <Calendar className="w-6 h-6" />
            <span>Schedule Trip</span>
          </button>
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
      case "Settings":
        return <SettingsPage />;
      case "Passengers":
          return <PassengersPage/>;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">
            <Bus className="w-6 h-6" />
          </div>
          <div>
            <div className="logo-title">BusTrack Pro</div>
            <div className="logo-subtitle">Admin Panel</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`nav-item ${isActive ? "nav-item-active" : ""}`}
              >
                <Icon className="w-5 h-5" />
                <span className="nav-text">{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-divider"></div>
        <button className="logout-btn">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search buses, routes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="header-actions-right">
            <div className="user-menu">
              <div className="user-avatar">
                <User className="w-5 h-5" />
              </div>
              <div className="user-info">
                <div className="user-name">Admin User</div>
                <div className="user-role">System Administrator</div>
              </div>
            </div>
          </div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
}
