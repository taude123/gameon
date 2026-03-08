import { getVenueOverrides } from "./venueOverrides"
import { supabase } from "./supabaseClient"

export type PeakRange = { start: string; end: string }

export type Venue = {
  id: string
  name: string
  area: string
  rating: number
  pricePerHour: number
  tags: string[]
  imageUrl: string
  openTime: string
  closeTime: string
  slotMinutes: number
  peak: PeakRange[]
  sport?: "futsal" | "basketball" | "pickleball"
  ownerWhatsApp: string
}

export const venuesBase: Venue[] = [
  {
    id: "kick-off",
    name: "Kick Off Futsal Arena",
    area: "Baneshwor, Kathmandu",
    rating: 4.8,
    pricePerHour: 2500,
    tags: ["Indoor", "Parking", "Shower"],
    imageUrl:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
    openTime: "06:00",
    closeTime: "22:00",
    slotMinutes: 60,
    peak: [{ start: "18:00", end: "21:00" }],
    sport: "futsal",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "strikers-den",
    name: "Striker's Den",
    area: "Kupondole, Lalitpur",
    rating: 4.6,
    pricePerHour: 2000,
    tags: ["Indoor", "Parking", "Cafe"],
    imageUrl:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80",
    openTime: "07:00",
    closeTime: "23:00",
    slotMinutes: 60,
    peak: [{ start: "18:00", end: "21:00" }],
    sport: "futsal",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "goal-zone",
    name: "Goal Zone Futsal",
    area: "Chabahil, Kathmandu",
    rating: 4.7,
    pricePerHour: 2200,
    tags: ["Indoor", "LED Lights", "Parking"],
    imageUrl:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
    openTime: "06:00",
    closeTime: "22:00",
    slotMinutes: 60,
    peak: [{ start: "18:00", end: "21:00" }],
    sport: "futsal",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "thamel-5v5",
    name: "Thamel 5v5 Arena",
    area: "Thamel, Kathmandu",
    rating: 4.5,
    pricePerHour: 1800,
    tags: ["Indoor", "Cafe", "Parking"],
    imageUrl:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
    openTime: "08:00",
    closeTime: "22:00",
    slotMinutes: 60,
    peak: [{ start: "18:00", end: "21:00" }],
    sport: "futsal",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "patan-pro",
    name: "Patan Pro Futsal",
    area: "Patan, Lalitpur",
    rating: 4.6,
    pricePerHour: 2100,
    tags: ["Indoor", "Shower", "Parking"],
    imageUrl:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80",
    openTime: "06:00",
    closeTime: "22:00",
    slotMinutes: 60,
    peak: [{ start: "18:00", end: "21:00" }],
    sport: "futsal",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "pokhara-prime",
    name: "Pokhara Prime Court",
    area: "Lakeside, Pokhara",
    rating: 4.7,
    pricePerHour: 2300,
    tags: ["Indoor", "View", "Cafe"],
    imageUrl:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
    openTime: "07:00",
    closeTime: "22:00",
    slotMinutes: 60,
    peak: [{ start: "18:00", end: "21:00" }],
    sport: "futsal",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "hoop-haven",
    name: "Hoop Haven Basketball Court",
    area: "Jawalakhel, Lalitpur",
    rating: 4.9,
    pricePerHour: 1800,
    tags: ["Outdoor", "Parking", "Basketball"],
    imageUrl:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
    openTime: "07:00",
    closeTime: "21:00",
    slotMinutes: 60,
    peak: [{ start: "17:00", end: "20:00" }],
    sport: "basketball",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "basketball-arena",
    name: "Basketball Arena",
    area: "Dhapasi, Kathmandu",
    rating: 4.5,
    pricePerHour: 1500,
    tags: ["Indoor", "Parking", "Basketball"],
    imageUrl:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
    openTime: "08:00",
    closeTime: "21:00",
    slotMinutes: 60,
    peak: [{ start: "17:00", end: "20:00" }],
    sport: "basketball",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "pickleball-point",
    name: "Pickleball Point",
    area: "Imadol, Lalitpur",
    rating: 4.7,
    pricePerHour: 1200,
    tags: ["Outdoor", "Pickleball", "Parking"],
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    openTime: "06:00",
    closeTime: "20:00",
    slotMinutes: 60,
    peak: [{ start: "16:00", end: "19:00" }],
    sport: "pickleball",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "pickleball-central",
    name: "Pickleball Central",
    area: "Maharajgunj, Kathmandu",
    rating: 4.5,
    pricePerHour: 1300,
    tags: ["Outdoor", "Pickleball", "Cafe"],
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    openTime: "07:00",
    closeTime: "20:00",
    slotMinutes: 60,
    peak: [{ start: "16:00", end: "19:00" }],
    sport: "pickleball",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "basketball-park",
    name: "Basketball Park",
    area: "Baluwatar, Kathmandu",
    rating: 4.8,
    pricePerHour: 1600,
    tags: ["Outdoor", "Parking", "Basketball"],
    imageUrl:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80",
    openTime: "07:00",
    closeTime: "21:00",
    slotMinutes: 60,
    peak: [{ start: "17:00", end: "20:00" }],
    sport: "basketball",
    ownerWhatsApp: "+9779812345678",
  },
  {
    id: "pickleball-hub",
    name: "Pickleball Hub",
    area: "Bhaisepati, Lalitpur",
    rating: 4.6,
    pricePerHour: 1100,
    tags: ["Outdoor", "Pickleball", "Cafe"],
    imageUrl:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
    openTime: "06:00",
    closeTime: "20:00",
    slotMinutes: 60,
    peak: [{ start: "16:00", end: "19:00" }],
    sport: "pickleball",
    ownerWhatsApp: "+9779812345678",
  },
]

export const venues = venuesBase.map((v) => ({ ...v, sport: v.sport ?? "futsal" }))

export function getVenues(): Venue[] {
  if (typeof window === "undefined") return venues
  const overrides = getVenueOverrides()

  return venues.map((v) => {
    const o = overrides[v.id]
    if (!o) return v
    return {
      ...v,
      pricePerHour: o.pricePerHour ?? v.pricePerHour,
      openTime: o.openTime ?? v.openTime,
      closeTime: o.closeTime ?? v.closeTime,
      slotMinutes: o.slotMinutes ?? v.slotMinutes,
      peak: o.peak ?? v.peak,
    }
  })
}

export function getVenueById(id: string): Venue | undefined {
  return venues.find((v) => v.id === id)
}

type VenueRow = {
  id: string
  name: string
  sport: "futsal" | "basketball" | "pickleball"
  area: string | null
  price_per_hour: number | null
  rating: number | null
  tags: string[] | null
  image_url: string | null
  open_time: string | null
  close_time: string | null
  slot_minutes: number | null
  owner_whatsapp: string | null
}

function rowToVenue(r: VenueRow): Venue {
  return {
    id: r.id,
    name: r.name,
    area: r.area ?? "",
    rating: r.rating ?? 0,
    pricePerHour: r.price_per_hour ?? 0,
    tags: r.tags ?? [],
    imageUrl: r.image_url ?? "",
    openTime: r.open_time ?? "06:00",
    closeTime: r.close_time ?? "22:00",
    slotMinutes: r.slot_minutes ?? 60,
    peak: [],
    sport: r.sport ?? "futsal",
    ownerWhatsApp: r.owner_whatsapp ?? "",
  }
}

export async function getVenuesAsync(): Promise<Venue[]> {
  const { data, error } = await supabase
    .from("venues")
    .select(
      "id,name,sport,area,price_per_hour,rating,tags,image_url,open_time,close_time,slot_minutes,owner_whatsapp"
    )
    .order("name", { ascending: true })

  if (error || !data) return getVenues()

  const dbVenues = (data as VenueRow[]).map(rowToVenue)
  const overrides = typeof window === "undefined" ? ({} as any) : getVenueOverrides()

  return dbVenues.map((v) => {
    const o = overrides[v.id]
    if (!o) return v
    return {
      ...v,
      pricePerHour: o.pricePerHour ?? v.pricePerHour,
      openTime: o.openTime ?? v.openTime,
      closeTime: o.closeTime ?? v.closeTime,
      slotMinutes: o.slotMinutes ?? v.slotMinutes,
      peak: o.peak ?? v.peak,
    }
  })
}

export async function getVenueByIdAsync(id: string): Promise<Venue | null> {
  const { data, error } = await supabase
    .from("venues")
    .select(
      "id,name,sport,area,price_per_hour,rating,tags,image_url,open_time,close_time,slot_minutes,owner_whatsapp"
    )
    .eq("id", id)
    .single()

  if (error || !data) return null
  return rowToVenue(data as VenueRow)
}
