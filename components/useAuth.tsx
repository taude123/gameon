"use client"

import { useEffect, useState } from "react"

type Role = "player" | "owner"
type AuthState = {
  ready: boolean
  authed: boolean
  role: Role
}

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({
    ready: false,
    authed: false,
    role: "player",
  })

  useEffect(() => {
    const authed = localStorage.getItem("fb_auth") === "1"
    const role = (localStorage.getItem("fb_role") as Role) || "player"
    setState({ ready: true, authed, role })
  }, [])

  return state
}

export function logoutClient() {
  localStorage.removeItem("fb_auth")
  localStorage.removeItem("fb_role")
}
