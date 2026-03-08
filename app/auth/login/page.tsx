"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const sp = useSearchParams()

  const [emailOrPhone, setEmailOrPhone] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"player" | "owner">("player")
  const [error, setError] = useState("")

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!emailOrPhone.trim()) {
      setError("Enter phone or email.")
      return
    }
    if (password.trim().length < 4) {
      setError("Enter password.")
      return
    }

    localStorage.setItem("fb_auth", "1")
    localStorage.setItem("fb_role", role)

    const next = sp.get("next")
    if (next) {
      router.replace(next)
      return
    }

    router.replace(role === "owner" ? "/dashboard/owner" : "/dashboard/player")
  }

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">Sign in</h1>
          <p className="mt-2 text-sm text-slate-600">
            Log in to view your dashboard and bookings.
          </p>

          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            <div>
              <label className="text-sm font-semibold text-slate-700">Phone or Email</label>
              <input
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                placeholder="98xxxxxxxx or name@gmail.com"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                placeholder="Enter password"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">Login as</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "player" | "owner")}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
              >
                <option value="player">Player</option>
                <option value="owner">Owner</option>
              </select>
            </div>

            {error ? (
              <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              Sign in
            </button>

            <button
              type="button"
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => {
                localStorage.removeItem("fb_auth")
                localStorage.removeItem("fb_role")
                router.replace("/auth/login")
              }}
            >
              Clear login (demo)
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
