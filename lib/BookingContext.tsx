"use client";

import React, { createContext, useContext, useReducer, ReactNode } from "react";

// ============================================
// TYPES
// ============================================

export type BookingStatus = "pending" | "approved" | "cancelled" | "completed";
export type UserType = "guest" | "registered";

export interface GuestBooking {
  id: string;
  bookingRef: string;
  guestName: string;
  phone: string;
  source: string;
  destination: string;
  date: string;
  status: BookingStatus;
  userType: UserType;
  createdAt: string;
}

// ============================================
// ACTIONS
// ============================================

type BookingAction =
  | { type: "ADD_BOOKING"; payload: GuestBooking }
  | { type: "APPROVE_BOOKING"; payload: string }
  | { type: "CANCEL_BOOKING"; payload: string }
  | { type: "COMPLETE_BOOKING"; payload: string };

// ============================================
// INITIAL SEED DATA
// ============================================

const seedBookings: GuestBooking[] = [
  {
    id: "seed-1",
    bookingRef: "BK-REG-20260401",
    guestName: "Rajesh Kumar",
    phone: "+91 98765 43210",
    source: "Gandhinagar",
    destination: "Ahmedabad",
    date: "2026-04-15",
    status: "approved",
    userType: "registered",
    createdAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "seed-2",
    bookingRef: "BK-GUEST-73A4F1B2",
    guestName: "Sneha Mehta",
    phone: "+91 99887 76655",
    source: "Mehsana",
    destination: "Gandhinagar",
    date: "2026-04-16",
    status: "pending",
    userType: "guest",
    createdAt: "2026-04-10T14:30:00Z",
  },
  {
    id: "seed-3",
    bookingRef: "BK-REG-20260412",
    guestName: "Amit Patel",
    phone: "+91 98765 43212",
    source: "Ahmedabad",
    destination: "Mehsana",
    date: "2026-04-14",
    status: "completed",
    userType: "registered",
    createdAt: "2026-04-12T09:15:00Z",
  },
  {
    id: "seed-4",
    bookingRef: "BK-GUEST-9D2E7C01",
    guestName: "Priya Shah",
    phone: "+91 91234 56789",
    source: "Deesa",
    destination: "Gandhinagar",
    date: "2026-04-17",
    status: "pending",
    userType: "guest",
    createdAt: "2026-04-13T17:45:00Z",
  },
];

// ============================================
// REDUCER
// ============================================

function bookingReducer(
  state: GuestBooking[],
  action: BookingAction
): GuestBooking[] {
  switch (action.type) {
    case "ADD_BOOKING":
      return [action.payload, ...state];
    case "APPROVE_BOOKING":
      return state.map((b) =>
        b.id === action.payload ? { ...b, status: "approved" as BookingStatus } : b
      );
    case "CANCEL_BOOKING":
      return state.map((b) =>
        b.id === action.payload ? { ...b, status: "cancelled" as BookingStatus } : b
      );
    case "COMPLETE_BOOKING":
      return state.map((b) =>
        b.id === action.payload ? { ...b, status: "completed" as BookingStatus } : b
      );
    default:
      return state;
  }
}

// ============================================
// CONTEXT
// ============================================

interface BookingContextValue {
  bookings: GuestBooking[];
  dispatch: React.Dispatch<BookingAction>;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

// ============================================
// PROVIDER
// ============================================

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, dispatch] = useReducer(bookingReducer, seedBookings);

  return (
    <BookingContext.Provider value={{ bookings, dispatch }}>
      {children}
    </BookingContext.Provider>
  );
}

// ============================================
// CUSTOM HOOK
// ============================================

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookings must be used within a BookingProvider");
  }
  return context;
}
