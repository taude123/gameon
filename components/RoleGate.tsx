"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

type Role = "player" | "owner"

export default function RoleGate({
  allow,
  children,
}: {
  allow: Role
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const authed = localStorage.getItem("fb_auth") === "1"
    const role = localStorage.getItem("fb_role") as Role | null

    if (!authed) {
      router.replace(`/auth/login?next=${pathname}`)
      return
    }

    if (role !== allow) {
      router.replace(
        role === "owner" ? "/dashboard/owner" : "/dashboard/player"
      )
    }
  }, [allow, pathname, router])

  return <>{children}</>
}
