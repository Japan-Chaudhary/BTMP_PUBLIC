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
} from "lucide-react";
import "../buses/[id]/buses.css";
import "./bookings.css";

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
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(
    null,
  );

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
        return "payment-paid";
      case "pending":
        return "payment-pending";
      case "refunded":
        return "payment-refunded";
      default:
        return "payment-pending";
    }
  };

  return (
    <div className="bookings-page px-8 py-8">
      <div className="page-header">
        <div>
          <h1 className="page-title">Booking Management</h1>
          <p className="page-subtitle">
            Track and manage all passenger bookings
          </p>
        </div>
      </div>

      <div className="stats-row">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="stat-card-small"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value-large" style={{ color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="table-controls">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search by booking number, passenger name, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input-table"
          />
        </div>
        <div className="filter-controls">
          <Filter className="w-5 h-5" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Bookings</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Booking No.</th>
              <th>Passenger</th>
              <th>Route</th>
              <th>Date of Travel</th>
              <th>Seats</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking, index) => (
              <tr
                key={booking.id}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <td>
                  <div className="cell-with-icon">
                    <div className="booking-icon-mini">
                      <FileText className="w-4 h-4" />
                    </div>
                    <span className="font-semibold">
                      {booking.bookingNumber}
                    </span>
                  </div>
                </td>
                <td>
                  <div>
                    <div className="font-medium">{booking.passengerName}</div>
                    <div className="text-secondary">
                      {booking.passengerPhone}
                    </div>
                  </div>
                </td>
                <td>
                  <div className="cell-with-icon">
                    <MapPin className="w-4 h-4 text-secondary" />
                    {booking.route}
                  </div>
                </td>
                <td>
                  <div>
                    <div className="font-medium">{booking.date}</div>
                    <div className="text-secondary">{booking.time}</div>
                  </div>
                </td>
                <td>{booking.seats}</td>
                <td className="font-semibold">₹{booking.amount}</td>
                <td>
                  <span
                    className={`payment-badge ${getPaymentBadgeClass(booking.paymentStatus)}`}
                  >
                    {booking.paymentStatus}
                  </span>
                </td>
                <td>
                  <span
                    className={`status-badge status-${booking.bookingStatus}`}
                  >
                    {getStatusIcon(booking.bookingStatus)}
                    {booking.bookingStatus}
                  </span>
                </td>
                <td>
                  <button
                    className="action-btn action-btn-view"
                    onClick={() => {
                      setSelectedBooking(booking);
                      setShowDetailsModal(true);
                    }}
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div
          className="modal-overlay"
          onClick={() => setShowDetailsModal(false)}
        >
          <div
            className="modal-content booking-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 className="modal-title">Booking Details</h2>
              <button
                className="modal-close"
                onClick={() => setShowDetailsModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="modal-body">
              <div className="booking-header-info">
                <div className="booking-number-large">
                  {selectedBooking.bookingNumber}
                </div>
                <span
                  className={`status-badge status-${selectedBooking.bookingStatus}`}
                >
                  {getStatusIcon(selectedBooking.bookingStatus)}
                  {selectedBooking.bookingStatus}
                </span>
              </div>

              <div className="details-section">
                <h3 className="section-title-small">Passenger Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <User className="w-5 h-5" />
                    <div>
                      <div className="info-label">Name</div>
                      <div className="info-value">
                        {selectedBooking.passengerName}
                      </div>
                    </div>
                  </div>
                  <div className="info-item">
                    <Phone className="w-5 h-5" />
                    <div>
                      <div className="info-label">Phone</div>
                      <div className="info-value">
                        {selectedBooking.passengerPhone}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="details-section">
                <h3 className="section-title-small">Trip Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <MapPin className="w-5 h-5" />
                    <div>
                      <div className="info-label">Route</div>
                      <div className="info-value">{selectedBooking.route}</div>
                    </div>
                  </div>
                  <div className="info-item">
                    <FileText className="w-5 h-5" />
                    <div>
                      <div className="info-label">Bus</div>
                      <div className="info-value">
                        {selectedBooking.busNumber}
                      </div>
                    </div>
                  </div>
                  <div className="info-item">
                    <Calendar className="w-5 h-5" />
                    <div>
                      <div className="info-label">Date</div>
                      <div className="info-value">{selectedBooking.date}</div>
                    </div>
                  </div>
                  <div className="info-item">
                    <Clock className="w-5 h-5" />
                    <div>
                      <div className="info-label">Time</div>
                      <div className="info-value">{selectedBooking.time}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="details-section">
                <h3 className="section-title-small">Payment Information</h3>
                <div className="payment-info-grid">
                  <div className="payment-detail">
                    <span className="payment-detail-label">Seats</span>
                    <span className="payment-detail-value">
                      {selectedBooking.seats}
                    </span>
                  </div>
                  <div className="payment-detail">
                    <span className="payment-detail-label">Amount</span>
                    <span className="payment-detail-value">
                      ₹{selectedBooking.amount}
                    </span>
                  </div>
                  <div className="payment-detail">
                    <span className="payment-detail-label">Payment Status</span>
                    <span
                      className={`payment-badge ${getPaymentBadgeClass(selectedBooking.paymentStatus)}`}
                    >
                      {selectedBooking.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="booking-footer-info">
                <span className="text-secondary">
                  Booked on: {selectedBooking.createdAt}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
