import * as THREE from "three";

const R = 18;
const RIN = 12.2;
const H = 6.2;
const OUTER_SLOTS = 20;
const INNER_SLOTS = 14;
const PW = 2.42;
const PH = 3.28;
const PY = 2.92;
const STEP = (Math.PI * 2) / OUTER_SLOTS;

const PALETTE = {
  bg: "#14213D",
  wallOuterTop: "#0F1A31",
  wallOuterMid: "#172747",
  wallOuterBot: "#0C1528",
  wallInnerTop: "#111C35",
  wallInnerMid: "#1A2C50",
  wallInnerBot: "#0E182D",
  floorInner: "#0D1629",
  floorMid: "#14223E",
  floorOuter: "#0F1930",
  ceiling: "#0F1A31",
  frame: "#6F90BF",
  frameAward: "#B9CBE3",
  ink: "#F2F6FB"
};

const POSTER_THEMES = [
  { bg: "#F2F6FB", fg: "#14213D", sub: "#35548A", rule: "#B9CBE3" },
  { bg: "#1B2E52", fg: "#F2F6FB", sub: "#B9CBE3", rule: "#35548A" },
  { bg: "#35548A", fg: "#F2F6FB", sub: "#DCE7F5", rule: "#6F90BF" },
  { bg: "#DCE7F5", fg: "#14213D", sub: "#35548A", rule: "#6F90BF" }
];

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCoverImage(ctx, img, x, y, w, h, focusX = 0.5, focusY = 0.4) {
  const ir = img.width / img.height;
  const tr = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (ir > tr) {
    sw = img.height * tr;
    sx = (img.width - sw) * focusX;
  } else {
    sh = img.width / tr;
    sy = (img.height - sh) * focusY;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function canvasToDataTexture(canvas) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const { width, height } = canvas;
  const src = ctx.getImageData(0, 0, width, height).data;
  const rowBytes = width * 4;
  const flipped = new Uint8Array(src.length);
  for (let y = 0; y < height; y++) {
    const srcOff = (height - 1 - y) * rowBytes;
    flipped.set(src.subarray(srcOff, srcOff + rowBytes), y * rowBytes);
  }
  const tex = new THREE.DataTexture(
    flipped,
    width,
    height,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = false;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 1;
  tex.needsUpdate = true;
  return tex;
}

function createPosterCanvas(work, index, photoEntry = null, texW = 512, texH = 700) {
  const w = 512;
  const h = 700;
  const canvas = document.createElement("canvas");
  canvas.width = texW;
  canvas.height = texH;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.scale(texW / w, texH / h);

  const theme = work.awarded
    ? POSTER_THEMES[index % 2 === 0 ? 1 : 0]
    : POSTER_THEMES[(index + 2) % POSTER_THEMES.length];

  const photoImg = photoEntry?.img || null;
  const isRawPoster = Boolean(photoEntry?.rawPoster);
  const fitMode = photoEntry?.fit || "cover";

  if (photoImg && isRawPoster) {
    // Finished poster artwork: show uncropped over matching background tint
    ctx.fillStyle = photoEntry.bg || "#EA8209";
    ctx.fillRect(0, 0, w, h);
    if (fitMode === "contain") {
      const scale = Math.min(w / photoImg.width, h / photoImg.height);
      const dw = photoImg.width * scale;
      const dh = photoImg.height * scale;
      ctx.drawImage(photoImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
    } else {
      drawCoverImage(ctx, photoImg, 0, 0, w, h, 0.5, 0.5);
    }
  } else if (photoImg && fitMode === "contain") {
    // Square/wide cast or scene photo framed inside Washed Denim poster mat so nobody gets cropped
    ctx.fillStyle = "#14213D";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(185, 203, 227, 0.4)";
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    ctx.fillStyle = "#B9CBE3";
    ctx.font = '500 20px "DM Mono", monospace';
    ctx.textBaseline = "top";
    ctx.fillText(work.year, 44, 46);
    ctx.textAlign = "right";
    ctx.fillText(work.format, w - 44, 46);
    ctx.textAlign = "left";

    const boxX = 44;
    const boxY = 92;
    const boxW = w - 88;
    const boxH = 424;
    const scale = Math.min(boxW / photoImg.width, boxH / photoImg.height);
    const dw = photoImg.width * scale;
    const dh = photoImg.height * scale;
    ctx.drawImage(photoImg, boxX + (boxW - dw) / 2, boxY + (boxH - dh) / 2, dw, dh);

    ctx.fillStyle = "#F2F6FB";
    const fontSize = work.title.length > 15 ? 44 : 52;
    ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = "bottom";
    ctx.fillText(work.title, 44, h - 100);

    if (work.awardLabel) {
      ctx.fillStyle = "#B9CBE3";
      ctx.font = '400 18px "DM Mono", monospace';
      ctx.fillText(work.awardLabel, 44, h - 66);
    }
    ctx.fillStyle = "#DCE7F5";
    ctx.font = '400 21px "Newsreader", Georgia, serif';
    ctx.fillText("Josep R. Cerdà", 44, h - 38);
  } else if (photoImg) {
    drawCoverImage(ctx, photoImg, 0, 0, w, h, photoEntry.focusX ?? 0.52, photoEntry.focusY ?? 0.35);
    const topGrad = ctx.createLinearGradient(0, 0, 0, 170);
    topGrad.addColorStop(0, "rgba(11, 19, 36, 0.85)");
    topGrad.addColorStop(1, "rgba(11, 19, 36, 0)");
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, 170);

    const botGrad = ctx.createLinearGradient(0, h - 290, 0, h);
    botGrad.addColorStop(0, "rgba(11, 19, 36, 0)");
    botGrad.addColorStop(0.55, "rgba(11, 19, 36, 0.84)");
    botGrad.addColorStop(1, "rgba(11, 19, 36, 0.96)");
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, h - 290, w, 290);

    ctx.strokeStyle = "rgba(185, 203, 227, 0.5)";
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    ctx.fillStyle = "#DCE7F5";
    ctx.font = '500 22px "DM Mono", monospace';
    ctx.textBaseline = "top";
    ctx.fillText(work.year, 46, 48);
    ctx.textAlign = "right";
    ctx.fillText(work.format, w - 46, 48);
    ctx.textAlign = "left";

    ctx.fillStyle = "#F2F6FB";
    ctx.font = '600 62px "Plus Jakarta Sans", sans-serif';
    ctx.textBaseline = "bottom";
    ctx.fillText(work.title, 46, h - 102);

    ctx.fillStyle = "#B9CBE3";
    ctx.font = '400 20px "DM Mono", monospace';
    if (work.awardLabel) {
      ctx.fillText(work.awardLabel, 46, h - 66);
    }
    ctx.fillStyle = "#F2F6FB";
    ctx.font = '400 22px "Newsreader", Georgia, serif';
    ctx.fillText("Josep R. Cerdà", 46, h - 38);
  } else {
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = theme.rule;
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = theme.sub;
    ctx.lineWidth = 2;
    const motif = index % 4;
    if (motif === 0) {
      ctx.beginPath();
      ctx.moveTo(64, 520);
      ctx.lineTo(w - 64, 520);
      ctx.moveTo(w / 2, 360);
      ctx.lineTo(w / 2, 580);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2, 470, 68, 0, Math.PI * 2);
      ctx.stroke();
    } else if (motif === 1) {
      for (let i = 0; i < 4; i++) {
        const inset = 64 + i * 28;
        ctx.strokeRect(inset, 370 + i * 16, w - inset * 2, 180 - i * 32);
      }
    } else if (motif === 2) {
      ctx.fillStyle = theme.sub;
      ctx.beginPath();
      ctx.moveTo(64, 560);
      ctx.lineTo(260, 355);
      ctx.lineTo(w - 64, 560);
      ctx.closePath();
      ctx.fill();
    } else {
      for (let x = 84; x <= w - 84; x += 68) {
        ctx.beginPath();
        ctx.moveTo(x, 380);
        ctx.lineTo(x, 565);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(64, 472);
      ctx.lineTo(w - 64, 472);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = theme.sub;
    ctx.font = '500 22px "DM Mono", monospace';
    ctx.textBaseline = "top";
    ctx.fillText(work.year, 54, 56);
    ctx.textAlign = "right";
    ctx.fillText(work.format, w - 54, 56);
    ctx.textAlign = "left";

    ctx.fillStyle = theme.rule;
    ctx.fillRect(54, 96, w - 108, 1.5);

    ctx.fillStyle = theme.fg;
    const titleLen = work.title.length;
    const fontSize = titleLen > 18 ? 48 : titleLen > 13 ? 56 : 64;
    ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textBaseline = "top";
    const lines = wrapText(ctx, work.title, w - 108).slice(0, 3);
    let y = 132;
    for (const line of lines) {
      ctx.fillText(line, 54, y);
      y += fontSize * 1.1;
    }

    ctx.fillStyle = theme.rule;
    ctx.fillRect(54, h - 108, w - 108, 1.5);

    ctx.fillStyle = theme.fg;
    ctx.font = '400 24px "Newsreader", Georgia, serif';
    ctx.textBaseline = "bottom";
    ctx.fillText("Josep R. Cerdà", 54, h - 54);

    if (work.awardLabel) {
      ctx.fillStyle = theme.sub;
      ctx.font = '400 18px "DM Mono", monospace';
      const awardLines = wrapText(ctx, work.awardLabel, w - 108);
      ctx.fillText(awardLines[0], 54, h - 122);
    }
  }

  return canvas;
}

function createPosterTexture(work, index, photoEntry = null) {
  const canvas = createPosterCanvas(work, index, photoEntry, 512, 1024);
  return canvasToDataTexture(canvas);
}

function createLabelTexture(work) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.scale(512 / 640, 256 / 280);

  ctx.fillStyle = PALETTE.ink;
  ctx.font = '500 44px "Newsreader", Georgia, serif';
  ctx.textBaseline = "top";
  const titleLines = wrapText(ctx, work.title, 600).slice(0, 2);
  let y = 18;
  for (const line of titleLines) {
    ctx.fillText(line, 20, y);
    y += 50;
  }

  ctx.fillStyle = "rgba(219, 232, 248, 0.96)";
  ctx.font = 'italic 400 32px "Newsreader", Georgia, serif';
  ctx.fillText(work.format, 20, y + 6);

  ctx.fillStyle = "rgba(219, 232, 248, 0.88)";
  ctx.font = '400 24px "DM Mono", monospace';
  const meta = work.awardLabel ? `${work.year}  ${work.awardLabel}` : work.year;
  const metaLines = wrapText(ctx, meta, 600).slice(0, 2);
  let my = y + 50;
  for (const line of metaLines) {
    ctx.fillText(line, 20, my);
    my += 30;
  }

  return canvasToDataTexture(canvas);
}

function createWallGradientTexture(top, mid, bottom) {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, top);
  g.addColorStop(0.25, mid);
  g.addColorStop(0.7, mid);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 256);
  return canvasToDataTexture(canvas);
}

function createFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const g = ctx.createRadialGradient(
    256,
    256,
    (256 * RIN) / R,
    256,
    256,
    256
  );
  g.addColorStop(0, PALETTE.floorInner);
  g.addColorStop(0.55, PALETTE.floorMid);
  g.addColorStop(1, PALETTE.floorOuter);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  return canvasToDataTexture(canvas);
}

function createLightWashTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  ctx.save();
  ctx.translate(128, 178);
  ctx.scale(1, 1.32);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
  g.addColorStop(0, "rgba(219, 232, 248, 0.58)");
  g.addColorStop(0.35, "rgba(148, 178, 218, 0.28)");
  g.addColorStop(0.72, "rgba(111, 144, 191, 0.08)");
  g.addColorStop(1, "rgba(111, 144, 191, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 128, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.globalCompositeOperation = "destination-in";
  const m = ctx.createLinearGradient(0, 0, 0, 512);
  m.addColorStop(0, "rgba(0,0,0,1)");
  m.addColorStop(0.45, "rgba(0,0,0,0.92)");
  m.addColorStop(0.75, "rgba(0,0,0,0.22)");
  m.addColorStop(0.95, "rgba(0,0,0,0)");
  ctx.fillStyle = m;
  ctx.fillRect(0, 0, 256, 512);

  return canvasToDataTexture(canvas);
}

function createCurvedWashGeometry(width, height, radius, sign) {
  const geo = new THREE.PlaneGeometry(width, height, 24, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = sign * (radius - Math.sqrt(Math.max(0, radius * radius - x * x)));
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function verifyWebGLTextures(renderer) {
  try {
    const gl = renderer.getContext();
    if (!gl || gl.isContextLost()) return false;
    const testScene = new THREE.Scene();
    const testCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    testCam.position.z = 1;
    const px = new Uint8Array([
      64, 128, 192, 255, 64, 128, 192, 255,
      64, 128, 192, 255, 64, 128, 192, 255
    ]);
    const tex = new THREE.DataTexture(px, 2, 2, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.colorSpace = THREE.NoColorSpace;
    tex.flipY = false;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    testScene.add(new THREE.Mesh(geo, mat));

    renderer.render(testScene, testCam);
    const out = new Uint8Array(4);
    gl.readPixels(
      Math.floor(gl.drawingBufferWidth / 2),
      Math.floor(gl.drawingBufferHeight / 2),
      1,
      1,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      out
    );

    geo.dispose();
    mat.dispose();
    tex.dispose();

    return (
      Math.abs(out[0] - 64) < 24 &&
      Math.abs(out[1] - 128) < 24 &&
      Math.abs(out[2] - 192) < 24
    );
  } catch {
    return false;
  }
}

function createVerifiedRenderer(initialW, initialH) {
  try {
    const r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setSize(initialW, initialH);
    r.outputColorSpace = THREE.LinearSRGBColorSpace;
    if (verifyWebGLTextures(r)) return r;
    r.dispose();
  } catch {
    // Fall through to WebGL1
  }

  try {
    const canvas = document.createElement("canvas");
    const gl1 =
      canvas.getContext("webgl", { antialias: true }) ||
      canvas.getContext("experimental-webgl", { antialias: true });
    if (gl1) {
      const r = new THREE.WebGLRenderer({ canvas, context: gl1, antialias: true });
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      r.setSize(initialW, initialH);
      r.outputColorSpace = THREE.LinearSRGBColorSpace;
      if (verifyWebGLTextures(r)) return r;
      r.dispose();
    }
  } catch {
    // Fall through to 2D fallback
  }

  return null;
}

function initFallbackGallery({
  container,
  works,
  postersById,
  onOpenWork,
  onFocusChange
}) {
  let currentWorks = works;
  let loadedPhotos = {};
  let built = false;
  let currentIdx = 0;
  let focused = false;
  const root = document.createElement("div");
  root.className = "gallery-fallback";
  const stage = document.createElement("div");
  stage.className = "gallery-fallback-stage";
  root.appendChild(stage);
  container.replaceChildren(root);

  let cards = [];

  function sync() {
    cards.forEach((card, i) => {
      let diff = i - currentIdx;
      const half = Math.floor(currentWorks.length / 2);
      if (diff > half) diff -= currentWorks.length;
      if (diff < -half) diff += currentWorks.length;
      card.dataset.offset = String(diff);
      card.classList.toggle("is-active", diff === 0);
      card.classList.toggle("is-focused", diff === 0 && focused);
      card.hidden = Math.abs(diff) > 2;
    });
    onFocusChange?.(focused ? currentWorks[currentIdx] : null);
  }

  function step(dir) {
    focused = false;
    currentIdx = (currentIdx + dir + currentWorks.length) % currentWorks.length;
    sync();
  }

  function focusWorkById(id) {
    const idx = currentWorks.findIndex((w) => w.id === id);
    if (idx === -1) return;
    currentIdx = idx;
    focused = true;
    sync();
  }

  function stepBack() {
    if (!focused) return;
    focused = false;
    sync();
  }

  function renderCards() {
    stage.innerHTML = "";
    cards = currentWorks.map((work, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `gallery-fallback-card${work.awarded ? " is-awarded" : ""}`;
      btn.setAttribute("aria-label", work.title);
      const canvas = createPosterCanvas(work, i, loadedPhotos[work.id] || null, 512, 700);
      btn.appendChild(canvas);
      btn.addEventListener("click", () => {
        if (dragMoved) return;
        if (i === currentIdx && focused) {
          onOpenWork?.(currentWorks[i]);
        } else {
          currentIdx = i;
          focused = true;
          sync();
        }
      });
      stage.appendChild(btn);
      return btn;
    });
    sync();
  }

  function setWorks(newWorks) {
    currentWorks = newWorks;
    if (built) renderCards();
  }

  function setAriaLabel(label) {
    container.setAttribute("aria-label", label);
  }

  let dragStartX = 0;
  let dragging = false;
  let dragMoved = false;

  root.addEventListener("pointerdown", (e) => {
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    if (Math.abs(e.clientX - dragStartX) > 28) {
      dragMoved = true;
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 36) {
      step(dx < 0 ? 1 : -1);
    }
  });

  async function build() {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 2000))
      ]);
    } catch {
      // Proceed with fallback fonts
    }

    await Promise.all(
      currentWorks.map(async (w) => {
        const cfg = postersById[w.id];
        if (!cfg) return;
        const spec = typeof cfg === "string" ? { src: cfg } : cfg;
        const img = await loadImage(spec.src);
        if (img) loadedPhotos[w.id] = { ...spec, img };
      })
    );

    built = true;
    renderCards();
  }

  build();

  return {
    next: () => step(1),
    prev: () => step(-1),
    focusWorkById,
    stepBack,
    setWorks,
    setAriaLabel
  };
}

export function initGallery({
  container,
  works,
  postersById = {},
  pillEl = null,
  onOpenWork,
  onFocusChange
}) {
  // All scene materials are unlit MeshBasicMaterial; disable sRGB color management
  // so textures upload as plain RGBA8 (avoiding Android WebGL2 SRGB8_ALPHA8 black bugs)
  THREE.ColorManagement.enabled = false;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const getSize = () => ({
    w: Math.max(1, container.clientWidth),
    h: Math.max(1, container.clientHeight)
  });

  const initial = getSize();
  const renderer = createVerifiedRenderer(initial.w, initial.h);
  if (!renderer) {
    return initFallbackGallery({ container, works, postersById, onOpenWork, onFocusChange });
  }
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PALETTE.bg);
  scene.fog = new THREE.Fog(PALETTE.bg, 10, 44);

  const camera = new THREE.PerspectiveCamera(
    initial.w >= initial.h ? 54 : 76,
    initial.w / initial.h,
    0.05,
    100
  );

  // Curved gallery room
  const outerWall = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, H, 140, 1, true),
    new THREE.MeshBasicMaterial({
      map: createWallGradientTexture(PALETTE.wallOuterTop, PALETTE.wallOuterMid, PALETTE.wallOuterBot),
      side: THREE.BackSide
    })
  );
  outerWall.position.y = H / 2;
  scene.add(outerWall);

  const innerWall = new THREE.Mesh(
    new THREE.CylinderGeometry(RIN, RIN, H, 110, 1, true),
    new THREE.MeshBasicMaterial({
      map: createWallGradientTexture(PALETTE.wallInnerTop, PALETTE.wallInnerMid, PALETTE.wallInnerBot),
      side: THREE.FrontSide
    })
  );
  innerWall.position.y = H / 2;
  scene.add(innerWall);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(R, 140),
    new THREE.MeshBasicMaterial({ map: createFloorTexture() })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const ceiling = new THREE.Mesh(
    new THREE.CircleGeometry(R, 140),
    new THREE.MeshBasicMaterial({ color: PALETTE.ceiling, side: THREE.BackSide })
  );
  ceiling.rotation.x = -Math.PI / 2;
  ceiling.position.y = H;
  scene.add(ceiling);

  const lightWashTex = createLightWashTexture();
  const outerWashGeo = createCurvedWashGeometry(PW * 1.72, PH * 1.56, R - 0.02, 1);
  const innerWashGeo = createCurvedWashGeometry(PW * 1.72, PH * 1.56, RIN + 0.02, -1);

  const hitMeshes = [];
  let currentWorks = works;
  let loadedPhotos = {};
  let posterTextures = [];
  let labelTextures = [];
  const slotEntries = [];
  let postersBuilt = false;

  async function buildPosters() {
    await Promise.all(
      currentWorks.map(async (w) => {
        const cfg = postersById[w.id];
        if (!cfg) return;
        const spec = typeof cfg === "string" ? { src: cfg } : cfg;
        const img = await loadImage(spec.src);
        if (img) loadedPhotos[w.id] = { ...spec, img };
      })
    );

    posterTextures = currentWorks.map((w, i) =>
      createPosterTexture(w, i, loadedPhotos[w.id] || null)
    );
    labelTextures = currentWorks.map((w) => createLabelTexture(w));

    const frameMatDefault = new THREE.MeshBasicMaterial({ color: PALETTE.frame });
    const frameMatAward = new THREE.MeshBasicMaterial({ color: PALETTE.frameAward });
    const frameGeo = new THREE.BoxGeometry(PW + 0.075, PH + 0.075, 0.06);
    const planeGeo = new THREE.PlaneGeometry(PW, PH);
    const labelGeo = new THREE.PlaneGeometry(1.9, 1.9 * (280 / 640));

    function addFrame(angle, wall, workIdx) {
      const work = currentWorks[workIdx];
      const group = new THREE.Group();
      const radius = wall === "outer" ? R - 0.02 : RIN + 0.02;
      group.position.set(radius * Math.cos(angle), 0, radius * Math.sin(angle));

      if (wall === "outer") {
        group.lookAt(0, 0, 0);
      } else {
        group.lookAt(radius * 2 * Math.cos(angle), 0, radius * 2 * Math.sin(angle));
      }

      const wash = new THREE.Mesh(
        wall === "outer" ? outerWashGeo : innerWashGeo,
        new THREE.MeshBasicMaterial({
          map: lightWashTex,
          transparent: true,
          depthWrite: false,
          fog: true
        })
      );
      wash.position.set(0, PY + PH * 0.28, 0.008);
      group.add(wash);

      const frame = new THREE.Mesh(frameGeo, work.awarded ? frameMatAward : frameMatDefault);
      frame.position.set(0, PY, 0.04);
      group.add(frame);

      const poster = new THREE.Mesh(
        planeGeo,
        new THREE.MeshBasicMaterial({ map: posterTextures[workIdx] })
      );
      poster.position.set(0, PY, 0.074);
      poster.userData = { work, workIdx, wall, angle };
      group.add(poster);
      hitMeshes.push(poster);

      const label = new THREE.Mesh(
        labelGeo,
        new THREE.MeshBasicMaterial({
          map: labelTextures[workIdx],
          transparent: true
        })
      );
      label.position.set(-PW / 2 + 0.95, PY - PH / 2 - 0.56, 0.024);
      group.add(label);

      slotEntries.push({ poster, label, workIdx });
      scene.add(group);
    }

    for (let s = 0; s < OUTER_SLOTS; s++) {
      const angle = (s * Math.PI * 2) / OUTER_SLOTS;
      addFrame(angle, "outer", s % currentWorks.length);
    }

    for (let k = 0; k < INNER_SLOTS; k++) {
      const angle = ((k + 0.5) * Math.PI * 2) / INNER_SLOTS;
      addFrame(angle, "inner", (k + 2) % currentWorks.length);
    }
    postersBuilt = true;
  }

  function setWorks(newWorks) {
    currentWorks = newWorks;
    if (!postersBuilt) return;

    const oldPosters = posterTextures;
    const oldLabels = labelTextures;
    posterTextures = currentWorks.map((w, i) =>
      createPosterTexture(w, i, loadedPhotos[w.id] || null)
    );
    labelTextures = currentWorks.map((w) => createLabelTexture(w));

    for (const entry of slotEntries) {
      const w = currentWorks[entry.workIdx];
      entry.poster.material.map = posterTextures[entry.workIdx];
      entry.poster.material.needsUpdate = true;
      entry.poster.userData.work = w;
      entry.label.material.map = labelTextures[entry.workIdx];
      entry.label.material.needsUpdate = true;
    }

    for (const t of oldPosters) t.dispose();
    for (const t of oldLabels) t.dispose();

    if (focusedItem) {
      focusedItem.work = currentWorks[focusedItem.workIdx];
      onFocusChange?.(focusedItem.work);
    }
  }

  function setAriaLabel(label) {
    container.setAttribute("aria-label", label);
  }

  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  function isNarrow() {
    const { w, h } = getSize();
    return w < 680 || h > w;
  }

  // Also make sure ambient drift skips cleanly when poster size increased so labels never clip under the floor
  function getWalkOffset() {
    return 0.16;
  }

  function getWalkPose(th) {
    return isNarrow()
      ? { th, r: 15.1, yaw: -0.26, y: 2.65, pitch: -0.02 }
      : { th, r: 15.4, yaw: -0.24, y: 2.65, pitch: -0.04 };
  }

  function getFocusPose(item) {
    // Corridor width is R - RIN = 5.8 m; keep camera strictly inside [RIN + 0.55, R - 0.55]
    const dist = isNarrow() ? 5.15 : 5.05;
    const y = isNarrow() ? PY - 0.34 : PY - 0.32;
    if (item.wall === "outer") {
      return { th: item.angle, r: Math.max(RIN + 0.55, R - dist), yaw: Math.PI / 2, y, pitch: 0 };
    }
    return { th: item.angle, r: Math.min(R - 0.55, RIN + dist), yaw: -Math.PI / 2, y, pitch: 0 };
  }

  const D = getWalkOffset();
  let focusedItem = null;
  let pose = getWalkPose(D);
  let targetTh = D;
  let glide = null;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  let dragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartTh = 0;
  let visible = true;
  let pointerInside = false;
  let edgeSteer = 0; // -1..1 gentle hover-edge steering
  let hoveredPoster = false;
  let userInteractedAt = 0;

  function applyPose(p) {
    camera.position.set(p.r * Math.cos(p.th), p.y, p.r * Math.sin(p.th));
    const tx = Math.sin(p.th);
    const tz = -Math.cos(p.th);
    const nx = Math.cos(p.th);
    const nz = Math.sin(p.th);
    const dx = Math.cos(p.yaw) * tx + Math.sin(p.yaw) * nx;
    const dz = Math.cos(p.yaw) * tz + Math.sin(p.yaw) * nz;
    camera.lookAt(
      camera.position.x + dx,
      camera.position.y + p.pitch,
      camera.position.z + dz
    );
  }

  function shortestAngleDiff(from, to) {
    let diff = (to - from) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
  }

  function startGlide(toPose, durationMs = 850) {
    const endTh = pose.th + shortestAngleDiff(pose.th, toPose.th);
    if (prefersReducedMotion || durationMs === 0) {
      pose = { ...toPose, th: endTh };
      targetTh = endTh;
      glide = null;
      applyPose(pose);
      return;
    }
    glide = {
      from: { ...pose },
      to: { ...toPose, th: endTh },
      start: performance.now(),
      duration: durationMs
    };
    targetTh = endTh;
  }

  function focusItem(item) {
    focusedItem = item;
    startGlide(getFocusPose(item), 850);
    onFocusChange?.(item.work);
  }

  function stepBack() {
    if (!focusedItem) return;
    focusedItem = null;
    if (pillEl) pillEl.classList.remove("is-visible");
    onFocusChange?.(null);
    startGlide(getWalkPose(pose.th + 0.04), 750);
  }

  function stepSlot(dir) {
    userInteractedAt = performance.now();
    if (focusedItem) stepBack();
    const base = glide ? glide.to.th : targetTh;
    glide = null;
    targetTh = (Math.round((base - D) / STEP) - dir) * STEP + D;
  }

  function focusWorkById(id) {
    const candidates = hitMeshes.filter((m) => m.userData.work.id === id);
    if (!candidates.length) return;
    let best = candidates[0];
    let bestDist = Infinity;
    for (const m of candidates) {
      const d = Math.abs(shortestAngleDiff(pose.th, m.userData.angle));
      if (d < bestDist) {
        bestDist = d;
        best = m;
      }
    }
    focusItem(best.userData);
  }

  function getHit(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    return hits.length > 0 ? hits[0].object : null;
  }

  function onPointerDown(e) {
    userInteractedAt = performance.now();
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartTh = glide ? glide.to.th : targetTh;
    container.classList.add("is-dragging");
  }

  function onPointerMove(e) {
    if (dragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 6) {
        dragMoved = true;
        if (focusedItem) stepBack();
        glide = null;
        const factor = isNarrow() ? 0.004 : 0.0024;
        targetTh = dragStartTh + dx * factor;
      }
      return;
    }

    const rect = renderer.domElement.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    pointerInside = inside;
    if (!inside) {
      edgeSteer = 0;
      hoveredPoster = false;
      if (pillEl) pillEl.classList.remove("is-visible");
      return;
    }

    // Gentle organic edge-steering when hovering left/right 22% of the gallery (desktop mouse only)
    const nx = (e.clientX - rect.left) / rect.width;
    if (isTouch) {
      edgeSteer = 0;
    } else if (nx < 0.22) {
      edgeSteer = (0.22 - nx) / 0.22; // positive -> drift back/left
    } else if (nx > 0.78) {
      edgeSteer = -((nx - 0.78) / 0.22); // negative -> drift forward/right
    } else {
      edgeSteer = 0;
    }

    const hit = getHit(e.clientX, e.clientY);
    hoveredPoster = Boolean(hit);
    container.classList.toggle("is-pointer", hoveredPoster);
    if (pillEl) {
      if (
        hit &&
        focusedItem &&
        hit.userData.workIdx === focusedItem.workIdx &&
        hit.userData.wall === focusedItem.wall
      ) {
        pillEl.style.left = `${e.clientX - rect.left}px`;
        pillEl.style.top = `${e.clientY - rect.top - 14}px`;
        pillEl.classList.add("is-visible");
      } else {
        pillEl.classList.remove("is-visible");
      }
    }
  }

  function onWheel(e) {
    // Only capture horizontal wheel/trackpad gestures so vertical page scrolling stays 100% natural
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
      e.preventDefault();
      if (focusedItem) stepBack();
      glide = null;
      userInteractedAt = performance.now();
      targetTh -= e.deltaX * 0.0018;
    }
  }

  function onKeyDown(e) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      userInteractedAt = performance.now();
      stepSlot(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      userInteractedAt = performance.now();
      stepSlot(-1);
    } else if (e.key === "Escape" && focusedItem) {
      stepBack();
    }
  }

  function onPointerUp(e) {
    if (!dragging) return;
    dragging = false;
    container.classList.remove("is-dragging");
    if (dragMoved) return;

    const hit = getHit(e.clientX, e.clientY);
    if (hit) {
      const item = hit.userData;
      if (focusedItem && item.workIdx === focusedItem.workIdx && item.wall === focusedItem.wall) {
        onOpenWork?.(item.work);
      } else {
        focusItem(item);
      }
    } else if (focusedItem) {
      stepBack();
    }
  }

  function onResize() {
    const { w, h } = getSize();
    camera.fov = w >= h ? 54 : 76;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    if (!focusedItem && !glide) {
      const wp = getWalkPose(pose.th);
      pose.r = wp.r;
      pose.yaw = wp.yaw;
      pose.y = wp.y;
      pose.pitch = wp.pitch;
      applyPose(pose);
    }
  }

  const ro = new ResizeObserver(onResize);
  ro.observe(container);

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
  });
  io.observe(container);

  let contextLost = false;
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    contextLost = true;
  });
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    contextLost = false;
    scene.traverse((obj) => {
      if (obj.material && obj.material.map) {
        obj.material.map.needsUpdate = true;
      }
    });
  });

  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
  container.setAttribute("tabindex", "0");
  container.setAttribute("aria-label", "Galeria 3D de darrers projectes. Usa les fletxes esquerra i dreta per navegar.");
  container.addEventListener("keydown", onKeyDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);

  let lastTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    if (!visible || contextLost) return;

    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Gentle organic motion: slow ambient museum drift when idle (desktop only), or smooth edge-steering on hover
    if (!prefersReducedMotion && !dragging && !focusedItem && !glide) {
      if (pointerInside && Math.abs(edgeSteer) > 0.05 && !hoveredPoster) {
        targetTh += edgeSteer * 0.28 * dt;
      } else if (!pointerInside && !isTouch && !isNarrow() && now - userInteractedAt > 1800) {
        targetTh -= 0.032 * dt;
      }
    }

    if (glide) {
      const t = Math.min(1, (now - glide.start) / glide.duration);
      const easeTh = 1 - Math.pow(1 - t, 4);
      const easeYaw = 1 - Math.pow(1 - t, 2);
      const easeMid = 1 - Math.pow(1 - t, 3);
      pose.th = glide.from.th + (glide.to.th - glide.from.th) * easeTh;
      pose.yaw = glide.from.yaw + (glide.to.yaw - glide.from.yaw) * easeYaw;
      pose.r = glide.from.r + (glide.to.r - glide.from.r) * easeMid;
      pose.y = glide.from.y + (glide.to.y - glide.from.y) * easeMid;
      pose.pitch = glide.from.pitch + (glide.to.pitch - glide.from.pitch) * easeMid;
      if (t >= 1) glide = null;
    } else {
      const wp = getWalkPose(pose.th);
      if (prefersReducedMotion) {
        pose.th = targetTh;
      } else {
        pose.th += (targetTh - pose.th) * (1 - Math.exp(-dt / 0.36));
      }
      if (!focusedItem) {
        pose.r += (wp.r - pose.r) * (1 - Math.exp(-dt / 0.25));
        pose.yaw += (wp.yaw - pose.yaw) * (1 - Math.exp(-dt / 0.25));
        pose.y += (wp.y - pose.y) * (1 - Math.exp(-dt / 0.25));
        pose.pitch += (wp.pitch - pose.pitch) * (1 - Math.exp(-dt / 0.25));
      }
    }

    applyPose(pose);
    renderer.render(scene, camera);
  }

  async function start() {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 2000))
      ]);
    } catch {
      // Proceed with fallback fonts
    }
    await buildPosters();
    applyPose(pose);
    requestAnimationFrame(animate);
  }

  start();

  return {
    next: () => stepSlot(1),
    prev: () => stepSlot(-1),
    focusWorkById,
    stepBack,
    setWorks,
    setAriaLabel
  };
}
