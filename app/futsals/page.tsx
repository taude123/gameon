import Link from "next/link"
import FutsalCard from "@/components/FutsalCard"
import { futsals } from "../venues/[id]/data/futsals"

export default function FutsalsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">GameON</h1>
            <p className="mt-1 text-sm text-gray-600">Your next game starts here.</p>
          </div>
          <Link href="/" className="text-sm font-semibold text-gray-900 hover:underline">
            Back
          </Link>
        </div>

        <div className="mt-6 rounded-2xl border bg-white p-4">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Search by name or area"
            />
            <select className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-900">
              <option>All areas</option>
              <option>Jawalakhel</option>
              <option>Satdobato</option>
              <option>Imadol</option>
              <option>Patan</option>
            </select>
            <select className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-900">
              <option>Sort by</option>
              <option>Price low to high</option>
              <option>Price high to low</option>
              <option>Top rated</option>
            </select>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Filters are UI only for now. We will make them work next.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {futsals.map((item) => (
            <FutsalCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </main>
  )
}
