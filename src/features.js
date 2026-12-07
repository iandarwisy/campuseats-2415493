// pure functions for personal feature (Digit 3: Favourite items)
export function toggleFavouriteId(favourites = [], itemId) {
  if (!itemId) return favourites;
  return favourites.includes(itemId)
    ? favourites.filter((id) => id !== itemId)
    : [...favourites, itemId];
}
