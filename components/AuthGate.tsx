"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const authed = localStorage.getItem("fb_auth") === "1"
    const isAuthRoute = pathname.startsWith("/auth/")

    if (!authed && !isAuthRoute) {
      const next = encodeURIComponent(pathname || "/")
      router.replace(`/auth/login?next=${next}`)
      return
    }

    setReady(true)
  }, [pathname, router])

  if (!ready) return null

  return <>{children}</>
}
