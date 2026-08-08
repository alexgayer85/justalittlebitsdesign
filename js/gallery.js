/**
 * Gallery pieces for Just A Little Bits Design.
 *
 * To add real artwork later:
 * 1. Put image files in /images/ (e.g. images/sunset.png)
 * 2. Add an entry below with src: "images/sunset.png"
 * 3. Leave src empty (or omit it) to keep the colorful placeholder.
 */
window.GALLERY_PIECES = [
  {
    id: "soft-shapes",
    title: "Soft Shapes",
    category: "design",
    year: "2026",
    medium: "Placeholder",
    palette: "ph-coral",
    motif: "circles",
  },
  {
    id: "garden-path",
    title: "Garden Path",
    category: "drawing",
    year: "2026",
    medium: "Placeholder",
    palette: "ph-sage",
    motif: "leaf",
  },
  {
    id: "sky-day",
    title: "Sky Day",
    category: "color",
    year: "2026",
    medium: "Placeholder",
    palette: "ph-sky",
    motif: "wave",
  },
  {
    id: "warm-glow",
    title: "Warm Glow",
    category: "color",
    year: "2026",
    medium: "Placeholder",
    palette: "ph-butter",
    motif: "sun",
  },
  {
    id: "quiet-lilac",
    title: "Quiet Lilac",
    category: "design",
    year: "2026",
    medium: "Placeholder",
    palette: "ph-lav",
    motif: "diamond",
  },
  {
    id: "peach-sketch",
    title: "Peach Sketch",
    category: "drawing",
    year: "2026",
    medium: "Placeholder",
    palette: "ph-peach",
    motif: "star",
  },
];

const MOTIFS = {
  circles: `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="40" cy="45" r="22" fill="white" fill-opacity="0.35"/>
      <circle cx="72" cy="58" r="28" fill="white" fill-opacity="0.28"/>
      <circle cx="55" cy="78" r="14" fill="white" fill-opacity="0.4"/>
    </svg>`,
  leaf: `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 22c22 18 34 38 34 58 0 12-8 20-18 20-8 0-14-5-16-12-2 7-8 12-16 12-10 0-18-8-18-20 0-20 12-40 34-58z" fill="white" fill-opacity="0.35"/>
      <path d="M60 40v50" stroke="white" stroke-opacity="0.45" stroke-width="2"/>
    </svg>`,
  wave: `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 55c12-18 24-18 36 0s24 18 36 0 24-18 36 0" stroke="white" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/>
      <path d="M10 75c12-18 24-18 36 0s24 18 36 0 24-18 36 0" stroke="white" stroke-opacity="0.3" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  sun: `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="60" cy="60" r="20" fill="white" fill-opacity="0.4"/>
      <g stroke="white" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round">
        <path d="M60 22v12M60 86v12M22 60h12M86 60h12M33 33l8 8M79 79l8 8M33 87l8-8M79 41l8-8"/>
      </g>
    </svg>`,
  diamond: `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 24l32 36-32 36-32-36 32-36z" fill="white" fill-opacity="0.32"/>
      <path d="M60 40l18 20-18 20-18-20 18-20z" fill="white" fill-opacity="0.2"/>
    </svg>`,
  star: `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 28l8 22h24l-19 14 7 22-20-14-20 14 7-22-19-14h24l8-22z" fill="white" fill-opacity="0.38"/>
    </svg>`,
};

function placeholderHtml(piece) {
  const motif = MOTIFS[piece.motif] || MOTIFS.circles;
  const palette = piece.palette || "ph-coral";
  return `<div class="placeholder ${palette}">${motif}</div>`;
}

function mediaHtml(piece) {
  if (piece.src) {
    return `<img src="${piece.src}" alt="${escapeAttr(piece.title)}" loading="lazy" />`;
  }
  return placeholderHtml(piece);
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function categoryLabel(cat) {
  return cat.charAt(0).toUpperCase() + cat.slice(1);
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  grid.innerHTML = window.GALLERY_PIECES.map((piece, index) => {
    const subtitle = [piece.medium, piece.year].filter(Boolean).join(" · ");
    return `
      <li class="gallery-item" data-category="${escapeAttr(piece.category)}">
        <button type="button" class="piece-card" data-index="${index}" aria-label="View ${escapeAttr(piece.title)}">
          <div class="piece-thumb">${mediaHtml(piece)}</div>
          <div class="piece-meta">
            <h3>${escapeHtml(piece.title)}</h3>
            <p>${escapeHtml(subtitle)}</p>
            <span class="piece-tag">${escapeHtml(categoryLabel(piece.category))}</span>
          </div>
        </button>
      </li>`;
  }).join("");
}

window.galleryUtils = {
  mediaHtml,
  placeholderHtml,
  renderGallery,
};
