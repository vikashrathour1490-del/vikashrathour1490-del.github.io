/**
 * scene3d.js — Upgraded 3D Product Showcase + Custom .GLB Model Loader for byvikash.me
 * - Renders detailed multi-part 3D product sculptures with high-DPI CanvasTextures out of the box
 * - Automatically loads real custom 3D .glb models whenever configured in ./models/manifest.json
 * - Syncs with Day -> Golden Sunset -> Calm Night scroll atmosphere
 */

const canvas = document.getElementById("artifactCanvas");
const wrap = document.getElementById("artifactCanvasWrap");
const fallback = document.getElementById("canvasFallback");

function showFallback() {
  if (canvas) canvas.hidden = true;
  if (fallback) fallback.hidden = false;
}

// High-DPI CanvasTexture helpers for realistic device screens & engraved tiles
function makePhoneScreenTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext("2d");

  // Deep calm forest gradient screen
  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, "#0e221b");
  grad.addColorStop(0.55, "#16352a");
  grad.addColorStop(1, "#0b1713");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 1024);

  // Status pill: APP LOCK + OFFLINE
  ctx.fillStyle = "rgba(196, 154, 108, 0.22)";
  ctx.beginPath();
  ctx.roundRect(76, 76, 360, 54, 27);
  ctx.fill();

  ctx.fillStyle = "#ebd7be";
  ctx.font = "600 22px Inter, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("APP LOCK  \u2022  100% OFFLINE", 256, 111);

  // Title
  ctx.fillStyle = "#f4efe8";
  ctx.font = "700 54px Georgia, serif";
  ctx.fillText("MoodShift", 256, 220);

  ctx.fillStyle = "#9ec5b5";
  ctx.font = "500 24px Inter, Arial, sans-serif";
  ctx.fillText("Calm Your Mind in 2 Mins", 256, 266);

  // Glowing Breathing Sanctuary Ring
  ctx.strokeStyle = "#6bc4a6";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(256, 480, 132, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(107, 196, 166, 0.16)";
  ctx.beginPath();
  ctx.arc(256, 480, 112, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f4efe8";
  ctx.font = "600 34px Inter, Arial, sans-serif";
  ctx.fillText("Breathe", 256, 475);
  ctx.fillStyle = "#9ec5b5";
  ctx.font = "500 24px monospace";
  ctx.fillText("4s \u00B7 4s \u00B7 4s", 256, 518);

  // 4 Calm Tool Chips
  const tools = ["Mood Tracker", "Guided Breath", "Calm Music", "Mini Games"];
  tools.forEach((label, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 44 + col * 220;
    const y = 680 + row * 102;
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.roundRect(x, y, 204, 82, 18);
    ctx.fill();
    ctx.fillStyle = "#e8f2ed";
    ctx.font = "600 22px Inter, Arial, sans-serif";
    ctx.fillText(label, x + 102, y + 49);
  });

  // Live Play Store pill
  ctx.fillStyle = "#c49a6c";
  ctx.beginPath();
  ctx.roundRect(76, 912, 360, 64, 32);
  ctx.fill();
  ctx.fillStyle = "#161514";
  ctx.font = "700 24px Inter, Arial, sans-serif";
  ctx.fillText("LIVE ON GOOGLE PLAY", 256, 952);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMathTileTexture(THREE, symbol, isGold) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = isGold ? "#c49a6c" : "#252830";
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = isGold ? "#3b2c1a" : "#c49a6c";
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 228, 228);

  ctx.fillStyle = isGold ? "#181512" : "#f4ede4";
  ctx.font = "700 116px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(symbol, 128, 134);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBrowserScreenTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#1a1d24";
  ctx.fillRect(0, 0, 768, 512);

  // Top browser chrome bar
  ctx.fillStyle = "#282c36";
  ctx.fillRect(0, 0, 768, 68);

  ["#c76b58", "#d6a85a", "#65a37e"].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(38 + i * 28, 34, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#16181e";
  ctx.beginPath();
  ctx.roundRect(140, 16, 588, 36, 10);
  ctx.fill();

  ctx.fillStyle = "#c49a6c";
  ctx.font = "600 18px monospace";
  ctx.textAlign = "left";
  ctx.fillText("WORKSPACE SHIELD & AI  \u2022  CHROME EXTENSION", 162, 40);

  // Simulated sensitive rows being blurred
  for (let r = 0; r < 4; r++) {
    const y = 108 + r * 92;
    ctx.fillStyle = "#242934";
    ctx.beginPath();
    ctx.roundRect(38, y, 692, 70, 14);
    ctx.fill();

    ctx.fillStyle = "#9aa3b2";
    ctx.font = "600 22px monospace";
    const labels = ["OTP CODE:", "BALANCE:", "EMAIL:", "API KEY:"];
    ctx.fillText(labels[r], 64, y + 43);

    // Privacy blur bar
    ctx.fillStyle = "rgba(196, 154, 108, 0.32)";
    ctx.beginPath();
    ctx.roundRect(230, y + 16, 460, 38, 10);
    ctx.fill();

    ctx.fillStyle = "#f2ede7";
    ctx.font = "600 19px monospace";
    ctx.fillText("\u2588\u2588\u2588\u2588\u2588  BLURRED LOCALLY  \u2588\u2588\u2588\u2588\u2588", 258, y + 42);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStudentIdTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 480;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 768, 480);
  grad.addColorStop(0, "#f5efe6");
  grad.addColorStop(1, "#e2d4c0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 480);

  // Header band
  ctx.fillStyle = "#8c5245";
  ctx.fillRect(0, 0, 768, 96);

  ctx.fillStyle = "#f8f4ee";
  ctx.font = "700 32px Inter, Arial, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("UNIPERKS INDIA  \u2022  STUDENT ID PASS", 38, 60);

  // Photo box
  ctx.fillStyle = "#d5c4ae";
  ctx.beginPath();
  ctx.roundRect(42, 136, 176, 210, 18);
  ctx.fill();

  // Student silhouette
  ctx.fillStyle = "#6e5849";
  ctx.beginPath();
  ctx.arc(130, 206, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(74, 258, 112, 68, 30);
  ctx.fill();

  // Details & Gold Smart Chip
  ctx.fillStyle = "#c49a6c";
  ctx.beginPath();
  ctx.roundRect(618, 138, 102, 76, 12);
  ctx.fill();

  ctx.fillStyle = "#2d221e";
  ctx.font = "700 34px Georgia, serif";
  ctx.fillText("Unlock Global Perks", 252, 180);

  ctx.fillStyle = "#5c4a3e";
  ctx.font = "600 23px Inter, Arial, sans-serif";
  ctx.fillText("\u2713 Free Pro Dev & Design Tools", 252, 236);
  ctx.fillText("\u2713 Laptop, Cloud & OTT Discounts", 252, 280);
  ctx.fillText("\u2713 Verified via College ID Card", 252, 324);

  ctx.fillStyle = "#2d221e";
  ctx.beginPath();
  ctx.roundRect(42, 382, 684, 62, 14);
  ctx.fill();
  ctx.fillStyle = "#f5efe6";
  ctx.font = "700 22px monospace";
  ctx.textAlign = "center";
  ctx.fillText("UNIPERKS-INDIA  \u2022  UPCOMING STUDENT APP", 384, 421);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

async function initScene() {
  if (!canvas || !wrap) return;

  let THREE;
  let GLTFLoader;
  try {
    THREE = await import("three");
    const loaderMod = await import("three/addons/loaders/GLTFLoader.js");
    GLTFLoader = loaderMod.GLTFLoader;
  } catch (_err) {
    showFallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (_err) {
    showFallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(wrap.clientWidth, wrap.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
  camera.position.set(0, 1.45, 7.8);

  // Studio + Atmospheric Lighting
  const ambientLight = new THREE.AmbientLight(0xfff4e6, 0.95);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff2dc, 1.9);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd98a54, 0.95);
  rimLight.position.set(-6, 3, -4);
  scene.add(rimLight);

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  // Turntable Gallery Plinth Ring
  const plinth = new THREE.Mesh(
    new THREE.RingGeometry(2.55, 3.05, 72),
    new THREE.MeshStandardMaterial({
      color: 0xc8b9a6,
      roughness: 0.7,
      metalness: 0.2,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.36
    })
  );
  plinth.rotation.x = -Math.PI / 2;
  plinth.position.y = -1.32;
  stageGroup.add(plinth);

  // Night Stars
  const starCount = 130;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 18;
    starPositions[i * 3 + 1] = Math.random() * 7 - 0.5;
    starPositions[i * 3 + 2] = -3 - Math.random() * 8;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xf4ede2, size: 0.055, transparent: true, opacity: 0 });
  scene.add(new THREE.Points(starGeo, starMat));

  const clickableMeshes = [];
  function rebuildClickableList() {
    clickableMeshes.length = 0;
    Object.entries(artifacts).forEach(([id, entry]) => {
      entry.group.traverse((child) => {
        if (child.isMesh) {
          child.userData.artifactId = id;
          clickableMeshes.push(child);
        }
      });
    });
  }

  const artifacts = {};

  // =========================================================================
  // 01. MOODSHIFT (LIVE) — 3D Smartphone + Live MoodShift Screen + Halo Ring
  // =========================================================================
  const moodGroup = new THREE.Group();
  moodGroup.position.set(0, 0.08, 1.45);

  const phoneBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 2.08, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x222625, roughness: 0.28, metalness: 0.78 })
  );
  moodGroup.add(phoneBody);

  const phoneScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 1.94),
    new THREE.MeshStandardMaterial({ map: makePhoneScreenTexture(THREE), roughness: 0.18, metalness: 0.05 })
  );
  phoneScreen.position.z = 0.064;
  moodGroup.add(phoneScreen);

  // Back camera island detail so rotating 360 degrees looks real
  const camIsland = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.42, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x151817, roughness: 0.35, metalness: 0.6 })
  );
  camIsland.position.set(-0.22, 0.68, -0.07);
  moodGroup.add(camIsland);

  const moodHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.32, 0.026, 16, 64),
    new THREE.MeshStandardMaterial({ color: 0x56a88a, roughness: 0.3, metalness: 0.65 })
  );
  moodHalo.rotation.x = Math.PI * 0.42;
  moodGroup.add(moodHalo);

  stageGroup.add(moodGroup);
  artifacts.moodshift = { group: moodGroup, animPart: moodHalo, customLoaded: false };

  // =========================================================================
  // 02. RULESHIFT (UPCOMING) — 3D 3x3 Mechanical Math Puzzle Tile Matrix
  // =========================================================================
  const ruleGroup = new THREE.Group();
  ruleGroup.position.set(-2.4, 0.06, -0.35);

  const puzzleBacking = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 1.48, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x1c1e24, roughness: 0.4, metalness: 0.6 })
  );
  ruleGroup.add(puzzleBacking);

  const symbols = ["12", "+", "\u00F7", "\u2211", "?", "\u00D7", "\u03C0", "=", "\u0394"];
  const puzzleTiles = [];
  symbols.forEach((sym, idx) => {
    const row = Math.floor(idx / 3) - 1;
    const col = (idx % 3) - 1;
    const isGold = idx === 0 || idx === 4 || idx === 8;
    const tileMat = new THREE.MeshStandardMaterial({
      map: makeMathTileTexture(THREE, sym, isGold),
      roughness: 0.32,
      metalness: 0.35
    });
    const tile = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.14), tileMat);
    tile.position.set(col * 0.47, -row * 0.47, 0.12);
    ruleGroup.add(tile);
    puzzleTiles.push(tile);
  });

  stageGroup.add(ruleGroup);
  artifacts.ruleshift = { group: ruleGroup, tiles: puzzleTiles, customLoaded: false };

  // =========================================================================
  // 03. CHROME PRIVACY EXTENSION (UPCOMING) — 3D Browser Window + Brass Lock
  // =========================================================================
  const extGroup = new THREE.Group();
  extGroup.position.set(2.4, 0.08, -0.35);

  const browserChassis = new THREE.Mesh(
    new THREE.BoxGeometry(1.82, 1.24, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x232730, roughness: 0.32, metalness: 0.72 })
  );
  extGroup.add(browserChassis);

  const browserScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.72, 1.14),
    new THREE.MeshStandardMaterial({ map: makeBrowserScreenTexture(THREE), roughness: 0.22, metalness: 0.08 })
  );
  browserScreen.position.z = 0.054;
  extGroup.add(browserScreen);

  // Floating 3D Metallic Padlock in front-right corner
  const lockGroup = new THREE.Group();
  lockGroup.position.set(0.62, -0.34, 0.22);
  const lockBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.3, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xc49a6c, roughness: 0.28, metalness: 0.85 })
  );
  lockGroup.add(lockBody);
  const lockShackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.032, 12, 24, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xe5cca8, roughness: 0.25, metalness: 0.88 })
  );
  lockShackle.position.y = 0.15;
  lockGroup.add(lockShackle);
  extGroup.add(lockGroup);

  stageGroup.add(extGroup);
  artifacts.extension = { group: extGroup, animPart: lockGroup, customLoaded: false };

  // =========================================================================
  // 04. UNIPERKS INDIA (UPCOMING) — 3D Student ID Pass + Globe Orbit
  // =========================================================================
  const studentGroup = new THREE.Group();
  studentGroup.position.set(0, 0.32, -2.15);

  const idSlab = new THREE.Mesh(
    new THREE.BoxGeometry(1.76, 1.12, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x8c5245, roughness: 0.38, metalness: 0.3 })
  );
  studentGroup.add(idSlab);

  const idFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.68, 1.04),
    new THREE.MeshStandardMaterial({ map: makeStudentIdTexture(THREE), roughness: 0.25, metalness: 0.08 })
  );
  idFace.position.z = 0.044;
  studentGroup.add(idFace);

  const globeOrbitA = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.024, 14, 64),
    new THREE.MeshStandardMaterial({ color: 0xc49a6c, roughness: 0.3, metalness: 0.78 })
  );
  globeOrbitA.rotation.x = Math.PI * 0.32;
  globeOrbitA.rotation.y = Math.PI * 0.18;
  studentGroup.add(globeOrbitA);

  stageGroup.add(studentGroup);
  artifacts.student = { group: studentGroup, animPart: globeOrbitA, customLoaded: false };

  rebuildClickableList();

  // =========================================================================
  // OPTIONAL CUSTOM .GLB LOADER (Hot-swaps any model listed in models/manifest.json)
  // =========================================================================
  async function tryLoadCustomGlbs() {
    if (!GLTFLoader) return;
    try {
      const resp = await fetch("./models/manifest.json", { cache: "no-cache" });
      if (!resp.ok) return;
      const manifest = await resp.json();
      const loader = new GLTFLoader();

      Object.keys(artifacts).forEach((key) => {
        const glbPath = manifest && typeof manifest[key] === "string" ? manifest[key].trim() : "";
        if (!glbPath) return;

        loader.load(
          glbPath,
          (gltf) => {
            const model = gltf.scene;
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const targetScale = 1.95 / maxDim;
            model.scale.setScalar(targetScale);

            const centeredBox = new THREE.Box3().setFromObject(model);
            const center = centeredBox.getCenter(new THREE.Vector3());
            model.position.sub(center);

            const slot = artifacts[key].group;
            while (slot.children.length > 0) {
              slot.remove(slot.children[0]);
            }
            slot.add(model);
            artifacts[key].customLoaded = true;
            artifacts[key].customRoot = model;
            rebuildClickableList();
          },
          undefined,
          () => {
            // Keep clean procedural 3D model if .glb path fails
          }
        );
      });
    } catch (_e) {
      // Offline or no manifest; default 3D product sculptures remain active
    }
  }
  tryLoadCustomGlbs();

  // Active Plinth Highlight Ring
  const selectRing = new THREE.Mesh(
    new THREE.RingGeometry(0.96, 1.08, 56),
    new THREE.MeshBasicMaterial({ color: 0xc49a6c, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  selectRing.rotation.x = -Math.PI / 2;
  selectRing.position.set(0, -1.28, 1.45);
  stageGroup.add(selectRing);

  // Orbit & Click Raycasting
  let selectedId = "moodshift";
  let targetRotY = 0;
  let currentRotY = 0;
  let targetRotX = 0.06;
  let currentRotX = 0.06;
  let isDragging = false;
  let dragDistance = 0;
  let lastX = 0;
  let lastY = 0;
  let breathingTargetScale = 1;
  let breathingCurrentScale = 1;

  const focusAngles = {
    moodshift: 0,
    ruleshift: 0.74,
    extension: -0.74,
    student: Math.PI
  };

  function focusArtifact(id, notifyUI = false) {
    if (!artifacts[id]) return;
    selectedId = id;
    targetRotY = focusAngles[id] ?? 0;
    if (notifyUI && typeof window.onArtifactSelected === "function") {
      window.onArtifactSelected(id);
    }
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragDistance = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragDistance += Math.hypot(dx, dy);
      targetRotY += dx * 0.007;
      targetRotX = Math.max(-0.32, Math.min(0.42, targetRotX + dy * 0.004));
      lastX = e.clientX;
      lastY = e.clientY;
    } else {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      wrap.style.cursor = hits.length > 0 ? "pointer" : "grab";
    }
  });

  canvas.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch (_err) {
      // Ignore
    }

    if (dragDistance < 7) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.artifactId;
        if (hitId) focusArtifact(hitId, true);
      }
    }
  });

  // Scroll-Linked Day -> Sunset -> Night Lighting
  const dayColor = new THREE.Color(0xfff4e4);
  const sunsetColor = new THREE.Color(0xff9f5a);
  const nightColor = new THREE.Color(0x90a8c8);

  function setScrollProgress(t) {
    const clamped = Math.max(0, Math.min(1, t));
    if (clamped < 0.5) {
      const local = clamped * 2;
      keyLight.color.copy(dayColor).lerp(sunsetColor, local);
      keyLight.intensity = 1.9 - local * 0.25;
      keyLight.position.set(5 - local * 2, 7 - local * 4.5, 6);
      ambientLight.intensity = 0.95 - local * 0.25;
      starMat.opacity = 0;
    } else {
      const local = (clamped - 0.5) * 2;
      keyLight.color.copy(sunsetColor).lerp(nightColor, local);
      keyLight.intensity = 1.65 - local * 0.45;
      keyLight.position.set(3 - local * 4, 2.5 + local * 3.5, 6);
      ambientLight.intensity = 0.7 - local * 0.22;
      starMat.opacity = local * 0.85;
    }
  }

  window.byvikash3D = {
    focusArtifact: (id) => focusArtifact(id, false),
    resetCamera: () => {
      targetRotY = focusAngles[selectedId] ?? 0;
      targetRotX = 0.06;
    },
    setScrollProgress,
    setBreathingScale: (scale) => {
      breathingTargetScale = scale;
    }
  };

  function handleResize() {
    if (!wrap) return;
    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  window.addEventListener("resize", handleResize);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    currentRotY += (targetRotY - currentRotY) * 0.08;
    currentRotX += (targetRotX - currentRotX) * 0.08;
    stageGroup.rotation.y = currentRotY;
    stageGroup.rotation.x = currentRotX;

    // Counter-orient each artifact softly & animate details
    if (!reduceMotion) {
      moodGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.16;
      if (!artifacts.moodshift.customLoaded && artifacts.moodshift.animPart) {
        artifacts.moodshift.animPart.rotation.z = elapsed * 0.35;
      }

      ruleGroup.rotation.y = -0.6 + Math.sin(elapsed * 0.6) * 0.14;
      if (!artifacts.ruleshift.customLoaded && artifacts.ruleshift.tiles) {
        artifacts.ruleshift.tiles.forEach((tile, idx) => {
          tile.position.z = 0.12 + Math.sin(elapsed * 1.8 + idx * 0.7) * 0.035;
        });
      }

      extGroup.rotation.y = 0.6 + Math.cos(elapsed * 0.6) * 0.14;
      if (!artifacts.extension.customLoaded && artifacts.extension.animPart) {
        artifacts.extension.animPart.position.y = -0.34 + Math.sin(elapsed * 1.6) * 0.04;
      }

      studentGroup.rotation.y = Math.PI + Math.sin(elapsed * 0.55) * 0.18;
      if (!artifacts.student.customLoaded && artifacts.student.animPart) {
        artifacts.student.animPart.rotation.z = elapsed * 0.4;
      }
    }

    breathingCurrentScale += (breathingTargetScale - breathingCurrentScale) * 0.05;
    moodGroup.scale.setScalar(breathingCurrentScale);

    const activeObj = artifacts[selectedId];
    if (activeObj) {
      selectRing.position.x += (activeObj.group.position.x - selectRing.position.x) * 0.12;
      selectRing.position.z += (activeObj.group.position.z - selectRing.position.z) * 0.12;
    }

    renderer.render(scene, camera);
  }

  animate();
}

initScene();
