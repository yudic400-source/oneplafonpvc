// GANTI nomor ini dengan nomor WhatsApp bisnis Anda (format 62, tanpa + atau spasi).
const WHATSAPP_NUMBER = "6282116250934";

const waUrl = (message = "Halo AJI PLAFON, saya ingin bertanya tentang pilihan material lantai, dinding, atap, dan plafon.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Isi semua tautan WhatsApp secara konsisten.
document.querySelectorAll("[data-wa-link]").forEach(link => {
  link.href = waUrl();
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll("[data-product]").forEach(link => {
  const productName = link.dataset.product;
  link.href = waUrl(`Halo, saya ingin bertanya tentang ${productName}. Mohon informasi harga, stok, dan spesifikasinya.`);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Efek header saat halaman digulir.
const header = document.querySelector(".site-header");
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 20);
  backTop?.classList.toggle("visible", window.scrollY > 450);
}, { passive: true });

backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Filter, pencarian, dan pengurutan katalog.
const cards = [...document.querySelectorAll(".product-card")];
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const productGrid = document.getElementById("productGrid");
let activeFilter = "all";

function updateCatalog() {
  const keyword = (searchInput?.value || "").trim().toLowerCase();
  const category = categorySelect?.value || activeFilter;
  let visible = cards.filter(card => {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesText = `${card.dataset.name} ${card.dataset.category} ${card.querySelector(".product-desc")?.textContent || ""}`.toLowerCase().includes(keyword);
    return matchesCategory && matchesText;
  });

  const sort = sortSelect?.value || "featured";
  if (sort === "name") visible.sort((a,b) => a.dataset.name.localeCompare(b.dataset.name, "id"));

  cards.forEach(card => { card.hidden = !visible.includes(card); });
  visible.forEach(card => productGrid.appendChild(card));
  resultCount.textContent = `Menampilkan ${visible.length} dari ${cards.length} produk`;
  emptyState.hidden = visible.length !== 0;
}

document.querySelector(".search-form")?.addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
  updateCatalog();
});
searchInput?.addEventListener("input", updateCatalog);
categorySelect?.addEventListener("change", () => {
  activeFilter = categorySelect.value;
  document.querySelectorAll(".filter-button").forEach(button =>
    button.classList.toggle("active", button.dataset.filter === activeFilter));
  updateCatalog();
});
sortSelect?.addEventListener("change", updateCatalog);

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    if (categorySelect) categorySelect.value = activeFilter;
    document.querySelectorAll(".filter-button").forEach(item =>
      item.classList.toggle("active", item === button));
    updateCatalog();
  });
});

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    const category = link.dataset.categoryLink;
    activeFilter = category;
    if (categorySelect) categorySelect.value = category;
    document.querySelectorAll(".filter-button").forEach(button =>
      button.classList.toggle("active", button.dataset.filter === category));
    updateCatalog();
    document.querySelector(".main-nav")?.classList.remove("mobile-open");
    document.querySelector(".mobile-menu-toggle")?.setAttribute("aria-expanded", "false");
  });
});

// Dropdown dan navigasi mobile.
const dropdown = document.querySelector(".nav-dropdown");
document.querySelector(".dropdown-toggle")?.addEventListener("click", () => {
  dropdown?.classList.toggle("open");
});
const menuToggle = document.querySelector(".mobile-menu-toggle");
menuToggle?.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const open = nav?.classList.toggle("mobile-open");
  menuToggle.setAttribute("aria-expanded", String(Boolean(open)));
  menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
updateCatalog();
