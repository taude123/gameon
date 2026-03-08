"use client"

import Link from "next/link"
import RoleGate from "../../../components/RoleGate"

export default function PlayerDashboardPage() {
  return (
    <RoleGate allow="player">
      <main className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Player Dashboard
          </h1>

          <p className="mt-2 text-slate-600">
            Manage your bookings, rewards, and futsal activity.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/my-bookings"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow"
            >
              <div className="text-lg font-extrabold text-slate-900">
                My Bookings
              </div>
              <div className="mt-2 text-sm text-slate-600">
                View upcoming and past bookings.
              </div>
            </Link>

            <Link
              href="/rewards"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow"
            >
              <div className="text-lg font-extrabold text-slate-900">
                Rewards
              </div>
              <div className="mt-2 text-sm text-slate-600">
                Track points and benefits.
              </div>
            </Link>

            <Link
              href="/"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow"
            >
              <div className="text-lg font-extrabold text-slate-900">
                Find Courts
              </div>
              <div className="mt-2 text-sm text-slate-600">
                Search and book futsal courts.
              </div>
            </Link>
          </div>
        </div>
      </main>
    </RoleGate>
  )
}
