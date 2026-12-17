// A stale or manually edited browser preference should never break the menu.
export function parseFavoriteIds(raw: string | null): number[] {
  if (!raw) return []
  try {
    const ids: unknown = JSON.parse(raw)
    if (!Array.isArray(ids)) return []
    return [...new Set(ids.filter((id): id is number => Number.isSafeInteger(id)))]
  } catch {
    return []
  }
}
