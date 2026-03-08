"use client"

import { useMemo, useState } from "react"

type Reward = {
  id: string
  title: string
  desc: string
  points: number
  badge: "Popular" | "New" | "Limited"
}

type RedeemItem = {
  id: string
  title: string
  points: number
  at: string
}

export default function RewardsPage() {
  const [points, setPoints] = useState(320)
  const [history, setHistory] = useState<RedeemItem[]>([])

  const rewards: Reward[] = useMemo(
    () => [
      {
        id: "disc-5",
        title: "5 percent off next booking",
        desc: "Small discount applied on your next booking checkout.",
        points: 120,
        badge: "Popular",
      },
      {
        id: "disc-10",
        title: "10 percent off next booking",
        desc: "Bigger discount for regular players.",
        points: 250,
        badge: "Popular",
      },
      {
        id: "extra-10",
        title: "Extra 10 minutes",
        desc: "Get 10 extra minutes added to your next booking slot.",
        points: 140,
        badge: "New",
      },
      {
        id: "priority-hold",
        title: "Priority slot hold",
        desc: "Hold a slot for 15 minutes while you confirm payment.",
        points: 220,
        badge: "New",
      },
      {
        id: "priority",
        title: "Priority booking access",
        desc: "Get earlier access to peak-time slots at selected venues.",
        points: 500,
        badge: "Limited",
      },
      {
        id: "free-hour",
        title: "One hour free booking",
        desc: "Redeem a full free hour at selected courts.",
        points: 800,
        badge: "Limited",
      },
    ],
    []
  )

  const badgeStyle = (b: Reward["badge"]) => {
    if (b === "Popular") return "bg-green-50 text-green-700"
    if (b === "New") return "bg-blue-50 text-blue-700"
    return "bg-amber-50 text-amber-700"
  }

  const redeem = (r: Reward) => {
    if (points < r.points) return
    const now = new Date()
    const stamp = now.toLocaleString()
    setPoints((p) => p - r.points)
    setHistory((h) => [
      { id: `${r.id}-${now.getTime()}`, title: r.title, points: r.points, at: stamp },
      ...h,
    ])
  }

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Rewards</h1>
            <p className="mt-2 max-w-xl text-slate-600">
              Earn points every time you book. Redeem points for discounts and booking benefits.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Rule</div>
                <div className="mt-1 font-extrabold text-slate-900">20 pts per booking</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Bonus</div>
                <div className="mt-1 font-extrabold text-slate-900">+10 pts morning slots</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Bonus</div>
                <div className="mt-1 font-extrabold text-slate-900">+15 pts new venue</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:w-[360px]">
            <div className="text-sm font-semibold text-slate-700">Your points</div>
            <div className="mt-2 text-4xl font-extrabold text-slate-900">{points}</div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>Progress to 1000</span>
                <span>{Math.min(points, 1000)}/1000</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white ring-1 ring-slate-200">
                <div
                  className="h-full bg-green-600"
                  style={{ width: `${Math.min(100, (points / 1000) * 100)}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Points are demo for now. We will connect it to real bookings later.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-extrabold text-slate-900">Redeem rewards</h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {rewards.map((r) => {
                const canRedeem = points >= r.points
                return (
                  <div
                    key={r.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-lg font-extrabold text-slate-900">{r.title}</div>
                        <div className="mt-2 text-sm text-slate-600">{r.desc}</div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle(
                          r.badge
                        )}`}
                      >
                        {r.badge}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                      <div className="text-sm text-slate-600">
                        <span className="text-slate-500">Cost </span>
                        <span className="text-xl font-extrabold text-slate-900">{r.points}</span>
                        <span className="text-slate-500"> pts</span>
                      </div>

                      <button
                        type="button"
                        disabled={!canRedeem}
                        onClick={() => redeem(r)}
                        className={[
                          "rounded-xl px-4 py-2 text-sm font-semibold transition",
                          canRedeem
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-slate-100 text-slate-400 cursor-not-allowed",
                        ].join(" ")}
                      >
                        Redeem
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          <aside>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900">History</h2>
              <button
                type="button"
                onClick={() => setHistory([])}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Clear
              </button>
            </div>

            {history.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">
                No redemptions yet. Redeem a reward to see it here.
              </div>
            ) : (
              <div className="mt-4 grid gap-3">
                {history.map((h) => (
                  <div
                    key={h.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="font-extrabold text-slate-900">{h.title}</div>
                    <div className="mt-1 text-xs text-slate-500">{h.at}</div>
                    <div className="mt-3 text-sm text-slate-700">
                      Spent <span className="font-extrabold text-slate-900">{h.points}</span> pts
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}
