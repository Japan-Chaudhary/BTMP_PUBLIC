"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Award,
  User,
  MapPin,
  Phone,
  Ticket,
} from "lucide-react";
import { useBookings, type GuestBooking, type BookingStatus } from "@/lib/BookingContext";

const STATUS_BADGE: Record<BookingStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  approved: "bg-green-500/20 text-green-400 border-green-500/30",
  cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
  completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const STATUS_ICON: Record<BookingStatus, React.ReactNode> = {
  pending: <Clock className="w-3.5 h-3.5" />,
  approved: <CheckCircle2 className="w-3.5 h-3.5" />,
  cancelled: <XCircle className="w-3.5 h-3.5" />,
  completed: <Award className="w-3.5 h-3.5" />,
};

export default function BookingControlPage() {
  const { bookings, dispatch } = useBookings();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Filter logic
  const filtered = bookings.filter((b) => {
    const q = searchQuery.toLowerCase();
    const matchSearch =
      b.bookingRef.toLowerCase().includes(q) ||
      b.guestName.toLowerCase().includes(q) ||
      b.phone.includes(searchQuery) ||
      b.destination.toLowerCase().includes(q) ||
      b.source.toLowerCase().includes(q);
    const matchFilter =
      filterStatus === "all" || b.status === filterStatus;
    return matchSearch && matchFilter;
  });

  // Stats
  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      color: "#6366f1",
      icon: <Ticket className="w-6 h-6" />,
    },
    {
      label: "Pending",
      value: bookings.filter((b) => b.status === "pending").length,
      color: "#f59e0b",
      icon: <Clock className="w-6 h-6" />,
    },
    {
      label: "Approved",
      value: bookings.filter((b) => b.status === "approved").length,
      color: "#10b981",
      icon: <CheckCircle2 className="w-6 h-6" />,
    },
    {
      label: "Completed",
      value: bookings.filter((b) => b.status === "completed").length,
      color: "#3b82f6",
      icon: <Award className="w-6 h-6" />,
    },
  ];

  const handleAction = (id: string, action: "APPROVE_BOOKING" | "CANCEL_BOOKING" | "COMPLETE_BOOKING") => {
    dispatch({ type: action, payload: id });
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Booking Control</h1>
            <p className="text-slate-400">
              Manage bookings from both registered users and guest visitors
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${s.color}20`, color: s.color }}
              >
                {s.icon}
              </div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                {s.label}
              </div>
            </div>
            <div className="text-3xl font-bold text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, destination, reference..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Ticket className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg font-medium">
              No bookings found
            </p>
            <p className="text-slate-500 text-sm mt-1">
              {searchQuery || filterStatus !== "all"
                ? "Try adjusting your filters"
                : "Guest bookings from the landing page will appear here"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  {[
                    "Booking Ref",
                    "User Type",
                    "Passenger",
                    "Route",
                    "Date",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {filtered.map((booking) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-slate-700/20 transition-colors"
                  >
                    {/* Booking Ref */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-purple-500/20 rounded-lg flex items-center justify-center">
                          <Ticket className="w-4 h-4 text-purple-400" />
                        </div>
                        <span className="font-mono font-medium text-white text-sm">
                          {booking.bookingRef}
                        </span>
                      </div>
                    </td>

                    {/* User Type */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-full ${
                          booking.userType === "guest"
                            ? "bg-orange-500/15 text-orange-400 border-orange-500/30"
                            : "bg-cyan-500/15 text-cyan-400 border-cyan-500/30"
                        }`}
                      >
                        <User className="w-3 h-3" />
                        {booking.userType === "guest"
                          ? "Guest"
                          : "Registered"}
                      </span>
                    </td>

                    {/* Passenger */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">
                        {booking.guestName}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                        <Phone className="w-3 h-3" />
                        {booking.phone}
                      </div>
                    </td>

                    {/* Route */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-slate-300">
                          {booking.source}
                        </span>
                        <span className="text-purple-400">→</span>
                        <span className="font-semibold text-white">
                          {booking.destination}
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-300">
                      {formatDate(booking.date)}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-full capitalize ${
                          STATUS_BADGE[booking.status]
                        }`}
                      >
                        {STATUS_ICON[booking.status]}
                        {booking.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {booking.status === "pending" && (
                          <>
                            <button
                              onClick={() =>
                                handleAction(booking.id, "APPROVE_BOOKING")
                              }
                              className="px-3 py-1.5 text-xs font-medium bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg hover:bg-green-500/25 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() =>
                                handleAction(booking.id, "CANCEL_BOOKING")
                              }
                              className="px-3 py-1.5 text-xs font-medium bg-red-500/15 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/25 transition-colors"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {booking.status === "approved" && (
                          <button
                            onClick={() =>
                              handleAction(booking.id, "COMPLETE_BOOKING")
                            }
                            className="px-3 py-1.5 text-xs font-medium bg-blue-500/15 text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/25 transition-colors"
                          >
                            Mark Completed
                          </button>
                        )}
                        {(booking.status === "cancelled" ||
                          booking.status === "completed") && (
                          <span className="text-xs text-slate-500 italic">
                            No actions
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
