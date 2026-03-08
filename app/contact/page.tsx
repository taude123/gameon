"use client"

import { useMemo, useState } from "react"

type FormType = "business" | "tournament" | "general"

type Payload = {
  type: FormType
  name: string
  emailOrPhone: string
  org: string
  city: string
  message: string
}

export default function ContactPage() {
  const [active, setActive] = useState<FormType>("business")
  const [sent, setSent] = useState(false)

  const [name, setName] = useState("")
  const [emailOrPhone, setEmailOrPhone] = useState("")
  const [org, setOrg] = useState("")
  const [city, setCity] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const titles = useMemo(() => {
    return {
      business: {
        title: "Business Inquiry",
        desc: "Partnerships, sponsorships, listing multiple courts, pricing plans, and collaborations.",
        hint: "Example: I want to partner with GameON for sponsorship or venue onboarding.",
      },
      tournament: {
        title: "Tournament Planning",
        desc: "We help plan tournaments, manage registrations, schedules, and venue coordination.",
        hint: "Example: We want to run a futsal tournament in Lalitpur for 16 teams next month.",
      },
      general: {
        title: "General Message",
        desc: "Anything else you want to ask or suggest.",
        hint: "Example: Feature suggestion or feedback about the platform.",
      },
    } as const
  }, [])

  const resetForm = () => {
    setName("")
    setEmailOrPhone("")
    setOrg("")
    setCity("")
    setMessage("")
    setError("")
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSent(false)

    if (!name.trim()) return setError("Enter your name.")
    if (!emailOrPhone.trim()) return setError("Enter your phone or email.")
    if (!message.trim()) return setError("Write a short message.")

    const payload: Payload = {
      type: active,
      name: name.trim(),
      emailOrPhone: emailOrPhone.trim(),
      org: org.trim(),
      city: city.trim(),
      message: message.trim(),
    }

    console.log("CONTACT SUBMIT:", payload)

    setSent(true)
    resetForm()
  }

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Contact</h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              Reach us for business collaboration or tournament planning. We usually reply fast.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <div className="font-extrabold text-slate-900">Quick links</div>
            <div className="mt-2 grid gap-1">
              <a className="hover:underline" href="mailto:hello@gameon.com">
                Email: hello@gameon.com
              </a>
              <a
                className="hover:underline"
                href="https://wa.me/9779800000000"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp: +977 9800000000
              </a>
              <div className="text-xs text-slate-500">Demo contact info for now</div>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-slate-600">Choose a category</div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setActive("business")
                  setSent(false)
                  setError("")
                }}
                className={[
                  "rounded-2xl border p-5 text-left transition",
                  active === "business"
                    ? "border-green-200 bg-green-50"
                    : "border-slate-200 bg-white hover:bg-slate-50",
                ].join(" ")}
              >
                <div className="text-lg font-extrabold text-slate-900">Business</div>
                <div className="mt-2 text-sm text-slate-600">
                  Partnerships, sponsorships, and venue onboarding.
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActive("tournament")
                  setSent(false)
                  setError("")
                }}
                className={[
                  "rounded-2xl border p-5 text-left transition",
                  active === "tournament"
                    ? "border-green-200 bg-green-50"
                    : "border-slate-200 bg-white hover:bg-slate-50",
                ].join(" ")}
              >
                <div className="text-lg font-extrabold text-slate-900">Tournament Planning</div>
                <div className="mt-2 text-sm text-slate-600">
                  Brackets, schedules, registrations, and venue coordination.
                </div>
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="text-lg font-extrabold text-slate-900">
                {titles[active].title}
              </div>
              <div className="mt-2 text-sm text-slate-600">{titles[active].desc}</div>
              <div className="mt-3 text-sm font-semibold text-slate-700">Tip</div>
              <div className="mt-1 text-sm text-slate-600">{titles[active].hint}</div>

              <button
                type="button"
                onClick={() => {
                  setActive("general")
                  setSent(false)
                  setError("")
                }}
                className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Send a general message instead
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-600">Send a message</div>
            <div className="mt-2 text-xl font-extrabold text-slate-900">
              {titles[active].title}
            </div>
            <p className="mt-2 text-sm text-slate-600">{titles[active].desc}</p>

            <form onSubmit={onSubmit} className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Your name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Phone or email</label>
                  <input
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="98xxxxxxxx or name@gmail.com"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Organization (optional)
                  </label>
                  <input
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="Club, company, school"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    City (optional)
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="Kathmandu, Lalitpur, Pokhara"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 min-h-[130px] w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-200"
                  placeholder="Write your message here..."
                />
              </div>

              {error ? (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  {error}
                </div>
              ) : null}

              {sent ? (
                <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                  Sent. We will get back to you soon.
                </div>
              ) : null}

              <button
                type="submit"
                className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Send message
              </button>

              <div className="text-xs text-slate-500">
                For now this form logs to console. Later we connect it to email or a backend.
              </div>
            </form>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="text-lg font-extrabold text-slate-900">Tournament planning idea</div>
          <p className="mt-2 text-sm text-slate-600">
            We can offer a full tournament toolkit: team registration, fixtures, points table, live
            updates, and referee assignment. This can become a separate feature inside the app.
          </p>
        </section>
      </div>
    </main>
  )
}
