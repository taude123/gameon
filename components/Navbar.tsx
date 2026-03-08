"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useMemo, useState } from "react"
import { logoutClient, useAuth } from "./useAuth"

type NavItem = { label: string; href: string }

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const { ready, authed, role } = useAuth()

  const commonNav: NavItem[] = useMemo(
    () => [
      { label: "Home", href: "/" },
      { label: "My Bookings", href: "/my-bookings" },
      { label: "Rewards", href: "/rewards" },
      { label: "Tournament", href: "/tournament" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "List your court", href: "/list-your-court" }, // Added new nav item
    ],
    []
  )

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(href + "/")
  }

  const linkClass = (href: string) => {
    const active = isActive(href)
    return [
      "rounded-full px-3 py-2 text-sm font-semibold transition",
      active ? "bg-green-600 text-white" : "text-slate-700 hover:bg-slate-100",
    ].join(" ")
  }

  const onLogout = () => {
    logoutClient()
    setOpen(false)
    router.replace("/auth/login")
  }

  const rightDesktop = () => {
    if (!ready) return null

    if (!authed) {
      return (
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/auth/login"
            className="text-sm font-semibold text-green-700 hover:text-green-800"
          >
            Sign In
          </Link>
          <Link
            href="/list-your-court"
            className="rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-700"
          >
            List Your Court
          </Link>
        </div>
      )
    }

    return (
      <div className="hidden items-center gap-3 md:flex">
        <Link
          href={role === "owner" ? "/dashboard/owner" : "/dashboard/player"}
          className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
        >
          {role === "owner" ? "Owner Dashboard" : "Player Dashboard"}
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Logout
        </button>
      </div>
    )
  }

  const rightMobile = () => {
    if (!ready) return null

    if (!authed) {
      return (
        <div className="mt-4 flex flex-col gap-2">
          <Link
            href="/auth/login"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            onClick={() => setOpen(false)}
          >
            Sign In
          </Link>
          <Link
            href="/list-your-court"
            className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
            onClick={() => setOpen(false)}
          >
            List Your Court
          </Link>
        </div>
      )
    }

    return (
      <div className="mt-4 flex flex-col gap-2">
        <Link
          href={role === "owner" ? "/dashboard/owner" : "/dashboard/player"}
          className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          onClick={() => setOpen(false)}
        >
          {role === "owner" ? "Owner Dashboard" : "Player Dashboard"}
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Logout
        </button>
      </div>
    )
  }

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-600 text-white">
            <span className="text-lg">⚽</span>
          </div>

          <div className="leading-tight">
            <div className="text-lg font-extrabold text-slate-900">GameON</div>
            <div className="text-xs text-slate-500">Find a court. Lock a slot.</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {commonNav.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>

        {rightDesktop()}

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Open menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <div className="flex flex-col gap-2">
              {commonNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={linkClass(item.href)}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {rightMobile()}
          </div>
        </div>
      ) : null}

      <div className="h-px w-full bg-slate-200" />
    </header>
  )
}
