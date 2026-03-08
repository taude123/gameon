"use client"

import { useState } from "react"

export default function ListYourCourtPage() {
  const [name, setName] = useState("")
  const [city, setCity] = useState("")
  const [location, setLocation] = useState("")
  const [phone, setPhone] = useState("")
  const [price, setPrice] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSent(false)

    if (!name.trim()) return setError("Court name is required.")
    if (!city.trim()) return setError("City is required.")
    if (!phone.trim()) return setError("Contact number is required.")
    if (!price.trim()) return setError("Price per hour is required.")

    const payload = {
      name,
      city,
      location,
      phone,
      price,
      message,
    }

    console.log("LIST COURT REQUEST:", payload)

    setSent(true)
    setName("")
    setCity("")
    setLocation("")
    setPhone("")
    setPrice("")
    setMessage("")
  }

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-green-700 to-green-600">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="text-4xl font-extrabold text-white md:text-5xl">
            List Your Futsal Court
          </h1>
          <p className="mt-4 max-w-2xl text-white/90">
            Reach more players, manage bookings easily, and grow your futsal business with
            GameON.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-extrabold text-slate-900">More bookings</div>
            <p className="mt-2 text-sm text-slate-600">
              Get discovered by players searching for courts in your area.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-extrabold text-slate-900">Easy management</div>
            <p className="mt-2 text-sm text-slate-600">
              Manage time slots, pricing, and availability from one dashboard.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-extrabold text-slate-900">Host tournaments</div>
            <p className="mt-2 text-sm text-slate-600">
              Participate in or host tournaments and events through the platform.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Court details
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Fill in basic details. Our team will contact you to complete onboarding.
            </p>

            <form onSubmit={onSubmit} className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Court name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="ABC Futsal Arena"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">City</label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="Kathmandu, Lalitpur"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Location / Area (optional)
                </label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  placeholder="Baneshwor, Kupondole"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Contact number
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="98xxxxxxxx"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Price per hour (NPR)
                  </label>
                  <input
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="2000"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Message (optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 min-h-[120px] w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  placeholder="Any additional details about your court"
                />
              </div>

              {error ? (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  {error}
                </div>
              ) : null}

              {sent ? (
                <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                  Submitted successfully. We will contact you soon.
                </div>
              ) : null}

              <button
                type="submit"
                className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Submit request
              </button>

              <div className="text-xs text-slate-500">
                This is a demo submission. Backend integration comes later.
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
