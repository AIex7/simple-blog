/* Lightweight pure CSS/SVG yellow & white origami paper crane + origami bamboo branches.
 * Zero <canvas>, zero requestAnimationFrame loop, zero GPU blur/drop-shadow filters.
 * Branch dip animations are phase-synced to the crane's flight cycle so it visibly perches & bounces them.
 */
(function () {
  const fullMode = document.body && document.body.dataset.habitat === "full";

  const style = document.createElement("style");
  style.textContent = `
    .origami-lane {
      position: fixed;
      inset: 0;
      width: ${fullMode ? "100vw" : "220px"};
      height: 100vh;
      pointer-events: none;
      z-index: ${fullMode ? "0" : "2"};
      overflow: hidden;
    }

    @media (max-width: 1120px) {
      .origami-lane:not(.is-full) { display: none; }
    }

    /* --- Origami bamboo branches (phase-synced to crane landing) --- */
    .origami-branch {
      position: absolute;
      transform-origin: 0% 50%;
    }
    .origami-branch.from-right {
      transform-origin: 100% 50%;
    }

    ${
      fullMode
        ? `
    .branch-a {
      left: 0;
      top: 22vh;
      animation: branch-dip-full-a 36s ease-in-out infinite;
    }
    .branch-b {
      right: 0;
      top: 52vh;
      animation: branch-dip-full-b 36s ease-in-out infinite;
    }
    @keyframes branch-dip-full-a {
      0%, 16%   { transform: rotate(-1.2deg); }
      20%       { transform: rotate(5.2deg); }   /* crane lands */
      23%       { transform: rotate(2.8deg); }   /* spring settle */
      30%       { transform: rotate(3.6deg); }   /* resting */
      33%       { transform: rotate(-2.8deg); }  /* takeoff rebound */
      38%, 68%  { transform: rotate(1.1deg); }
      100%      { transform: rotate(-1.2deg); }
    }
    @keyframes branch-dip-full-b {
      0%, 56%   { transform: rotate(1.2deg); }
      60%       { transform: rotate(-5.2deg); }  /* crane lands (mirrored origin) */
      63%       { transform: rotate(-2.8deg); }
      70%       { transform: rotate(-3.5deg); }
      73%       { transform: rotate(2.6deg); }   /* takeoff rebound */
      78%, 100% { transform: rotate(1.2deg); }
    }
    `
        : `
    .branch-a {
      left: 0;
      top: 22vh;
      animation: branch-dip-side-a 24s ease-in-out infinite;
    }
    .branch-b {
      left: 0;
      top: 62vh;
      animation: branch-dip-side-b 24s ease-in-out infinite;
    }
    @keyframes branch-dip-side-a {
      0%, 16%   { transform: rotate(-1.2deg); }
      20%       { transform: rotate(5deg); }     /* crane lands */
      23%       { transform: rotate(2.6deg); }
      32%       { transform: rotate(3.4deg); }
      35%       { transform: rotate(-2.6deg); }  /* takeoff rebound */
      40%, 100% { transform: rotate(-1.2deg); }
    }
    @keyframes branch-dip-side-b {
      0%, 56%   { transform: rotate(-1deg); }
      60%       { transform: rotate(5deg); }     /* crane lands */
      63%       { transform: rotate(2.5deg); }
      72%       { transform: rotate(3.2deg); }
      75%       { transform: rotate(-2.5deg); }  /* takeoff rebound */
      80%, 100% { transform: rotate(-1deg); }
    }
    `
    }

    /* --- Yellow & white origami crane (pure transform keyframes) --- */
    .origami-crane {
      position: absolute;
      top: 0;
      left: 0;
      width: 62px;
      height: 52px;
      margin: -26px 0 0 -31px;
      animation: ${fullMode ? "crane-flight-full 36s" : "crane-flight-side 24s"} ease-in-out infinite;
    }

    @keyframes crane-flight-side {
      0%   { transform: translate3d(150px, 9vh, 0) scaleX(-1) rotate(8deg); }
      16%  { transform: translate3d(118px, 20vh, 0) scaleX(-1) rotate(4deg); }
      20%  { transform: translate3d(114px, calc(22vh + 16px), 0) scaleX(-1) rotate(0deg); }  /* lands on branch A */
      26%  { transform: translate3d(114px, calc(22vh + 12px), 0) scaleX(1) rotate(-3deg); }  /* turns to look around */
      32%  { transform: translate3d(114px, calc(22vh + 14px), 0) scaleX(1) rotate(0deg); }
      35%  { transform: translate3d(134px, calc(22vh - 4px), 0) scaleX(1) rotate(-14deg); }  /* takeoff */
      48%  { transform: translate3d(160px, 44vh, 0) scaleX(-1) rotate(10deg); }
      58%  { transform: translate3d(122px, calc(62vh + 6px), 0) scaleX(-1) rotate(4deg); }
      60%  { transform: translate3d(116px, calc(62vh + 16px), 0) scaleX(-1) rotate(0deg); }  /* lands on branch B */
      66%  { transform: translate3d(116px, calc(62vh + 12px), 0) scaleX(1) rotate(-4deg); }  /* looks around */
      72%  { transform: translate3d(116px, calc(62vh + 14px), 0) scaleX(1) rotate(0deg); }
      75%  { transform: translate3d(136px, calc(62vh - 6px), 0) scaleX(1) rotate(-12deg); }  /* takeoff */
      88%  { transform: translate3d(78px, 38vh, 0) scaleX(-1) rotate(-10deg); }
      100% { transform: translate3d(150px, 9vh, 0) scaleX(-1) rotate(8deg); }
    }

    @keyframes crane-flight-full {
      0%   { transform: translate3d(14vw, 10vh, 0) scaleX(-1) rotate(8deg); }
      16%  { transform: translate3d(132px, 20vh, 0) scaleX(-1) rotate(5deg); }
      20%  { transform: translate3d(126px, calc(22vh + 16px), 0) scaleX(-1) rotate(0deg); }      /* lands on left branch */
      25%  { transform: translate3d(126px, calc(22vh + 12px), 0) scaleX(1) rotate(-3deg); }       /* looks right */
      30%  { transform: translate3d(126px, calc(22vh + 14px), 0) scaleX(1) rotate(0deg); }
      33%  { transform: translate3d(154px, calc(22vh - 10px), 0) scaleX(1) rotate(-12deg); }      /* takeoff */
      45%  { transform: translate3d(16vw, 76vh, 0) scaleX(1) rotate(8deg); }
      52%  { transform: translate3d(56vw, 80vh, 0) scaleX(1) rotate(-4deg); }
      58%  { transform: translate3d(calc(100vw - 134px), calc(52vh + 4px), 0) scaleX(1) rotate(-6deg); }
      60%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 16px), 0) scaleX(1) rotate(0deg); }  /* lands on right branch */
      65%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 12px), 0) scaleX(-1) rotate(-3deg); }/* looks left */
      70%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 14px), 0) scaleX(-1) rotate(0deg); }
      73%  { transform: translate3d(calc(100vw - 156px), calc(52vh - 10px), 0) scaleX(-1) rotate(-12deg); }/* takeoff */
      86%  { transform: translate3d(52vw, 82vh, 0) scaleX(-1) rotate(4deg); }
      95%  { transform: translate3d(12vw, 48vh, 0) scaleX(-1) rotate(-10deg); }
      100% { transform: translate3d(14vw, 10vh, 0) scaleX(-1) rotate(8deg); }
    }

    .crane-wing-front {
      transform-origin: 29px 27px;
      animation: crane-flap 1.4s ease-in-out infinite alternate;
    }
    .crane-wing-ghost {
      transform-origin: 29px 27px;
      animation: crane-flap-ghost 1.4s ease-in-out infinite alternate-reverse;
    }
    @keyframes crane-flap {
      from { transform: rotate(-9deg) scaleY(1.05); }
      to   { transform: rotate(12deg) scaleY(0.55); }
    }
    @keyframes crane-flap-ghost {
      from { transform: rotate(9deg) scaleY(0.95); opacity: 0.30; }
      to   { transform: rotate(-11deg) scaleY(0.50); opacity: 0.14; }
    }

    /* --- Falling origami bamboo leaves --- */
    .origami-leaf {
      position: absolute;
      top: -24px;
      width: 24px;
      height: 12px;
      opacity: 0;
      animation: leaf-fall linear infinite;
    }
    @keyframes leaf-fall {
      0%   { transform: translate3d(0, 0, 0) rotate(0deg) scaleX(1); opacity: 0; }
      10%  { opacity: 0.85; }
      50%  { transform: translate3d(28px, 50vh, 0) rotate(140deg) scaleX(0.35); opacity: 0.78; }
      90%  { opacity: 0.68; }
      100% { transform: translate3d(-14px, 108vh, 0) rotate(280deg) scaleX(1); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .origami-crane,
      .crane-wing-front,
      .crane-wing-ghost,
      .origami-branch,
      .origami-leaf {
        animation: none !important;
      }
      .origami-leaf { display: none; }
    }
  `;
  document.head.appendChild(style);

  const lane = document.createElement("div");
  lane.className = fullMode ? "origami-lane is-full" : "origami-lane";
  lane.setAttribute("aria-hidden", "true");

  // Detailed two-tone origami bamboo leaf SVG helper
  function bambooLeaf(x, y, rot, len, flipY) {
    const sy = flipY ? -1 : 1;
    const mid = len * 0.48;
    const w = len * 0.19;
    return `
      <g transform="translate(${x},${y}) rotate(${rot}) scale(1,${sy})">
        <polygon points="0,0 ${mid},${-w} ${len},0" fill="#b9c998"/>
        <polygon points="0,0 ${mid},${w} ${len},0" fill="#829660"/>
        <polygon points="0,0 ${mid},${-w} ${len},0 ${mid},${w}" fill="none" stroke="#2f4519" stroke-opacity="0.48" stroke-width="0.6" stroke-linejoin="round"/>
        <line x1="2" y1="0" x2="${len}" y2="0" stroke="#2f4519" stroke-opacity="0.28" stroke-width="0.45"/>
      </g>
    `;
  }

  // Segmented origami bamboo branch SVG
  function branchSvg(mirror) {
    const inner = `
      <!-- soft sage/amber paper wash behind branch -->
      <ellipse cx="106" cy="40" rx="88" ry="26" fill="#a2b17f" fill-opacity="0.09"/>
      <!-- main segmented bamboo stalk extending from edge -->
      <polygon points="0,36 52,32 52,38 0,43" fill="#a2b17f"/>
      <polygon points="0,43 52,38 52,41 0,46" fill="#778c56"/>
      <polygon points="52,32 108,29 108,35 52,38" fill="#b2c290"/>
      <polygon points="52,38 108,35 108,38 52,41" fill="#7c915b"/>
      <polygon points="108,29 162,31 162,36 108,35" fill="#b9c998"/>
      <polygon points="108,35 162,36 162,38 108,38" fill="#829660"/>
      <!-- crisp node joints -->
      <line x1="52" y1="30.5" x2="52" y2="42" stroke="#2f4519" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.68"/>
      <line x1="108" y1="27.5" x2="108" y2="39" stroke="#2f4519" stroke-width="1.3" stroke-linecap="round" stroke-opacity="0.65"/>
      <line x1="162" y1="30" x2="162" y2="38.5" stroke="#2f4519" stroke-width="1.1" stroke-linecap="round" stroke-opacity="0.6"/>
      <!-- thin outer twig extending past node -->
      <polyline points="162,34 186,28 198,25" stroke="#4f6238" stroke-width="1.2" stroke-linecap="round" fill="none" stroke-opacity="0.72"/>
      <!-- secondary fine twig down-left -->
      <polyline points="52,36 74,50 86,58" stroke="#4f6238" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-opacity="0.68"/>
      <!-- clustered folded origami bamboo leaves -->
      ${bambooLeaf(48, 34, -46, 36, false)}
      ${bambooLeaf(53, 33, -18, 28, true)}
      ${bambooLeaf(74, 50, 26, 34, false)}
      ${bambooLeaf(86, 58, 48, 28, true)}
      ${bambooLeaf(106, 30, -54, 40, false)}
      ${bambooLeaf(110, 31, -24, 30, true)}
      ${bambooLeaf(158, 32, -40, 34, false)}
      ${bambooLeaf(162, 36, 32, 30, true)}
      ${bambooLeaf(186, 28, -22, 32, false)}
      ${bambooLeaf(192, 26, 14, 24, true)}
      <!-- tiny crisp edge stroke on stalk -->
      <polyline points="0,36 52,32 108,29 162,31" fill="none" stroke="#2f4519" stroke-opacity="0.48" stroke-width="0.65"/>
      <polyline points="0,46 52,41 108,38 162,38" fill="none" stroke="#2f4519" stroke-opacity="0.48" stroke-width="0.65"/>
    `;
    return `
      <svg width="212" height="86" viewBox="0 0 212 86" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${mirror ? `<g transform="translate(212,0) scale(-1,1)">${inner}</g>` : inner}
      </svg>
    `;
  }

  // Mount branches
  const branchA = document.createElement("div");
  branchA.className = "origami-branch branch-a";
  branchA.innerHTML = branchSvg(false);
  lane.appendChild(branchA);

  const branchB = document.createElement("div");
  branchB.className = fullMode ? "origami-branch branch-b from-right" : "origami-branch branch-b";
  branchB.innerHTML = branchSvg(fullMode);
  lane.appendChild(branchB);

  // Falling folded bamboo leaves
  const leaves = fullMode
    ? [
        { left: "7%",  dur: "17s", delay: "-3s" },
        { left: "16%", dur: "21s", delay: "-11s" },
        { left: "84%", dur: "19s", delay: "-6s" },
        { left: "92%", dur: "23s", delay: "-14s" },
      ]
    : [
        { left: "34px",  dur: "17s", delay: "-2s" },
        { left: "110px", dur: "21s", delay: "-10s" },
        { left: "156px", dur: "19s", delay: "-14s" },
      ];

  leaves.forEach((l) => {
    const el = document.createElement("div");
    el.className = "origami-leaf";
    el.style.left = l.left;
    el.style.animationDuration = l.dur;
    el.style.animationDelay = l.delay;
    el.innerHTML = `
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="0,6 11,1 23,6" fill="#c6d4a8"/>
        <polygon points="0,6 11,11 23,6" fill="#829660"/>
        <polygon points="0,6 11,1 23,6 11,11" fill="none" stroke="#2f4519" stroke-opacity="0.45" stroke-width="0.5"/>
      </svg>
    `;
    lane.appendChild(el);
  });

  // Yellow & white origami paper crane
  const crane = document.createElement("div");
  crane.className = "origami-crane";
  crane.innerHTML = `
    <svg width="62" height="52" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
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
      <circle cx="30" cy="26" r="19" fill="url(#craneHalo)"/>
      <polygon points="27,26 16,10 35,23" fill="url(#wingBack)" stroke="#8a6418" stroke-width="0.6" stroke-linejoin="round" stroke-opacity="0.48"/>
      <g class="crane-wing-ghost">
        <polygon points="24,28 33,4 42,24" fill="url(#wingFront)"/>
      </g>
      <polygon points="23,28 5,19 19,33" fill="#f5d36c" fill-opacity="0.9" stroke="#8a6418" stroke-width="0.6" stroke-linejoin="round" stroke-opacity="0.58"/>
      <polygon points="19,33 28,23 41,28 29,37" fill="url(#bodyShade)" stroke="#8a6418" stroke-width="0.65" stroke-linejoin="round" stroke-opacity="0.6"/>
      <polygon points="29,37 41,28 34,27" fill="#f5e39e" stroke="#8a6418" stroke-width="0.55" stroke-linejoin="round" stroke-opacity="0.48"/>
      <polygon points="35,27 42,28 49,13 44,14" fill="#fffef8" stroke="#8a6418" stroke-width="0.65" stroke-linejoin="round" stroke-opacity="0.6"/>
      <polygon points="44,14 49,13 56,16.5 47.5,17" fill="#f2c94c" stroke="#8a6418" stroke-width="0.6" stroke-linejoin="round" stroke-opacity="0.6"/>
      <g class="crane-wing-front">
        <polygon points="23,28 32,3 41,25" fill="url(#wingFront)" stroke="#8a6418" stroke-width="0.7" stroke-linejoin="round" stroke-opacity="0.65"/>
        <line x1="27" y1="26" x2="32" y2="3" stroke="#8a6418" stroke-width="0.45" stroke-opacity="0.32"/>
      </g>
    </svg>
  `;
  lane.appendChild(crane);

  document.body.appendChild(lane);
})();
