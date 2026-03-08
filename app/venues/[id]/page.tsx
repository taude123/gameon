"use client"

import Link from "next/link"
import { useMemo, useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { getVenueById } from "@/lib/venues"
import { addBooking, getBookings } from "@/lib/bookings"

type Slot = {
  label: string
  minutes: number
  isPeak: boolean
  isBooked: boolean
}

function hmToMinutes(hm: string) {
  const [h, m] = hm.split(":").map(Number)
  return h * 60 + m
}

function minutesToLabel(mins: number) {
  const h24 = Math.floor(mins / 60)
  const m = mins % 60
  const ampm = h24 < 12 ? "AM" : "PM"
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  const mm = String(m).padStart(2, "0")
  return `${h12}:${mm} ${ampm}`
}

function labelToMinutes24(label: string) {
  const [time, ap] = label.split(" ")
  const [hh, mm] = time.split(":").map(Number)
  let h = hh
  if (ap === "PM" && h !== 12) h += 12
  if (ap === "AM" && h === 12) h = 0
  return h * 60 + mm
}

export default function VenueBookingPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const id = params?.id

  const venue = useMemo(() => (id ? getVenueById(id) : undefined), [id])

  const [date, setDate] = useState("")
  const [startTime, setStartTime] = useState("")
  const [hours, setHours] = useState(1)
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  // User profile state
  const [userName, setUserName] = useState("")
  const [userPhone, setUserPhone] = useState("")
  const [editProfile, setEditProfile] = useState(false)

  // Load user profile from localStorage
  useEffect(() => {
    const userId = localStorage.getItem("fb_user_id") || "default"
    const profileRaw = localStorage.getItem(`fb_profile_${userId}`)
    if (profileRaw) {
      const profile = JSON.parse(profileRaw)
      setUserName(profile.name || "")
      setUserPhone(profile.phone || "")
    }
  }, [])

  // Prompt for phone if missing
  useEffect(() => {
    if (userName && !userPhone) {
      const phone = prompt("Please enter your phone number for bookings:")
      if (phone) {
        setUserPhone(phone)
        const userId = localStorage.getItem("fb_user_id") || "default"
        localStorage.setItem(
          `fb_profile_${userId}`,
          JSON.stringify({ name: userName, phone })
        )
      }
    }
  }, [userName, userPhone])

  const bookedTimes = useMemo(() => {
    if (!venue || !date) return new Set<string>()
    const all = getBookings()
    const taken: string[] = []

    for (const b of all) {
      if (b.venueId !== venue.id) continue
      if (b.date !== date) continue

      const start = labelToMinutes24(b.startTime)
      const end = labelToMinutes24(b.endTime)

      for (let t = start; t < end; t += venue.slotMinutes) {
        taken.push(minutesToLabel(t))
      }
    }

    return new Set(taken)
  }, [venue, date])

  const slots: Slot[] = useMemo(() => {
    if (!venue) return []
    const openMin = hmToMinutes(venue.openTime)
    const closeMin = hmToMinutes(venue.closeTime)
    const step = venue.slotMinutes

    const peakRanges = venue.peak.map((p) => ({
      start: hmToMinutes(p.start),
      end: hmToMinutes(p.end),
    }))

    const out: Slot[] = []
    for (let t = openMin; t + step <= closeMin; t += step) {
      const label = minutesToLabel(t)
      const isPeak = peakRanges.some((r) => t >= r.start && t < r.end)
      const isBooked = bookedTimes.has(label)
      out.push({ label, minutes: t, isPeak, isBooked })
    }
    return out
  }, [venue, bookedTimes])

  const counts = useMemo(() => {
    const booked = slots.filter((s) => s.isBooked).length
    const available = slots.length - booked
    return { booked, available, total: slots.length }
  }, [slots])

  const selectedSlot = useMemo(() => slots.find((s) => s.label === startTime), [slots, startTime])

  const endTime = useMemo(() => {
    if (!venue || !selectedSlot) return ""
    const endMinutes = selectedSlot.minutes + hours * venue.slotMinutes
    return minutesToLabel(endMinutes)
  }, [venue, selectedSlot, hours])

  const canBook = useMemo(() => {
    if (!venue || !date || !selectedSlot) return false
    const step = venue.slotMinutes
    for (let i = 0; i < hours; i++) {
      const label = minutesToLabel(selectedSlot.minutes + i * step)
      if (bookedTimes.has(label)) return false
    }
    return true
  }, [venue, date, selectedSlot, hours, bookedTimes])

  if (!venue) {
    return (
      <main className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-xl font-extrabold text-slate-900">Venue not found</div>
            <Link
              href="/"
              className="mt-4 inline-flex rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const openLabel = minutesToLabel(hmToMinutes(venue.openTime))
  const closeLabel = minutesToLabel(hmToMinutes(venue.closeTime))
  const totalPrice = venue.pricePerHour * hours

  const doConfirm = async () => {
    setError("")
    if (!date) return setError("Please select a date.")
    if (!startTime) return setError("Please select a start time.")
    if (!canBook) return setError("Pick a different start time or shorter duration.")
    if (submitting) return
    if (!userName.trim()) return setError("Name is required.")
    if (!userPhone.trim()) return setError("Phone number is required.")

    setSubmitting(true)

    try {
      addBooking({
        venueId: venue.id,
        venueName: venue.name,
        area: venue.area,
        pricePerHour: venue.pricePerHour,
        date,
        startTime,
        endTime,
        hours,
        totalPrice,
        sport: venue.sport,
        userName,
        phone: userPhone,
      })

      const userId = localStorage.getItem("fb_user_id") || "default"
      localStorage.setItem(
        `fb_profile_${userId}`,
        JSON.stringify({ name: userName, phone: userPhone })
      )

      localStorage.setItem(
        "fb_last_booking",
        JSON.stringify({
          venueId: venue.id,
          venueName: venue.name,
          area: venue.area,
          date,
          startTime,
          endTime,
          hours,
          totalPrice,
          sport: venue.sport,
          userName,
          phone: userPhone,
        })
      )

      router.push("/booking/success")
    } catch {
      setSubmitting(false)
    }
  }

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Link href="/" className="text-sm font-semibold text-green-700 hover:text-green-800">
          ← Back
        </Link>

        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="h-72 w-full bg-slate-100">
              <img src={venue.imageUrl} alt={venue.name} className="h-full w-full object-cover" />
            </div>

            <div className="p-6">
              <div className="text-2xl font-extrabold text-slate-900">{venue.name}</div>

              <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                <span aria-hidden="true">📍</span>
                <span>{venue.area}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {venue.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 text-sm text-slate-700">
                Price{" "}
                <span className="text-lg font-extrabold text-slate-900">NPR {venue.pricePerHour}</span>{" "}
                per hour
              </div>

              <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                Open hours {openLabel} to {closeLabel}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xl font-extrabold text-slate-900">Book your slot</div>
                <div className="mt-1 text-sm text-slate-600">Choose date, start time, then duration.</div>
              </div>

              {date ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  Available <span className="font-extrabold text-slate-900">{counts.available}</span> of{" "}
                  <span className="font-extrabold text-slate-900">{counts.total}</span>
                </div>
              ) : null}
            </div>

            <div className="mt-6 grid gap-4 pb-24 sm:pb-0">
              <div>
                <label className="text-sm font-semibold text-slate-700">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value)
                    setStartTime("")
                    setHours(1)
                    setError("")
                  }}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">Start time</label>

                {!date ? (
                  <div className="mt-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    Select a date to view slots.
                  </div>
                ) : (
                  <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {slots.map((s) => {
                      const active = s.label === startTime
                      const base =
                        "rounded-xl border px-3 py-3 text-sm font-semibold transition flex items-center justify-center gap-2"

                      const cls = s.isBooked
                        ? `${base} border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed`
                        : active
                        ? `${base} border-green-600 bg-green-600 text-white`
                        : `${base} border-slate-200 bg-white text-slate-800 hover:bg-slate-50`

                      return (
                        <button
                          key={s.label}
                          type="button"
                          disabled={s.isBooked}
                          onClick={() => {
                            setStartTime(s.label)
                            setHours(1)
                            setError("")
                          }}
                          className={cls}
                        >
                          <span>{s.label}</span>
                          {s.isPeak ? (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-extrabold text-amber-800">
                              Peak
                            </span>
                          ) : null}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">Duration</label>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((h) => {
                    const active = h === hours
                    return (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setHours(h)}
                        className={[
                          "rounded-xl border px-3 py-3 text-sm font-semibold transition",
                          active
                            ? "border-green-600 bg-green-600 text-white"
                            : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50",
                        ].join(" ")}
                        disabled={!startTime}
                      >
                        {h} hour{h > 1 ? "s" : ""}
                      </button>
                    )
                  })}
                </div>

                {startTime ? (
                  <div className="mt-3 text-sm text-slate-600">
                    Ends at <span className="font-extrabold text-slate-900">{endTime}</span> • Total{" "}
                    <span className="font-extrabold text-slate-900">NPR {totalPrice}</span>
                  </div>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 mt-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Name</label>
                  <input
                    value={userName}
                    disabled={!editProfile}
                    onChange={(e) => setUserName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="Your Name"
                  />
                  {!editProfile && (
                    <button
                      type="button"
                      className="mt-2 text-xs text-green-700 underline"
                      onClick={() => setEditProfile(true)}
                    >
                      Edit
                    </button>
                  )}
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700">Phone</label>
                  <input
                    value={userPhone}
                    disabled={!editProfile}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="98xxxxxxxx"
                  />
                  {!editProfile && (
                    <button
                      type="button"
                      className="mt-2 text-xs text-green-700 underline"
                      onClick={() => setEditProfile(true)}
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-sm font-semibold text-slate-600">Booking summary</div>

                <div className="mt-2 text-lg font-extrabold text-slate-900">{venue.name}</div>
                <div className="mt-1 text-sm text-slate-600">{venue.area}</div>

                <div className="mt-4 grid gap-2 text-sm text-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Date</span>
                    <span className="font-extrabold text-slate-900">{date || "Select"}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Time</span>
                    <span className="font-extrabold text-slate-900">
                      {startTime ? `${startTime} to ${endTime}` : "Select"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Duration</span>
                    <span className="font-extrabold text-slate-900">{hours}h</span>
                  </div>

                  <div className="h-px w-full bg-slate-200" />

                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Total</span>
                    <span className="text-lg font-extrabold text-slate-900">NPR {totalPrice}</span>
                  </div>
                </div>
              </div>

              {!canBook && startTime ? (
                <div className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
                  Not enough continuous time available. Try a different start time.
                </div>
              ) : null}

              {error ? (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  {error}
                </div>
              ) : null}

              <div className="hidden sm:block">
                <button
                  type="button"
                  className="w-full rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                  disabled={!date || !startTime || !canBook || submitting}
                  onClick={doConfirm}
                >
                  {submitting ? "Confirming..." : "Confirm booking"}
                </button>

                <button
                  type="button"
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  onClick={() => router.back()}
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur sm:hidden">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-slate-900">NPR {totalPrice}</div>
          </div>
          <button
            type="button"
            className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            disabled={!date || !startTime || !canBook || submitting}
            onClick={doConfirm}
          >
            {submitting ? "Confirming..." : "Confirm booking"}
          </button>
        </div>
      </div>
    </main>
  )
}