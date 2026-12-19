const games = [
  {id:1,title:"Elden Ring",category:"RPG",rating:9.8,platform:"PC · PS5 · XBOX",image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85",description:"Step into a vast fantasy world filled with mystery, danger and discovery. Explore the Lands Between, shape your own journey and uncover the secrets hidden beyond every horizon."},
  {id:2,title:"Cyberpunk 2077",category:"Action",rating:9.2,platform:"PC · PS5 · XBOX",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=85",description:"Become a mercenary in a neon-soaked city obsessed with power, style and body modification. Your choices shape the story and the world around you."},
  {id:3,title:"Forza Horizon 5",category:"Racing",rating:9.5,platform:"PC · XBOX",image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=85",description:"Explore the vibrant landscapes of Mexico in an ever-evolving open-world driving adventure. Build your dream car collection and find your own road."},
  {id:4,title:"Apex Legends",category:"Shooter",rating:8.9,platform:"PC · PS5 · XBOX",image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=85",description:"Choose a legend, master a unique set of abilities and team up for fast-paced battles. Every match is a new chance to outplay the competition."},
  {id:5,title:"Ghost of Tsushima",category:"Action",rating:9.7,platform:"PC · PS5",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=85",description:"Discover the beauty of Tsushima in a story of courage, sacrifice and honour. Explore a breathtaking island and decide what kind of warrior you will become."},
  {id:6,title:"Baldur's Gate 3",category:"RPG",rating:9.9,platform:"PC · PS5 · XBOX",image:"https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=800&q=85",description:"Gather your party and shape a story across a richly detailed fantasy world. Your decisions, relationships and dice rolls can change everything."},
  {id:7,title:"Need for Speed",category:"Racing",rating:8.6,platform:"PC · PS5 · XBOX",image:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=85",description:"Build your ride, own the streets and make a name for yourself. Tune your car and take on intense races in a city that never slows down."},
  {id:8,title:"Valorant",category:"Shooter",rating:9.1,platform:"PC",image:"https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=800&q=85",description:"A precise tactical shooter where sharp aim meets creative abilities. Choose an agent, coordinate with your team and make every round count."}
];

const grid = document.getElementById("gameGrid");
const emptyState = document.getElementById("emptyState");
const shownCount = document.getElementById("shownCount");
const savedCount = document.getElementById("savedCount");
const searchInput = document.getElementById("gameSearch");
const searchOverlay = document.getElementById("searchOverlay");
const modal = document.getElementById("gameModal");
const toast = document.getElementById("toast");
let activeFilter = "All";
let searchTerm = "";
let selectedGame = null;
let savedGames = JSON.parse(localStorage.getItem("nexusSavedGames") || "[]");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function updateSavedCount() { savedCount.textContent = savedGames.length; }
function saveGame(id) {
  if (savedGames.includes(id)) {
    savedGames = savedGames.filter(item => item !== id);
    showToast("Removed from your saved games");
  } else {
    savedGames.push(id);
    showToast("Added to your saved games");
  }
  localStorage.setItem("nexusSavedGames", JSON.stringify(savedGames));
  updateSavedCount();
  renderGames();
  if (selectedGame) updateModalSave();
}
function gameCard(game, index) {
  const isSaved = savedGames.includes(game.id);
  return `<article class="game-card">
    <div class="game-cover" data-open="${game.id}" style="background-image:url('${game.image}')" role="button" tabindex="0" aria-label="View ${game.title} details">
      <span class="game-number">0${index + 1}</span><span class="game-rating">★ ${game.rating.toFixed(1)}</span>
    </div>
    <div class="game-info"><span class="game-category">${game.category}</span><h3>${game.title}</h3>
      <div class="game-bottom"><span class="game-platform">${game.platform}</span><div class="card-actions">
        <button class="small-action" data-open="${game.id}" aria-label="View ${game.title}">↗</button>
        <button class="small-action ${isSaved ? "saved" : ""}" data-save="${game.id}" aria-label="${isSaved ? "Remove" : "Save"} ${game.title}">${isSaved ? "♥" : "♡"}</button>
      </div></div>
    </div></article>`;
}
function renderGames() {
  let visible = games.filter(game => (activeFilter === "All" || game.category === activeFilter) && `${game.title} ${game.category} ${game.platform}`.toLowerCase().includes(searchTerm));
  const sort = document.getElementById("sortSelect").value;
  if (sort === "rating") visible.sort((a,b) => b.rating - a.rating);
  if (sort === "name") visible.sort((a,b) => a.title.localeCompare(b.title));
  grid.innerHTML = visible.map(gameCard).join("");
  emptyState.hidden = visible.length !== 0;
  shownCount.textContent = String(visible.length).padStart(2,"0");
  document.querySelectorAll(".filter-chip").forEach(btn => btn.classList.toggle("active", btn.dataset.filter === activeFilter));
}
function openGame(id) {
  selectedGame = games.find(game => game.id === Number(id));
  if (!selectedGame) return;
  document.getElementById("modalArt").style.backgroundImage = `url('${selectedGame.image}')`;
  document.getElementById("modalGenre").textContent = `${selectedGame.category} / GAME PROFILE`;
  document.getElementById("modalTitle").textContent = selectedGame.title;
  document.getElementById("modalDescription").textContent = selectedGame.description;
  document.getElementById("modalRating").textContent = `★ ${selectedGame.rating.toFixed(1)}`;
  document.getElementById("modalPlatform").textContent = selectedGame.platform;
  document.getElementById("modalCategory").textContent = selectedGame.category;
  updateModalSave();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function updateModalSave() {
  const button = document.getElementById("modalSave");
  const saved = savedGames.includes(selectedGame.id);
  button.innerHTML = saved ? "♥ Saved to your list <span>✓</span>" : "♡ Add to saved <span>+</span>";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
grid.addEventListener("click", event => {
  const saveButton = event.target.closest("[data-save]");
  const openButton = event.target.closest("[data-open]");
  if (saveButton) saveGame(Number(saveButton.dataset.save));
  else if (openButton) openGame(Number(openButton.dataset.open));
});
grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-open]")) openGame(event.target.dataset.open);
});
document.getElementById("filterTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderGames();
});
document.getElementById("sortSelect").addEventListener("change", renderGames);
document.getElementById("searchToggle").addEventListener("click", () => {
  searchOverlay.classList.add("open"); searchOverlay.setAttribute("aria-hidden","false"); searchInput.focus();
});
function closeSearch() { searchOverlay.classList.remove("open"); searchOverlay.setAttribute("aria-hidden","true"); }
document.getElementById("closeSearch").addEventListener("click", closeSearch);
searchOverlay.addEventListener("click", event => { if (event.target === searchOverlay) closeSearch(); });
searchInput.addEventListener("input", () => { searchTerm = searchInput.value.trim().toLowerCase(); activeFilter = "All"; renderGames(); });
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.getElementById("modalSave").addEventListener("click", () => selectedGame && saveGame(selectedGame.id));
document.addEventListener("keydown", event => { if (event.key === "Escape") { closeModal(); closeSearch(); } });
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
  document.getElementById("mainNav").classList.remove("open");
}));
document.getElementById("year").textContent = new Date().getFullYear();
updateSavedCount();
renderGames();
