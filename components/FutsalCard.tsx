import Link from "next/link"
import type { Futsal } from "../app/venues/[id]/data/futsals"

type Props = {
  item: Futsal
}

export default function FutsalCard({ item }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
      <div className="h-40 w-full bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = "none"
          }}
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
            <p className="text-sm text-gray-600">
              {item.area}, {item.city}
            </p>
          </div>

          <div className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
            {item.rating.toFixed(1)}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {item.features.slice(0, 3).map((f) => (
            <span
              key={f}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">From</p>
            <p className="text-lg font-bold text-gray-900">Rs {item.pricePerHour}/hr</p>
            <p className="text-xs text-gray-500">Next: {item.nextAvailable}</p>
          </div>

          <Link
            href={`/booking/${item.id}`}
            className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
          >
            Book
          </Link>
        </div>
      </div>
    </div>
  )
}
