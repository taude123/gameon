import Link from "next/link"

type Props = {
  id: string
  name: string
  area: string
  rating: number
  pricePerHour: number
  tags: string[]
  imageUrl: string
}

export default function VenueCard(props: Props) {
  const { id, name, area, rating, pricePerHour, tags, imageUrl } = props

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="relative h-48 w-full overflow-hidden bg-slate-200">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-xs font-semibold text-slate-900 shadow">
          <span className="text-yellow-500">★</span>
          <span>{rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-4">
        <div className="text-lg font-extrabold text-slate-900">{name}</div>

        <div className="mt-1 flex items-center gap-2 text-sm text-slate-600">
          <span aria-hidden="true">📍</span>
          <span>{area}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
          <div className="text-sm text-slate-600">
            NPR{" "}
            <span className="text-xl font-extrabold text-slate-900">{pricePerHour}</span>
            <span className="text-slate-500"> /hour</span>
          </div>

          <Link
            href={`/venues/${id}`}
            className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  )
}
