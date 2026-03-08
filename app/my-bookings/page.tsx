"use client"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
console.log("MY BOOKINGS PAGE LOADED")

type Booking = {
  id?: string
  venueId: string
  venueName: string
  area: string
  pricePerHour: number
  date: string
  startTime: string
  endTime: string
  hours: number
  totalPrice: number
  status?: "Upcoming" | "Past" | "Cancelled"
  cancelledAt?: string
}

const STORAGE_KEY = "fb_bookings"

function readBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Booking[]
  } catch {
    return []
  }
}

function writeBookings(list: Booking[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {}
}

function toMinutes(label: string) {
  const parts = label.trim().split(" ")
  if (parts.length < 2) return 0
  const [hh, mm] = parts[0].split(":").map(Number)
  const ap = parts[1].toUpperCase()

  let h = hh
  if (ap === "PM" && h !== 12) h += 12
  if (ap === "AM" && h === 12) h = 0
  return h * 60 + (mm || 0)
}

function bookingStartDate(b: Booking) {
  const mins = toMinutes(b.startTime)
  const hh = String(Math.floor(mins / 60)).padStart(2, "0")
  const mm = String(mins % 60).padStart(2, "0")
  return new Date(`${b.date}T${hh}:${mm}:00`)
}

function computeStatus(b: Booking): "Upcoming" | "Past" | "Cancelled" {
  if (b.status === "Cancelled") return "Cancelled"
  return bookingStartDate(b).getTime() >= Date.now() ? "Upcoming" : "Past"
}

export default function MyBookingsPage() {
  const router = useRouter()

  const [ready, setReady] = useState(false)
  const [items, setItems] = useState<Booking[]>([])
  const [tab, setTab] = useState<"upcoming" | "past" | "cancelled">("upcoming")

  useEffect(() => {
    const authed = localStorage.getItem("fb_auth") === "1"
    if (!authed) {
      router.replace("/auth/login?next=/my-bookings")
      return
    }

    const list = readBookings().map((b, idx) => {
      const id = b.id ?? `${b.venueId}_${b.date}_${b.startTime}_${idx}`
      return {
        ...b,
        id,
        status: b.status ?? computeStatus(b),
      }
    })

    setItems(list)
    setReady(true)
  }, [router])

  const filtered = useMemo(() => {
    const normalized = items.map((b, idx) => ({
      ...b,
      id: b.id ?? `${b.venueId}_${b.date}_${b.startTime}_${idx}`,
      status: computeStatus(b),
    }))

    if (tab === "cancelled") return normalized.filter((b) => b.status === "Cancelled")
    if (tab === "past") return normalized.filter((b) => b.status === "Past")
    return normalized.filter((b) => b.status === "Upcoming")
  }, [items, tab])

  const onCancel = (id: string) => {
    const next = items.map((b) => {
      const safeId = b.id ?? `${b.venueId}_${b.date}_${b.startTime}`
      if (safeId !== id) return b
      return { ...b, id: safeId, status: "Cancelled" as const, cancelledAt: new Date().toISOString() }
    })
    setItems(next as Booking[])
    writeBookings(next as Booking[])
  }

  if (!ready) return null

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">My Bookings</h1>
            <p className="mt-2 text-slate-600">View and manage your bookings.</p>
          </div>

          <Link
            href="/"
            className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
          >
            Book a court
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2">
          <button
            onClick={() => setTab("upcoming")}
            className={`rounded-xl px-3 py-3 text-sm font-semibold ${
              tab === "upcoming" ? "bg-white shadow-sm" : "hover:bg-white/70"
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setTab("past")}
            className={`rounded-xl px-3 py-3 text-sm font-semibold ${
              tab === "past" ? "bg-white shadow-sm" : "hover:bg-white/70"
            }`}
          >
            Past
          </button>
          <button
            onClick={() => setTab("cancelled")}
            className={`rounded-xl px-3 py-3 text-sm font-semibold ${
              tab === "cancelled" ? "bg-white shadow-sm" : "hover:bg-white/70"
            }`}
          >
            Cancelled
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <div className="text-xl font-extrabold text-slate-900">No bookings</div>
            <div className="mt-2 text-slate-600">Book a court and it will show here.</div>
          </div>
        ) : (
          <div className="mt-8 grid gap-4">
            {filtered.map((b, idx) => {
              const id = b.id ?? `${b.venueId}_${b.date}_${b.startTime}_${idx}`

              return (
                <div
                  key={id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-2 sm:min-w-45">
                    <div>
                      <div className="text-lg font-extrabold text-slate-900">{b.venueName}</div>
                      <div className="mt-1 text-sm text-slate-600">{b.area}</div>
                      <div className="mt-2 text-sm text-slate-700">
                        {b.date} • {b.startTime} to {b.endTime} • {b.hours}h • NPR {b.totalPrice}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:min-w-45">
                      {b.status === "Upcoming" ? (
                        <button
                          onClick={() => onCancel(id)}
                          className="rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-50"
                        >
                          Cancel
                        </button>
                      ) : (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                          {b.status}
                        </div>
                      )}

                      <Link
                        href={`/venues/${b.venueId}`}
                        className="rounded-xl bg-green-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-green-700"
                      >
                        Book again
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
