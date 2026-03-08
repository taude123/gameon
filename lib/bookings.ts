import { supabase } from "@/lib/supabaseClient"

export type Booking = {
  id: string
  venueId: string
  venueName: string
  area: string
  pricePerHour: number

  date: string
  startTime: string
  endTime: string
  hours: number
  totalPrice: number

  createdAt: number
  bookingCode: string
  userId?: string | null
}

const KEY = "fb_bookings"

function safeParseBookings(raw: string | null): Booking[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Booking[]) : []
  } catch {
    return []
  }
}

function getLocalBookings(): Booking[] {
  if (typeof window === "undefined") return []
  return safeParseBookings(localStorage.getItem(KEY))
}

function setLocalBookings(list: Booking[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function getBookings(): Booking[] {
  return getLocalBookings()
}

type BookingRow = {
  id: string
  booking_code: string | null

  venue_id?: string | null
  venue_slug?: string | null
  venue_name?: string | null

  area?: string | null
  price_per_hour?: number | null

  booking_date?: string | null
  date?: string | null

  start_time?: string | null
  end_time?: string | null
  hours?: number | null
  total_price?: number | null

  created_at_ms?: number | null
  created_at?: string | null

  user_id?: string | null
}

function rowToBooking(r: BookingRow): Booking {
  const date = (r.booking_date ?? r.date ?? "") as string

  const venueId =
    (r.venue_id ?? r.venue_slug ?? "") as string

  const bookingCode = r.booking_code ?? ""

  const createdAt =
    typeof r.created_at_ms === "number"
      ? r.created_at_ms
      : r.created_at
      ? new Date(r.created_at).getTime()
      : Date.now()

  return {
    id: r.id,
    bookingCode,
    venueId,
    venueName: r.venue_name ?? "",
    area: r.area ?? "",
    pricePerHour: r.price_per_hour ?? 0,
    date,
    startTime: r.start_time ?? "",
    endTime: r.end_time ?? "",
    hours: r.hours ?? 0,
    totalPrice: r.total_price ?? 0,
    createdAt,
    userId: r.user_id ?? null,
  }
}

async function getUserId(): Promise<string | null> {
  const res = await supabase.auth.getUser()
  return res.data.user?.id ?? null
}

function makeBookingCode() {
  return `GO-${Math.floor(1000 + Math.random() * 9000)}`
}

export async function addBooking(input: Omit<Booking, "id" | "createdAt" | "bookingCode"> & { bookingCode?: string }) {
  if (typeof window === "undefined") return

  const list = getLocalBookings()

  const bookingCode = input.bookingCode ?? makeBookingCode()
  const createdAt = Date.now()

  const tempLocalBooking: Booking = {
    ...input,
    bookingCode,
    id: `local_${Math.random().toString(16).slice(2)}_${createdAt}`,
    createdAt,
    userId: null,
  }

  try {
    const userId = await getUserId()

    const payload: any = {
      booking_code: bookingCode,
      start_time: tempLocalBooking.startTime,
      end_time: tempLocalBooking.endTime,
      total_price: tempLocalBooking.totalPrice,
      created_at_ms: createdAt,
      user_id: userId,
    }

    if (tempLocalBooking.venueId) payload.venue_id = tempLocalBooking.venueId
    if (tempLocalBooking.venueName) payload.venue_name = tempLocalBooking.venueName
    if (tempLocalBooking.area) payload.area = tempLocalBooking.area
    payload.price_per_hour = tempLocalBooking.pricePerHour
    payload.hours = tempLocalBooking.hours
    payload.booking_date = tempLocalBooking.date

    const { data, error } = await supabase
      .from("bookings")
      .insert(payload)
      .select("id, booking_code, venue_id, venue_slug, venue_name, area, price_per_hour, booking_date, date, start_time, end_time, hours, total_price, created_at_ms, created_at, user_id")
      .single()

    if (error) throw error

    const saved = rowToBooking(data as BookingRow)

    setLocalBookings([saved, ...list])
    return saved
  } catch (e) {
    console.error("Supabase insert failed, kept local booking only", e)
    setLocalBookings([tempLocalBooking, ...list])
    return tempLocalBooking
  }
}

export async function getBookingsAsync(): Promise<Booking[]> {
  const userId = await getUserId()
  if (!userId) return getLocalBookings()

  const { data, error } = await supabase
    .from("bookings")
    .select("id, booking_code, venue_id, venue_slug, venue_name, area, price_per_hour, booking_date, date, start_time, end_time, hours, total_price, created_at_ms, created_at, user_id")
    .eq("user_id", userId)
    .order("created_at_ms", { ascending: false })

  if (error || !data) return getLocalBookings()

  const mapped = (data as BookingRow[]).map(rowToBooking)
  setLocalBookings(mapped)
  return mapped
}

export async function removeBooking(id: string) {
  if (typeof window === "undefined") return

  const list = getLocalBookings()
  const toRemove = list.find((b) => b.id === id) ?? null

  setLocalBookings(list.filter((b) => b.id !== id))

  try {
    const userId = await getUserId()
    if (!userId || !toRemove) return

    await supabase
      .from("bookings")
      .delete()
      .eq("id", toRemove.id)
      .eq("user_id", userId)
  } catch (e) {
    console.error("Supabase delete failed, local removed only", e)
  }
}

export async function clearBookings() {
  if (typeof window === "undefined") return

  const local = getLocalBookings()
  localStorage.removeItem(KEY)

  try {
    const userId = await getUserId()
    if (!userId) return

    await supabase.from("bookings").delete().eq("user_id", userId)
  } catch (e) {
    console.error("Supabase clear failed, local cleared only", e)
    setLocalBookings(local)
  }
}

export async function getBookingsByVenue(venueId: string) {
  const all = await getBookingsAsync()
  return all.filter((b) => b.venueId === venueId)
}
