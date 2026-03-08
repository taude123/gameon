export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold text-slate-900">About GameON</h1>
          <p className="mt-4 text-lg text-slate-600">
           GameON is built to make sports court booking simple, fast, and fair for players and court owners. We bring futsal, basketball, and pickleball courts onto one platform so players can focus on playing, not planning.
          </p>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-extrabold text-slate-900">The problem</h2>
              <p className="mt-4 text-slate-700">
               Booking a sports court is still mostly manual. Players often have to call, message, or visit venues just to check availability. Double bookings, unclear pricing, and last-minute cancellations are common across many court sports.
              </p>
              <p className="mt-3 text-slate-700">
                For court owners, managing time slots, payments, and tournaments becomes increasingly difficult as demand grows and multiple sports are involved.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-500">Our focus</div>
              <ul className="mt-4 grid gap-3 text-sm text-slate-700">
                <li>• Real-time court availability</li>
                <li>• Simple booking for players</li>
                <li>• Easy slot management for owners</li>
                <li>• Transparent pricing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Our solution</h2>
            <p className="mt-4 text-slate-700">
              GameON brings sports courts, players, and organizers onto one platform. Whether it’s futsal, basketball, or pickleball, GameON makes discovering courts, booking time slots, and running tournaments seamless.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-extrabold text-slate-900">For players</div>
            <ul className="mt-3 grid gap-2 text-sm text-slate-700">
              <li>• Search and book courts instantly</li>
              <li>• Manage bookings in one place</li>
              <li>• Earn rewards for regular play</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-extrabold text-slate-900">For owners</div>
            <ul className="mt-3 grid gap-2 text-sm text-slate-700">
              <li>• Manage courts and time slots</li>
              <li>• Reduce booking conflicts</li>
              <li>• Host tournaments easily</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">Tournament vision</h2>
              <p className="mt-4 text-slate-700">
               Beyond bookings, GameON is built to support local tournaments. Team registration, fixtures, schedules, and live updates are all designed to be simple and reliable, so organizers can focus on the game, not the logistics.
              </p>
              <p className="mt-3 text-slate-700">
                This strengthens sports communities and creates more competitive opportunities for players.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-500">Coming soon</div>
              <ul className="mt-4 grid gap-3 text-sm text-slate-700">
                <li>• Tournament brackets & points tables</li>
                <li>• Online team registration</li>
                <li>• Match schedules & results</li>
                <li>• Referee and venue coordination</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-2xl font-extrabold text-slate-900">
         Built for the sports community
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-slate-600">
            GameON is designed with players and court owners at the center. Our goal is to simplify court booking today and support competitive growth across futsal, basketball, pickleball, and more tomorrow.
          </p>
        </div>
      </section>
    </main>
  )
}
