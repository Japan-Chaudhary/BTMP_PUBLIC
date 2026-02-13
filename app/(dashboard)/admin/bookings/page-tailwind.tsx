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
  IndianRupee,
  Bus,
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
  bookingStatus: "pending" | "confirmed" | "cancelled" | "completed";
  createdAt: string;
}

const mockBookings: BookingData[] = [
  {
    id: "1",
    bookingNumber: "BK-20250129-001",
    passengerName: "Rajesh Kumar",
    passengerPhone: "+91 98765 43210",
    route: "Gandhinagar",
    busNumber: "BUS-001",
    date: "2025-01-29",
    time: "08:00 AM",
    seats: 2,
    amount: 300,
    paymentStatus: "paid",
    bookingStatus: "confirmed",
    createdAt: "2025-01-28 10:30 AM",
  },
  {
    id: "2",
    bookingNumber: "BK-20250129-002",
    passengerName: "Priya Sharma",
    passengerPhone: "+91 98765 43211",
    route: "Ahmedabad",
    busNumber: "BUS-002",
    date: "2025-01-29",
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
];

export default function BookingsPage() {
  const [bookings] = useState<BookingData[]>(mockBookings);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.bookingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.passengerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.busNumber.toLowerCase().includes(searchQuery.toLowerCase());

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

  const handleViewDetails = (booking: BookingData) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search bookings..."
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
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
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
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-white">{booking.bookingNumber}</div>
                    <div className="text-xs text-slate-400">{booking.createdAt}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-slate-300" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{booking.passengerName}</div>
                        <div className="text-xs text-slate-400">{booking.passengerPhone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <div>
                        <div className="text-sm font-medium text-white">{booking.route}</div>
                        <div className="text-xs text-slate-400">{booking.busNumber}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <div>
                        <div className="text-sm font-medium text-white">{booking.date}</div>
                        <div className="text-xs text-slate-400">{booking.time}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <IndianRupee className="w-3 h-3 text-slate-400" />
                      <span className="text-sm font-medium text-white">{booking.amount}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getPaymentBadgeClass(
                        booking.paymentStatus
                      )}`}
                    >
                      {booking.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(
                        booking.bookingStatus
                      )}`}
                    >
                      {getStatusIcon(booking.bookingStatus)}
                      {booking.bookingStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleViewDetails(booking)}
                      className="text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Booking Details</h3>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Booking Info */}
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Booking Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Booking Number</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.bookingNumber}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Created At</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.createdAt}</div>
                  </div>
                </div>
              </div>

              {/* Passenger Info */}
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Passenger Information</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-slate-400" />
                    <div>
                      <div className="text-sm font-medium text-white">{selectedBooking.passengerName}</div>
                      <div className="text-xs text-slate-400">{selectedBooking.passengerPhone}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trip Info */}
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Trip Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Route</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.route}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Bus Number</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.busNumber}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Date</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.date}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Time</div>
                    <div className="text-sm font-medium text-white">{selectedBooking.time}</div>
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

              {/* Status Info */}
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Status Information</h4>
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
