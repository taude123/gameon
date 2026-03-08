"use client"

import { useEffect, useMemo, useState } from "react"
import { getVenues, getVenuesAsync, type Venue } from "@/lib/venues"
import VenueCard from "@/components/VenueCard"

const SPORTS: Array<{ key: "futsal" | "basketball" | "pickleball"; label: string }> = [
  { key: "futsal", label: "Futsal" },
  { key: "basketball", label: "Basketball" },
  { key: "pickleball", label: "Pickleball" },
]

export default function HomeClient() {
  const [q, setQ] = useState("")
  const [location, setLocation] = useState("All Locations")
  const [selectedSport, setSelectedSport] = useState<"futsal" | "basketball" | "pickleball">("futsal")

  const [venues, setVenues] = useState<Venue[]>(getVenues())

  useEffect(() => {
    getVenuesAsync().then(setVenues)
  }, [])

  const locations = useMemo(() => {
    const areas = Array.from(new Set(venues.map((v) => v.area).filter(Boolean)))
    return ["All Locations", ...areas]
  }, [venues])

  const filteredVenues = useMemo(() => {
    const query = q.trim().toLowerCase()

    return venues.filter((v) => {
      const matchSport = (v.sport ?? "futsal") === selectedSport

      const matchQuery =
        !query ||
        v.name.toLowerCase().includes(query) ||
        v.area.toLowerCase().includes(query) ||
        v.tags.some((t) => t.toLowerCase().includes(query))

      const matchLocation =
        location === "All Locations" || v.area.toLowerCase().includes(location.toLowerCase())

      return matchSport && matchQuery && matchLocation
    })
  }, [venues, q, location, selectedSport])

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          {SPORTS.map((s) => {
            const active = selectedSport === s.key
            return (
              <button
                key={s.key}
                onClick={() => setSelectedSport(s.key)}
                className={
                  active
                    ? "rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white"
                    : "rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-50"
                }
              >
                {s.label}
              </button>
            )
          })}
        </div>

        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search courts, areas, tags"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm outline-none md:w-72"
          />

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm outline-none md:w-64"
          >
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="text-sm font-semibold text-gray-900">
          Available Courts ({filteredVenues.length})
        </div>
      </div>

      {filteredVenues.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="text-base font-semibold text-gray-900">No courts found</div>
          <div className="mt-1 text-sm text-gray-600">Try changing sport, location, or search.</div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVenues.map((v) => (
            <VenueCard key={v.id} {...v} />
          ))}
        </div>
      )}
    </div>
  )
}
