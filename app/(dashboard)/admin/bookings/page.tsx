"use client";

import { useState, useEffect, useCallback } from "react";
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
  Plus,
  Edit,
  Trash2,
  RefreshCw,
} from "lucide-react";

interface BookingData {
  _id: string;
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

interface FormState {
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
}

const EMPTY_FORM: FormState = {
  passengerName: "",
  passengerPhone: "",
  route: "",
  busNumber: "",
  date: "",
  time: "",
  seats: 1,
  amount: 0,
  paymentStatus: "pending",
  bookingStatus: "pending",
};


const PAYMENT_BADGE: Record<string, string> = {
  paid: "bg-green-500/20 text-green-400 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  refunded: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

const STATUS_BADGE: Record<string, string> = {
  confirmed: "bg-green-500/20 text-green-400 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
  completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  confirmed: <CheckCircle2 className="w-4 h-4" />,
  pending: <Clock className="w-4 h-4" />,
  cancelled: <XCircle className="w-4 h-4" />,
  completed: <CheckCircle2 className="w-4 h-4" />,
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [formData, setFormData] = useState<FormState>({ ...EMPTY_FORM });

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookings?limit=200");
      const json = await res.json();
      if (json.success) setBookings(json.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const resetForm = () => setFormData({ ...EMPTY_FORM });

  const handleAddBooking = async () => {
    if (!formData.passengerName || !formData.route) {
      alert("Passenger name and route are required.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (json.success) { setShowAddModal(false); resetForm(); fetchBookings(); }
      else alert(json.message || "Failed to add booking.");
    } finally { setSubmitting(false); }
  };

  const openEdit = (booking: BookingData) => {
    setSelectedBooking(booking);
    setFormData({
      passengerName: booking.passengerName,
      passengerPhone: booking.passengerPhone,
      route: booking.route,
      busNumber: booking.busNumber,
      date: booking.date,
      time: booking.time,
      seats: booking.seats,
      amount: booking.amount,
      paymentStatus: booking.paymentStatus,
      bookingStatus: booking.bookingStatus,
    });
    setShowEditModal(true);
  };

  const handleEditBooking = async () => {
    if (!selectedBooking) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/bookings/${selectedBooking._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (json.success) { setShowEditModal(false); setSelectedBooking(null); resetForm(); fetchBookings(); }
      else alert(json.message || "Failed to update booking.");
    } finally { setSubmitting(false); }
  };

  const handleDeleteBooking = async (id: string, num: string) => {
    if (!confirm(`Delete booking ${num}? This cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) fetchBookings();
      else alert(json.message || "Failed to delete booking.");
    } catch { alert("Network error."); }
  };

  const filtered = bookings.filter((b) => {
    const q = searchQuery.toLowerCase();
    const matchSearch =
      b.bookingNumber?.toLowerCase().includes(q) ||
      b.passengerName?.toLowerCase().includes(q) ||
      b.passengerPhone?.includes(searchQuery) ||
      b.route?.toLowerCase().includes(q);
    const matchFilter = filterStatus === "all" || b.bookingStatus === filterStatus;
    return matchSearch && matchFilter;
  });

  const stats = [
    { label: "Total Bookings", value: bookings.length, color: "#6366f1" },
    { label: "Confirmed", value: bookings.filter((b) => b.bookingStatus === "confirmed").length, color: "#10b981" },
    { label: "Pending", value: bookings.filter((b) => b.bookingStatus === "pending").length, color: "#f59e0b" },
    {
      label: "Revenue",
      value: `₹${bookings.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.amount, 0)}`,
      color: "#a855f7",
    },
  ];

  const BookingForm = () => (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      {[
        { label: "Passenger Name *", key: "passengerName", type: "text", placeholder: "Enter passenger name" },
        { label: "Phone Number", key: "passengerPhone", type: "tel", placeholder: "+91 98765 43210" },
        { label: "Route *", key: "route", type: "text", placeholder: "e.g. Deesa" },
        { label: "Bus Number", key: "busNumber", type: "text", placeholder: "BUS-001" },
        { label: "Date of Travel *", key: "date", type: "date", placeholder: "" },
        { label: "Time", key: "time", type: "text", placeholder: "09:00 AM" },
        { label: "Seats", key: "seats", type: "number", placeholder: "1" },
        { label: "Amount (₹)", key: "amount", type: "number", placeholder: "50" },
      ].map(({ label, key, type, placeholder }) => (
        <div key={key}>
          <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
          <input
            type={type}
            placeholder={placeholder}
            value={(formData as any)[key]}
            onChange={(e) => setFormData((f) => ({ ...f, [key]: type === "number" ? parseInt(e.target.value) || 0 : e.target.value }))}
            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      ))}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Payment Status</label>
        <select
          value={formData.paymentStatus}
          onChange={(e) => setFormData((f) => ({ ...f, paymentStatus: e.target.value as any }))}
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
          value={formData.bookingStatus}
          onChange={(e) => setFormData((f) => ({ ...f, bookingStatus: e.target.value as any }))}
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );

  const Modal = ({ title, onSave, onClose }: { title: string; onSave: () => void; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <BookingForm />
        <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
          <button onClick={onClose} className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700">Cancel</button>
          <button onClick={onSave} disabled={submitting} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-60 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />{submitting ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Booking Management</h1>
            <p className="text-slate-400">Live data from MongoDB — track and manage all passenger bookings</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchBookings} className="px-3 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center gap-2 text-sm">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <button onClick={() => { resetForm(); setShowAddModal(true); }} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Booking
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${s.color}20` }}>
                <FileText className="w-6 h-6" style={{ color: s.color }} />
              </div>
              <div className="text-xs text-slate-400 font-medium">{s.label}</div>
            </div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search booking, passenger, phone, route..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Bookings</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading bookings from database…</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-500">No bookings found. Add one to get started.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  {["Booking No.", "Passenger", "Route", "Date", "Seats", "Amount", "Payment", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filtered.map((booking) => (
                  <tr key={booking._id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-xs font-medium text-purple-400">{booking.bookingNumber?.slice(-2)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-white text-sm">{booking.bookingNumber}</p>
                          <p className="text-xs text-slate-400">{booking.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="font-medium text-white text-sm">{booking.passengerName}</p>
                      <p className="text-xs text-slate-400">{booking.passengerPhone}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-white text-sm">{booking.route}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="text-white text-sm">{booking.date}</p>
                      <p className="text-xs text-slate-400">{booking.time}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-white text-sm">{booking.seats}</td>
                    <td className="px-4 py-3 whitespace-nowrap font-medium text-white text-sm">₹{booking.amount}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${PAYMENT_BADGE[booking.paymentStatus] ?? ""}`}>
                        {booking.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${STATUS_BADGE[booking.bookingStatus] ?? ""}`}>
                        {STATUS_ICON[booking.bookingStatus]} {booking.bookingStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button onClick={() => { setSelectedBooking(booking); setShowDetailsModal(true); }} className="p-1.5 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg" title="View"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => openEdit(booking)} className="p-1.5 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg" title="Edit"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteBooking(booking._id, booking.bookingNumber)} className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg" title="Delete"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && <Modal title="Add New Booking" onSave={handleAddBooking} onClose={() => { setShowAddModal(false); resetForm(); }} />}

      {/* Edit Modal */}
      {showEditModal && selectedBooking && <Modal title={`Edit Booking — ${selectedBooking.bookingNumber}`} onSave={handleEditBooking} onClose={() => { setShowEditModal(false); setSelectedBooking(null); resetForm(); }} />}

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Booking Details</h2>
              <button onClick={() => setShowDetailsModal(false)} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-6">
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-white mb-2">{selectedBooking.bookingNumber}</h3>
                <span className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-medium border rounded-full ${STATUS_BADGE[selectedBooking.bookingStatus] ?? ""}`}>
                  {STATUS_ICON[selectedBooking.bookingStatus]} {selectedBooking.bookingStatus}
                </span>
              </div>
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Passenger Information</h4>
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-purple-400" />
                  <div>
                    <div className="text-sm font-medium text-white">{selectedBooking.passengerName}</div>
                    <div className="text-xs text-slate-400">{selectedBooking.passengerPhone}</div>
                  </div>
                </div>
              </div>
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Trip Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    ["Route", selectedBooking.route], ["Bus", selectedBooking.busNumber],
                    ["Date", selectedBooking.date], ["Time", selectedBooking.time],
                    ["Seats", selectedBooking.seats], ["Amount", `₹${selectedBooking.amount}`],
                  ].map(([label, val]) => (
                    <div key={String(label)}>
                      <div className="text-xs text-slate-400">{label}</div>
                      <div className="text-sm font-medium text-white">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h4 className="text-sm font-medium text-slate-400 mb-3">Payment</h4>
                <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium border rounded-full ${PAYMENT_BADGE[selectedBooking.paymentStatus] ?? ""}`}>
                  {selectedBooking.paymentStatus}
                </span>
              </div>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
              <button onClick={() => setShowDetailsModal(false)} className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700">Close</button>
              <button onClick={() => { setShowDetailsModal(false); openEdit(selectedBooking); }} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2">
                <Edit className="w-4 h-4" /> Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
