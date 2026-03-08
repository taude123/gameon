"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import VenueCard from "../components/VenueCard"
import { venues } from "../lib/venues"
import { supabase } from "@/lib/supabaseClient"

function getLocationOptions(list: typeof venues) {
  const set = new Set<string>()
  for (const v of list) {
    const parts = v.area.split(",").map((s) => s.trim())
    const city = parts[parts.length - 1]
    if (city) set.add(city)
  }
  return ["All Locations", ...Array.from(set).sort()]
}

export default function HomePage() {
  const router = useRouter()

  const [q, setQ] = useState("")
  const [location, setLocation] = useState("All Locations")
  const [selectedSport, setSelectedSport] = useState<"futsal" | "basketball" | "pickleball">("futsal")

  useEffect(() => {
    // TEMP: Supabase connection test
    supabase.auth.getSession().then((result) => {
      console.log("[Supabase getSession result]", result)
    })
    const authed = localStorage.getItem("fb_auth") === "1"
    if (!authed) router.replace("/auth/login?next=/")
  }, [router])

  const locations = useMemo(() => getLocationOptions(venues), [])

  const filteredVenues = useMemo(() => {
    const query = q.trim().toLowerCase()

    return venues.filter((v) => {
      const sport = v.sport || "futsal"
      const matchSport = sport === selectedSport

      const matchQuery =
        !query ||
        v.name.toLowerCase().includes(query) ||
        v.area.toLowerCase().includes(query) ||
        v.tags.some((t) => t.toLowerCase().includes(query))

      const matchLocation =
        location === "All Locations" ||
        v.area.toLowerCase().includes(location.toLowerCase())

      return matchSport && matchQuery && matchLocation
    })
  }, [q, location, selectedSport])

  return (
    <main>
      <section className="bg-linear-to-b from-green-700 to-green-600">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="text-center text-4xl font-extrabold text-white md:text-5xl">
            Your next game starts here.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-center text-white/90">
           Discover courts. Pick a time. Play.
          </p>

          <div className="mx-auto mt-8 flex w-full max-w-md justify-center gap-2">
            {["futsal", "basketball", "pickleball"].map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport as any)}
                className={`px-4 py-2 rounded-full font-semibold transition border text-sm ${
                  selectedSport === sport
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {sport.charAt(0).toUpperCase() + sport.slice(1)}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-10 w-full max-w-3xl rounded-2xl bg-white p-3 shadow">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="flex flex-1 items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                <span className="text-slate-500" aria-hidden="true">
                  🔍
                </span>

                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                  placeholder="Search courts by name, area, or tags..."
                />

                <div className="hidden h-5 w-px bg-slate-200 md:block" />

                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                    📍
                  </span>

                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="appearance-none rounded-full bg-white pl-9 pr-9 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-200"
                  >
                    {locations.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                    ▼
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700"
                onClick={() => {}}
              >
                Search
              </button>

              <button
                type="button"
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 md:hidden"
                onClick={() => {
                  setQ("")
                  setLocation("All Locations")
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Available Courts ({filteredVenues.length})
            </h2>

            <button
              type="button"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => {
                setQ("")
                setLocation("All Locations")
              }}
            >
              Clear
            </button>
          </div>

          {/* Coming soon message only if no venues for selected sport */}
          {filteredVenues.length === 0 && (
            <div className="mt-8 rounded-2xl border border-yellow-200 bg-yellow-50 p-8 text-center text-yellow-800 font-semibold">
              {selectedSport.charAt(0).toUpperCase() + selectedSport.slice(1)} courts coming soon!
            </div>
          )}

          {/* Always render the grid if there are venues */}
          {filteredVenues.length > 0 && (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredVenues.map((v) => (
                <VenueCard key={v.id} {...v} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
