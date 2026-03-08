export type Block = {
  id: string
  venueId: string
  date: string
  startTime: string
  endTime: string
  reason?: string
  createdAt: string
}

const STORAGE_KEY = "fb_blocks"

function safeParse(raw: string | null) {
  try {
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function getBlocks(): Block[] {
  if (typeof window === "undefined") return []
  return safeParse(localStorage.getItem(STORAGE_KEY)) as Block[]
}

export function addBlock(block: Omit<Block, "id" | "createdAt">) {
  const all = getBlocks()
  const full: Block = {
    ...block,
    id: `${block.venueId}_${block.date}_${block.startTime}_${block.endTime}_${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  const next = [full, ...all]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return full
}

export function removeBlock(id: string) {
  const all = getBlocks()
  const next = all.filter((b) => b.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}

export function clearBlocksForVenue(venueId: string) {
  const all = getBlocks()
  const next = all.filter((b) => b.venueId !== venueId)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}
