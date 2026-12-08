const destinations = [
  {
    name: "Raja Ampat",
    location: "Papua Barat",
    rating: "4.9",
    price: "Rp2.850.000",
    description: "Selami gugusan pulau karst, laguna biru jernih, dan keanekaragaman laut paling menakjubkan di Indonesia.",
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Bali",
    location: "Pulau Dewata",
    rating: "4.8",
    price: "Rp1.250.000",
    description: "Temukan harmoni pantai tropis, budaya, pura ikonik, dan pesona desa yang tenang di Pulau Dewata.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Lombok",
    location: "Nusa Tenggara Barat",
    rating: "4.7",
    price: "Rp1.480.000",
    description: "Nikmati pasir putih, air sebening kristal, serta panorama Gunung Rinjani yang memukau.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Yogyakarta",
    location: "Daerah Istimewa Yogyakarta",
    rating: "4.8",
    price: "Rp850.000",
    description: "Rasakan sejarah, kuliner khas, seni tradisional, dan matahari terbit menakjubkan di bawah kaki Merapi.",
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=800&q=85"
  }
];

const grid = document.querySelector("#destinationGrid");
const toast = document.querySelector("#toast");
const detailModal = document.querySelector("#detailModal");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderDestinations(items) {
  if (!items.length) {
    grid.innerHTML = `<div class="empty-state"><div><strong>Destinasi belum ditemukan</strong>Coba kata kunci lain, misalnya Bali atau Lombok.</div></div>`;
    return;
  }
  grid.innerHTML = items.map((item, index) => `
    <article class="destination-card" data-name="${item.name}" tabindex="0" role="button" aria-label="Lihat ${item.name}">
      <img src="${item.image}" alt="${item.name}, ${item.location}" />
      <button class="favorite${getFavorites().includes(item.name) ? " active" : ""}" type="button" aria-label="Simpan ${item.name}" data-index="${index}">
        <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
      </button>
      <div class="card-info">
        <h3>${item.name}</h3>
        <p>${item.location}</p>
        <div class="card-meta"><strong>★ ${item.rating}</strong><span>${item.price}/orang</span></div>
      </div>
    </article>
  `).join("");
}

function getFavorites() {
  try { return JSON.parse(localStorage.getItem("nusago-favorites")) || []; }
  catch { return []; }
}

function saveFavorites(items) {
  localStorage.setItem("nusago-favorites", JSON.stringify(items));
}

renderDestinations(destinations);

grid.addEventListener("click", (event) => {
  const favorite = event.target.closest(".favorite");
  if (favorite) {
    favorite.classList.toggle("active");
    const card = favorite.closest(".destination-card");
    const favorites = getFavorites();
    const name = card.dataset.name;
    const updated = favorite.classList.contains("active")
      ? [...new Set([...favorites, name])]
      : favorites.filter((item) => item !== name);
    saveFavorites(updated);
    showToast(favorite.classList.contains("active") ? `${card.dataset.name} disimpan ke favorit` : `${card.dataset.name} dihapus dari favorit`);
    return;
  }
  const card = event.target.closest(".destination-card");
  if (card) openDetail(card.dataset.name);
});

grid.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("destination-card")) {
    event.preventDefault();
    openDetail(event.target.dataset.name);
  }
});

function openDetail(name) {
  const item = destinations.find((destination) => destination.name === name);
  if (!item) return;
  document.querySelector("#detailImage").src = item.image;
  document.querySelector("#detailImage").alt = `${item.name}, ${item.location}`;
  document.querySelector("#detailLocation").textContent = item.location;
  document.querySelector("#detailTitle").textContent = item.name;
  document.querySelector("#detailRating").textContent = `★ ${item.rating}`;
  document.querySelector("#detailDescription").textContent = item.description;
  document.querySelector("#detailPrice").textContent = item.price;
  detailModal.dataset.destination = item.name;
  detailModal.hidden = false;
  syncModalState();
  document.querySelector(".detail-close").focus();
}

function closeDetail() {
  detailModal.hidden = true;
  syncModalState();
}
document.querySelector(".detail-close").addEventListener("click", closeDetail);
detailModal.addEventListener("click", (event) => {
  if (event.target === detailModal) closeDetail();
});
document.querySelector("#bookButton").addEventListener("click", () => {
  const name = detailModal.dataset.destination;
  closeDetail();
  showToast(`Perjalanan ${name} berhasil ditambahkan`);
});

const dateInput = document.querySelector("#dateInput");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;
dateInput.value = localToday;

const modal = document.querySelector("#travelerModal");
let travelerCount = 2;

function syncModalState() {
  document.body.classList.toggle("modal-open", !detailModal.hidden || !modal.hidden);
}

function closeTravelerModal() {
  modal.hidden = true;
  syncModalState();
}

document.querySelector("#travelerButton").addEventListener("click", () => {
  modal.hidden = false;
  document.querySelector("#travelerModalCount").textContent = travelerCount;
  syncModalState();
});
document.querySelector(".modal-close").addEventListener("click", closeTravelerModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeTravelerModal();
});
document.querySelector("#travelerMinus").addEventListener("click", () => {
  travelerCount = Math.max(1, travelerCount - 1);
  document.querySelector("#travelerModalCount").textContent = travelerCount;
});
document.querySelector("#travelerPlus").addEventListener("click", () => {
  travelerCount = Math.min(12, travelerCount + 1);
  document.querySelector("#travelerModalCount").textContent = travelerCount;
});
document.querySelector("#travelerDone").addEventListener("click", () => {
  document.querySelector("#travelerCount").textContent = `${travelerCount} Orang`;
  closeTravelerModal();
});

document.querySelector("#searchButton").addEventListener("click", () => {
  const destination = document.querySelector("#destinationInput").value.trim();
  if (!destination) {
    renderDestinations(destinations);
    document.querySelector("#destinasi").scrollIntoView({ behavior: "smooth" });
    showToast("Menampilkan semua destinasi");
    return;
  }
  const query = destination.toLowerCase();
  const matches = destinations.filter((item) =>
    `${item.name} ${item.location}`.toLowerCase().includes(query)
  );
  renderDestinations(matches);
  document.querySelector("#destinasi").scrollIntoView({ behavior: "smooth" });
  showToast(matches.length ? `${matches.length} destinasi ditemukan` : "Destinasi tidak ditemukan");
});

document.querySelector("#showAll").addEventListener("click", () => {
  const shuffled = [...destinations].reverse();
  renderDestinations(shuffled);
  showToast("Semua destinasi populer ditampilkan");
});
document.querySelector("#exploreButton").addEventListener("click", () => showToast("Sedang menyiapkan pengalaman pilihan"));
document.querySelector(".round-button").addEventListener("click", () => openDetail("Bali"));
document.querySelector(".icon-button").addEventListener("click", () => showToast("Tidak ada notifikasi baru"));
document.querySelector(".avatar").addEventListener("click", () => showToast("Profil pengguna aktif"));
document.querySelector(".brand").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!detailModal.hidden) closeDetail();
    if (!modal.hidden) closeTravelerModal();
  }
});

document.querySelectorAll(".bottom-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".bottom-nav a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
