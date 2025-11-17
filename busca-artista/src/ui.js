const genreFilter = document.querySelector("#genre-filter");
const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const resultsContainer = document.querySelector("#results");
const messageBox = document.querySelector("#message");

export function onSearchSubmit(callback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const term = input.value.trim();
    const genre = genreFilter.value;
    callback(term, genre);
  });
}

export function showLoading() {
  messageBox.textContent = "Buscando...";
  messageBox.style.display = "block";
  resultsContainer.innerHTML = "";
}

export function showError(message) {
  messageBox.textContent = message;
  messageBox.style.display = "block";
  resultsContainer.innerHTML = "";
}

export function showEmpty() {
  messageBox.textContent = "Nenhum artista encontrado.";
  messageBox.style.display = "block";
  resultsContainer.innerHTML = "";
}

// 📌 FAVORITOS (MANTIDO)
import { toggleFavorite, isFavorite } from "./favorites.js";

export function renderArtists(artists) {
  messageBox.style.display = "none";
  resultsContainer.innerHTML = "";

  artists.forEach(artist => {
    const card = document.createElement("article");
    card.classList.add("artist-card");

    const fav = isFavorite(artist.id) ? "⭐" : "☆";

    card.innerHTML = `
      <img src="${artist.thumb ?? "https://via.placeholder.com/150"}">
      <h2>${artist.name}</h2>

      <button class="fav-btn" data-id="${artist.id}">
        ${fav}
      </button>
    `;

    resultsContainer.appendChild(card);
  });

  document.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const artistId = btn.dataset.id;
      const artist = artists.find(a => a.id === artistId);

      toggleFavorite(artist);
      btn.textContent = isFavorite(artist.id) ? "⭐" : "☆";
    });
  });
}
