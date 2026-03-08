import Link from "next/link"
import { futsals } from "../../venues/[id]/data/futsals"

export default async function BookingPage({ params }: { params: { id: string } }) {
  const item = futsals.find((f) => f.id === params.id)

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/futsals" className="text-sm font-semibold text-gray-900 hover:underline">
          Back to futsals
        </Link>

        <div className="mt-6 rounded-2xl border bg-white p-6">
          <h1 className="text-2xl font-extrabold text-gray-900">Booking</h1>

          {item ? (
            <p className="mt-2 text-gray-700">
              You are booking: <span className="font-semibold">{item.name}</span>
            </p>
          ) : (
            <p className="mt-2 text-gray-600">Futsal not found</p>
          )}

          <p className="mt-6 text-sm text-gray-600">
            Placeholder page. Next we build date, time, name, phone, confirm.
          </p>
        </div>
      </div>
    </main>
  )
}
