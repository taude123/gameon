"use client"

import { useMemo, useState } from "react"

type Team = {
  id: string
  name: string
  city: string
  captain: string
}

type Match = {
  id: string
  round: "Group" | "Semi" | "Final"
  when: string
  venue: string
  teamA: string
  teamB: string
  scoreA?: number
  scoreB?: number
  status: "Upcoming" | "Live" | "Finished"
}

export default function TournamentPage() {
  const [tab, setTab] = useState<"overview" | "teams" | "schedule" | "register">("overview")
  const [query, setQuery] = useState("")

  const [regTeam, setRegTeam] = useState("")
  const [regCity, setRegCity] = useState("")
  const [regCaptain, setRegCaptain] = useState("")
  const [regPhone, setRegPhone] = useState("")
  const [regEmail, setRegEmail] = useState("")
  const [regNote, setRegNote] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  const tournament = useMemo(
    () => ({
      name: "GameON Cup 2026",
      city: "Lalitpur",
      venue: "Kupondole Indoor Arena",
      dates: "Feb 10 - Feb 12",
      teamsLimit: 16,
      entryFee: 5000,
      prize: "NPR 50,000",
    }),
    []
  )

  const teams: Team[] = useMemo(
    () => [
      { id: "t1", name: "Kick Off Kings", city: "Kathmandu", captain: "Sujal" },
      { id: "t2", name: "Lalitpur Lions", city: "Lalitpur", captain: "Aashish" },
      { id: "t3", name: "Pokhara Pythons", city: "Pokhara", captain: "Sagar" },
      { id: "t4", name: "Baneswor Bulls", city: "Kathmandu", captain: "Pratik" },
      { id: "t5", name: "Chabahil Chargers", city: "Kathmandu", captain: "Nishan" },
      { id: "t6", name: "Kupondole Crew", city: "Lalitpur", captain: "Rohit" },
      { id: "t7", name: "Thamel Thunder", city: "Kathmandu", captain: "Bikash" },
      { id: "t8", name: "Lakeside Legends", city: "Pokhara", captain: "Sandesh" },
    ],
    []
  )

  const schedule: Match[] = useMemo(
    () => [
      {
        id: "m1",
        round: "Group",
        when: "Feb 10, 9:00 AM",
        venue: "Court A",
        teamA: "Kick Off Kings",
        teamB: "Kupondole Crew",
        status: "Upcoming",
      },
      {
        id: "m2",
        round: "Group",
        when: "Feb 10, 10:00 AM",
        venue: "Court B",
        teamA: "Lalitpur Lions",
        teamB: "Thamel Thunder",
        status: "Upcoming",
      },
      {
        id: "m3",
        round: "Group",
        when: "Feb 10, 11:00 AM",
        venue: "Court A",
        teamA: "Pokhara Pythons",
        teamB: "Chabahil Chargers",
        status: "Upcoming",
      },
      {
        id: "m4",
        round: "Group",
        when: "Feb 10, 12:00 PM",
        venue: "Court B",
        teamA: "Baneswor Bulls",
        teamB: "Lakeside Legends",
        status: "Upcoming",
      },
      {
        id: "m5",
        round: "Semi",
        when: "Feb 11, 4:00 PM",
        venue: "Main Court",
        teamA: "TBD",
        teamB: "TBD",
        status: "Upcoming",
      },
      {
        id: "m6",
        round: "Final",
        when: "Feb 12, 5:00 PM",
        venue: "Main Court",
        teamA: "TBD",
        teamB: "TBD",
        status: "Upcoming",
      },
    ],
    []
  )

  const statusStyle = (s: Match["status"]) => {
    if (s === "Live") return "bg-red-50 text-red-700"
    if (s === "Finished") return "bg-slate-100 text-slate-700"
    return "bg-green-50 text-green-700"
  }

  const filteredTeams = teams.filter((t) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      t.name.toLowerCase().includes(q) ||
      t.city.toLowerCase().includes(q) ||
      t.captain.toLowerCase().includes(q)
    )
  })

  const onRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSent(false)

    if (!regTeam.trim()) return setError("Enter team name.")
    if (!regCity.trim()) return setError("Enter city.")
    if (!regCaptain.trim()) return setError("Enter captain name.")
    if (!regPhone.trim() && !regEmail.trim()) return setError("Enter phone or email.")

    const payload = {
      team: regTeam.trim(),
      city: regCity.trim(),
      captain: regCaptain.trim(),
      phone: regPhone.trim(),
      email: regEmail.trim(),
      note: regNote.trim(),
    }

    console.log("TOURNAMENT REGISTER:", payload)

    setSent(true)
    setRegTeam("")
    setRegCity("")
    setRegCaptain("")
    setRegPhone("")
    setRegEmail("")
    setRegNote("")
  }

  return (
    <main className="bg-white">
      {/* UPDATED TOP SECTION ONLY */}
      <section className="bg-gradient-to-b from-green-700 to-green-600">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                <span>🏆 {tournament.city}</span>
                <span className="opacity-70">•</span>
                <span>{tournament.dates}</span>
                <span className="opacity-70">•</span>
                <span>{tournament.venue}</span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
                {tournament.name}
              </h1>

              <p className="mt-2 max-w-2xl text-sm text-white/90 sm:text-base">
                Teams, schedule, and registration in one place. Built for organizers and players.
              </p>
            </div>

            <div className="rounded-2xl bg-white/95 p-4 shadow">
              <div className="text-xs font-semibold text-slate-600">Quick info</div>

              <div className="mt-2 grid gap-1 text-sm text-slate-700">
                <div>
                  <span className="font-semibold">Teams:</span> {tournament.teamsLimit}
                </div>
                <div>
                  <span className="font-semibold">Entry fee:</span> NPR {tournament.entryFee}
                </div>
                <div>
                  <span className="font-semibold">Prize pool:</span> {tournament.prize}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTab("register")}
                className="mt-3 w-full rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                Register your team
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {(
              [
                { key: "overview", label: "Overview" },
                { key: "teams", label: "Teams" },
                { key: "schedule", label: "Schedule" },
                { key: "register", label: "Register" },
              ] as const
            ).map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={[
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  "ring-1 ring-white/25",
                  tab === t.key
                    ? "bg-white text-slate-900"
                    : "bg-white/15 text-white hover:bg-white/25",
                ].join(" ")}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* EVERYTHING BELOW IS YOUR ORIGINAL CODE */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        {tab === "overview" ? (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="text-2xl font-extrabold text-slate-900">How it works</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="text-sm font-semibold text-slate-600">Step 1</div>
                  <div className="mt-1 text-lg font-extrabold text-slate-900">Register a team</div>
                  <div className="mt-2 text-sm text-slate-600">
                    Submit team details. Organizer confirms and adds you to schedule.
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="text-sm font-semibold text-slate-600">Step 2</div>
                  <div className="mt-1 text-lg font-extrabold text-slate-900">Get fixtures</div>
                  <div className="mt-2 text-sm text-slate-600">
                    Teams see match time, court, and opponent in one place.
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="text-sm font-semibold text-slate-600">Step 3</div>
                  <div className="mt-1 text-lg font-extrabold text-slate-900">Play & update</div>
                  <div className="mt-2 text-sm text-slate-600">
                    Organizer updates score. Everyone sees live status.
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="text-sm font-semibold text-slate-600">Step 4</div>
                  <div className="mt-1 text-lg font-extrabold text-slate-900">Finals day</div>
                  <div className="mt-2 text-sm text-slate-600">
                    Semi finals and final displayed automatically for the crowd.
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900">Tournament rules</h3>
              <ul className="mt-4 grid gap-3 text-sm text-slate-700">
                <li className="rounded-xl bg-slate-50 p-3">5 a side, rolling substitutions</li>
                <li className="rounded-xl bg-slate-50 p-3">2 x 10 minutes (running time)</li>
                <li className="rounded-xl bg-slate-50 p-3">Group matches then knockouts</li>
                <li className="rounded-xl bg-slate-50 p-3">Referee decision is final</li>
              </ul>

              <button
                type="button"
                onClick={() => setTab("schedule")}
                className="mt-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                View schedule
              </button>
            </div>
          </div>
        ) : null}

        {tab === "teams" ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900">Teams</h2>

              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200 sm:w-[320px]"
                placeholder="Search team, city, captain..."
              />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTeams.map((t) => (
                <div key={t.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="text-lg font-extrabold text-slate-900">{t.name}</div>
                  <div className="mt-2 text-sm text-slate-700">
                    <span className="font-semibold">City:</span> {t.city}
                  </div>
                  <div className="mt-1 text-sm text-slate-700">
                    <span className="font-semibold">Captain:</span> {t.captain}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "schedule" ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-slate-900">Schedule</h2>

            <div className="mt-6 grid gap-4">
              {schedule.map((m) => (
                <div
                  key={m.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {m.round}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                          m.status
                        )}`}
                      >
                        {m.status}
                      </span>
                    </div>

                    <div className="mt-3 text-lg font-extrabold text-slate-900">
                      {m.teamA} vs {m.teamB}
                    </div>

                    <div className="mt-2 text-sm text-slate-600">
                      {m.when} • {m.venue}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                      {typeof m.scoreA === "number" && typeof m.scoreB === "number"
                        ? `${m.scoreA} - ${m.scoreB}`
                        : "Score: TBD"}
                    </div>

                    <button
                      type="button"
                      onClick={() => setTab("register")}
                      className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                    >
                      Join
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "register" ? (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="text-2xl font-extrabold text-slate-900">Register your team</h2>
              <p className="mt-2 text-sm text-slate-600">
                Fill details and we will confirm your slot. For now it logs to console.
              </p>

              <form onSubmit={onRegister} className="mt-6 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Team name</label>
                    <input
                      value={regTeam}
                      onChange={(e) => setRegTeam(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                      placeholder="Your team name"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700">City</label>
                    <input
                      value={regCity}
                      onChange={(e) => setRegCity(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                      placeholder="Kathmandu, Lalitpur, Pokhara"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Captain name</label>
                    <input
                      value={regCaptain}
                      onChange={(e) => setRegCaptain(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                      placeholder="Captain name"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700">Phone</label>
                    <input
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                      placeholder="98xxxxxxxx"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Email (optional)</label>
                  <input
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="name@gmail.com"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Notes (optional)</label>
                  <textarea
                    value={regNote}
                    onChange={(e) => setRegNote(e.target.value)}
                    className="mt-2 min-h-[120px] w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="Anything organizer should know..."
                  />
                </div>

                {error ? (
                  <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {error}
                  </div>
                ) : null}

                {sent ? (
                  <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                    Submitted. Organizer will contact you soon.
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Submit registration
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="text-sm font-semibold text-slate-600">Summary</div>
              <div className="mt-2 text-xl font-extrabold text-slate-900">{tournament.name}</div>

              <div className="mt-4 grid gap-2 text-sm text-slate-700">
                <div>
                  <span className="font-semibold">Venue:</span> {tournament.venue}
                </div>
                <div>
                  <span className="font-semibold">Dates:</span> {tournament.dates}
                </div>
                <div>
                  <span className="font-semibold">Teams limit:</span> {tournament.teamsLimit}
                </div>
                <div>
                  <span className="font-semibold">Entry fee:</span> NPR {tournament.entryFee}
                </div>
                <div>
                  <span className="font-semibold">Prize pool:</span> {tournament.prize}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                Organizer will confirm your team and share payment details.
              </div>

              <button
                type="button"
                onClick={() => setTab("schedule")}
                className="mt-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Back to schedule
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </main>
  )
}
