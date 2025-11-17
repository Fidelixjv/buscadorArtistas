import './style.css';
import { searchArtists } from './api.js';
import { 
  onSearchSubmit, 
  renderArtists, 
  showError, 
  showLoading, 
  showEmpty 
} from './ui.js';

import { debounce } from "./utils.js";
import { paginate } from "./pagination.js";

let lastResults = [];
let currentPage = 1;
let currentGenre = "";

// ⚡ Função principal de busca
async function handleSearch(term, genre) {
  if (!term || term.length < 2) {
    showError("Digite pelo menos 2 letras.");
    return;
  }

  currentGenre = genre;

  showLoading();

  const artists = await searchArtists(term);
  if (!artists.length) {
    showEmpty();
    return;
  }

  // 🎯 FILTRAR POR GÊNERO
  lastResults = genre 
    ? artists.filter(a => a.genre?.toLowerCase() === genre.toLowerCase())
    : artists;

  currentPage = 1;
  updatePage();
}

// 🔄 Paginação
function updatePage() {
  const page = paginate(lastResults, currentPage, 9);
  renderArtists(page.data);
  renderPaginationControls(page.totalPages);
}

function renderPaginationControls(totalPages) {
  const container = document.querySelector("#pagination");
  container.innerHTML = "";

  if (totalPages <= 1) return;

  if (currentPage > 1) {
    const prev = document.createElement("button");
    prev.textContent = "Anterior";
    prev.onclick = () => { currentPage--; updatePage(); };
    container.appendChild(prev);
  }

  if (currentPage < totalPages) {
    const next = document.createElement("button");
    next.textContent = "Próxima";
    next.onclick = () => { currentPage++; updatePage(); };
    container.appendChild(next);
  }
}

// ⌨ Busca enquanto digita (com debounce)
const instantSearch = debounce(() => {
  const term = document.querySelector("#search-input").value.trim();
  const genre = document.querySelector("#genre-filter").value;
  if (term.length >= 2) handleSearch(term, genre);
}, 500);

document.querySelector("#search-input").addEventListener("input", instantSearch);

// 🔎 Busca pelo submit do formulário
onSearchSubmit((term, genre) => {
  handleSearch(term, genre);
});

// DARK MODE: toggle + persistência segura
const toggleBtn = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    if (toggleBtn) toggleBtn.textContent = "☀️ Modo claro";
  } else {
    document.body.classList.remove("dark");
    if (toggleBtn) toggleBtn.textContent = "🌙 Modo escuro";
  }
}

try {
  // Recupera tema salvo (se existir)
  const saved = localStorage.getItem("theme");
  applyTheme(saved === "dark" ? "dark" : "light");

  // Só adiciona listener se o botão existir
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      applyTheme(isDark ? "dark" : "light");
    });
  }
} catch (err) {
  // se localStorage estiver bloqueado, não quebra o app
  console.warn("Erro ao acessar tema:", err);
}

