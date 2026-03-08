"use client"

import Link from "next/link"
import { useState } from "react"

export default function Footer() {
  const year = new Date().getFullYear()
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    console.log("Newsletter signup:", email)
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14">
        {/* TOP GRID */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-fit items-center justify-center rounded-2xl bg-green-600 text-white text-xl">
                <span className="mr-1">⚽</span>
                <span className="mr-1">🏀</span>
                <span>🥒</span>
              </div>
              <div className="leading-tight">
                <div className="text-lg font-extrabold text-white">GameON</div>
                <div className="text-xs text-slate-400">
                  Find a court. Lock a slot.
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-400">
              Book courts fast. Organize games. Run tournaments. Play more.
            </p>

            {/* SOCIAL */}
            <div className="mt-5 flex gap-3">
              <a
                href="https://instagram.com/yourgameonapp" target="_blank" rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 flex items-center gap-2"
              >
                <svg width="18" height="18" fill="currentColor" aria-hidden="true" className="inline"><circle cx="9" cy="9" r="8" stroke="white" strokeWidth="2" fill="none"/><circle cx="9" cy="9" r="3" fill="white"/></svg>
                Instagram
              </a>
              <a
                href="https://facebook.com/yourgameonapp" target="_blank" rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 flex items-center gap-2"
              >
                <svg width="18" height="18" fill="currentColor" aria-hidden="true" className="inline"><rect x="3" y="3" width="12" height="12" rx="3" stroke="white" strokeWidth="2" fill="none"/><text x="9" y="13" textAnchor="middle" fontSize="10" fill="white">f</text></svg>
                Facebook
              </a>
            </div>
          </div>

          {/* PLAYERS */}
          <div>
            <div className="text-sm font-extrabold text-white">For Players</div>
            <ul className="mt-4 grid gap-3 text-sm">
              <li>
                <Link href="/my-bookings" className="text-slate-400 hover:text-white">
                  My bookings
                </Link>
              </li>
              <li>
                <Link href="/rewards" className="text-slate-400 hover:text-white">
                  Rewards
                </Link>
              </li>
              <li>
                <Link href="/tournament" className="text-slate-400 hover:text-white">
                  Tournaments
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-slate-400 hover:text-white">
                  Sign in
                </Link>
              </li>
            </ul>
          </div>

          {/* OWNERS */}
          <div>
            <div className="text-sm font-extrabold text-white">For Court Owners</div>
            <ul className="mt-4 grid gap-3 text-sm">
              <li>
                <Link href="/list-your-court" className="text-slate-400 hover:text-white">
                  List your court
                </Link>
              </li>
              <li>
                <Link href="/dashboard/owner" className="text-slate-400 hover:text-white">
                  Owner dashboard
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white">
                  Business partnerships
                </Link>
              </li>
            </ul>

            {/* FEATURED COURTS */}
            <div className="mt-6 rounded-2xl bg-slate-800 p-4">
              <div className="text-sm font-extrabold text-white">
                Top courts this week
              </div>
              <ul className="mt-3 grid gap-2 text-sm text-slate-400">
                <li>Kick Off Arena • Kathmandu</li>
                <li>Striker&apos;s Den • Lalitpur</li>
                <li>Victory Ground • Pokhara</li>
              </ul>
            </div>
          </div>

          {/* NEWSLETTER */}
          <div>
            <div className="text-sm font-extrabold text-white">
              Stay in the game
            </div>

            <p className="mt-3 text-sm text-slate-400">
              Weekly updates on tournaments, offers, and new courts.
            </p>

            {!subscribed ? (
              <form onSubmit={onSubscribe} className="mt-4 flex flex-col gap-3">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="rounded-xl bg-slate-800 px-4 py-3 text-sm text-white outline-none ring-1 ring-slate-700 focus:ring-green-500"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <div className="mt-4 rounded-xl bg-green-900/40 px-4 py-3 text-sm font-semibold text-green-300">
                You&apos;re subscribed 🎉
              </div>
            )}

            {/* CONTACT */}
            <div className="mt-6 grid gap-2 text-sm text-slate-400">
              <div>📍 Lalitpur, Nepal</div>
              <div>✉️ support@GameON.com</div>
              <div>📞 +977 98XXXXXXXX</div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-400">
            © {year} <span className="font-semibold text-white">GameON</span>.
            All rights reserved.
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
            <span className="text-slate-600">|</span>
            <span>Built for Nepal's sports community</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
