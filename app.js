import {
  WORKS,
  TIMELINE,
  PRESS_QUOTES,
  TRANSLATIONS,
  PUBLIC_LINKS
} from "./data.js?v=23";
import {
  SUPPORTED_LANGS,
  UI_STRINGS,
  localizeWorks,
  localizeTimeline,
  localizePress,
  localizePublicLinks
} from "./i18n.js?v=25";
import { initGallery } from "./gallery.js?v=10";

const INITIAL_VISIBLE_ROWS = 8;
const LANG_STORAGE_KEY = "pepcerda-lang";

const WORK_MEDIA = {
  "la-segona-linia": { src: "assets/obres/la-segona-linia.webp", fit: "contain" },
  "la-imatge-i-el-temps": { src: "assets/obres/la-imatge-i-el-temps.webp", rawPoster: true, fit: "contain", bg: "#FDF6ED" },
  larquitecte: { src: "assets/obres/larquitecte.webp?v=2", focusX: 0.5, focusY: 0.32 },
  "entre-dos-mons": { src: "assets/obres/entre-dos-mons.webp?v=2", rawPoster: true, fit: "cover" },
  "el-mal-germa": { src: "assets/obres/el-mal-germa.webp", fit: "contain" },
  "la-medusa": { src: "assets/obres/la-medusa.webp", rawPoster: true, fit: "contain", bg: "#FF880A" },
  "hamlet-party": { src: "assets/obres/hamlet-party.webp", fit: "contain" },
  "victor-i-el-monstre": { src: "assets/obres/victor-i-el-monstre.webp", fit: "contain" },
  merceria: { src: "assets/obres/merceria.webp", fit: "contain" }
};

const RECENT_PROJECT_IDS = [
  "la-segona-linia",
  "la-imatge-i-el-temps",
  "larquitecte",
  "entre-dos-mons",
  "el-mal-germa",
  "la-medusa",
  "hamlet-party",
  "victor-i-el-monstre",
  "merceria"
];

function getInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("lang");
  if (SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (SUPPORTED_LANGS.includes(stored)) return stored;
  } catch {
    // Ignore storage access restrictions
  }
  return "ca";
}

function getInitialFilter() {
  const params = new URLSearchParams(window.location.search);
  const f = params.get("filtre");
  const valid = ["totes", "dramaturgia", "direccio", "premiades"];
  return valid.includes(f) ? f : "totes";
}

function getInitialWorkId() {
  const params = new URLSearchParams(window.location.search);
  const workId = params.get("obra");
  return workId && WORKS.some((w) => w.id === workId) ? workId : null;
}

const state = {
  lang: getInitialLang(),
  filter: getInitialFilter(),
  expanded: false,
  focusedWorkId: null,
  openWorkId: null
};

const siteHeader = document.getElementById("site-header");
const recentIndex = document.getElementById("recent-index");
const galleryHint = document.getElementById("gallery-hint");
const workList = document.getElementById("work-list");
const toggleMoreBtn = document.getElementById("toggle-more");
const openArchitectBtn = document.getElementById("open-architect");
const filterButtons = [...document.querySelectorAll(".filter-bar [data-filter]")];
const langButtons = [...document.querySelectorAll(".lang-switch [data-lang]")];
const metaDescriptionEl = document.querySelector('meta[name="description"]');
const ogTitleEl = document.querySelector('meta[property="og:title"]');
const ogDescriptionEl = document.querySelector('meta[property="og:description"]');
const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)");
const isMobileViewport = window.matchMedia("(max-width: 680px)");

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

function getLocalizedWorks() {
  return localizeWorks(WORKS, state.lang);
}

function getRecentWorks() {
  const localized = getLocalizedWorks();
  return RECENT_PROJECT_IDS.map((id) => localized.find((w) => w.id === id)).filter(Boolean);
}

function getUI() {
  return UI_STRINGS[state.lang] || UI_STRINGS.ca;
}

function resolveKey(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function syncUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("vista");
  if (state.lang === "ca") {
    url.searchParams.delete("lang");
  } else {
    url.searchParams.set("lang", state.lang);
  }
  if (state.filter === "totes") {
    url.searchParams.delete("filtre");
  } else {
    url.searchParams.set("filtre", state.filter);
  }
  if (state.openWorkId) {
    url.searchParams.set("obra", state.openWorkId);
  } else {
    url.searchParams.delete("obra");
  }
  window.history.replaceState({}, "", url);
}

function applyStaticTranslations() {
  const t = getUI();
  document.documentElement.lang = state.lang;
  document.title = t.pageTitle;
  if (metaDescriptionEl) {
    metaDescriptionEl.setAttribute("content", t.metaDescription);
  }
  if (ogTitleEl) {
    ogTitleEl.setAttribute("content", t.pageTitle);
  }
  if (ogDescriptionEl) {
    ogDescriptionEl.setAttribute("content", t.metaDescription);
  }

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const val = resolveKey(t, el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  }

  for (const el of document.querySelectorAll("[data-i18n-html]")) {
    const val = resolveKey(t, el.dataset.i18nHtml);
    if (typeof val === "string") el.innerHTML = val;
  }

  for (const el of document.querySelectorAll("[data-i18n-aria]")) {
    const val = resolveKey(t, el.dataset.i18nAria);
    if (typeof val === "string") el.setAttribute("aria-label", val);
  }

  for (const el of document.querySelectorAll("[data-i18n-alt]")) {
    const val = resolveKey(t, el.dataset.i18nAlt);
    if (typeof val === "string") el.setAttribute("alt", val);
  }

  for (const btn of langButtons) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  }
}

function updateGalleryHint() {
  if (!galleryHint) return;
  const t = getUI();
  const mobile = isTouchDevice.matches || isMobileViewport.matches;
  if (state.focusedWorkId) {
    const work = getLocalizedWorks().find((w) => w.id === state.focusedWorkId);
    if (work) {
      galleryHint.textContent = mobile
        ? (t.gallery.hintFocusedTouch || t.gallery.hintFocused)(work.title)
        : t.gallery.hintFocused(work.title);
      return;
    }
  }
  galleryHint.textContent = mobile
    ? t.gallery.hintDefaultTouch || t.gallery.hintDefault
    : t.gallery.hintDefault;
}

function getFilteredWorks() {
  const works = getLocalizedWorks();
  switch (state.filter) {
    case "dramaturgia":
      return works.filter((w) => w.category === "dramaturgia");
    case "direccio":
      return works.filter((w) => w.category === "direccio");
    case "premiades":
      return works.filter((w) => w.awarded);
    default:
      return works;
  }
}

function populateWorkDialog(work) {
  if (!work) return;
  state.openWorkId = work.id;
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
    dialogImage.onload = null;
    dialogImage.removeAttribute("src");
    dialogImage.alt = "";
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
}

function openWorkDialog(work) {
  if (!work) return;
  const localized = getLocalizedWorks().find((w) => w.id === work.id) || work;
  populateWorkDialog(localized);
  syncUrl();
  if (!dialog.open) {
    dialog.showModal();
  }
}

function renderRecentIndex(galleryApi) {
  recentIndex.innerHTML = "";
  for (const work of getRecentWorks()) {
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
  const t = getUI();
  for (const btn of filterButtons) {
    const selected = btn.dataset.filter === state.filter;
    btn.setAttribute("aria-pressed", String(selected));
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
    toggleMoreBtn.textContent = state.expanded ? t.repertory.showLess : t.repertory.showMore;
  } else {
    toggleMoreBtn.hidden = true;
  }
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  list.innerHTML = "";
  for (const item of localizeTimeline(TIMELINE, state.lang)) {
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
  const openQuote = state.lang === "en" ? "“" : "«";
  const closeQuote = state.lang === "en" ? "”" : "»";
  for (const item of localizePress(PRESS_QUOTES, state.lang)) {
    const figure = document.createElement("figure");
    figure.className = "press-card";

    const blockquote = document.createElement("blockquote");
    blockquote.textContent = `${openQuote}${item.quote}${closeQuote}`;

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
  const langNames = getUI().traduccions.langNames;
  list.innerHTML = "";
  for (const item of TRANSLATIONS) {
    const li = document.createElement("li");
    li.className = "translation-item";

    const work = document.createElement("span");
    work.className = "translation-work";
    work.textContent = item.work;

    const lang = document.createElement("span");
    lang.className = "mono-meta";
    lang.textContent = langNames[item.language] || item.language;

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
  for (const item of localizePublicLinks(PUBLIC_LINKS, state.lang)) {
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
  const isMobileHero = window.matchMedia("(max-width: 680px)");
  const parallaxEls = [...document.querySelectorAll("[data-parallax]")];

  let ticking = false;
  function update() {
    ticking = false;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);

    if (prefersReduced) return;
    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      if (isMobileHero.matches && el.closest(".hero-stage")) {
        el.style.transform = "";
        continue;
      }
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
  isMobileHero.addEventListener?.("change", requestUpdate);
  update();
}

// Initialize 3D embedded gallery for the recent projects
const galleryApi = initGallery({
  container: document.getElementById("gallery-canvas"),
  works: getRecentWorks(),
  postersById: WORK_MEDIA,
  pillEl: document.getElementById("gallery-pill"),
  onOpenWork: (work) => openWorkDialog(work),
  onFocusChange: (work) => {
    state.focusedWorkId = work ? work.id : null;
    updateGalleryHint();
  }
});

function renderAll(updateGallery = false) {
  applyStaticTranslations();
  renderRecentIndex(galleryApi);
  renderRepertory();
  renderTimeline();
  renderPress();
  renderTranslations();
  renderLinks();
  galleryApi.setAriaLabel?.(getUI().gallery.canvasAriaLabel);
  if (updateGallery) {
    galleryApi.setWorks?.(getRecentWorks());
  }
  updateGalleryHint();
  if (dialog.open && state.openWorkId) {
    const currentWork = getLocalizedWorks().find((w) => w.id === state.openWorkId);
    if (currentWork) populateWorkDialog(currentWork);
  }
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang) || lang === state.lang) return;
  state.lang = lang;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  syncUrl();
  renderAll(true);
}

// Events
for (const btn of langButtons) {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
}

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter;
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
  const architect = getLocalizedWorks().find((w) => w.id === "larquitecte");
  openWorkDialog(architect);
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
dialog.addEventListener("close", () => {
  state.openWorkId = null;
  syncUrl();
});

isTouchDevice.addEventListener?.("change", updateGalleryHint);
isMobileViewport.addEventListener?.("change", updateGalleryHint);

for (const link of mobileMenu.querySelectorAll("a")) {
  link.addEventListener("click", () => {
    if (mobileMenu.matches(":popover-open")) {
      mobileMenu.hidePopover();
    }
  });
}

document.getElementById("gallery-prev").addEventListener("click", () => galleryApi.prev());
document.getElementById("gallery-next").addEventListener("click", () => galleryApi.next());

// Pause hero video automatically for reduced motion or Data Saver mode
const heroVideo = document.getElementById("hero-video");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const saveData = Boolean(navigator.connection?.saveData);

function syncHeroVideoPlayback() {
  if (!heroVideo) return;
  if (reducedMotionQuery.matches || saveData) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
  } else {
    heroVideo.play?.().catch(() => {
      // Ignore autoplay blocks
    });
  }
}

syncHeroVideoPlayback();
reducedMotionQuery.addEventListener?.("change", syncHeroVideoPlayback);

renderAll(false);
setupScrollDepth();

const initialWorkId = getInitialWorkId();
if (initialWorkId) {
  const initialWork = getLocalizedWorks().find((w) => w.id === initialWorkId);
  if (initialWork) openWorkDialog(initialWork);
}
