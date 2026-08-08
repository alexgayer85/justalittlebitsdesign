(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sticky header shadow
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  // Gallery
  window.galleryUtils.renderGallery();
  const pieces = window.GALLERY_PIECES;
  let visibleIndexes = pieces.map((_, i) => i);
  let currentIndex = 0;

  // Filters
  const filters = document.querySelectorAll(".filter");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;
      document.querySelectorAll(".gallery-item").forEach((item, i) => {
        const show = filter === "all" || item.dataset.category === filter;
        item.hidden = !show;
      });
      visibleIndexes = pieces
        .map((p, i) => i)
        .filter((i) => filter === "all" || pieces[i].category === filter);
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const mediaEl = document.getElementById("lightbox-media");
  const captionEl = document.getElementById("lightbox-caption");
  const closeBtn = lightbox?.querySelector(".lightbox-close");
  const prevBtn = lightbox?.querySelector(".lightbox-prev");
  const nextBtn = lightbox?.querySelector(".lightbox-next");

  function openLightbox(index) {
    if (!lightbox || !mediaEl || !captionEl) return;
    currentIndex = index;
    const piece = pieces[index];
    mediaEl.innerHTML = window.galleryUtils.mediaHtml(piece);
    captionEl.textContent = piece.title + (piece.medium ? ` — ${piece.medium}` : "");
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
  }

  function step(delta) {
    if (!visibleIndexes.length) return;
    const pos = visibleIndexes.indexOf(currentIndex);
    const nextPos = (pos + delta + visibleIndexes.length) % visibleIndexes.length;
    openLightbox(visibleIndexes[nextPos]);
  }

  document.getElementById("gallery-grid")?.addEventListener("click", (e) => {
    const card = e.target.closest(".piece-card");
    if (!card) return;
    openLightbox(Number(card.dataset.index));
  });

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox?.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();
