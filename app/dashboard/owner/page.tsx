 "use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import {
  clearVenueOverride,
  getVenueOverride,
  setVenueOverride,
} from "../../../lib/venueOverrides"
import { getVenues, type Venue } from "../../../lib/venues"
import { getBookings } from "../../../lib/bookings"
import { addBlock, getBlocks, removeBlock } from "../../../lib/blocks"

type Booking = ReturnType<typeof getBookings>[number]

type Slot = {
  label: string
  minutes: number
  isBooked: boolean
  isBlocked: boolean
}

function todayISO() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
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

function labelToMinutes(label: string) {
  const [time, apRaw] = label.trim().split(" ")
  const ap = (apRaw || "").toUpperCase()
  const [hh, mm] = time.split(":").map(Number)
  let h = hh
  if (ap === "PM" && h !== 12) h += 12
  if (ap === "AM" && h === 12) h = 0
  return h * 60 + (mm || 0)
}

export default function OwnerDashboardPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  const [selectedId, setSelectedId] = useState<string>("")
  const [pricePerHour, setPricePerHour] = useState<number>(0)
  const [openTime, setOpenTime] = useState<string>("06:00")
  const [closeTime, setCloseTime] = useState<string>("22:00")
  const [slotMinutes, setSlotMinutes] = useState<number>(60)
  const [peakStart, setPeakStart] = useState<string>("18:00")
  const [peakEnd, setPeakEnd] = useState<string>("21:00")
  const [saved, setSaved] = useState<string>("")

  const [day, setDay] = useState<string>(todayISO())
  const [blockReason, setBlockReason] = useState<string>("Maintenance")

  const venues = useMemo(() => {
    if (!ready) return []
    return getVenues()
  }, [ready, saved])

  useEffect(() => {
    const authed = localStorage.getItem("fb_auth") === "1"
    const role = localStorage.getItem("fb_role")

    if (!authed) {
      router.replace("/auth/login?next=/dashboard/owner")
      return
    }
    if (role !== "owner") {
      router.replace("/dashboard/player")
      return
    }
    setReady(true)
  }, [router])

  useEffect(() => {
    if (!ready) return
    if (!venues.length) return
    if (!selectedId) {
      setSelectedId(venues[0].id)
      return
    }
    const exists = venues.some((v) => v.id === selectedId)
    if (!exists) setSelectedId(venues[0].id)
  }, [ready, venues, selectedId])

  useEffect(() => {
    if (!ready) return
    if (!selectedId) return

    const v = venues.find((x) => x.id === selectedId)
    if (!v) return

    const o = getVenueOverride(selectedId)

    setPricePerHour(o.pricePerHour ?? v.pricePerHour)
    setOpenTime(o.openTime ?? v.openTime)
    setCloseTime(o.closeTime ?? v.closeTime)
    setSlotMinutes(o.slotMinutes ?? v.slotMinutes)

    const basePeak = (o.peak ?? v.peak)?.[0]
    setPeakStart(basePeak?.start ?? "18:00")
    setPeakEnd(basePeak?.end ?? "21:00")
  }, [ready, selectedId, venues])

  useEffect(() => {
    if (!saved) return
    const t = setTimeout(() => setSaved(""), 2500)
    return () => clearTimeout(t)
  }, [saved])

  const selectedVenue: Venue | undefined = useMemo(
    () => venues.find((v) => v.id === selectedId),
    [venues, selectedId]
  )

  const bookingsForDay = useMemo(() => {
    if (!ready || !selectedVenue || !day) return []
    const all = getBookings() as Booking[]
    return all
      .filter((b) => b.venueId === selectedVenue.id && b.date === day)
      .sort((a, b) => (a.startTime > b.startTime ? 1 : -1))
  }, [ready, selectedVenue, day, saved])

  const blocksForDay = useMemo(() => {
    if (!ready || !selectedVenue || !day) return []
    const all = getBlocks()
    return all
      .filter((b) => b.venueId === selectedVenue.id && b.date === day)
      .sort((a, b) => (a.startTime > b.startTime ? 1 : -1))
  }, [ready, selectedVenue, day, saved])

  const takenSet = useMemo(() => {
    if (!selectedVenue) return new Set<string>()
    const step = selectedVenue.slotMinutes

    const taken: string[] = []

    for (const b of bookingsForDay) {
      const start = labelToMinutes(b.startTime)
      const end = labelToMinutes(b.endTime)
      for (let t = start; t < end; t += step) taken.push(minutesToLabel(t))
    }

    for (const bl of blocksForDay) {
      const start = labelToMinutes(bl.startTime)
      const end = labelToMinutes(bl.endTime)
      for (let t = start; t < end; t += step) taken.push(minutesToLabel(t))
    }

    return new Set(taken)
  }, [selectedVenue, bookingsForDay, blocksForDay])

  const slots: Slot[] = useMemo(() => {
    if (!selectedVenue) return []
    const openMin = hmToMinutes(selectedVenue.openTime)
    const closeMin = hmToMinutes(selectedVenue.closeTime)
    const step = selectedVenue.slotMinutes

    const bookedTimes = new Set<string>()
    for (const b of bookingsForDay) {
      const start = labelToMinutes(b.startTime)
      const end = labelToMinutes(b.endTime)
      for (let t = start; t < end; t += step) bookedTimes.add(minutesToLabel(t))
    }

    const blockedTimes = new Set<string>()
    for (const bl of blocksForDay) {
      const start = labelToMinutes(bl.startTime)
      const end = labelToMinutes(bl.endTime)
      for (let t = start; t < end; t += step) blockedTimes.add(minutesToLabel(t))
    }

    const out: Slot[] = []
    for (let t = openMin; t + step <= closeMin; t += step) {
      const label = minutesToLabel(t)
      out.push({
        label,
        minutes: t,
        isBooked: bookedTimes.has(label),
        isBlocked: blockedTimes.has(label),
      })
    }
    return out
  }, [selectedVenue, bookingsForDay, blocksForDay])

  if (!ready) return null

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-extrabold text-slate-900">Owner Dashboard</h1>
        <p className="mt-2 text-slate-600">Manage your courts, bookings, and availability.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-lg font-extrabold text-slate-900">Your courts</div>

            <div className="mt-4 grid gap-2">
              {venues.map((v) => {
                const active = v.id === selectedId
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedId(v.id)}
                    className={[
                      "w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold",
                      active
                        ? "border-green-600 bg-green-50 text-slate-900"
                        : "border-slate-200 bg-white hover:bg-slate-50",
                    ].join(" ")}
                  >
                    <div className="text-slate-900">{v.name}</div>
                    <div className="mt-1 text-xs text-slate-600">{v.area}</div>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                if (!selectedId) return
                clearVenueOverride(selectedId)
                setSaved(String(Date.now()))
              }}
              className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Reset selected court to defaults
            </button>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-700">
                    Bookings and blocks
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    Pick a date to manage availability.
                  </div>
                </div>

                <input
                  type="date"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-200"
                />
              </div>

              <div className="mt-4 grid gap-3">
                <div className="rounded-xl bg-white p-3">
                  <div className="text-xs font-semibold text-slate-600">Bookings</div>
                  <div className="mt-2 text-sm font-extrabold text-slate-900">
                    {bookingsForDay.length}
                  </div>
                </div>

                <div className="rounded-xl bg-white p-3">
                  <div className="text-xs font-semibold text-slate-600">Blocked slots</div>
                  <div className="mt-2 text-sm font-extrabold text-slate-900">
                    {blocksForDay.length}
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-white p-3">
                <div className="text-xs font-semibold text-slate-600">Block reason</div>
                <input
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  placeholder="Maintenance, Private event, Staff match..."
                />
              </div>

              <div className="mt-4 text-xs font-semibold text-slate-600">
                Click a slot to block it
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                {slots.map((s) => {
                  const base =
                    "rounded-xl border px-3 py-3 text-sm font-semibold transition text-center"
                  if (s.isBooked) {
                    return (
                      <div
                        key={s.label}
                        className={`${base} border-slate-200 bg-slate-100 text-slate-400`}
                      >
                        {s.label}
                        <div className="mt-1 text-[11px] font-semibold">Booked</div>
                      </div>
                    )
                  }

                  if (s.isBlocked) {
                    return (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => {
                          const blk = blocksForDay.find((b) => b.startTime === s.label)
                          if (!blk) return
                          removeBlock(blk.id)
                          setSaved(String(Date.now()))
                        }}
                        className={`${base} border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100`}
                        title="Click to unblock"
                      >
                        {s.label}
                        <div className="mt-1 text-[11px] font-semibold">Blocked</div>
                      </button>
                    )
                  }

                  const endLabel = selectedVenue
                    ? minutesToLabel(s.minutes + selectedVenue.slotMinutes)
                    : ""

                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => {
                        if (!selectedVenue) return
                        addBlock({
                          venueId: selectedVenue.id,
                          date: day,
                          startTime: s.label,
                          endTime: endLabel,
                          reason: blockReason || "Blocked",
                        })
                        setSaved(String(Date.now()))
                      }}
                      className={`${base} border-slate-200 bg-white text-slate-800 hover:bg-slate-50`}
                    >
                      {s.label}
                      <div className="mt-1 text-[11px] font-semibold text-slate-500">
                        Block
                      </div>
                    </button>
                  )
                })}
              </div>

              {blocksForDay.length ? (
                <div className="mt-4 rounded-xl bg-white p-3">
                  <div className="text-xs font-semibold text-slate-600">Blocked list</div>
                  <div className="mt-2 grid gap-2">
                    {blocksForDay.map((b) => (
                      <div
                        key={b.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-extrabold text-slate-900">
                            {b.startTime} to {b.endTime}
                          </div>
                          <div className="mt-1 text-xs text-slate-600">{b.reason || "Blocked"}</div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            removeBlock(b.id)
                            setSaved(String(Date.now()))
                          }}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Unblock
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xl font-extrabold text-slate-900">Court settings</div>
                <div className="mt-1 text-sm text-slate-600">
                  Update price and hours. This immediately affects booking availability.
                </div>
              </div>

              {selectedVenue ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  Editing{" "}
                  <span className="font-extrabold text-slate-900">{selectedVenue.name}</span>
                </div>
              ) : null}
            </div>

            <div className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Price per hour (NPR)
                  </label>
                  <input
                    type="number"
                    value={pricePerHour}
                    onChange={(e) => setPricePerHour(Number(e.target.value || 0))}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Slot length (minutes)
                  </label>
                  <select
                    value={slotMinutes}
                    onChange={(e) => setSlotMinutes(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  >
                    <option value={30}>30</option>
                    <option value={60}>60</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Open time</label>
                  <input
                    type="time"
                    value={openTime}
                    onChange={(e) => setOpenTime(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Close time</label>
                  <input
                    type="time"
                    value={closeTime}
                    onChange={(e) => setCloseTime(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Peak start</label>
                  <input
                    type="time"
                    value={peakStart}
                    onChange={(e) => setPeakStart(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Peak end</label>
                  <input
                    type="time"
                    value={peakEnd}
                    onChange={(e) => setPeakEnd(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>
              </div>

              {saved ? (
                <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                  Saved. Your home page and booking slots now use these settings.
                </div>
              ) : null}

              <button
                type="button"
                className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                onClick={() => {
                  if (!selectedId) return
                  setVenueOverride(selectedId, {
                    pricePerHour,
                    openTime,
                    closeTime,
                    slotMinutes,
                    peak: [{ start: peakStart, end: peakEnd }],
                  })
                  setSaved(String(Date.now()))
                }}
              >
                Save settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
