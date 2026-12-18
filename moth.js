/* Lightweight pure CSS/SVG yellow & white origami paper crane + origami bamboo branches.
 * Zero <canvas>, zero requestAnimationFrame loop, zero GPU blur/drop-shadow filters.
 * Home page: calm looping flight between left & right branches.
 * Article pages: one-shot story — naps on top branch, flies to bottom branch,
 * both branches crack and fall off-screen, crane wakes up & flies away, and it ends.
 */
(function () {
  const fullMode = document.body && document.body.dataset.habitat === "full";
  const dur = fullMode ? "54s" : "34s";
  const mode = fullMode ? "infinite" : "1 forwards";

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

    /* --- Origami bamboo branches --- */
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
      animation: branch-dip-full-a ${dur} ease-in-out ${mode};
    }
    .branch-b {
      right: 0;
      top: 52vh;
      animation: branch-dip-full-b ${dur} ease-in-out ${mode};
    }
    @keyframes branch-dip-full-a {
      0%, 10%   { transform: rotate(-1.2deg); }
      12%       { transform: rotate(5.2deg); }
      14%       { transform: rotate(2.8deg); }
      35%       { transform: rotate(3.6deg); }
      38%       { transform: rotate(-2.8deg); }
      42%, 100% { transform: rotate(-1.2deg); }
    }
    @keyframes branch-dip-full-b {
      0%, 54%   { transform: rotate(1.2deg); }
      56%       { transform: rotate(-5.2deg); }
      58%       { transform: rotate(-2.8deg); }
      75%       { transform: rotate(-3.5deg); }
      78%       { transform: rotate(2.6deg); }
      82%, 100% { transform: rotate(1.2deg); }
    }
    `
        : `
    .branch-a {
      left: 0;
      top: 22vh;
      animation: branch-dip-side-a ${dur} ease-in-out ${mode};
    }
    .branch-b {
      left: 0;
      top: 62vh;
      animation: branch-dip-side-b ${dur} ease-in-out ${mode};
    }
    @keyframes branch-dip-side-a {
      0%, 10%   { transform: translate3d(0, 0, 0) rotate(-1.2deg); opacity: 1; }
      12%       { transform: translate3d(0, 0, 0) rotate(5deg); opacity: 1; }     /* crane lands */
      14%       { transform: translate3d(0, 0, 0) rotate(2.6deg); opacity: 1; }
      44%       { transform: translate3d(0, 0, 0) rotate(3.4deg); opacity: 1; }   /* naps ~10s */
      47%       { transform: translate3d(0, 0, 0) rotate(-2.6deg); opacity: 1; }  /* takeoff rebound */
      52%, 71%  { transform: translate3d(0, 0, 0) rotate(-1.2deg); opacity: 1; }
      73%       { transform: translate3d(0, 0, 0) rotate(6deg); opacity: 1; }     /* crack shudder! */
      75%       { transform: translate3d(0, 0, 0) rotate(12deg); opacity: 1; }    /* SNAP! */
      86%       { transform: translate3d(18px, 68vh, 0) rotate(84deg); opacity: 1; }
      94%, 100% { transform: translate3d(32px, 115vh, 0) rotate(128deg); opacity: 0; }
    }
    @keyframes branch-dip-side-b {
      0%, 54%   { transform: translate3d(0, 0, 0) rotate(-1deg); opacity: 1; }
      56%       { transform: translate3d(0, 0, 0) rotate(5deg); opacity: 1; }     /* crane lands */
      58%       { transform: translate3d(0, 0, 0) rotate(2.8deg); opacity: 1; }
      68%       { transform: translate3d(0, 0, 0) rotate(3.8deg); opacity: 1; }   /* sleeping */
      69.5%     { transform: translate3d(0, 0, 0) rotate(8deg); opacity: 1; }     /* crack shudder! */
      70.5%     { transform: translate3d(0, 0, 0) rotate(5.5deg); opacity: 1; }
      71.5%     { transform: translate3d(0, 0, 0) rotate(12deg); opacity: 1; }    /* SNAP! */
      80%       { transform: translate3d(18px, 46vh, 0) rotate(88deg); opacity: 1; }
      88%, 100% { transform: translate3d(34px, 78vh, 0) rotate(134deg); opacity: 0; }
    }

    /* Crack flash marks for both branches */
    .branch-crack {
      position: absolute;
      left: 44px;
      width: 28px;
      height: 36px;
      opacity: 0;
      pointer-events: none;
    }
    .crack-a {
      top: calc(22vh + 22px);
      animation: crack-flash-a ${dur} linear ${mode};
    }
    .crack-b {
      top: calc(62vh + 24px);
      animation: crack-flash-b ${dur} linear ${mode};
    }
    @keyframes crack-flash-a {
      0%, 72%   { opacity: 0; transform: scale(0.7); }
      73.5%     { opacity: 1; transform: scale(1.1); }
      76%       { opacity: 1; transform: scale(1.25); }
      80%, 100% { opacity: 0; transform: scale(0.9); }
    }
    @keyframes crack-flash-b {
      0%, 68.5% { opacity: 0; transform: scale(0.7); }
      69.8%     { opacity: 1; transform: scale(1.1); }
      72.5%     { opacity: 1; transform: scale(1.25); }
      76%, 100% { opacity: 0; transform: scale(0.9); }
    }
    `
    }

    /* --- Floating sleep "z" notes --- */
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
    .zs-a { left: 146px; top: calc(22vh - 10px); animation: sleep-group-a ${dur} ease-in-out ${mode}; }
    .zs-b { right: 158px; top: calc(52vh - 10px); animation: sleep-group-b ${dur} ease-in-out ${mode}; }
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
    .zs-a { left: 136px; top: calc(22vh - 10px); animation: sleep-group-a ${dur} ease-in-out ${mode}; }
    .zs-b { left: 136px; top: calc(62vh - 10px); animation: sleep-group-b ${dur} ease-in-out ${mode}; }
    @keyframes sleep-group-a {
      0%, 15%   { opacity: 0; }
      17%, 42%  { opacity: 1; }
      45%, 100% { opacity: 0; }
    }
    @keyframes sleep-group-b {
      0%, 59%   { opacity: 0; }
      61%, 70.5%{ opacity: 1; }
      71.5%, 100%{ opacity: 0; }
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

    /* --- Yellow & white origami crane --- */
    .origami-crane {
      position: absolute;
      top: 0;
      left: 0;
      width: 62px;
      height: 52px;
      margin: -26px 0 0 -31px;
      animation: ${fullMode ? `crane-flight-full ${dur}` : `crane-flight-side ${dur}`} ease-in-out ${mode};
    }

    @keyframes crane-flight-side {
      0%   { transform: translate3d(150px, 9vh, 0) scaleX(-1) rotate(8deg); opacity: 1; }
      10%  { transform: translate3d(120px, 20vh, 0) scaleX(-1) rotate(4deg); opacity: 1; }
      12%  { transform: translate3d(114px, calc(22vh + 16px), 0) scaleX(-1) rotate(0deg); opacity: 1; }  /* lands on branch A */
      15%  { transform: translate3d(114px, calc(22vh + 13px), 0) scaleX(1) rotate(-2deg); opacity: 1; }  /* looks around */
      17%  { transform: translate3d(114px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); opacity: 1; }   /* naps ~10s */
      30%  { transform: translate3d(114px, calc(22vh + 17px), 0) scaleX(1) rotate(9deg); opacity: 1; }
      42%  { transform: translate3d(114px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); opacity: 1; }
      44%  { transform: translate3d(114px, calc(22vh + 14px), 0) scaleX(1) rotate(0deg); opacity: 1; }   /* wakes up */
      47%  { transform: translate3d(134px, calc(22vh - 6px), 0) scaleX(1) rotate(-14deg); opacity: 1; }  /* takeoff */
      51%  { transform: translate3d(158px, 44vh, 0) scaleX(-1) rotate(10deg); opacity: 1; }
      56%  { transform: translate3d(116px, calc(62vh + 16px), 0) scaleX(-1) rotate(0deg); opacity: 1; }  /* lands on branch B */
      59%  { transform: translate3d(116px, calc(62vh + 16px), 0) scaleX(-1) rotate(7deg); opacity: 1; }  /* starts sleeping */
      68%  { transform: translate3d(116px, calc(62vh + 17px), 0) scaleX(-1) rotate(9deg); opacity: 1; }
      69.5%{ transform: translate3d(118px, calc(62vh + 22px), 0) scaleX(-1) rotate(14deg); opacity: 1; } /* shudders with branch! */
      71.5%{ transform: translate3d(120px, calc(62vh + 28px), 0) scaleX(-1) rotate(24deg); opacity: 1; } /* SNAP! */
      79%  { transform: translate3d(130px, calc(62vh + 42vh), 0) scaleX(-1) rotate(62deg); opacity: 1; } /* drops still asleep */
      84%, 100% { transform: translate3d(142px, 118vh, 0) scaleX(-1) rotate(88deg); opacity: 0; }        /* off-screen & ends */
    }

    @keyframes crane-flight-full {
      0%   { transform: translate3d(14vw, 10vh, 0) scaleX(-1) rotate(8deg); }
      10%  { transform: translate3d(132px, 20vh, 0) scaleX(-1) rotate(5deg); }
      12%  { transform: translate3d(126px, calc(22vh + 16px), 0) scaleX(-1) rotate(0deg); }
      15%  { transform: translate3d(126px, calc(22vh + 13px), 0) scaleX(1) rotate(-2deg); }
      17%  { transform: translate3d(126px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); }
      26%  { transform: translate3d(126px, calc(22vh + 17px), 0) scaleX(1) rotate(9deg); }
      33%  { transform: translate3d(126px, calc(22vh + 16px), 0) scaleX(1) rotate(7deg); }
      35%  { transform: translate3d(126px, calc(22vh + 14px), 0) scaleX(1) rotate(0deg); }
      38%  { transform: translate3d(154px, calc(22vh - 10px), 0) scaleX(1) rotate(-12deg); }
      46%  { transform: translate3d(18vw, 76vh, 0) scaleX(1) rotate(8deg); }
      51%  { transform: translate3d(56vw, 80vh, 0) scaleX(1) rotate(-4deg); }
      54%  { transform: translate3d(calc(100vw - 134px), calc(52vh + 4px), 0) scaleX(1) rotate(-6deg); }
      56%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 16px), 0) scaleX(1) rotate(0deg); }
      59%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 16px), 0) scaleX(-1) rotate(7deg); }
      66%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 17px), 0) scaleX(-1) rotate(9deg); }
      73%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 16px), 0) scaleX(-1) rotate(7deg); }
      75%  { transform: translate3d(calc(100vw - 126px), calc(52vh + 14px), 0) scaleX(-1) rotate(0deg); }
      78%  { transform: translate3d(calc(100vw - 156px), calc(52vh - 10px), 0) scaleX(-1) rotate(-12deg); }
      89%  { transform: translate3d(52vw, 82vh, 0) scaleX(-1) rotate(4deg); }
      95%  { transform: translate3d(12vw, 48vh, 0) scaleX(-1) rotate(-10deg); }
      100% { transform: translate3d(14vw, 10vh, 0) scaleX(-1) rotate(8deg); }
    }

    .crane-wing-front {
      transform-origin: 29px 27px;
      animation: ${fullMode ? `wing-cycle-full ${dur}` : `wing-cycle-side ${dur}`} ease-in-out ${mode};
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
      12%, 44% { transform: rotate(10deg) scaleY(0.42); }  /* sleeping on branch A */
      47%  { transform: rotate(-10deg) scaleY(1.06); }
      50%  { transform: rotate(12deg) scaleY(0.55); }
      53%  { transform: rotate(-9deg) scaleY(1.05); }
      56%, 100%{ transform: rotate(10deg) scaleY(0.42); }  /* sleeps right off the bottom edge! */
    }
    @keyframes wing-cycle-full {
      0%   { transform: rotate(-9deg) scaleY(1.05); }
      3%   { transform: rotate(12deg) scaleY(0.55); }
      6%   { transform: rotate(-9deg) scaleY(1.05); }
      9%   { transform: rotate(11deg) scaleY(0.6); }
      12%, 35% { transform: rotate(10deg) scaleY(0.42); }
      38%  { transform: rotate(-10deg) scaleY(1.06); }
      41%  { transform: rotate(12deg) scaleY(0.55); }
      44%  { transform: rotate(-9deg) scaleY(1.05); }
      47%  { transform: rotate(12deg) scaleY(0.55); }
      50%  { transform: rotate(-9deg) scaleY(1.05); }
      53%  { transform: rotate(11deg) scaleY(0.6); }
      56%, 75% { transform: rotate(10deg) scaleY(0.42); }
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

    @media (prefers-reduced-motion: reduce) {
      .origami-crane,
      .crane-wing-front,
      .crane-wing-ghost,
      .origami-branch,
      .sleep-zs,
      .sleep-zs span,
      .branch-crack {
        animation: none !important;
      }
      .sleep-zs,
      .branch-crack { display: none; }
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

  ["zs-a", "zs-b"].forEach((cls) => {
    const zs = document.createElement("div");
    zs.className = `sleep-zs ${cls}`;
    zs.innerHTML = '<span class="z1">z</span><span class="z2">z</span><span class="z3">Z</span>';
    lane.appendChild(zs);
  });

  if (!fullMode) {
    ["crack-a", "crack-b"].forEach((cls) => {
      const crack = document.createElement("div");
      crack.className = `branch-crack ${cls}`;
      crack.innerHTML = `
        <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polyline points="14,2 9,14 17,18 11,32" stroke="#2f4519" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="6" y1="8" x2="2" y2="3" stroke="#60400f" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="21" y1="10" x2="26" y2="6" stroke="#60400f" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="20" y1="24" x2="26" y2="27" stroke="#60400f" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
      `;
      lane.appendChild(crack);
    });
  }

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
