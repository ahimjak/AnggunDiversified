// Dropdown (click)
document.querySelectorAll(".nav-item.has-drop .nav-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const li = btn.closest(".nav-item");
    const open = li.classList.contains("open");
    document.querySelectorAll(".nav-item.open").forEach(x => x.classList.remove("open"));
    li.classList.toggle("open", !open);
    btn.setAttribute("aria-expanded", String(!open));
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".nav-item.open").forEach(x => x.classList.remove("open"));
});

// Mobile menu toggle
const toggle = document.querySelector(".nav-toggle");
const mobile = document.getElementById("mobileMenu");
if (toggle && mobile) {
  toggle.addEventListener("click", () => mobile.classList.toggle("open"));
}

/* Project modal gallery (only works on projects.html - safe on other pages) */
const modal = document.getElementById("projModal");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalGallery = document.getElementById("modalGallery");

function openModal({ title, meta, images }) {
  if (!modal) return;

  modalTitle.textContent = title || "Project";
  modalMeta.textContent = meta || "";
  modalGallery.innerHTML = "";

  const cleaned = (images || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  if (cleaned.length === 0) {
    for (let i = 0; i < 6; i++) {
      const ph = document.createElement("div");
      ph.className = "ph";
      modalGallery.appendChild(ph);
    }
  } else {
    cleaned.forEach((src) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = (title || "Project") + " photo";
      img.onerror = () => {
        img.remove();
        const ph = document.createElement("div");
        ph.className = "ph";
        modalGallery.appendChild(ph);
      };
      modalGallery.appendChild(img);
    });
  }

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".proj-card").forEach((card) => {
  card.addEventListener("click", () => {
    openModal({
      title: card.dataset.title,
      meta: card.dataset.meta,
      images: card.dataset.images
    });
  });
});
// Auto set project cover thumbnail = first image in data-images
document.querySelectorAll(".proj-card").forEach((card) => {
  const imgEl = card.querySelector(".thumb-img");
  if (!imgEl) return;

  const first = (card.dataset.images || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean)[0];

  if (!first) return;

  imgEl.src = first;
  imgEl.alt = (card.dataset.title || "Project") + " cover photo";

  imgEl.onload = () => card.classList.add("has-cover");
  imgEl.onerror = () => {
    imgEl.removeAttribute("src");
    card.classList.remove("has-cover");
  };
});

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target.dataset.close) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}
