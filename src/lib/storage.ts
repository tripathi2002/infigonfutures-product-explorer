const FAVORITES_KEY = "favorites";

export function getFavorites(): number[] {
  if (typeof window === "undefined") return [];

  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is number => typeof id === "number");
  } catch {
    // Stored value is not valid JSON; start over with an empty list.
    return [];
  }
}

export function toggleFavorite(id: number) {
  const favorites = getFavorites();
  const updated = favorites.includes(id)
    ? favorites.filter(fav => fav !== id)
    : [...favorites, id];

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  return updated;
}
