"use client";

import { useState } from "react";
import {
  MapPin,
  Calendar,
  User,
  Phone,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Ticket,
} from "lucide-react";
import { useBookings, type GuestBooking } from "@/lib/BookingContext";

function generateBookingRef(): string {
  const chars = "ABCDEF0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `BK-GUEST-${result}`;
}

interface FormData {
  guestName: string;
  phone: string;
  source: string;
  destination: string;
  date: string;
}

const INITIAL_FORM: FormData = {
  guestName: "",
  phone: "",
  source: "",
  destination: "",
  date: "",
};

export default function GuestBookingSection() {
  const { dispatch } = useBookings();
  const [formData, setFormData] = useState<FormData>({ ...INITIAL_FORM });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastBooking, setLastBooking] = useState<{
    ref: string;
    destination: string;
  } | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.guestName.trim()) newErrors.guestName = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.source.trim()) newErrors.source = "Source is required";
    if (!formData.destination.trim())
      newErrors.destination = "Destination is required";
    if (!formData.date) newErrors.date = "Date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const bookingRef = generateBookingRef();
    const newBooking: GuestBooking = {
      id: `guest-${Date.now()}`,
      bookingRef,
      guestName: formData.guestName.trim(),
      phone: formData.phone.trim(),
      source: formData.source.trim(),
      destination: formData.destination.trim(),
      date: formData.date,
      status: "pending",
      userType: "guest",
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: "ADD_BOOKING", payload: newBooking });
    setLastBooking({ ref: bookingRef, destination: formData.destination.trim() });
    setIsAnimating(true);

    setTimeout(() => {
      setSubmitted(true);
      setIsAnimating(false);
    }, 400);
  };

  const handleReset = () => {
    setFormData({ ...INITIAL_FORM });
    setErrors({});
    setSubmitted(false);
    setLastBooking(null);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Today's date in YYYY-MM-DD for min attribute
  const today = new Date().toISOString().split("T")[0];

  return (
    <section
      id="book-now"
      className="py-20 px-8 bg-slate-800/50"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium mb-6">
            <Ticket className="w-4 h-4" />
            No Registration Required
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Book Your Bus Now
          </h2>
          <p className="text-lg text-slate-400">
            Quick booking for guests — get your seat in seconds
          </p>
        </div>

        {/* Form / Success Card */}
        <div
          className={`bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-3xl overflow-hidden transition-all duration-500 ${
            isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"
          }`}
        >
          {!submitted ? (
            /* ===== BOOKING FORM ===== */
            <form onSubmit={handleSubmit} className="p-8 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                    <User className="w-4 h-4 text-purple-400" />
                    Full Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.guestName}
                    onChange={(e) => handleChange("guestName", e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                      errors.guestName
                        ? "border-red-500/50"
                        : "border-slate-600"
                    }`}
                  />
                  {errors.guestName && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.guestName}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                    <Phone className="w-4 h-4 text-purple-400" />
                    Phone Number
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                      errors.phone ? "border-red-500/50" : "border-slate-600"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Source */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                    <MapPin className="w-4 h-4 text-green-400" />
                    Source (From)
                  </label>
                  <input
                    id="guest-source"
                    type="text"
                    placeholder="e.g. Gandhinagar"
                    value={formData.source}
                    onChange={(e) => handleChange("source", e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                      errors.source ? "border-red-500/50" : "border-slate-600"
                    }`}
                  />
                  {errors.source && (
                    <p className="text-red-400 text-xs mt-1">{errors.source}</p>
                  )}
                </div>

                {/* Destination */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    Destination (To)
                  </label>
                  <input
                    id="guest-destination"
                    type="text"
                    placeholder="e.g. Ahmedabad"
                    value={formData.destination}
                    onChange={(e) =>
                      handleChange("destination", e.target.value)
                    }
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                      errors.destination
                        ? "border-red-500/50"
                        : "border-slate-600"
                    }`}
                  />
                  {errors.destination && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.destination}
                    </p>
                  )}
                </div>

                {/* Date — full width */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    Date of Travel
                  </label>
                  <input
                    id="guest-date"
                    type="date"
                    min={today}
                    value={formData.date}
                    onChange={(e) => handleChange("date", e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                      errors.date ? "border-red-500/50" : "border-slate-600"
                    }`}
                  />
                  {errors.date && (
                    <p className="text-red-400 text-xs mt-1">{errors.date}</p>
                  )}
                </div>
              </div>

              {/* Submit */}
              <button
                id="guest-book-submit"
                type="submit"
                className="mt-8 w-full flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-[1.02] active:scale-[0.98]"
              >
                Book Now
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          ) : (
            /* ===== SUCCESS STATE ===== */
            <div className="p-8 md:p-12 text-center">
              {/* Animated check */}
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping" />
                <div className="relative w-24 h-24 bg-linear-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
              </div>

              <h3 className="text-3xl font-bold text-white mb-3">
                Booking Confirmed!
              </h3>
              <p className="text-slate-400 text-lg mb-8">
                Your bus has been booked successfully. Please save your reference
                number.
              </p>

              {/* Booking Reference */}
              <div className="bg-slate-700/50 border border-slate-600 rounded-2xl p-6 mb-6 max-w-md mx-auto">
                <div className="text-xs text-slate-400 uppercase tracking-widest mb-2">
                  Booking Reference
                </div>
                <div className="text-2xl md:text-3xl font-mono font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {lastBooking?.ref}
                </div>
              </div>

              {/* Destination Badge */}
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-full mb-8">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span className="text-white font-semibold text-lg">
                  Destination:
                </span>
                <span className="text-xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {lastBooking?.destination}
                </span>
              </div>

              <p className="text-slate-500 text-sm mb-8">
                Status: <span className="text-yellow-400 font-medium">Pending Approval</span> — Our admin will review your booking shortly.
              </p>

              {/* Book Another */}
              <button
                id="guest-book-another"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700 border border-slate-600 text-white rounded-xl font-medium transition-all duration-300 hover:bg-slate-600 hover:border-slate-500 hover:scale-105"
              >
                <RotateCcw className="w-4 h-4" />
                Book Another Trip
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
