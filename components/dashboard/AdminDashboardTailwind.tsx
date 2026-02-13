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

interface AdminDashboardProps {
  initialActiveMenu?: MenuName;
  initialSearchQuery?: string;
}

export default function AdminDashboardTailwind({ 
  initialActiveMenu = "Dashboard",
  initialSearchQuery = ""
}: AdminDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<MenuName>(initialActiveMenu);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);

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
      color: "#10b981",
    },
    {
      title: "TOTAL BOOKINGS",
      value: "1,247",
      subtitle: "892 this month • 355 last month",
      icon: FileText,
      color: "#f59e0b",
    },
    {
      title: "REVENUE",
      value: "₹2.4L",
      subtitle: "₹1.8L this month • ₹60K last month",
      icon: IndianRupee,
      color: "#ef4444",
    },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: stat.color }}
                  />
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {stat.title.split(" ")[0]}
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400">
                {stat.subtitle}
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: "New booking created", time: "2 minutes ago", status: "success" },
            { action: "Bus route updated", time: "15 minutes ago", status: "info" },
            { action: "Payment received", time: "1 hour ago", status: "success" },
            { action: "Schedule modified", time: "2 hours ago", status: "warning" },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    activity.status === "success"
                      ? "bg-green-500"
                      : activity.status === "warning"
                      ? "bg-yellow-500"
                      : "bg-blue-500"
                  }`}
                />
                <span className="text-sm text-slate-300">{activity.action}</span>
              </div>
              <span className="text-xs text-slate-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Bus, label: "Add Bus", color: "from-blue-600 to-blue-700" },
            { icon: MapPin, label: "Add Route", color: "from-green-600 to-green-700" },
            { icon: Calendar, label: "Add Schedule", color: "from-purple-600 to-purple-700" },
            { icon: FileText, label: "View Reports", color: "from-orange-600 to-orange-700" },
          ].map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className={`flex flex-col items-center gap-3 p-4 bg-linear-to-br ${action.color} rounded-xl hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300 hover:scale-105`}
              >
                <Icon className="w-6 h-6 text-white" />
                <span className="text-xs text-white font-medium">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderPlaceholder = (title: string, description: string) => (
    <div className="flex flex-col items-center justify-center h-96 text-center">
      <div className="w-24 h-24 bg-slate-800/50 border border-slate-700 rounded-2xl flex items-center justify-center mb-6">
        <Settings className="w-12 h-12 text-slate-400" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 max-w-md">{description}</p>
      <button className="mt-6 px-6 py-3 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
        Coming Soon
      </button>
    </div>
  );

  const renderContent = () => {
    switch (activeMenu) {
      case "Dashboard":
        return renderDashboard();
      case "Buses":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Bus Management</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((bus) => (
                <div key={bus} className="bg-slate-700/30 rounded-xl p-4 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Bus className="w-5 h-5 text-purple-400" />
                      <span className="font-medium text-white">BUS-{bus.toString().padStart(3, '0')}</span>
                    </div>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Active</span>
                  </div>
                  <div className="text-sm text-slate-400 space-y-1">
                    <div>Capacity: 40 seats</div>
                    <div>Route: Gandhinagar</div>
                    <div>Driver: John Doe</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Routes":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Route Management</h3>
            <div className="space-y-4">
              {[
                { name: "Gandhinagar - Ahmedabad", distance: "25 km", stops: 8, buses: 3 },
                { name: "Mehsana - Gandhinagar", distance: "35 km", stops: 12, buses: 4 },
                { name: "Ahmedabad - Mehsana", distance: "45 km", stops: 15, buses: 5 },
              ].map((route, index) => (
                <div key={index} className="bg-slate-700/30 rounded-xl p-4 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white">{route.name}</h4>
                      <div className="text-sm text-slate-400 mt-1">
                        {route.distance} • {route.stops} stops • {route.buses} buses
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors">
                      Manage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Schedules":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Schedule Management</h3>
            <div className="space-y-4">
              {[
                { route: "Gandhinagar - Ahmedabad", departure: "08:00 AM", arrival: "09:00 AM", bus: "BUS-001" },
                { route: "Mehsana - Gandhinagar", departure: "09:15 AM", arrival: "10:30 AM", bus: "BUS-002" },
                { route: "Ahmedabad - Mehsana", departure: "02:30 PM", arrival: "04:00 PM", bus: "BUS-003" },
              ].map((schedule, index) => (
                <div key={index} className="bg-slate-700/30 rounded-xl p-4 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white">{schedule.route}</h4>
                      <div className="text-sm text-slate-400 mt-1">
                        {schedule.departure} → {schedule.arrival} • {schedule.bus}
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors">
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Bookings":
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Bookings", value: "1,247", color: "#6366f1" },
                { label: "Confirmed", value: "892", color: "#10b981" },
                { label: "Pending", value: "245", color: "#f59e0b" },
                { label: "Revenue", value: "₹2.4L", color: "#a855f7" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <FileText className="w-6 h-6" style={{ color: stat.color }} />
                    </div>
                    <div className="text-xs text-slate-400 font-medium">
                      {stat.label.split(" ")[0]}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Bookings Table */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
              <div className="p-6 border-b border-slate-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">Recent Bookings</h3>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                    View All
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Booking ID
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Passenger
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Route
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Date & Time
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {[
                      {
                        id: "BK-20250129-001",
                        passenger: "Rajesh Kumar",
                        route: "Gandhinagar",
                        date: "2025-01-29",
                        time: "08:00 AM",
                        status: "confirmed",
                      },
                      {
                        id: "BK-20250129-002",
                        passenger: "Priya Sharma",
                        route: "Ahmedabad",
                        date: "2025-01-29",
                        time: "09:15 AM",
                        status: "pending",
                      },
                      {
                        id: "BK-20250129-003",
                        passenger: "Amit Patel",
                        route: "Mehsana",
                        date: "2025-01-29",
                        time: "02:30 PM",
                        status: "completed",
                      },
                    ].map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-700/30 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-white">{booking.id}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-white">{booking.passenger}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-white">{booking.route}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-white">{booking.date}</div>
                          <div className="text-xs text-slate-400">{booking.time}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${
                              booking.status === "confirmed"
                                ? "bg-green-500/20 text-green-400 border-green-500/30"
                                : booking.status === "pending"
                                ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                                : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      case "Passengers":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Passenger Management</h3>
            <div className="space-y-4">
              {[
                { name: "Rajesh Kumar", email: "rajesh@gnu.ac.in", phone: "+91 98765 43210", status: "Active" },
                { name: "Priya Sharma", email: "priya@gnu.ac.in", phone: "+91 98765 43211", status: "Active" },
                { name: "Amit Patel", email: "amit@gnu.ac.in", phone: "+91 98765 43212", status: "Inactive" },
              ].map((passenger, index) => (
                <div key={index} className="bg-slate-700/30 rounded-xl p-4 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-slate-300" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{passenger.name}</h4>
                        <div className="text-sm text-slate-400">{passenger.email}</div>
                        <div className="text-sm text-slate-400">{passenger.phone}</div>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        passenger.status === "Active"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {passenger.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Payments":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Payment Management</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { type: "Daily Revenue", amount: "₹45,000", change: "+12%", trend: "up" },
                { type: "Weekly Revenue", amount: "₹2.8L", change: "+8%", trend: "up" },
                { type: "Monthly Revenue", amount: "₹12.4L", change: "+15%", trend: "up" },
              ].map((payment, index) => (
                <div key={index} className="bg-slate-700/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-400">{payment.type}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        payment.trend === "up" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {payment.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white">{payment.amount}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Reports":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Reports & Analytics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="font-medium text-white mb-3">Booking Trends</h4>
                <div className="space-y-2">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day, index) => (
                    <div key={day} className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">{day}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-slate-600 rounded-full h-2">
                          <div
                            className="bg-purple-500 h-2 rounded-full"
                            style={{ width: `${Math.random() * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-400">{Math.floor(Math.random() * 100 + 50)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="font-medium text-white mb-3">Route Performance</h4>
                <div className="space-y-2">
                  {["Gandhinagar", "Ahmedabad", "Mehsana"].map((route, index) => (
                    <div key={route} className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">{route}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-slate-600 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${Math.random() * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-400">{Math.floor(Math.random() * 100 + 50)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case "Settings":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Settings</h3>
            <div className="space-y-6">
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="font-medium text-white mb-3">General Settings</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-white">Email Notifications</div>
                      <div className="text-xs text-slate-400">Receive email updates</div>
                    </div>
                    <button className="w-12 h-6 bg-purple-600 rounded-full relative transition-colors">
                      <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 transition-transform" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-white">SMS Notifications</div>
                      <div className="text-xs text-slate-400">Receive SMS updates</div>
                    </div>
                    <button className="w-12 h-6 bg-slate-600 rounded-full relative transition-colors">
                      <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="font-medium text-white mb-3">System Settings</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-white">Default Booking Limit</label>
                    <input
                      type="number"
                      defaultValue="5"
                      className="mt-1 w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white">Cancellation Time (hours)</label>
                    <input
                      type="number"
                      defaultValue="2"
                      className="mt-1 w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-900">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-800 border-r border-slate-700 fixed h-full overflow-y-auto z-40">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <Bus className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">BusTrack Pro</div>
              <div className="text-xs text-slate-400">Admin Panel</div>
            </div>
          </div>
        </div>

        <nav className="p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20"
                    : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72">
        {/* Header */}
        <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-30">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">{activeMenu}</h1>
                <p className="text-sm text-slate-400">Manage your {activeMenu.toLowerCase()}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-linear-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-white">Admin User</div>
                    <div className="text-xs text-slate-400">admin@gnu.ac.in</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
