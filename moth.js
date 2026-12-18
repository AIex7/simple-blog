/* Living left-margin origami paper crane ecosystem:
 * - Single pastel origami paper crane with a calm state machine:
 *   glide, hover (looks around!), pause at blooms, investigate, and gentle dart.
 * - Tapering light-painting silk ribbon trails + drifting bokeh dust motes.
 * - Soft swaying blooms that moths can visit, nudge, and occasionally spawn.
 * - Click anywhere in the left margin to spawn a ripple & bloom the moths inspect.
 * - Subtle scroll wind gently carries petals, motes, and moths.
 */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const fullMode = document.body && document.body.dataset.habitat === "full";

  const style = document.createElement("style");
  style.textContent = `
    .moth-lane {
      position: fixed;
      top: 0;
      left: 0;
      width: ${fullMode ? "100vw" : "240px"};
      height: 100vh;
      pointer-events: none;
      z-index: ${fullMode ? "0" : "2"};
      overflow: hidden;
    }
    .moth-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .moth-sprite {
      position: absolute;
      top: 0;
      left: 0;
      width: 60px;
      height: 50px;
      margin: -25px 0 0 -30px;
      will-change: transform;
    }
    .moth-sprite.warm {
      filter: drop-shadow(0 0 8px rgba(248, 218, 120, 0.80))
              drop-shadow(0 0 18px rgba(255, 244, 200, 0.58));
    }
    .moth-wings {
      transform-origin: 29px 27px;
      animation: crane-flap-glide 1.35s ease-in-out infinite alternate;
    }
    .moth-wing-ghost {
      transform-origin: 29px 27px;
      animation: crane-flap-ghost 1.35s ease-in-out infinite alternate-reverse;
      filter: blur(1.6px);
    }
    .moth-sprite.is-hover .moth-wings {
      animation-duration: 0.95s;
    }
    .moth-sprite.is-perched .moth-wings {
      animation-duration: 2.2s;
    }
    .moth-sprite.is-darting .moth-wings {
      animation-duration: 0.42s;
    }
    @keyframes crane-flap-glide {
      from { transform: rotate(-10deg) scaleY(1.06); }
      to   { transform: rotate(12deg) scaleY(0.55); }
    }
    @keyframes crane-flap-ghost {
      from { transform: rotate(10deg) scaleY(0.95); opacity: 0.34; }
      to   { transform: rotate(-12deg) scaleY(0.5); opacity: 0.16; }
    }
    .moth-tail {
      animation: moth-pulse 2.4s ease-in-out infinite;
    }
    @keyframes moth-pulse {
      0%, 100% { opacity: 0.65; }
      50%      { opacity: 1; }
    }
    @media (max-width: 1120px) {
      .moth-lane:not(.is-full) { display: none; }
    }
  `;
  document.head.appendChild(style);

  const lane = document.createElement("div");
  lane.className = fullMode ? "moth-lane is-full" : "moth-lane";
  lane.setAttribute("aria-hidden", "true");

  const canvas = document.createElement("canvas");
  canvas.className = "moth-canvas";
  const ctx = canvas.getContext("2d");
  lane.appendChild(canvas);

  function createMothSvg() {
    return `
      <svg width="60" height="50" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="craneHalo" cx="50%" cy="52%" r="50%">
            <stop offset="0%" stop-color="#fff4c4" stop-opacity="0.72"/>
            <stop offset="50%" stop-color="#f7da78" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#f7da78" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="wingFront" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="55%" stop-color="#fff2bf"/>
            <stop offset="100%" stop-color="#f2c94c"/>
          </linearGradient>
          <linearGradient id="wingBack" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="#f5d36c" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#fffdf2" stop-opacity="0.95"/>
          </linearGradient>
          <linearGradient id="bodyShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#f7e7a8"/>
          </linearGradient>
        </defs>
        <circle class="moth-tail" cx="30" cy="26" r="19" fill="url(#craneHalo)"/>
        <!-- back wing -->
        <polygon points="27,26 16,10 35,23" fill="url(#wingBack)" stroke="#8a6418" stroke-width="0.6" stroke-linejoin="round" stroke-opacity="0.48"/>
        <!-- double-exposure ghost front wing -->
        <g class="moth-wing-ghost">
          <polygon points="24,28 33,4 42,24" fill="url(#wingFront)"/>
        </g>
        <!-- tail fold -->
        <polygon points="23,28 5,19 19,33" fill="#f5d36c" fill-opacity="0.9" stroke="#8a6418" stroke-width="0.6" stroke-linejoin="round" stroke-opacity="0.58"/>
        <!-- main body facets -->
        <polygon points="19,33 28,23 41,28 29,37" fill="url(#bodyShade)" stroke="#8a6418" stroke-width="0.65" stroke-linejoin="round" stroke-opacity="0.6"/>
        <polygon points="29,37 41,28 34,27" fill="#f5e39e" stroke="#8a6418" stroke-width="0.55" stroke-linejoin="round" stroke-opacity="0.48"/>
        <!-- neck -->
        <polygon points="35,27 42,28 49,13 44,14" fill="#fffef8" stroke="#8a6418" stroke-width="0.65" stroke-linejoin="round" stroke-opacity="0.6"/>
        <!-- head & beak -->
        <polygon points="44,14 49,13 56,16.5 47.5,17" fill="#f2c94c" stroke="#8a6418" stroke-width="0.6" stroke-linejoin="round" stroke-opacity="0.6"/>
        <!-- main front wing -->
        <g class="moth-wings">
          <polygon points="23,28 32,3 41,25" fill="url(#wingFront)" stroke="#8a6418" stroke-width="0.7" stroke-linejoin="round" stroke-opacity="0.65"/>
          <line x1="27" y1="26" x2="32" y2="3" stroke="#8a6418" stroke-width="0.45" stroke-opacity="0.32"/>
        </g>
      </svg>
    `;
  }

  let width = 240;
  let height = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = fullMode
      ? window.innerWidth
      : Math.min(260, Math.max(120, Math.floor((window.innerWidth - 780) / 2)));
    height = window.innerHeight;
    lane.style.width = `${width}px`;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  // Environment: soft blooms, petals, ripples, dust motes
  const PALETTE = [
    [243, 215, 170], // amber
    [223, 193, 210], // blush
    [176, 165, 220], // lavender
    [167, 215, 238], // cyan
    [162, 177, 127], // sage
  ];

  const blooms = [];
  const petals = [];
  const ripples = [];
  const motes = [];
  const sparkles = [];

  function spawnBloom(bx, by, bornByUser = false) {
    if (blooms.length >= 9) {
      // Gently retire oldest non-anchored bloom
      blooms.shift();
    }
    const rgb = PALETTE[Math.floor(Math.random() * 4)];
    blooms.push({
      x: Math.max(24, Math.min(width - 26, bx)),
      y: Math.max(80, Math.min(height - 50, by)),
      grow: 0,
      targetSize: bornByUser ? 14 + Math.random() * 5 : 10 + Math.random() * 6,
      rgb,
      sway: 0,
      swayVel: 0,
      glow: bornByUser ? 1 : 0.35,
      phase: Math.random() * Math.PI * 2,
      petalsCount: Math.random() > 0.45 ? 5 : 6,
      life: 1,
    });
  }

  function spawnPetal(px, py, rgb, boost = 0) {
    petals.push({
      x: px + (Math.random() - 0.5) * 8,
      y: py + (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 0.9 + boost * 0.3,
      vy: 0.25 + Math.random() * 0.45,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.04,
      flip: Math.random() * Math.PI * 2,
      vflip: 0.03 + Math.random() * 0.035,
      size: 3.5 + Math.random() * 3.5,
      rgb,
      life: 1,
      decay: 0.0022 + Math.random() * 0.0018,
    });
    if (petals.length > 48) petals.shift();
  }

  function spawnSparkle(sx, sy, rgb, burst = false) {
    sparkles.push({
      x: sx + (Math.random() - 0.5) * (burst ? 12 : 4),
      y: sy + (Math.random() - 0.5) * (burst ? 12 : 4),
      vx: (Math.random() - 0.5) * (burst ? 1.6 : 0.28),
      vy: (Math.random() - 0.5) * (burst ? 1.6 : 0.28) - 0.06,
      r: burst ? 2.2 + Math.random() * 2.8 : 1.4 + Math.random() * 2.0,
      rgb,
      life: 1,
      decay: burst ? 0.015 + Math.random() * 0.012 : 0.012 + Math.random() * 0.008,
    });
    if (sparkles.length > 100) sparkles.shift();
  }

  function spawnRipple(rx, ry, rgb) {
    ripples.push({ x: rx, y: ry, r: 4, maxR: 48, rgb, life: 1 });
    if (ripples.length > 8) ripples.shift();
  }

  function getAvoidRect() {
    if (!fullMode) return null;
    const pageEl = document.querySelector(".page");
    if (!pageEl) return null;
    const r = pageEl.getBoundingClientRect();
    const pad = 26;
    return {
      left: r.left - pad,
      right: r.right + pad,
      top: r.top - pad,
      bottom: r.bottom + pad,
    };
  }

  function isInsideAvoidRect(px, py) {
    const r = getAvoidRect();
    if (!r) return false;
    return px > r.left && px < r.right && py > r.top && py < r.bottom;
  }

  function pickSafePoint(padX = 28, padY = 56) {
    if (!fullMode) {
      return {
        x: padX + Math.random() * Math.max(40, width - padX * 2),
        y: padY + Math.random() * Math.max(120, height - padY * 2),
      };
    }
    const r = getAvoidRect();
    if (!r) {
      return {
        x: padX + Math.random() * Math.max(40, width - padX * 2),
        y: padY + Math.random() * Math.max(120, height - padY * 2),
      };
    }
    const zones = [];
    if (r.left - padX > 60) {
      zones.push({ x0: padX, x1: r.left - 18, y0: padY, y1: Math.max(padY + 40, height - padY) });
    }
    if (width - r.right - padX > 60) {
      zones.push({ x0: r.right + 18, x1: width - padX, y0: padY, y1: Math.max(padY + 40, height - padY) });
    }
    if (height - r.bottom - padY > 56) {
      zones.push({ x0: padX, x1: Math.max(padX + 40, width - padX), y0: r.bottom + 18, y1: height - padY });
    }
    if (zones.length === 0) {
      return {
        x: padX + Math.random() * Math.max(40, width - padX * 2),
        y: Math.max(padY, height * 0.75 + Math.random() * height * 0.2),
      };
    }
    const z = zones[Math.floor(Math.random() * zones.length)];
    return {
      x: z.x0 + Math.random() * Math.max(10, z.x1 - z.x0),
      y: z.y0 + Math.random() * Math.max(10, z.y1 - z.y0),
    };
  }

  function applyBoxRepulsion(m, dt) {
    const r = getAvoidRect();
    if (!r) return;
    // Soft margin where the hummingbird starts curving away
    const margin = 44;
    if (m.x < r.left - margin || m.x > r.right + margin || m.y < r.top - margin || m.y > r.bottom + margin) {
      return;
    }
    const dLeft = m.x - (r.left - margin);
    const dRight = (r.right + margin) - m.x;
    const dTop = m.y - (r.top - margin);
    const dBottom = (r.bottom + margin) - m.y;
    const minDist = Math.min(dLeft, dRight, dTop, dBottom);
    const push = 0.095 * dt;
    if (minDist === dLeft) {
      m.vx -= push;
    } else if (minDist === dRight) {
      m.vx += push;
    } else if (minDist === dBottom) {
      m.vy += push;
    } else {
      m.vy -= push;
    }
  }

  // Seed initial floating dust motes and a couple of quiet blooms
  const moteCount = fullMode ? 36 : 22;
  for (let i = 0; i < moteCount; i++) {
    motes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vy: -0.06 - Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2,
      rgb: PALETTE[i % 4],
    });
  }
  if (fullMode) {
    for (let i = 0; i < 5; i++) {
      const pt = pickSafePoint(36, 72);
      spawnBloom(pt.x, pt.y);
    }
  } else {
    spawnBloom(width * 0.36, height * 0.28);
    spawnBloom(width * 0.68, height * 0.56);
    spawnBloom(width * 0.42, height * 0.80);
  }

  // Two moths with independent calm state machines
  function createMoth(variant, startX, startY) {
    const el = document.createElement("div");
    el.className = `moth-sprite ${variant}`;
    el.innerHTML = createMothSvg(variant);
    lane.appendChild(el);
    return {
      variant,
      el,
      rgb: variant === "warm" ? [243, 215, 170] : [167, 215, 238],
      ribbonRgb: variant === "warm" ? [223, 193, 210] : [176, 165, 220],
      x: startX,
      y: startY,
      vx: 0,
      vy: 0,
      angle: 0,
      targetAngle: 0,
      facing: 1, // 1 = right, -1 = left
      state: "glide", // glide | hover | perch (feed) | investigate | dart
      stateEnd: 0,
      targetX: startX,
      targetY: startY,
      perchBloom: null,
      lookNext: 0,
      lookAngle: 0,
      ribbon: [],
      wobblePhase: Math.random() * Math.PI * 2,
      lastSpawn: 0,
    };
  }

  const startPt = pickSafePoint(36, 72);
  const moths = [
    createMoth("warm", startPt.x, startPt.y),
  ];

  document.body.appendChild(lane);

  // Interactions: mouse proximity & click-to-call
  let mouseX = -999;
  let mouseY = -999;
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  window.addEventListener("click", (e) => {
    if (fullMode) {
      // Ignore clicks on interactive controls/links or inside the text column
      const t = e.target;
      if (t instanceof Element && t.closest("a, button, input, textarea, select")) return;
      if (isInsideAvoidRect(e.clientX, e.clientY)) return;
    } else if (e.clientX > width) {
      // Sidebar mode: only react to clicks inside the open left margin
      return;
    }
    const rgb = PALETTE[Math.floor(Math.random() * 4)];
    spawnRipple(e.clientX, e.clientY, rgb);
    spawnBloom(e.clientX, e.clientY, true);
    for (let i = 0; i < 8; i++) spawnSparkle(e.clientX, e.clientY, rgb, true);

    const newest = blooms[blooms.length - 1];
    moths.forEach((m, idx) => {
      m.state = "investigate";
      m.perchBloom = newest;
      m.targetX = newest.x + (idx === 0 ? -12 : 14);
      m.targetY = newest.y - 6;
      m.stateEnd = performance.now() + 4500 + idx * 1400;
    });
  });

  // Gentle scroll wind
  let lastScrollY = window.scrollY;
  let windY = 0;
  window.addEventListener("scroll", () => {
    const delta = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    windY = Math.max(-2.6, Math.min(2.6, windY - delta * 0.018));
    // Strong scroll nudges perched moths awake gently
    if (Math.abs(delta) > 40) {
      moths.forEach((m) => {
        if (m.state === "perch") {
          m.state = "glide";
          m.stateEnd = performance.now() + 2600;
          m.vy -= Math.sign(delta) * 0.6;
        }
      });
    }
  }, { passive: true });

  function chooseNextBehavior(m, now, other) {
    const roll = Math.random();
    if (blooms.length > 0 && roll < 0.34) {
      // Go visit & perch on a bloom
      const b = blooms[Math.floor(Math.random() * blooms.length)];
      m.state = "investigate";
      m.perchBloom = b;
      m.targetX = b.x + (Math.random() - 0.5) * 8;
      m.targetY = b.y - 4;
      m.stateEnd = now + 4500;
    } else if (roll < 0.58) {
      // Pause mid-air to hover & look around
      m.state = "hover";
      m.perchBloom = null;
      m.stateEnd = now + 1800 + Math.random() * 2400;
      m.lookNext = now + 450;
    } else if (roll < 0.72) {
      // Hover slightly higher/lower with calm drift
      m.state = "hover";
      m.perchBloom = null;
      m.stateEnd = now + 2200 + Math.random() * 2400;
      m.lookNext = now + 500;
    } else {
      // Slow graceful wander to a new spot in open whitespace
      const pt = pickSafePoint(28, 64);
      m.state = "glide";
      m.perchBloom = null;
      m.targetX = pt.x;
      m.targetY = pt.y;
      m.stateEnd = now + 3200 + Math.random() * 3400;
    }
  }

  function drawBloom(b, now) {
    const scale = b.grow;
    if (scale <= 0.02) return;
    const s = b.targetSize * 1.15;
    const [r, g, bl] = b.rgb;

    // Helper for lighter/darker paper facet shades
    const lite = (a) => `rgba(${Math.min(255, r + 38)}, ${Math.min(255, g + 36)}, ${Math.min(255, bl + 32)}, ${a})`;
    const mid = (a) => `rgba(${r}, ${g}, ${bl}, ${a})`;
    const shade = (a) => `rgba(${Math.max(0, r - 42)}, ${Math.max(0, g - 42)}, ${Math.max(0, bl - 32)}, ${a})`;

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.sway + Math.sin(now * 0.0011 + b.phase) * 0.05);
    ctx.scale(scale, scale);

    // Folded paper stem (gentle angled crease)
    ctx.strokeStyle = "rgba(79, 98, 56, 0.58)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.sin(b.phase) * 3, s * 1.15);
    ctx.lineTo(0, s * 2.15);
    ctx.stroke();

    // Origami paper leaf (2-tone faceted triangle)
    const leafDir = Math.sin(b.phase) >= 0 ? 1 : -1;
    ctx.save();
    ctx.translate(Math.sin(b.phase) * 2.2, s * 1.1);
    ctx.scale(leafDir, 1);
    ctx.fillStyle = "rgba(182, 198, 148, 0.78)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 0.95, -s * 0.35);
    ctx.lineTo(s * 0.45, -s * 0.02);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(142, 160, 108, 0.76)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 0.95, -s * 0.35);
    ctx.lineTo(s * 0.5, s * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(47, 69, 25, 0.45)";
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 0.95, -s * 0.35);
    ctx.lineTo(s * 0.5, s * 0.2);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Soft ambient paper glow halo
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 2.0);
    halo.addColorStop(0, `rgba(${r}, ${g}, ${bl}, ${0.24 + b.glow * 0.26})`);
    halo.addColorStop(1, `rgba(${r}, ${g}, ${bl}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, s * 2.0, 0, Math.PI * 2);
    ctx.fill();

    // Outer layer: crisp folded pointed origami petals (2 facets each + fold crease)
    const count = b.petalsCount;
    const baseRot = b.phase * 0.25;
    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.rotate(baseRot + (i / count) * Math.PI * 2);
      const len = s * 1.12;
      const wid = s * 0.44;
      const shoulder = -len * 0.56;

      // Left sunlit paper facet
      ctx.fillStyle = lite(0.88);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-wid, shoulder);
      ctx.lineTo(0, -len);
      ctx.closePath();
      ctx.fill();

      // Right shaded paper facet
      ctx.fillStyle = shade(0.72);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(wid, shoulder);
      ctx.lineTo(0, -len);
      ctx.closePath();
      ctx.fill();

      // Crisp outer outline + center crease
      ctx.strokeStyle = "rgba(73, 58, 136, 0.48)";
      ctx.lineWidth = 0.65;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-wid, shoulder);
      ctx.lineTo(0, -len);
      ctx.lineTo(wid, shoulder);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = "rgba(104, 32, 59, 0.26)";
      ctx.lineWidth = 0.45;
      ctx.beginPath();
      ctx.moveTo(0, -len * 0.14);
      ctx.lineTo(0, -len);
      ctx.stroke();
      ctx.restore();
    }

    // Inner layer: smaller rotated folded petals for layered depth
    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.rotate(baseRot + ((i + 0.5) / count) * Math.PI * 2);
      const len = s * 0.72;
      const wid = s * 0.30;
      const shoulder = -len * 0.54;

      ctx.fillStyle = "rgba(255, 250, 243, 0.90)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-wid, shoulder);
      ctx.lineTo(0, -len);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = mid(0.84);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(wid, shoulder);
      ctx.lineTo(0, -len);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(73, 58, 136, 0.5)";
      ctx.lineWidth = 0.55;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-wid, shoulder);
      ctx.lineTo(0, -len);
      ctx.lineTo(wid, shoulder);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // Faceted origami star center bud
    const cr = s * 0.26;
    for (let i = 0; i < count; i++) {
      const a0 = baseRot + (i / count) * Math.PI * 2;
      const a1 = baseRot + ((i + 1) / count) * Math.PI * 2;
      ctx.fillStyle = i % 2 === 0 ? "rgba(250, 234, 198, 0.95)" : "rgba(229, 196, 152, 0.92)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a0) * cr, Math.sin(a0) * cr);
      ctx.lineTo(Math.cos(a1) * cr, Math.sin(a1) * cr);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(96, 64, 15, 0.35)";
      ctx.lineWidth = 0.4;
      ctx.stroke();
    }

    ctx.restore();
  }

  let last = performance.now();
  function tick(now) {
    const dt = Math.min(36, now - last) / 16.667;
    last = now;
    windY *= Math.pow(0.92, dt);

    ctx.clearRect(0, 0, width, height);

    // 1. Dust motes
    for (const m of motes) {
      m.phase += 0.015 * dt;
      m.y += (m.vy + windY * 0.35) * dt;
      m.x += Math.sin(m.phase) * 0.14 * dt;
      if (m.y < -6) m.y = height + 6;
      if (m.y > height + 6) m.y = -6;
      const alpha = 0.22 + 0.18 * Math.sin(m.phase * 1.7);
      ctx.fillStyle = `rgba(${m.rgb[0]}, ${m.rgb[1]}, ${m.rgb[2]}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 0.9 * dt;
      rp.life -= 0.018 * dt;
      if (rp.life <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(${rp.rgb[0]}, ${rp.rgb[1]}, ${rp.rgb[2]}, ${rp.life * 0.55})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3. Blooms
    for (const b of blooms) {
      b.grow += (1 - b.grow) * 0.04 * dt;
      b.glow = Math.max(0.25, b.glow - 0.008 * dt);
      // Spring sway physics
      const force = -b.sway * 0.06;
      b.swayVel = (b.swayVel + force) * Math.pow(0.88, dt);
      b.sway += b.swayVel * dt;
      drawBloom(b, now);
    }

    // 4. Falling tumbling origami paper petals
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.x += (p.vx + Math.sin(p.flip) * 0.22) * dt;
      p.y += (p.vy + windY * 0.6) * dt;
      p.rot += p.vrot * dt;
      p.flip += p.vflip * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0 || p.y > height + 20) {
        petals.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.max(0.18, Math.abs(Math.cos(p.flip))), 1);
      const s = p.size * 1.15;
      // Two-tone folded paper diamond petal
      ctx.fillStyle = `rgba(${Math.min(255, p.rgb[0] + 30)}, ${Math.min(255, p.rgb[1] + 28)}, ${Math.min(255, p.rgb[2] + 24)}, ${p.life * 0.88})`;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(-s * 0.58, 0);
      ctx.lineTo(0, s * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(${Math.max(0, p.rgb[0] - 28)}, ${Math.max(0, p.rgb[1] - 28)}, ${Math.max(0, p.rgb[2] - 20)}, ${p.life * 0.82})`;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.58, 0);
      ctx.lineTo(0, s * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = `rgba(73, 58, 136, ${p.life * 0.42})`;
      ctx.lineWidth = 0.45;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(-s * 0.58, 0);
      ctx.lineTo(0, s * 0.72);
      ctx.lineTo(s * 0.58, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // 5. Moths & light-painting silk ribbons
    moths.forEach((m, idx) => {
      const other = moths[(idx + 1) % moths.length];
      m.wobblePhase += 0.028 * dt;

      if (now > m.stateEnd) {
        chooseNextBehavior(m, now, other);
      }

      // Check close cursor -> gentle playful dart away
      const mx = m.x - mouseX;
      const my = m.y - mouseY;
      const md = Math.hypot(mx, my);
      if (md < 95 && md > 1) {
        const push = (1 - md / 95) * 0.42;
        m.vx += (mx / md) * push * dt;
        m.vy += (my / md) * push * dt;
        if (m.state !== "dart") {
          m.state = "dart";
          m.perchBloom = null;
          m.stateEnd = now + 750;
          for (let s = 0; s < 4; s++) spawnSparkle(m.x, m.y, m.rgb, true);
        }
      }

      // State behavior
      if (m.state === "perch" && m.perchBloom) {
        // Hover & sip nectar right beside the bloom!
        m.vx *= Math.pow(0.75, dt);
        m.vy *= Math.pow(0.75, dt);
        const side = m.x <= m.perchBloom.x ? -1 : 1;
        m.facing = -side; // beak points into bloom center
        const sipX = m.perchBloom.x + side * (m.perchBloom.targetSize + 18);
        const sipY = m.perchBloom.y - 2 + Math.sin(m.wobblePhase * 1.8) * 3;
        m.x += (sipX - m.x) * 0.08 * dt;
        m.y += (sipY - m.y) * 0.08 * dt;
        m.perchBloom.glow = Math.min(1, m.perchBloom.glow + 0.025 * dt);

        // Dip beak gently toward the flower & knock loose pollen/petals
        if (now > m.lookNext) {
          m.lookAngle = (Math.random() - 0.3) * 16;
          m.lookNext = now + 800 + Math.random() * 1200;
          if (Math.random() < 0.45) {
            spawnPetal(m.perchBloom.x, m.perchBloom.y, m.perchBloom.rgb, side * -0.4);
            m.perchBloom.swayVel += side * -0.04;
          }
          if (Math.random() < 0.5) {
            spawnSparkle(m.perchBloom.x, m.perchBloom.y, [243, 215, 170], false);
          }
        }
        m.targetAngle = m.lookAngle;
      } else if (m.state === "hover") {
        // Bob softly in place and look around (flipping left/right!)
        m.vx *= Math.pow(0.86, dt);
        m.vy *= Math.pow(0.86, dt);
        m.y += Math.sin(m.wobblePhase * 1.6) * 0.18 * dt;
        m.x += Math.cos(m.wobblePhase * 0.9) * 0.10 * dt;
        if (now > m.lookNext) {
          if (Math.random() < 0.45) m.facing *= -1;
          m.lookAngle = (Math.random() - 0.5) * 24;
          m.lookNext = now + 850 + Math.random() * 1200;
          // Occasionally spawn a tiny new bloom where it lingers (outside text!)
          const bx = m.x + m.facing * 26;
          const by = m.y + 8;
          if (Math.random() < 0.16 && now - m.lastSpawn > 9000 && !isInsideAvoidRect(bx, by)) {
            spawnBloom(bx, by, false);
            spawnRipple(bx, by, m.rgb);
            m.lastSpawn = now;
          }
        }
        m.targetAngle = m.lookAngle;
        if (Math.random() < 0.16) spawnSparkle(m.x, m.y, m.rgb, false);
      } else {
        // Glide / investigate / dart
        const accel = m.state === "investigate" ? 0.0018 : 0.0010;
        const wobX = m.state === "investigate" ? Math.sin(m.wobblePhase) * 8 : Math.sin(m.wobblePhase) * 20;
        const wobY = m.state === "investigate" ? Math.cos(m.wobblePhase * 0.8) * 6 : Math.cos(m.wobblePhase * 0.75) * 14;
        m.vx += (m.targetX + wobX - m.x) * accel * dt;
        m.vy += (m.targetY + wobY - m.y + windY * 0.12) * accel * dt;
        applyBoxRepulsion(m, dt);

        // Arrived at bloom -> perch and interact!
        if (m.state === "investigate" && m.perchBloom) {
          const bd = Math.hypot(m.perchBloom.x - m.x, m.perchBloom.y - 4 - m.y);
          if (bd < 16) {
            m.state = "perch";
            m.stateEnd = now + 2600 + Math.random() * 3400;
            m.lookNext = now + 500;
            m.perchBloom.swayVel += m.vx * 0.05;
            spawnPetal(m.perchBloom.x, m.perchBloom.y, m.perchBloom.rgb, m.vx);
            spawnPetal(m.perchBloom.x, m.perchBloom.y, m.perchBloom.rgb, -m.vx * 0.5);
          }
        }

        const damping = Math.pow(0.955, dt);
        m.vx *= damping;
        m.vy *= damping;

        const maxSpd = m.state === "dart" ? 3.2 : (m.state === "investigate" ? 1.55 : 1.15);
        const spd = Math.hypot(m.vx, m.vy);
        if (spd > maxSpd) {
          m.vx = (m.vx / spd) * maxSpd;
          m.vy = (m.vy / spd) * maxSpd;
        }
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        // Gently brush nearby blooms
        for (const b of blooms) {
          if (Math.hypot(b.x - m.x, b.y - m.y) < b.targetSize + 10) {
            b.glow = Math.min(1, b.glow + 0.03 * dt);
            if (Math.random() < 0.04) {
              b.swayVel += m.vx * 0.03;
              spawnPetal(b.x, b.y, b.rgb, m.vx);
            }
          }
        }

        if (Math.abs(m.vx) > 0.18) {
          m.facing = m.vx >= 0 ? 1 : -1;
        }
        if (spd > 0.15) {
          const pitch = Math.atan2(m.vy, Math.abs(m.vx) + 0.01) * (180 / Math.PI);
          m.targetAngle = Math.max(-28, Math.min(28, pitch * 0.55));
        }

        if (Math.random() < (m.state === "dart" ? 0.55 : 0.18)) {
          spawnSparkle(m.x, m.y, m.rgb, m.state === "dart");
        }
      }

      // Soft margin boundaries
      const pad = 26;
      if (m.x < pad) { m.x = pad; m.vx = Math.abs(m.vx) * 0.6 + 0.25; }
      if (m.x > width - pad) { m.x = width - pad; m.vx = -Math.abs(m.vx) * 0.6 - 0.25; }
      if (m.y < pad) { m.y = pad; m.vy = Math.abs(m.vy) * 0.6 + 0.25; }
      if (m.y > height - pad) { m.y = height - pad; m.vy = -Math.abs(m.vy) * 0.6 - 0.25; }

      // Smoothly ease orientation angle
      m.angle += (m.targetAngle - m.angle) * 0.08 * dt;

      // Update CSS wing state (flip horizontally based on facing direction)
      m.el.classList.toggle("is-hover", m.state === "hover");
      m.el.classList.toggle("is-perched", m.state === "perch");
      m.el.classList.toggle("is-darting", m.state === "dart");
      m.el.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0) scaleX(${m.facing}) rotate(${m.angle.toFixed(1)}deg)`;

      // Record & draw smooth tapering silk ribbon trail
      m.ribbon.push({ x: m.x, y: m.y, life: 1 });
      if (m.ribbon.length > 42) m.ribbon.shift();
      for (let r = m.ribbon.length - 1; r >= 0; r--) {
        m.ribbon[r].life -= 0.022 * dt;
        m.ribbon[r].y += windY * 0.18 * dt;
        if (m.ribbon[r].life <= 0) m.ribbon.splice(r, 1);
      }
      if (m.ribbon.length > 2) {
        ctx.lineCap = "round";
        for (let r = 1; r < m.ribbon.length; r++) {
          const prev = m.ribbon[r - 1];
          const curr = m.ribbon[r];
          const tFrac = r / m.ribbon.length;
          ctx.strokeStyle = `rgba(${m.ribbonRgb[0]}, ${m.ribbonRgb[1]}, ${m.ribbonRgb[2]}, ${curr.life * tFrac * 0.42})`;
          ctx.lineWidth = 0.6 + tFrac * 3.4;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }
    });

    // 6. Sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx * dt;
      s.y += (s.vy + windY * 0.25) * dt;
      s.life -= s.decay * dt;
      if (s.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      const rad = s.r * (0.4 + 0.6 * s.life);
      const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, rad * 2.5);
      grad.addColorStop(0, `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${s.life * 0.85})`);
      grad.addColorStop(1, `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, rad * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
