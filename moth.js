/* Lightweight pure CSS/SVG yellow & white origami paper crane + origami bamboo branches.
 * Zero <canvas>, zero requestAnimationFrame loop, zero GPU blur/drop-shadow filters.
 * Branch dip, resting wings, and floating "z" sleep notes are phase-synced to the crane cycle.
 */
(function () {
  const fullMode = document.body && document.body.dataset.habitat === "full";
  const dur = fullMode ? "54s" : "42s";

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

    /* --- Origami bamboo branches (phase-synced to crane landing & 10s sleep) --- */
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
      animation: branch-dip-full-a ${dur} ease-in-out infinite;
    }
    .branch-b {
      right: 0;
      top: 52vh;
      animation: branch-dip-full-b ${dur} ease-in-out infinite;
    }
    @keyframes branch-dip-full-a {
      0%, 10%   { transform: rotate(-1.2deg); }
      12%       { transform: rotate(5.2deg); }   /* crane lands */
      14%       { transform: rotate(2.8deg); }   /* spring settle */
      35%       { transform: rotate(3.6deg); }   /* resting & sleeping ~12s */
      38%       { transform: rotate(-2.8deg); }  /* takeoff rebound */
      42%, 100% { transform: rotate(-1.2deg); }
    }
    @keyframes branch-dip-full-b {
      0%, 54%   { transform: rotate(1.2deg); }
      56%       { transform: rotate(-5.2deg); }  /* crane lands (mirrored) */
      58%       { transform: rotate(-2.8deg); }
      75%       { transform: rotate(-3.5deg); }  /* resting & sleeping ~10s */
      78%       { transform: rotate(2.6deg); }   /* takeoff rebound */
      82%, 100% { transform: rotate(1.2deg); }
    }
    `
        : `
    .branch-a {
      left: 0;
      top: 22vh;
      animation: branch-dip-side-a ${dur} ease-in-out infinite;
    }
    .branch-b {
      left: 0;
      top: 62vh;
      animation: branch-dip-side-b ${dur} ease-in-out infinite;
    }
    @keyframes branch-dip-side-a {
      0%, 10%   { transform: rotate(-1.2deg); }
      12%       { transform: rotate(5deg); }     /* crane lands */
      14%       { transform: rotate(2.6deg); }
      41%       { transform: rotate(3.4deg); }   /* resting & sleeping ~12s */
      44%       { transform: rotate(-2.6deg); }  /* takeoff rebound */
      48%, 100% { transform: rotate(-1.2deg); }
    }
    @keyframes branch-dip-side-b {
      0%, 52%   { transform: rotate(-1deg); }
      54%       { transform: rotate(5deg); }     /* crane lands */
      56%       { transform: rotate(2.5deg); }
      74%       { transform: rotate(3.2deg); }   /* resting ~8s */
      77%       { transform: rotate(-2.5deg); }  /* takeoff rebound */
      81%, 100% { transform: rotate(-1deg); }
    }
    `
    }

    /* --- Floating sleep "z" notes near the branches during the 10s nap --- */
    .sleep-zs {
      position: absolute;
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-weight: 700;
      color: #8a6418;
      pointer-events: none;
      opacity: 0;
    }
    .sleep-zs span {
      position: absolute;
      opacity: 0;
    }
    .sleep-zs .z1 { font-size: 10px; left: 0; top: 0; }
    .sleep-zs .z2 { font-size: 13px; left: 8px; top: -11px; }
    .sleep-zs .z3 { font-size: 16px; left: 17px; top: -24px; }

    ${
      fullMode
        ? `
    .zs-a { left: 146px; top: calc(22vh - 10px); animation: sleep-group-a ${dur} ease-in-out infinite; }
    .zs-b { right: 158px; top: calc(52vh - 10px); animation: sleep-group-b ${dur} ease-in-out infinite; }
    @keyframes sleep-group-a {
      0%, 15%   { opacity: 0; }
      17%, 33%  { opacity: 1; }
      36%, 100% { opacity: 0; }
    }
    @keyframes sleep-group-b {
      0%, 58%   { opacity: 0; }
      60%, 73%  { opacity: 1; }
      76%, 100% { opacity: 0; }
    }
    `
        : `
    .zs-a { left: 136px; top: calc(22vh - 10px); animation: sleep-group-a ${dur} ease-in-out infinite; }
    .zs-b { left: 136px; top: calc(62vh - 10px); animation: sleep-group-b ${dur} ease-in-out infinite; }
    @keyframes sleep-group-a {
      0%, 15%   { opacity: 0; }
      17%, 39%  { opacity: 1; }
      42%, 100% { opacity: 0; }
    }
    @keyframes sleep-group-b {
      0%, 57%   { opacity: 0; }
      59%, 72%  { opacity: 1; }
      75%, 100% { opacity: 0; }
    }
    `
    }

    .sleep-zs .z1 { animation: z-float 2.6s ease-in-out infinite 0s; }
    .sleep-zs .z2 { animation: z-float 2.6s ease-in-out infinite 0.7s; }
    .sleep-zs .z3 { animation: z-float 2.6s ease-in-out infinite 1.4s; }

    @keyframes z-float {
      0%   { opacity: 0; transform: translate3d(0, 6px, 0) scale(0.8); }
      35%  { opacity: 0.78; }
      75%  { opacity: 0.52; }
      100% { opacity: 0; transform: translate3d(6px, -16px, 0) scale(1.1); }
    }

    /* --- Yellow & white origami crane (pure transform keyframes) --- */
    .origami-crane {
      position: absolute;
      top: 0;
      left: 0;
      width: 62px;
      height: 52px;
      margin: -26px 0 0 -31px;
      animation: ${fullMode ? `crane-flight-full ${dur}` : `crane-flight-side ${dur}`} ease-in-out infinite;
    }

    @keyframes crane-flight-side {
      0%   { transform: translate3d(150px, 9vh, 0) scaleX(-1) rotate(8deg); }
      10%  { transform: translate3d(120px, 20vh, 0) scaleX(-1) rotate(4deg); }
      12%  { transform: translate3d(114px, calc(22vh + 16px), 0) scaleX(-1) rotate(0deg); }  /* lands on branch A */
      15%  { transform: translate3d(114px, calc(22vh + 13px), 0) scaleX(1) rotate(-2deg); }  /* quick look around */
      17%  { transform: translate3d(114px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); }   /* tucks head to sleep */
      28%  { transform: translate3d(114px, calc(22vh + 17px), 0) scaleX(1) rotate(9deg); }   /* gentle breathing sleep */
      39%  { transform: translate3d(114px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); }   /* ~10s nap ends */
      41%  { transform: translate3d(114px, calc(22vh + 14px), 0) scaleX(1) rotate(0deg); }   /* wakes up */
      44%  { transform: translate3d(134px, calc(22vh - 6px), 0) scaleX(1) rotate(-14deg); }  /* takeoff */
      50%  { transform: translate3d(158px, 44vh, 0) scaleX(-1) rotate(10deg); }
      54%  { transform: translate3d(116px, calc(62vh + 16px), 0) scaleX(-1) rotate(0deg); }  /* lands on branch B */
      58%  { transform: translate3d(116px, calc(62vh + 16px), 0) scaleX(-1) rotate(7deg); }  /* short rest */
      66%  { transform: translate3d(116px, calc(62vh + 17px), 0) scaleX(-1) rotate(9deg); }
      72%  { transform: translate3d(116px, calc(62vh + 14px), 0) scaleX(1) rotate(0deg); }   /* looks right */
      74%  { transform: translate3d(116px, calc(62vh + 14px), 0) scaleX(1) rotate(-2deg); }
      77%  { transform: translate3d(136px, calc(62vh - 6px), 0) scaleX(1) rotate(-12deg); }  /* takeoff */
      89%  { transform: translate3d(78px, 38vh, 0) scaleX(-1) rotate(-10deg); }
      100% { transform: translate3d(150px, 9vh, 0) scaleX(-1) rotate(8deg); }
    }

    @keyframes crane-flight-full {
      0%   { transform: translate3d(14vw, 10vh, 0) scaleX(-1) rotate(8deg); }
      10%  { transform: translate3d(132px, 20vh, 0) scaleX(-1) rotate(5deg); }
      12%  { transform: translate3d(126px, calc(22vh + 16px), 0) scaleX(-1) rotate(0deg); }      /* lands on left branch */
      15%  { transform: translate3d(126px, calc(22vh + 13px), 0) scaleX(1) rotate(-2deg); }       /* looks right */
      17%  { transform: translate3d(126px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); }        /* sleeps ~10s */
      26%  { transform: translate3d(126px, calc(22vh + 17px), 0) scaleX(1) rotate(9deg); }
      33%  { transform: translate3d(126px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); }
      35%  { transform: translate3d(126px, calc(22vh + 14px), 0) scaleX(1) rotate(0deg); }        /* wakes up */
      38%  { transform: translate3d(154px, calc(22vh - 10px), 0) scaleX(1) rotate(-12deg); }      /* takeoff */
      46%  { transform: translate3d(18vw, 76vh, 0) scaleX(1) rotate(8deg); }
      51%  { transform: translate3d(56vw, 80vh, 0) scaleX(1) rotate(-4deg); }
      54%  { transform: translate3d(calc(100vw - 134px), calc(52vh + 4px), 0) scaleX(1) rotate(-6deg); }
      56%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 16px), 0) scaleX(1) rotate(0deg); }   /* lands on right branch */
      59%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 16px), 0) scaleX(-1) rotate(7deg); }  /* sleeps ~10s */
      66%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 17px), 0) scaleX(-1) rotate(9deg); }
      73%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 16px), 0) scaleX(-1) rotate(7deg); }
      75%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 14px), 0) scaleX(-1) rotate(0deg); }
      78%  { transform: translate3d(calc(100vw - 156px), calc(52vh - 10px), 0) scaleX(-1) rotate(-12deg); }/* takeoff */
      89%  { transform: translate3d(52vw, 82vh, 0) scaleX(-1) rotate(4deg); }
      95%  { transform: translate3d(12vw, 48vh, 0) scaleX(-1) rotate(-10deg); }
      100% { transform: translate3d(14vw, 10vh, 0) scaleX(-1) rotate(8deg); }
    }

    /* Wings flap gently in flight and rest folded while sleeping */
    .crane-wing-front {
      transform-origin: 29px 27px;
      animation: ${fullMode ? `wing-cycle-full ${dur}` : `wing-cycle-side ${dur}`} ease-in-out infinite;
    }
    .crane-wing-ghost {
      transform-origin: 29px 27px;
      animation: crane-flap-ghost 1.6s ease-in-out infinite alternate-reverse;
      opacity: 0.2;
    }
    @keyframes wing-cycle-side {
      0%   { transform: rotate(-9deg) scaleY(1.05); }
      3%   { transform: rotate(12deg) scaleY(0.55); }
      6%   { transform: rotate(-9deg) scaleY(1.05); }
      9%   { transform: rotate(11deg) scaleY(0.6); }
      12%, 41% { transform: rotate(10deg) scaleY(0.42); }  /* resting folded while sleeping */
      44%  { transform: rotate(-10deg) scaleY(1.06); }
      47%  { transform: rotate(12deg) scaleY(0.55); }
      50%  { transform: rotate(-9deg) scaleY(1.05); }
      54%, 74% { transform: rotate(10deg) scaleY(0.44); }  /* resting folded */
      77%  { transform: rotate(-10deg) scaleY(1.06); }
      81%  { transform: rotate(12deg) scaleY(0.55); }
      85%  { transform: rotate(-9deg) scaleY(1.05); }
      89%  { transform: rotate(12deg) scaleY(0.55); }
      93%  { transform: rotate(-9deg) scaleY(1.05); }
      97%  { transform: rotate(11deg) scaleY(0.6); }
      100% { transform: rotate(-9deg) scaleY(1.05); }
    }
    @keyframes wing-cycle-full {
      0%   { transform: rotate(-9deg) scaleY(1.05); }
      3%   { transform: rotate(12deg) scaleY(0.55); }
      6%   { transform: rotate(-9deg) scaleY(1.05); }
      9%   { transform: rotate(11deg) scaleY(0.6); }
      12%, 35% { transform: rotate(10deg) scaleY(0.42); }  /* sleeping on left branch */
      38%  { transform: rotate(-10deg) scaleY(1.06); }
      41%  { transform: rotate(12deg) scaleY(0.55); }
      44%  { transform: rotate(-9deg) scaleY(1.05); }
      47%  { transform: rotate(12deg) scaleY(0.55); }
      50%  { transform: rotate(-9deg) scaleY(1.05); }
      53%  { transform: rotate(11deg) scaleY(0.6); }
      56%, 75% { transform: rotate(10deg) scaleY(0.42); }  /* sleeping on right branch */
      78%  { transform: rotate(-10deg) scaleY(1.06); }
      81%  { transform: rotate(12deg) scaleY(0.55); }
      84%  { transform: rotate(-9deg) scaleY(1.05); }
      87%  { transform: rotate(12deg) scaleY(0.55); }
      90%  { transform: rotate(-9deg) scaleY(1.05); }
      93%  { transform: rotate(12deg) scaleY(0.55); }
      97%  { transform: rotate(-9deg) scaleY(1.05); }
      100% { transform: rotate(-9deg) scaleY(1.05); }
    }
    @keyframes crane-flap-ghost {
      from { transform: rotate(7deg) scaleY(0.9); opacity: 0.24; }
      to   { transform: rotate(-8deg) scaleY(0.5); opacity: 0.10; }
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
      .origami-leaf,
      .sleep-zs,
      .sleep-zs span {
        animation: none !important;
      }
      .origami-leaf,
      .sleep-zs { display: none; }
    }
  `;
  document.head.appendChild(style);

  const lane = document.createElement("div");
  lane.className = fullMode ? "origami-lane is-full" : "origami-lane";
  lane.setAttribute("aria-hidden", "true");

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

  function branchSvg(mirror) {
    const inner = `
      <ellipse cx="106" cy="40" rx="88" ry="26" fill="#a2b17f" fill-opacity="0.09"/>
      <polygon points="0,36 52,32 52,38 0,43" fill="#a2b17f"/>
      <polygon points="0,43 52,38 52,41 0,46" fill="#778c56"/>
      <polygon points="52,32 108,29 108,35 52,38" fill="#b2c290"/>
      <polygon points="52,38 108,35 108,38 52,41" fill="#7c915b"/>
      <polygon points="108,29 162,31 162,36 108,35" fill="#b9c998"/>
      <polygon points="108,35 162,36 162,38 108,38" fill="#829660"/>
      <line x1="52" y1="30.5" x2="52" y2="42" stroke="#2f4519" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.68"/>
      <line x1="108" y1="27.5" x2="108" y2="39" stroke="#2f4519" stroke-width="1.3" stroke-linecap="round" stroke-opacity="0.65"/>
      <line x1="162" y1="30" x2="162" y2="38.5" stroke="#2f4519" stroke-width="1.1" stroke-linecap="round" stroke-opacity="0.6"/>
      <polyline points="162,34 186,28 198,25" stroke="#4f6238" stroke-width="1.2" stroke-linecap="round" fill="none" stroke-opacity="0.72"/>
      <polyline points="52,36 74,50 86,58" stroke="#4f6238" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-opacity="0.68"/>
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
      <polyline points="0,36 52,32 108,29 162,31" fill="none" stroke="#2f4519" stroke-opacity="0.48" stroke-width="0.65"/>
      <polyline points="0,46 52,41 108,38 162,38" fill="none" stroke="#2f4519" stroke-opacity="0.48" stroke-width="0.65"/>
    `;
    return `
      <svg width="212" height="86" viewBox="0 0 212 86" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${mirror ? `<g transform="translate(212,0) scale(-1,1)">${inner}</g>` : inner}
      </svg>
    `;
  }

  const branchA = document.createElement("div");
  branchA.className = "origami-branch branch-a";
  branchA.innerHTML = branchSvg(false);
  lane.appendChild(branchA);

  const branchB = document.createElement("div");
  branchB.className = fullMode ? "origami-branch branch-b from-right" : "origami-branch branch-b";
  branchB.innerHTML = branchSvg(fullMode);
  lane.appendChild(branchB);

  // Floating "z" sleep notes above each branch
  ["zs-a", "zs-b"].forEach((cls) => {
    const zs = document.createElement("div");
    zs.className = `sleep-zs ${cls}`;
    zs.innerHTML = '<span class="z1">z</span><span class="z2">z</span><span class="z3">Z</span>';
    lane.appendChild(zs);
  });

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
