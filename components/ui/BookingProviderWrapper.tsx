"use client";

import { BookingProvider } from "@/lib/BookingContext";

export function BookingProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BookingProvider>{children}</BookingProvider>;
}
