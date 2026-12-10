import { playCloseMenuSFX } from "./audio.js";
import { primeVideo } from "./video.js";

/**
 * Wavy Ripple Geometric Math & WAAPI Screen Transition Engine
 */
export function generateWavyPolygon(
  cx,
  cy,
  r,
  numPoints = 72,
  waves1 = 7,
  amp1 = 0.085,
  waves2 = 14,
  amp2 = 0.035,
  phase = 0.0,
  scaleX = 1.25,
  scaleY = 1.05
) {
  if (r <= 0.5) {
    const pt = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    return `polygon(${new Array(numPoints).fill(pt).join(", ")})`;
  }
  const points = [];
  const step = (2 * Math.PI) / numPoints;
  for (let i = 0; i < numPoints; i++) {
    const theta = i * step;
    const wave =
      1.0 +
      amp1 * Math.sin(waves1 * theta + phase) +
      amp2 * Math.cos(waves2 * theta + phase * 1.6);
    const px = cx + r * wave * Math.cos(theta) * scaleX;
    const py = cy + r * wave * Math.sin(theta) * scaleY;
    points.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
  }
  return `polygon(${points.join(", ")})`;
}

export function calculateTargetRadius(origin) {
  const maxDist = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );
  return Math.ceil(maxDist * 1.85);
}

const OPTION_FALLBACKS = [
  [0.62, 0.38],
  [0.6, 0.48],
  [0.58, 0.57],
  [0.57, 0.66]
];

export function getOptionCenter(optionIndex, clickEvent) {
  if (
    clickEvent &&
    typeof clickEvent.clientX === "number" &&
    (clickEvent.clientX > 0 || clickEvent.clientY > 0)
  ) {
    return { x: clickEvent.clientX, y: clickEvent.clientY };
  }

  const optionItem =
    document.getElementById(`option-item-${optionIndex}`) ||
    document.querySelectorAll(".option-item")[optionIndex];
  if (optionItem) {
    const textEls = optionItem.querySelectorAll(".option-text");
    for (let i = 0; i < textEls.length; i++) {
      const tr = textEls[i].getBoundingClientRect();
      if (tr.width > 0 && tr.height > 0) {
        return {
          x: tr.left + tr.width * 0.5,
          y: tr.top + tr.height * 0.5
        };
      }
    }
    const ir = optionItem.getBoundingClientRect();
    if (ir.width > 0 && ir.height > 0) {
      return {
        x: ir.left + ir.width * 0.45,
        y: ir.top + ir.height * 0.5
      };
    }
  }

  const [fallbackXRatio, fallbackYRatio] = OPTION_FALLBACKS[optionIndex] || [0.56, 0.48];
  return {
    x: window.innerWidth * fallbackXRatio,
    y: window.innerHeight * fallbackYRatio
  };
}

export function getElementOrigin(elOrId, fallbackX, fallbackY) {
  const el = typeof elOrId === "string" ? document.getElementById(elOrId) : elOrId;
  if (el) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return {
        x: r.left + r.width * 0.5,
        y: r.top + r.height * 0.5
      };
    }
  }
  return {
    x: fallbackX !== undefined ? fallbackX : window.innerWidth - 120,
    y: fallbackY !== undefined ? fallbackY : window.innerHeight - 55
  };
}

export function executeWavyReveal({
  pageEl,
  origin,
  bodyClass,
  videoEl,
  onStart,
  onComplete,
  duration = 520,
  easing = "cubic-bezier(0.2, 1, 0.35, 1)"
}) {
  if (!pageEl) {
    if (bodyClass) document.body.classList.add(bodyClass);
    if (onComplete) onComplete();
    return;
  }

  if (onStart) onStart();

  const targetRadius = calculateTargetRadius(origin);

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");
  pageEl.setAttribute("aria-hidden", "false");

  if (videoEl) {
    primeVideo(videoEl, "auto");
    if (videoEl.readyState >= 1) {
      try {
        videoEl.currentTime = 0;
      } catch (_) {}
    }
    videoEl.muted = true;
    videoEl.play().catch(() => {});
  }

  const wavePoints = window.innerWidth < 768 ? 40 : 72;

  const anim = pageEl.animate(
    [
      {
        clipPath: generateWavyPolygon(
          origin.x,
          origin.y,
          0,
          wavePoints,
          7,
          0.085,
          14,
          0.035,
          0.0,
          1.25,
          1.05
        )
      },
      {
        clipPath: generateWavyPolygon(
          origin.x + 22,
          origin.y - 12,
          targetRadius * 0.45,
          wavePoints,
          7,
          0.09,
          14,
          0.035,
          1.2,
          1.25,
          1.05
        ),
        offset: 0.38
      },
      {
        clipPath: generateWavyPolygon(
          origin.x + 10,
          origin.y - 5,
          targetRadius * 0.85,
          wavePoints,
          7,
          0.075,
          14,
          0.025,
          2.2,
          1.2,
          1.05
        ),
        offset: 0.7
      },
      {
        clipPath: generateWavyPolygon(
          origin.x,
          origin.y,
          targetRadius,
          wavePoints,
          7,
          0.05,
          14,
          0.015,
          3.4,
          1.15,
          1.02
        )
      }
    ],
    {
      duration,
      easing,
      fill: "forwards"
    }
  );

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning");
    pageEl.classList.add("active");
    pageEl.style.clipPath = "";
    if (bodyClass) document.body.classList.add(bodyClass);
    try {
      anim.cancel();
    } catch (_) {}
    if (onComplete) onComplete();
  };
}

export function executeWavyClose({
  pageEl,
  exitOrigin,
  bodyClass,
  videoEl,
  onComplete,
  duration = 480,
  easing = "cubic-bezier(0.16, 1, 0.3, 1)"
}) {
  playCloseMenuSFX();

  if (!pageEl) {
    if (bodyClass) document.body.classList.remove(bodyClass);
    if (onComplete) onComplete();
    return;
  }

  const targetRadius = calculateTargetRadius(exitOrigin);

  if (bodyClass) document.body.classList.remove(bodyClass);

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");

  const wavePoints = window.innerWidth < 768 ? 40 : 72;

  const anim = pageEl.animate(
    [
      {
        clipPath: generateWavyPolygon(
          exitOrigin.x,
          exitOrigin.y,
          targetRadius,
          wavePoints,
          9,
          0.07,
          18,
          0.025,
          0.0,
          1.15,
          1.25
        )
      },
      {
        clipPath: generateWavyPolygon(
          exitOrigin.x - 20,
          exitOrigin.y - 12,
          targetRadius * 0.8,
          wavePoints,
          9,
          0.08,
          18,
          0.03,
          1.0,
          1.15,
          1.25
        ),
        offset: 0.32
      },
      {
        clipPath: generateWavyPolygon(
          exitOrigin.x - 28,
          exitOrigin.y - 18,
          targetRadius * 0.42,
          wavePoints,
          9,
          0.085,
          18,
          0.03,
          2.0,
          1.15,
          1.25
        ),
        offset: 0.65
      },
      {
        clipPath: generateWavyPolygon(
          exitOrigin.x,
          exitOrigin.y,
          0,
          wavePoints,
          9,
          0.08,
          18,
          0.025,
          3.0,
          1.15,
          1.25
        )
      }
    ],
    {
      duration,
      easing,
      fill: "forwards"
    }
  );

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning", "active");
    pageEl.style.clipPath = "";
    pageEl.setAttribute("aria-hidden", "true");
    if (videoEl) videoEl.pause();
    try {
      anim.cancel();
    } catch (_) {}
    if (onComplete) onComplete();
  };
}
