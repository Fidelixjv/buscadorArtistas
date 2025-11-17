export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

export function isFavorite(id) {
  return getFavorites().some(f => f.id === id);
}

export function toggleFavorite(artist) {
  let favs = getFavorites();

  if (isFavorite(artist.id)) {
    favs = favs.filter(f => f.id !== artist.id);
  } else {
    favs.push(artist);
  }

  localStorage.setItem("favorites", JSON.stringify(favs));
}
