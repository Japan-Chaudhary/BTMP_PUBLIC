"use client";

import { useState, useRef } from "react";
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
  Edit2,
  Plus,
  Menu,
  X,
} from "lucide-react";
import Modal from "@/components/ui/Modal";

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

interface EditableItem {
  [key: string]: string | number;
}

export default function AdminDashboardTailwind({
  initialActiveMenu = "Dashboard",
  initialSearchQuery = ""
}: AdminDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<MenuName>(initialActiveMenu);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dynamic Data State
  const [buses, setBuses] = useState([
    { id: "BUS-001", capacity: 40, route: "Gandhinagar", driver: "John Doe", status: "Active" },
    { id: "BUS-002", capacity: 35, route: "Ahmedabad", driver: "Jane Smith", status: "Active" },
    { id: "BUS-003", capacity: 45, route: "Mehsana", driver: "Mike Ross", status: "Inactive" },
    { id: "BUS-004", capacity: 40, route: "Gandhinagar", driver: "Sara Connor", status: "Active" },
  ]);

  const [routes, setRoutes] = useState([
    { name: "Gandhinagar - Ahmedabad", distance: "25 km", stops: 8, buses: 3, frequency: 30 },
    { name: "Mehsana - Gandhinagar", distance: "35 km", stops: 12, buses: 4, frequency: 45 },
    { name: "Ahmedabad - Mehsana", distance: "45 km", stops: 15, buses: 5, frequency: 60 },
  ]);

  const [schedules, setSchedules] = useState([
    { route: "Gandhinagar - Ahmedabad", departure: "08:00 AM", arrival: "09:00 AM", bus: "BUS-001" },
    { route: "Mehsana - Gandhinagar", departure: "09:15 AM", arrival: "10:30 AM", bus: "BUS-002" },
    { route: "Ahmedabad - Mehsana", departure: "02:30 PM", arrival: "04:00 PM", bus: "BUS-003" },
  ]);

  const [passengers, setPassengers] = useState([
    { name: "Rajesh Kumar", email: "rajesh@gnu.ac.in", phone: "+91 98765 43210", status: "Active" },
    { name: "Priya Sharma", email: "priya@gnu.ac.in", phone: "+91 98765 43211", status: "Active" },
    { name: "Amit Patel", email: "amit@gnu.ac.in", phone: "+91 98765 43212", status: "Inactive" },
  ]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [editingItem, setEditingItem] = useState<EditableItem | null>(null);
  const [modalRenderKey, setModalRenderKey] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const openEditModal = (item: EditableItem, title: string) => {
    setEditingItem(item);
    setModalTitle(title);
    setModalRenderKey(prev => prev + 1); // Force new render
    setIsModalOpen(true);
  };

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

  const handleMobileNavClick = (menuName: MenuName) => {
    setActiveMenu(menuName);
    setMobileMenuOpen(false);
  };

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 lg:p-6 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <div
                  className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon className="w-5 h-5 lg:w-6 lg:h-6" style={{ color: stat.color }} />
                </div>
                <span className="text-xs lg:text-sm text-slate-400">+12%</span>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm lg:text-base text-slate-400">{stat.title}</div>
                <div className="text-xs lg:text-sm text-slate-500">{stat.subtitle}</div>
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
                  className={`w-2 h-2 rounded-full ${activity.status === "success"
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

  const renderContent = () => {
    switch (activeMenu) {
      case "Dashboard":
        return renderDashboard();
      case "Buses":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 lg:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 lg:mb-6 gap-4">
              <h3 className="text-xl font-bold text-white">Bus Management</h3>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors w-full sm:w-auto">
                <Plus className="w-4 h-4" />
                Add Bus
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {buses.map((bus) => (
                <div key={bus.id} className="bg-slate-700/30 rounded-xl p-4 hover:bg-slate-700/50 transition-colors relative group">
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEditModal(bus as EditableItem, `Edit Bus: ${bus.id}`)}
                      className="p-1.5 bg-slate-600 rounded-lg text-white hover:bg-purple-600 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <Bus className="w-5 h-5 text-purple-400" />
                      <span className="font-medium text-white">{bus.id}</span>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${bus.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                      }`}>
                      {bus.status}
                    </span>
                  </div>
                  <div className="text-sm text-slate-400 space-y-1">
                    <div>Capacity: {bus.capacity} seats</div>
                    <div>Route: {bus.route}</div>
                    <div>Driver: {bus.driver}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Routes":
        return (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Route Management</h3>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Route
              </button>
            </div>
            <div className="space-y-4">
              {routes.map((route, index) => (
                <div key={index} className="bg-slate-700/30 rounded-xl p-4 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white">{route.name}</h4>
                      <div className="text-sm text-slate-400 mt-1">
                        {route.distance} • {route.stops} stops • {route.buses} buses • {route.frequency} min frequency
                      </div>
                    </div>
                    <button
                      onClick={() => openEditModal(route as EditableItem, `Manage Route: ${route.name}`)}
                      className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                    >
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
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Schedule Management</h3>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Schedule
              </button>
            </div>
            <div className="space-y-4">
              {schedules.map((schedule, index) => (
                <div key={index} className="bg-slate-700/30 rounded-xl p-4 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white">{schedule.route}</h4>
                      <div className="text-sm text-slate-400 mt-1">
                        {schedule.departure} → {schedule.arrival} • {schedule.bus}
                      </div>
                    </div>
                    <button
                      onClick={() => openEditModal(schedule as EditableItem, "Edit Schedule")}
                      className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                    >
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
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${booking.status === "confirmed"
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
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Passenger Management</h3>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Passenger
              </button>
            </div>
            <div className="space-y-4">
              {passengers.map((passenger, index) => (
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
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${passenger.status === "Active"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                          }`}
                      >
                        {passenger.status}
                      </span>
                      <button
                        onClick={() => openEditModal(passenger as EditableItem, `Edit Passenger: ${passenger.name}`)}
                        className="p-1.5 bg-slate-600 rounded-lg text-white hover:bg-purple-600 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>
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
                      className={`text-xs px-2 py-1 rounded-full ${payment.trend === "up" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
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
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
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
                  {["Gandhinagar", "Ahmedabad", "Mehsana"].map((route) => (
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

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get form data from the form element
    if (!formRef.current || !editingItem) return;
    
    const formData = new FormData(formRef.current);
    const updatedData: EditableItem = {};
    
    // Convert FormData to object
    for (const [key, value] of formData.entries()) {
      updatedData[key] = value as string;
    }
    
    // Simple update logic based on active table/menu
    if (activeMenu === "Buses") {
      setBuses(buses.map(b => b.id === editingItem.id ? { ...b, ...updatedData } : b));
    } else if (activeMenu === "Routes") {
      setRoutes(routes.map(r => r.name === editingItem.name ? { ...r, ...updatedData } : r));
    } else if (activeMenu === "Schedules") {
      setSchedules(schedules.map(s => s.route === editingItem.route ? { ...s, ...updatedData } : s));
    } else if (activeMenu === "Passengers") {
      setPassengers(passengers.map(p => p.email === editingItem.email ? { ...p, ...updatedData } : p));
    }

    // Reset and close modal
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const renderEditModal = () => {
    if (!editingItem) return null;

    const handleClose = () => {
      setIsModalOpen(false);
      setEditingItem(null);
    };

    return (
      <Modal 
        key={`edit-modal-${editingItem.id || editingItem.name || editingItem.route || editingItem.email || 'unknown'}-${modalRenderKey}`}
        isOpen={isModalOpen} 
        onClose={handleClose} 
        title={modalTitle}
      >
        <form ref={formRef} onSubmit={handleSave} className="space-y-4" suppressHydrationWarning={true}>
          {Object.keys(editingItem).map((key) => {
            // Skip certain fields for different entity types
            if (key === "id" && activeMenu === "Buses") return null;
            if (key === "frequency" && activeMenu === "Routes") return null; // Remove frequency for routes
            
            return (
              <div key={`input-${key}-${editingItem.id || editingItem.name || 'item'}`} suppressHydrationWarning={true}>
                <label className="block text-sm font-medium text-slate-300 mb-1 capitalize">
                  {key}
                </label>
                <input
                  name={key}
                  defaultValue={editingItem[key]}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                  suppressHydrationWarning={true}
                />
              </div>
            );
          })}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/20 transition-all"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-900">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-35 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`w-72 bg-slate-800 border-r border-slate-700 fixed h-full overflow-y-auto z-40 transform transition-transform duration-300 ease-in-out lg:transform-none ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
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
                onClick={() => handleMobileNavClick(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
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
      <main className="flex-1 lg:ml-72">
        {/* Header */}
        <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-30">
          <div className="px-4 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Mobile Menu Toggle */}
                <button 
                  className="lg:hidden p-2 bg-slate-700 border border-slate-600 rounded-xl text-slate-300 hover:bg-slate-600 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
                
                <div>
                  <h1 className="text-xl lg:text-2xl font-bold text-white">{activeMenu}</h1>
                  <p className="text-sm text-slate-400">Manage your {activeMenu.toLowerCase()}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-48 lg:w-64"
                  />
                </div>
                <div className="relative">
                  <button className="p-2 bg-slate-700 border border-slate-600 rounded-xl text-slate-300 hover:bg-slate-600 hover:text-white transition-colors">
                    <User className="w-5 h-5" />
                  </button>
                </div>
                <button className="p-2 bg-slate-700 border border-slate-600 rounded-xl text-slate-300 hover:bg-slate-600 hover:text-white transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8">
          {renderContent()}
        </div>
      </main>
      {renderEditModal()}
    </div>
  );
}
