export type OwnerBlock = {
  id: string
  venueId: string
  date: string
  startTime: string
  endTime: string
}

const KEY = "fb_owner_blocks"

export function getOwnerBlocks(): OwnerBlock[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addOwnerBlock(block: Omit<OwnerBlock, "id">) {
  const list = getOwnerBlocks()
  list.push({ ...block, id: crypto.randomUUID() })
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function removeOwnerBlock(id: string) {
  const next = getOwnerBlocks().filter((b) => b.id !== id)
  localStorage.setItem(KEY, JSON.stringify(next))
}
