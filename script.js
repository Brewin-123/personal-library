// Configuración del enlace directo al APK (GitHub Releases)
const APK_CONFIG = {
  url: "https://github.com/Brewin-123/personal-library/releases/download/v1.0.0/personal-library-v1.0.0.apk",
  version: "1.0.0",
  sizeLabel: "47,6 MB · v1.0.0",
};

// Aplicar tema guardado
const root = document.documentElement;
const savedTheme = localStorage.getItem("pl_site_theme");
if (savedTheme === "dark") {
  root.setAttribute("data-theme", "dark");
}

document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("pl_site_theme", next);
});

// Configurar enlaces de descarga
const topBtn = document.getElementById("download-btn");
const bottomBtn = document.getElementById("download-btn-bottom");
const sizePill = document.getElementById("apk-size-pill");

if (APK_CONFIG.url && APK_CONFIG.url.startsWith("http")) {
  [topBtn, bottomBtn].forEach((btn) => {
    if (btn) {
      btn.setAttribute("href", APK_CONFIG.url);
      btn.setAttribute("rel", "noopener");
    }
  });
}
if (sizePill && APK_CONFIG.sizeLabel) {
  sizePill.textContent = APK_CONFIG.sizeLabel;
}

// Visor de capturas (lightbox)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

document.querySelectorAll(".shot-card").forEach((card) => {
  card.addEventListener("click", () => {
    const src = card.getAttribute("data-img");
    const caption = card.getAttribute("data-caption") || "";
    if (!src || !lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.setAttribute("src", src);
    lightboxImg.setAttribute("alt", caption);
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
  });
});

function closeLightbox() {
  if (lightbox) lightbox.hidden = true;
}

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});
