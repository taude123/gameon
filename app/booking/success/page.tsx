"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function BookingSuccessPage() {
  const [booking, setBooking] = useState<any | null>(null)

  useEffect(() => {
    // Try both keys for backward compatibility
    const raw = localStorage.getItem("latestBooking") || localStorage.getItem("fb_last_booking")
    if (raw) {
      setBooking(JSON.parse(raw))
    }
  }, [])

  const bookingId = booking?.id || `GO-${Math.floor(1000 + Math.random() * 9000)}`

  // WhatsApp notification handler
  const handleWhatsAppNotify = () => {
    if (!booking) return
    const msg =
      `Hello, I just booked a slot!%0A` +
      `Date: ${booking.date}%0A` +
      `Time: ${booking.startTime} to ${booking.endTime}%0A` +
      `Booking ID: ${booking.id || bookingId}%0A` +
      `Name: ${booking.userName || "-"}%0A` +
      `Phone: ${booking.phone || "-"}`
    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`
    window.open(url, "_blank")
  }

  return (
    <main className="bg-white min-h-screen">
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
          <div className="text-3xl font-extrabold text-green-700">Booking Confirmed!</div>
          <div className="mt-2 text-green-800 text-lg">Thank you for your booking.</div>
          <div className="mt-6 text-sm text-green-900">Your booking ID:</div>
          <div className="mt-1 text-2xl font-bold text-green-900 tracking-widest">{bookingId}</div>

          {booking ? (
            <div className="mt-8 grid gap-3 text-left text-slate-700">
              <div>
                <span className="font-semibold">Venue:</span> {booking.venueName}
              </div>
              <div>
                <span className="font-semibold">Sport:</span> {booking.sport || "Futsal"}
              </div>
              <div>
                <span className="font-semibold">Date:</span> {booking.date}
              </div>
              <div>
                <span className="font-semibold">Time Slot:</span> {booking.startTime} to {booking.endTime}
              </div>
              <div>
                <span className="font-semibold">Name:</span> {booking.userName || "-"}
              </div>
              <div>
                <span className="font-semibold">Phone:</span> {booking.phone || "-"}
              </div>
            </div>
          ) : (
            <div className="mt-8 text-slate-600">Booking details not found.</div>
          )}

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleWhatsAppNotify}
              className="rounded-xl border border-green-600 bg-white px-6 py-3 text-sm font-semibold text-green-700 hover:bg-green-50 flex items-center justify-center gap-2"
            >
              <span>Notify on WhatsApp</span>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="inline"><path d="M20.52 3.48A12.07 12.07 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.16 1.6 5.97L0 24l6.22-1.63A12.13 12.13 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.21-1.25-6.23-3.48-8.52zM12 22c-1.77 0-3.5-.46-5.01-1.33l-.36-.21-3.69.97.99-3.59-.23-.37A9.94 9.94 0 0 1 2 12C2 6.48 6.48 2 12 2c2.54 0 4.93.99 6.73 2.77A9.48 9.48 0 0 1 22 12c0 5.52-4.48 10-10 10zm5.2-7.2c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.41-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.18-.29.28-.48.09-.19.05-.36-.02-.5-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47-.16-.01-.35-.01-.54-.01-.19 0-.5.07-.76.34-.26.27-1 1-.99 2.43.01 1.43 1.03 2.81 1.18 3 .15.19 2.03 3.1 4.93 4.23.69.24 1.23.38 1.65.49.69.18 1.32.15 1.82.09.56-.07 1.65-.67 1.89-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z"/></svg>
            </button>
            <Link
              href="/"
              className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              Back to Home
            </Link>
            <Link
              href="/my-bookings"
              className="rounded-xl border border-green-600 bg-white px-6 py-3 text-sm font-semibold text-green-700 hover:bg-green-50"
            >
              View My Bookings
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
