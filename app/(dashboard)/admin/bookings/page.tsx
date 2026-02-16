"use client";

import { useState } from "react";
import {
  FileText,
  Search,
  Filter,
  Eye,
  X,
  CheckCircle2,
  Clock,
  XCircle,
  User,
  MapPin,
  Calendar,
  Phone,
  Plus,
  Edit,
  Trash2,
} from "lucide-react";

interface BookingData {
  id: string;
  bookingNumber: string;
  passengerName: string;
  passengerPhone: string;
  route: string;
  busNumber: string;
  date: string;
  time: string;
  seats: number;
  amount: number;
  paymentStatus: "paid" | "pending" | "refunded";
  bookingStatus: "confirmed" | "pending" | "cancelled" | "completed";
  createdAt: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<BookingData[]>([
    {
      id: "1",
      bookingNumber: "BK-20250129-001",
      passengerName: "Rajesh Kumar",
      passengerPhone: "+91 98765 43210",
      route: "Deesa",
      busNumber: "BUS-001",
      date: "2025-01-30",
      time: "08:00 AM",
      seats: 2,
      amount: 110,
      paymentStatus: "paid",
      bookingStatus: "confirmed",
      createdAt: "2025-01-29 10:30 AM",
    },
    {
      id: "2",
      bookingNumber: "BK-20250129-002",
      passengerName: "Priya Sharma",
      passengerPhone: "+91 98765 43211",
      route: "Palapur",
      busNumber: "BUS-002",
      date: "2025-01-30",
      time: "09:15 AM",
      seats: 1,
      amount: 150,
      paymentStatus: "pending",
      bookingStatus: "pending",
      createdAt: "2025-01-29 11:15 AM",
    },
    {
      id: "3",
      bookingNumber: "BK-20250129-003",
      passengerName: "Amit Patel",
      passengerPhone: "+91 98765 43212",
      route: "Mehsana",
      busNumber: "BUS-003",
      date: "2025-01-29",
      time: "02:30 PM",
      seats: 1,
      amount: 50,
      paymentStatus: "paid",
      bookingStatus: "completed",
      createdAt: "2025-01-28 03:45 PM",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [formData, setFormData] = useState<Partial<BookingData>>({});

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.bookingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.passengerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.passengerPhone.includes(searchQuery) ||
      booking.route.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterStatus === "all" || booking.bookingStatus === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const stats = [
    { label: "Total Bookings", value: bookings.length, color: "#6366f1" },
    {
      label: "Confirmed",
      value: bookings.filter((b) => b.bookingStatus === "confirmed").length,
      color: "#10b981",
    },
    {
      label: "Pending",
      value: bookings.filter((b) => b.bookingStatus === "pending").length,
      color: "#f59e0b",
    },
    {
      label: "Revenue",
      value: `₹${bookings.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.amount, 0)}`,
      color: "#a855f7",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "cancelled":
        return <XCircle className="w-4 h-4" />;
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getPaymentBadgeClass = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "refunded":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "completed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const handleAddBooking = () => {
    if (!formData.passengerName || !formData.route) return;

    const newBooking: BookingData = {
      id: String(bookings.length + 1),
      bookingNumber: `BK-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${String(bookings.length + 1).padStart(3, '0')}`,
      passengerName: formData.passengerName || "",
      passengerPhone: formData.passengerPhone || "",
      route: formData.route || "",
      busNumber: formData.busNumber || "BUS-001",
      date: formData.date || new Date().toISOString().slice(0, 10),
      time: formData.time || "09:00 AM",
      seats: formData.seats || 1,
      amount: formData.amount || 50,
      paymentStatus: (formData.paymentStatus as any) || "pending",
      bookingStatus: (formData.bookingStatus as any) || "pending",
      createdAt: new Date().toLocaleString(),
    };

    setBookings([...bookings, newBooking]);
    setShowAddModal(false);
    setFormData({});
  };

  const handleEditBooking = () => {
    if (!selectedBooking) return;

    setBookings(
      bookings.map((booking) =>
        booking.id === selectedBooking.id ? { ...booking, ...formData } : booking,
      ),
    );
    setShowEditModal(false);
    setSelectedBooking(null);
    setFormData({});
  };

  const handleDeleteBooking = (id: string) => {
    if (confirm("Are you sure you want to delete this booking?")) {
      setBookings(bookings.filter((booking) => booking.id !== id));
    }
  };

  const openEditModal = (booking: BookingData) => {
    setSelectedBooking(booking);
    setFormData(booking);
    setShowEditModal(true);
  };

  const handleViewDetails = (booking: BookingData) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Page Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Booking Management</h1>
            <p className="text-slate-400">Track and manage all passenger bookings</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Booking
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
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

      {/* Filters and Search */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by booking number, passenger name, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">All Bookings</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto max-w-full">
          <table className="w-full min-w-200">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Booking No.
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Passenger
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Route
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Date of Travel
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Seats
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Payment
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-xs font-medium text-purple-400">
                          {booking.bookingNumber.slice(-2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm">{booking.bookingNumber}</p>
                        <p className="text-xs text-slate-400">{booking.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div>
                      <p className="font-medium text-white text-sm">{booking.passengerName}</p>
                      <p className="text-xs text-slate-400">{booking.passengerPhone}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-white text-sm">
                    {booking.route}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div>
                      <p className="text-white text-sm">{booking.date}</p>
                      <p className="text-xs text-slate-400">{booking.time}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-white text-sm">
                    {booking.seats}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-medium text-white text-sm">₹{booking.amount}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getPaymentBadgeClass(booking.paymentStatus)}`}>
                      {booking.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(booking.bookingStatus)}`}>
                      {getStatusIcon(booking.bookingStatus)}
                      {booking.bookingStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(booking)}
                        className="p-1.5 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openEditModal(booking)}
                        className="p-1.5 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBooking(booking.id)}
                        className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Booking Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Add New Booking</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Passenger Name *</label>
                  <input
                    type="text"
                    value={formData.passengerName || ""}
                    onChange={(e) => setFormData({ ...formData, passengerName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter passenger name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.passengerPhone || ""}
                    onChange={(e) => setFormData({ ...formData, passengerPhone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Route *</label>
                  <input
                    type="text"
                    value={formData.route || ""}
                    onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter route"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Bus Number</label>
                  <input
                    type="text"
                    value={formData.busNumber || ""}
                    onChange={(e) => setFormData({ ...formData, busNumber: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="BUS-001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Date of Travel</label>
                  <input
                    type="date"
                    value={formData.date || ""}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Time</label>
                  <input
                    type="text"
                    value={formData.time || ""}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="09:00 AM"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Number of Seats</label>
                  <input
                    type="number"
                    value={formData.seats || ""}
                    onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    min="1"
                    placeholder="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Amount (₹)</label>
                  <input
                    type="number"
                    value={formData.amount || ""}
                    onChange={(e) => setFormData({ ...formData, amount: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    min="0"
                    placeholder="50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Payment Status</label>
                  <select
                    value={formData.paymentStatus || "pending"}
                    onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Booking Status</label>
                  <select
                    value={formData.bookingStatus || "pending"}
                    onChange={(e) => setFormData({ ...formData, bookingStatus: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddBooking}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Booking Modal */}
      {showEditModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Edit Booking - {selectedBooking.bookingNumber}</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Passenger Name</label>
                  <input
                    type="text"
                    value={formData.passengerName || ""}
                    onChange={(e) => setFormData({ ...formData, passengerName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.passengerPhone || ""}
                    onChange={(e) => setFormData({ ...formData, passengerPhone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Route</label>
                  <input
                    type="text"
                    value={formData.route || ""}
                    onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Bus Number</label>
                  <input
                    type="text"
                    value={formData.busNumber || ""}
                    onChange={(e) => setFormData({ ...formData, busNumber: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Date of Travel</label>
                  <input
                    type="date"
                    value={formData.date || ""}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Time</label>
                  <input
                    type="text"
                    value={formData.time || ""}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Number of Seats</label>
                  <input
                    type="number"
                    value={formData.seats || ""}
                    onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Amount (₹)</label>
                  <input
                    type="number"
                    value={formData.amount || ""}
                    onChange={(e) => setFormData({ ...formData, amount: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Payment Status</label>
                  <select
                    value={formData.paymentStatus || "pending"}
                    onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Booking Status</label>
                  <select
                    value={formData.bookingStatus || "pending"}
                    onChange={(e) => setFormData({ ...formData, bookingStatus: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditBooking}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Booking Details</h2>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-white mb-3">{selectedBooking.bookingNumber}</h3>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-medium border rounded-full ${getStatusBadgeClass(
                    selectedBooking.bookingStatus
                  )}`}
                >
                  {getStatusIcon(selectedBooking.bookingStatus)}
                  {selectedBooking.bookingStatus}
                </span>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Passenger Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-purple-400" />
                    <div>
                      <div className="text-sm font-medium text-white">{selectedBooking.passengerName}</div>
                      <div className="text-xs text-slate-400">{selectedBooking.passengerPhone}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Trip Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Route</div>
                    <div className="text-sm font-medium text-white flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      {selectedBooking.route}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Bus</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.busNumber}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Date</div>
                    <div className="text-sm font-medium text-white flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {selectedBooking.date}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Time</div>
                    <div className="text-sm font-medium text-white flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      {selectedBooking.time}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Seats</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.seats}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Amount</div>
                    <div className="text-sm font-medium text-white">₹{selectedBooking.amount}</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Payment Information</h4>
                <div className="flex gap-4">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Payment Status</div>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium border rounded-full ${getPaymentBadgeClass(
                        selectedBooking.paymentStatus
                      )}`}
                    >
                      {selectedBooking.paymentStatus}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Booking Status</div>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(
                        selectedBooking.bookingStatus
                      )}`}
                    >
                      {getStatusIcon(selectedBooking.bookingStatus)}
                      {selectedBooking.bookingStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-sm text-slate-400">
                Booked on: {selectedBooking.createdAt}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
