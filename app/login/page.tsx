"use client"

import { useState } from "react"
import { signIn, signUp } from "@/lib/auth"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleLogin(isSignup: boolean) {
    setLoading(true)
    setError(null)

    const res = isSignup
      ? await signUp(email, password)
      : await signIn(email, password)

    if (res.error) setError(res.error.message)
    else window.location.href = "/"

    setLoading(false)
  }

  return (
    <div className="mx-auto mt-20 max-w-sm rounded-2xl border bg-white p-6">
      <h1 className="text-xl font-bold">Welcome to GameOn</h1>

      <input
        className="mt-4 w-full rounded-lg border p-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="mt-2 w-full rounded-lg border p-2"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      <button
        onClick={() => handleLogin(false)}
        disabled={loading}
        className="mt-4 w-full rounded-lg bg-black p-2 text-white"
      >
        Login
      </button>

      <button
        onClick={() => handleLogin(true)}
        disabled={loading}
        className="mt-2 w-full rounded-lg border p-2"
      >
        Sign up
      </button>
    </div>
  )
}
