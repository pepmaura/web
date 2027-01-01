import {
  WORKS,
  TIMELINE,
  PRESS_QUOTES,
  TRANSLATIONS,
  PUBLIC_LINKS
} from "./data.js?v=4";
import { initGallery } from "./gallery.js?v=3";

const INITIAL_VISIBLE_ROWS = 8;

const WORK_MEDIA = {
  "la-segona-linia": { src: "assets/obres/la-segona-linia.webp", fit: "contain" },
  "la-imatge-i-el-temps": { src: "assets/obres/la-imatge-i-el-temps.webp", rawPoster: true, fit: "contain", bg: "#FDF6ED" },
  larquitecte: { src: "assets/obres/larquitecte.webp?v=2", focusX: 0.5, focusY: 0.32 },
  "entre-dos-mons": { src: "assets/obres/entre-dos-mons.webp?v=2", rawPoster: true, fit: "cover" },
  "el-mal-germa": { src: "assets/obres/el-mal-germa.webp", fit: "contain" },
  "la-medusa": { src: "assets/obres/la-medusa.webp", rawPoster: true, fit: "contain", bg: "#FF880A" },
  "hamlet-party": { src: "assets/obres/hamlet-party.webp", fit: "contain" },
  "victor-i-el-monstre": { src: "assets/obres/victor-i-el-monstre.webp", fit: "contain" }
};

const RECENT_PROJECT_IDS = [
  "la-segona-linia",
  "la-imatge-i-el-temps",
  "larquitecte",
  "entre-dos-mons",
  "el-mal-germa",
  "la-medusa",
  "hamlet-party",
  "victor-i-el-monstre"
];

const state = {
  filter: getInitialFilter(),
  expanded: false
};

const siteHeader = document.getElementById("site-header");
const recentIndex = document.getElementById("recent-index");
const galleryHint = document.getElementById("gallery-hint");
const workList = document.getElementById("work-list");
const toggleMoreBtn = document.getElementById("toggle-more");
const openArchitectBtn = document.getElementById("open-architect");
const filterTabs = [...document.querySelectorAll('.filter-bar [role="tab"]')];

const dialog = document.getElementById("work-dialog");
const dialogClose = document.getElementById("dialog-close");
const dialogYear = document.getElementById("dialog-year");
const dialogTitle = document.getElementById("dialog-title");
const dialogSynopsis = document.getElementById("dialog-synopsis");
const dialogAwardsSection = document.getElementById("dialog-awards-section");
const dialogAwards = document.getElementById("dialog-awards");
const dialogProductionSection = document.getElementById("dialog-production-section");
const dialogProduction = document.getElementById("dialog-production");
const dialogLinksSection = document.getElementById("dialog-links-section");
const dialogLinks = document.getElementById("dialog-links");

const mobileMenu = document.getElementById("mobile-menu");

const dialogImageWrap = document.getElementById("dialog-image-wrap");
const dialogImage = document.getElementById("dialog-image");

const recentWorks = RECENT_PROJECT_IDS
  .map((id) => WORKS.find((w) => w.id === id))
  .filter(Boolean);

function getInitialFilter() {
  const params = new URLSearchParams(window.location.search);
  const f = params.get("filtre");
  const valid = ["totes", "dramaturgia", "direccio", "premiades"];
  return valid.includes(f) ? f : "totes";
}

function syncUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("vista");
  if (state.filter === "totes") {
    url.searchParams.delete("filtre");
  } else {
    url.searchParams.set("filtre", state.filter);
  }
  window.history.replaceState({}, "", url);
}

function getFilteredWorks() {
  switch (state.filter) {
    case "dramaturgia":
      return WORKS.filter((w) => w.category === "dramaturgia");
    case "direccio":
      return WORKS.filter((w) => w.category === "direccio");
    case "premiades":
      return WORKS.filter((w) => w.awarded);
    default:
      return WORKS;
  }
}

function openWorkDialog(work) {
  if (!work) return;
  dialogYear.textContent = work.year;
  dialogTitle.textContent = work.title;
  dialogSynopsis.textContent = work.synopsis;

  const media = WORK_MEDIA[work.id];
  dialog.classList.remove("is-portrait");
  if (dialogImageWrap && dialogImage && media) {
    dialogImageWrap.hidden = false;
    const syncOrientation = () => {
      const isPortrait =
        dialogImage.naturalWidth > 0 &&
        dialogImage.naturalHeight >= dialogImage.naturalWidth * 0.9;
      dialog.classList.toggle("is-portrait", isPortrait);
    };
    dialogImage.onload = syncOrientation;
    dialogImage.src = media.src;
    dialogImage.alt = work.title;
    if (dialogImage.complete) syncOrientation();
  } else if (dialogImageWrap) {
    dialogImageWrap.hidden = true;
    dialogImage.removeAttribute("src");
  }

  if (work.awards && work.awards.length > 0) {
    dialogAwardsSection.hidden = false;
    dialogAwards.innerHTML = "";
    for (const award of work.awards) {
      const li = document.createElement("li");
      li.textContent = award;
      dialogAwards.appendChild(li);
    }
  } else {
    dialogAwardsSection.hidden = true;
  }

  if (work.production) {
    dialogProductionSection.hidden = false;
    dialogProduction.textContent = work.production;
  } else {
    dialogProductionSection.hidden = true;
  }

  const workLinks = work.links && work.links.length > 0 ? work.links : [];

  if (workLinks.length > 0) {
    dialogLinksSection.hidden = false;
    dialogLinks.innerHTML = "";
    for (const item of workLinks) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const label = document.createElement("span");
      label.textContent = item.label;

      const desc = document.createElement("span");
      desc.className = "links-desc";
      desc.textContent = item.description || "";

      const arrow = document.createElement("span");
      arrow.className = "row-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";

      a.append(label, desc, arrow);
      li.appendChild(a);
      dialogLinks.appendChild(li);
    }
  } else {
    dialogLinksSection.hidden = true;
  }

  dialog.showModal();
}

function renderRecentIndex(galleryApi) {
  recentIndex.innerHTML = "";
  for (const work of recentWorks) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "recent-item";
    btn.addEventListener("click", () => {
      openWorkDialog(work);
      galleryApi?.focusWorkById(work.id);
    });

    const top = document.createElement("div");
    top.className = "recent-item-top";

    const year = document.createElement("span");
    year.className = "mono-meta";
    year.textContent = work.year;

    const arrow = document.createElement("span");
    arrow.className = "row-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";

    top.append(year, arrow);

    const title = document.createElement("h3");
    title.textContent = work.title;

    const meta = document.createElement("span");
    meta.className = work.awardLabel ? "recent-award" : "row-format";
    meta.textContent = work.awardLabel || work.format;

    btn.append(top, title, meta);
    recentIndex.appendChild(btn);
  }
}

function renderRepertory() {
  for (const tab of filterTabs) {
    const selected = tab.dataset.filter === state.filter;
    tab.setAttribute("aria-selected", String(selected));
  }

  const filtered = getFilteredWorks();
  const visible = state.expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE_ROWS);

  workList.innerHTML = "";

  for (const work of visible) {
    const li = document.createElement("li");
    li.className = "work-row";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "work-row-btn";
    btn.addEventListener("click", () => openWorkDialog(work));

    const year = document.createElement("span");
    year.className = "mono-meta";
    year.textContent = work.year;

    const title = document.createElement("span");
    title.className = "row-title";
    title.textContent = work.title;

    const format = document.createElement("span");
    format.className = "row-format";
    format.textContent = work.format;

    const award = document.createElement("span");
    award.className = "award-badge";
    award.textContent = work.awardLabel || "";

    const arrow = document.createElement("span");
    arrow.className = "row-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";

    btn.append(year, title, format, award, arrow);
    li.appendChild(btn);
    workList.appendChild(li);
  }

  if (filtered.length > INITIAL_VISIBLE_ROWS) {
    toggleMoreBtn.hidden = false;
    toggleMoreBtn.textContent = state.expanded ? "Mostra'n menys" : "Mostra'n més";
  } else {
    toggleMoreBtn.hidden = true;
  }
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  list.innerHTML = "";
  for (const item of TIMELINE) {
    const li = document.createElement("li");
    li.className = "timeline-item";

    const period = document.createElement("span");
    period.className = "mono-meta";
    period.textContent = item.period;

    const role = document.createElement("span");
    role.className = "timeline-role";
    role.textContent = item.role;

    const place = document.createElement("span");
    place.className = "timeline-place";
    place.textContent = item.place;

    li.append(period, role, place);
    list.appendChild(li);
  }
}

function renderPress() {
  const grid = document.getElementById("press-grid");
  grid.innerHTML = "";
  for (const item of PRESS_QUOTES) {
    const figure = document.createElement("figure");
    figure.className = "press-card";

    const blockquote = document.createElement("blockquote");
    blockquote.textContent = `«${item.quote}»`;

    const caption = document.createElement("figcaption");
    caption.className = "press-meta";

    const author = document.createElement("strong");
    author.textContent = item.author;

    const outlet = document.createElement("span");
    outlet.textContent = `${item.outlet}, ${item.date}`;

    const work = document.createElement("em");
    work.className = "press-work";
    work.textContent = item.work;

    caption.append(author, outlet, work);
    figure.append(blockquote, caption);
    grid.appendChild(figure);
  }
}

function renderTranslations() {
  const list = document.getElementById("translations-list");
  if (!list) return;
  list.innerHTML = "";
  for (const item of TRANSLATIONS) {
    const li = document.createElement("li");
    li.className = "translation-item";

    const work = document.createElement("span");
    work.className = "translation-work";
    work.textContent = item.work;

    const lang = document.createElement("span");
    lang.className = "mono-meta";
    lang.textContent = item.language;

    const title = document.createElement("em");
    title.className = "translation-title";
    title.textContent = item.title;

    const translator = document.createElement("span");
    translator.className = "translation-translator";
    translator.textContent = item.translator;

    li.append(work, lang, title, translator);
    list.appendChild(li);
  }
}

function renderLinks() {
  const list = document.getElementById("links-list");
  list.innerHTML = "";
  for (const item of PUBLIC_LINKS) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const label = document.createElement("span");
    label.textContent = item.label;

    const desc = document.createElement("span");
    desc.className = "links-desc";
    desc.textContent = item.description;

    const arrow = document.createElement("span");
    arrow.className = "row-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";

    a.append(label, desc, arrow);
    li.appendChild(a);
    list.appendChild(li);
  }
}

// Header scroll backdrop & 2.5D layered parallax
function setupScrollDepth() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const parallaxEls = [...document.querySelectorAll("[data-parallax]")];

  let ticking = false;
  function update() {
    ticking = false;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);

    if (prefersReduced) return;
    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      const rect = el.parentElement.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) continue;
      const speed = parseFloat(el.dataset.parallax) || 0;
      const baseScale = parseFloat(el.dataset.scale) || 1;
      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      const shiftY = -centerOffset * speed;
      el.style.transform =
        baseScale !== 1
          ? `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${baseScale})`
          : `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  update();
}

// Events
for (const tab of filterTabs) {
  tab.addEventListener("click", () => {
    state.filter = tab.dataset.filter;
    state.expanded = false;
    syncUrl();
    renderRepertory();
  });
}

toggleMoreBtn.addEventListener("click", () => {
  state.expanded = !state.expanded;
  renderRepertory();
});

openArchitectBtn?.addEventListener("click", () => {
  openWorkDialog(WORKS.find((w) => w.id === "larquitecte"));
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

for (const link of mobileMenu.querySelectorAll("a")) {
  link.addEventListener("click", () => {
    if (mobileMenu.matches(":popover-open")) {
      mobileMenu.hidePopover();
    }
  });
}

// Initialize 3D embedded gallery for the 6 recent projects
const galleryApi = initGallery({
  container: document.getElementById("gallery-canvas"),
  works: recentWorks,
  postersById: WORK_MEDIA,
  pillEl: document.getElementById("gallery-pill"),
  onOpenWork: (work) => openWorkDialog(work),
  onFocusChange: (work) => {
    if (!galleryHint) return;
    galleryHint.textContent = work
      ? `${work.title} — Clica el cartell per obrir la fitxa.`
      : "La sala avança sola. Passa el ratolí pels costats o clica un cartell per apropar-t'hi.";
  }
});

document.getElementById("gallery-prev").addEventListener("click", () => galleryApi.prev());
document.getElementById("gallery-next").addEventListener("click", () => galleryApi.next());

// Pause hero video automatically for users who prefer reduced motion
const heroVideo = document.getElementById("hero-video");
if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroVideo.removeAttribute("autoplay");
  heroVideo.pause();
}

renderRecentIndex(galleryApi);
renderRepertory();
renderTimeline();
renderPress();
renderTranslations();
renderLinks();
setupScrollDepth();
