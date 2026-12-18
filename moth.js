/* Lightweight pure CSS/SVG origami paper crane, flowers & falling petals.
 * Zero <canvas>, zero requestAnimationFrame loop, zero GPU blur/drop-shadow filters.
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

    /* --- Yellow & white origami crane (pure transform keyframes for Safari compatibility) --- */
    .origami-crane {
      position: absolute;
      top: 0;
      left: 0;
      width: 60px;
      height: 50px;
      margin: -25px 0 0 -30px;
      animation: ${fullMode ? "crane-flight-full 38s" : "crane-flight-side 24s"} ease-in-out infinite;
    }

    @keyframes crane-flight-side {
      0%   { transform: translate3d(88px, 14vh, 0) scaleX(1) rotate(8deg); }
      20%  { transform: translate3d(146px, 28vh, 0) scaleX(1) rotate(12deg); }
      28%  { transform: translate3d(132px, 31vh, 0) scaleX(-1) rotate(-4deg); } /* pause near bloom */
      48%  { transform: translate3d(58px, 50vh, 0) scaleX(-1) rotate(-10deg); }
      62%  { transform: translate3d(142px, 68vh, 0) scaleX(1) rotate(6deg); }
      70%  { transform: translate3d(136px, 70vh, 0) scaleX(1) rotate(-3deg); } /* pause */
      86%  { transform: translate3d(68px, 42vh, 0) scaleX(-1) rotate(-12deg); }
      100% { transform: translate3d(88px, 14vh, 0) scaleX(1) rotate(8deg); }
    }

    @keyframes crane-flight-full {
      0%   { transform: translate3d(10vw, 26vh, 0) scaleX(1) rotate(6deg); }
      14%  { transform: translate3d(16vw, 48vh, 0) scaleX(1) rotate(12deg); }
      22%  { transform: translate3d(14vw, 66vh, 0) scaleX(-1) rotate(-4deg); } /* pause near left bloom */
      38%  { transform: translate3d(44vw, 80vh, 0) scaleX(1) rotate(4deg); }
      46%  { transform: translate3d(52vw, 76vh, 0) scaleX(1) rotate(-3deg); } /* pause below content */
      62%  { transform: translate3d(82vw, 64vh, 0) scaleX(1) rotate(-10deg); }
      74%  { transform: translate3d(88vw, 32vh, 0) scaleX(-1) rotate(-8deg); }
      82%  { transform: translate3d(85vw, 24vh, 0) scaleX(-1) rotate(2deg); } /* pause near right bloom */
      92%  { transform: translate3d(50vw, 84vh, 0) scaleX(-1) rotate(6deg); }
      100% { transform: translate3d(10vw, 26vh, 0) scaleX(1) rotate(6deg); }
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

    /* --- Static swaying origami flowers --- */
    .origami-flower {
      position: absolute;
      transform-origin: 50% 90%;
      animation: flower-sway 7s ease-in-out infinite alternate;
    }
    @keyframes flower-sway {
      from { transform: rotate(-3.5deg); }
      to   { transform: rotate(3.5deg); }
    }

    /* --- Falling two-tone folded paper petals --- */
    .origami-petal {
      position: absolute;
      top: -24px;
      width: 14px;
      height: 16px;
      opacity: 0;
      animation: petal-fall linear infinite;
    }
    @keyframes petal-fall {
      0%   { transform: translate3d(0, 0, 0) rotate(0deg) scaleX(1); opacity: 0; }
      10%  { opacity: 0.85; }
      50%  { transform: translate3d(24px, 50vh, 0) rotate(160deg) scaleX(0.3); opacity: 0.78; }
      90%  { opacity: 0.7; }
      100% { transform: translate3d(-12px, 108vh, 0) rotate(320deg) scaleX(1); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .origami-crane,
      .crane-wing-front,
      .crane-wing-ghost,
      .origami-flower,
      .origami-petal {
        animation: none !important;
      }
      .origami-petal { display: none; }
    }
  `;
  document.head.appendChild(style);

  const lane = document.createElement("div");
  lane.className = fullMode ? "origami-lane is-full" : "origami-lane";
  lane.setAttribute("aria-hidden", "true");

  function flowerSvg(size, lite, mid, shade) {
    const r = 24;
    let outer = "";
    let inner = "";
    let center = "";
    const count = 5;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * 360;
      const a2 = ((i + 0.5) / count) * 360;
      outer += `
        <g transform="rotate(${a})">
          <polygon points="0,0 -10,-15 0,-26" fill="${lite}"/>
          <polygon points="0,0 10,-15 0,-26" fill="${shade}"/>
          <polygon points="0,0 -10,-15 0,-26 10,-15" fill="none" stroke="#493a88" stroke-opacity="0.45" stroke-width="0.7" stroke-linejoin="round"/>
          <line x1="0" y1="-4" x2="0" y2="-26" stroke="#68203b" stroke-opacity="0.22" stroke-width="0.5"/>
        </g>`;
      inner += `
        <g transform="rotate(${a2})">
          <polygon points="0,0 -6.5,-9.5 0,-16.5" fill="#fffaf3"/>
          <polygon points="0,0 6.5,-9.5 0,-16.5" fill="${mid}"/>
          <polygon points="0,0 -6.5,-9.5 0,-16.5 6.5,-9.5" fill="none" stroke="#493a88" stroke-opacity="0.48" stroke-width="0.6" stroke-linejoin="round"/>
        </g>`;
      const c0 = (i / count) * Math.PI * 2;
      const c1 = ((i + 1) / count) * Math.PI * 2;
      const cr = 6;
      center += `<polygon points="0,0 ${(Math.cos(c0) * cr).toFixed(1)},${(Math.sin(c0) * cr).toFixed(1)} ${(Math.cos(c1) * cr).toFixed(1)},${(Math.sin(c1) * cr).toFixed(1)}" fill="${i % 2 === 0 ? "#faeac6" : "#e5c498"}" stroke="#60400f" stroke-opacity="0.35" stroke-width="0.45"/>`;
    }
    return `
      <svg width="${size}" height="${Math.round(size * 1.45)}" viewBox="-34 -34 68 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="fg-${lite.slice(1)}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${mid}" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="${mid}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="0" cy="0" r="${r * 1.35}" fill="url(#fg-${lite.slice(1)})"/>
        <polyline points="0,0 3,26 0,56" stroke="#4f6238" stroke-opacity="0.58" stroke-width="1.3" fill="none"/>
        <g transform="translate(2,28)">
          <polygon points="0,0 22,-8 10,-0.5" fill="#b6c694" fill-opacity="0.82"/>
          <polygon points="0,0 22,-8 11,5" fill="#8ea06c" fill-opacity="0.78"/>
          <polygon points="0,0 22,-8 11,5" fill="none" stroke="#2f4519" stroke-opacity="0.45" stroke-width="0.6"/>
        </g>
        ${outer}
        ${inner}
        ${center}
      </svg>
    `;
  }

  function petalSvg(lite, shade) {
    return `
      <svg width="14" height="16" viewBox="-7 -8 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="0,-7 -4.5,0 0,6" fill="${lite}"/>
        <polygon points="0,-7 4.5,0 0,6" fill="${shade}"/>
        <polygon points="0,-7 -4.5,0 0,6 4.5,0" fill="none" stroke="#493a88" stroke-opacity="0.38" stroke-width="0.5"/>
      </svg>
    `;
  }

  const flowers = fullMode
    ? [
        { left: "6%",  top: "24%", size: 58, lite: "#fae8d0", mid: "#f3d7aa", shade: "#d6b17f", delay: "0s" },
        { left: "86%", top: "20%", size: 54, lite: "#f4e1ec", mid: "#dfc1d2", shade: "#bf94ae", delay: "-2s" },
        { left: "12%", top: "68%", size: 50, lite: "#e2ddf5", mid: "#b0a5dc", shade: "#8c7fc0", delay: "-4s" },
        { left: "78%", top: "64%", size: 56, lite: "#daf0fa", mid: "#a7d7ee", shade: "#7ab5d4", delay: "-1.5s" },
        { left: "46%", top: "74%", size: 46, lite: "#f4e1ec", mid: "#dfc1d2", shade: "#bf94ae", delay: "-3s" },
      ]
    : [
        { left: "42px", top: "22%", size: 46, lite: "#fae8d0", mid: "#f3d7aa", shade: "#d6b17f", delay: "0s" },
        { left: "106px", top: "52%", size: 42, lite: "#f4e1ec", mid: "#dfc1d2", shade: "#bf94ae", delay: "-2.5s" },
        { left: "56px", top: "76%", size: 48, lite: "#e2ddf5", mid: "#b0a5dc", shade: "#8c7fc0", delay: "-4.5s" },
      ];

  flowers.forEach((f) => {
    const el = document.createElement("div");
    el.className = "origami-flower";
    el.style.left = f.left;
    el.style.top = f.top;
    el.style.animationDelay = f.delay;
    el.innerHTML = flowerSvg(f.size, f.lite, f.mid, f.shade);
    lane.appendChild(el);
  });

  const petals = fullMode
    ? [
        { left: "8%",  dur: "15s", delay: "-2s",  lite: "#fae8d0", shade: "#d6b17f" },
        { left: "18%", dur: "19s", delay: "-9s",  lite: "#f4e1ec", shade: "#bf94ae" },
        { left: "34%", dur: "22s", delay: "-14s", lite: "#e2ddf5", shade: "#8c7fc0" },
        { left: "66%", dur: "17s", delay: "-6s",  lite: "#daf0fa", shade: "#7ab5d4" },
        { left: "82%", dur: "21s", delay: "-11s", lite: "#f4e1ec", shade: "#bf94ae" },
        { left: "92%", dur: "16s", delay: "-3s",  lite: "#fae8d0", shade: "#d6b17f" },
      ]
    : [
        { left: "30px",  dur: "16s", delay: "-2s",  lite: "#fae8d0", shade: "#d6b17f" },
        { left: "95px",  dur: "20s", delay: "-9s",  lite: "#f4e1ec", shade: "#bf94ae" },
        { left: "148px", dur: "18s", delay: "-13s", lite: "#e2ddf5", shade: "#8c7fc0" },
      ];

  petals.forEach((p) => {
    const el = document.createElement("div");
    el.className = "origami-petal";
    el.style.left = p.left;
    el.style.animationDuration = p.dur;
    el.style.animationDelay = p.delay;
    el.innerHTML = petalSvg(p.lite, p.shade);
    lane.appendChild(el);
  });

  // Yellow & white origami paper crane
  const crane = document.createElement("div");
  crane.className = "origami-crane";
  crane.innerHTML = `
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
