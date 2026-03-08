export type PeakRange = { start: string; end: string }

export type VenueOverride = {
  pricePerHour?: number
  openTime?: string
  closeTime?: string
  slotMinutes?: number
  peak?: PeakRange[]
}

const KEY = "fb_venue_overrides"

function safeParse(raw: string | null): Record<string, VenueOverride> {
  try {
    if (!raw) return {}
    const obj = JSON.parse(raw)
    if (!obj || typeof obj !== "object") return {}
    return obj as Record<string, VenueOverride>
  } catch {
    return {}
  }
}

export function getVenueOverrides(): Record<string, VenueOverride> {
  if (typeof window === "undefined") return {}
  return safeParse(localStorage.getItem(KEY))
}

export function getVenueOverride(venueId: string): VenueOverride {
  const all = getVenueOverrides()
  return all[venueId] || {}
}

export function setVenueOverride(venueId: string, patch: VenueOverride) {
  if (typeof window === "undefined") return
  const all = getVenueOverrides()
  all[venueId] = { ...(all[venueId] || {}), ...patch }
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function clearVenueOverride(venueId: string) {
  if (typeof window === "undefined") return
  const all = getVenueOverrides()
  delete all[venueId]
  localStorage.setItem(KEY, JSON.stringify(all))
}
