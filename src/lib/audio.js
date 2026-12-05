/**
 * Low-Latency Web Audio API + HTMLAudioElement Fallback Engine
 */

let audioCtx = null;
let sfxAudioBuffer = null;
let closeMenuAudioBuffer = null;
let menuUtamaAudioBuffer = null;
let buffersLoadPromise = null;

const sfxAudioPool = [];
const closeMenuAudioPool = [];
const menuUtamaAudioPool = [];
let sfxPoolIndex = 0;
let closeMenuPoolIndex = 0;
let menuUtamaPoolIndex = 0;

let hasMenuUtamaSFXPlayed = false;
let experienceEntryTime = 0;
let isAudioInitialized = false;

function initPools() {
  if (isAudioInitialized || typeof Audio === "undefined") return;
  isAudioInitialized = true;

  for (let i = 0; i < 2; i++) {
    const a = new Audio("sfx/navigation.wav");
    a.preload = "auto";
    a.volume = 0.6;
    sfxAudioPool.push(a);

    const b = new Audio("sfx/close-menu.mp3");
    b.preload = "auto";
    b.volume = 0.75;
    closeMenuAudioPool.push(b);

    const c = new Audio("sfx/menu-utama.mp3");
    c.preload = "auto";
    c.volume = 0.8;
    menuUtamaAudioPool.push(c);
  }
}

export function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass({ latencyHint: "interactive" });
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function loadAudioBuffers() {
  initPools();
  if (buffersLoadPromise) return buffersLoadPromise;

  buffersLoadPromise = (async () => {
    try {
      const [navRes, closeRes, menuRes] = await Promise.all([
        fetch("sfx/navigation.wav"),
        fetch("sfx/close-menu.mp3"),
        fetch("sfx/menu-utama.mp3")
      ]);
      const ctx = getAudioContext();
      if (ctx) {
        if (navRes.ok && !sfxAudioBuffer) {
          sfxAudioBuffer = await ctx.decodeAudioData(await navRes.arrayBuffer());
        }
        if (closeRes.ok && !closeMenuAudioBuffer) {
          closeMenuAudioBuffer = await ctx.decodeAudioData(await closeRes.arrayBuffer());
        }
        if (menuRes.ok && !menuUtamaAudioBuffer) {
          menuUtamaAudioBuffer = await ctx.decodeAudioData(await menuRes.arrayBuffer());
        }
      }
    } catch (_) {}
  })();

  return buffersLoadPromise;
}

function playAudioChannel({
  buffer,
  staticElId,
  pool,
  getPoolIdx,
  setPoolIdx,
  volume = 0.6,
  onPlaySuccess
}) {
  initPools();
  const ctx = getAudioContext();
  if (ctx && ctx.state === "running" && buffer) {
    try {
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      gainNode.gain.value = volume;
      source.buffer = buffer;
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start(0);
      if (onPlaySuccess) onPlaySuccess();
      return true;
    } catch (_) {}
  }

  const staticEl = typeof document !== "undefined" ? document.getElementById(staticElId) : null;
  if (staticEl) {
    try {
      staticEl.currentTime = 0;
      staticEl.volume = volume;
      const p = staticEl.play();
      if (p !== undefined) {
        p.then(() => {
          if (onPlaySuccess) onPlaySuccess();
        }).catch(() => {});
      }
      return true;
    } catch (_) {}
  }

  if (pool && pool.length > 0) {
    try {
      const idx = getPoolIdx();
      const sound = pool[idx];
      sound.currentTime = 0;
      sound.volume = volume;
      const sp = sound.play();
      if (sp !== undefined) {
        sp.then(() => {
          if (onPlaySuccess) onPlaySuccess();
        }).catch(() => {});
      }
      setPoolIdx((idx + 1) % pool.length);
      return true;
    } catch (_) {}
  }
  return false;
}

export function playNavSFX(enabled = true) {
  if (!enabled) return;
  playAudioChannel({
    buffer: sfxAudioBuffer,
    staticElId: "sfx-navigation-el",
    pool: sfxAudioPool,
    getPoolIdx: () => sfxPoolIndex,
    setPoolIdx: (v) => {
      sfxPoolIndex = v;
    },
    volume: 0.6
  });
}

export function playCloseMenuSFX() {
  playAudioChannel({
    buffer: closeMenuAudioBuffer,
    staticElId: "sfx-close-menu-el",
    pool: closeMenuAudioPool,
    getPoolIdx: () => closeMenuPoolIndex,
    setPoolIdx: (v) => {
      closeMenuPoolIndex = v;
    },
    volume: 0.75
  });
}

export function markExperienceEntry() {
  experienceEntryTime = Date.now();
}

export async function playMenuUtamaSFX() {
  if (hasMenuUtamaSFXPlayed) return true;
  const ctx = getAudioContext();
  if (ctx && ctx.state !== "running") {
    try {
      await ctx.resume();
    } catch (_) {}
  }
  playAudioChannel({
    buffer: menuUtamaAudioBuffer,
    staticElId: "sfx-menu-utama-el",
    pool: menuUtamaAudioPool,
    getPoolIdx: () => menuUtamaPoolIndex,
    setPoolIdx: (v) => {
      menuUtamaPoolIndex = v;
    },
    volume: 0.95,
    onPlaySuccess: () => {
      hasMenuUtamaSFXPlayed = true;
    }
  });
  return true;
}

export function setupAudioUnlocker(onGesture) {
  const events = ["pointerdown", "mousedown", "touchstart", "touchend", "click", "keydown", "focus"];
  let unlocked = false;

  async function unlockHandler() {
    const ctx = getAudioContext();
    if (ctx) {
      if (ctx.state !== "running") {
        try {
          await ctx.resume();
        } catch (_) {}
      }
      if (!unlocked && ctx.state === "running") {
        try {
          const buffer = ctx.createBuffer(1, 1, 22050);
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(ctx.destination);
          source.start(0);
          unlocked = true;
        } catch (_) {}
      }
    }

    if (onGesture) {
      onGesture({
        shouldPlayMenuUtama: () => {
          if (hasMenuUtamaSFXPlayed) return false;
          if (Date.now() - experienceEntryTime < 2500) {
            return true;
          }
          hasMenuUtamaSFXPlayed = true;
          return false;
        }
      });
    }

    if (unlocked && hasMenuUtamaSFXPlayed) {
      cleanup();
    }
  }

  function cleanup() {
    events.forEach((evt) => {
      window.removeEventListener(evt, unlockHandler, { capture: true });
    });
  }

  events.forEach((evt) => {
    window.addEventListener(evt, unlockHandler, { capture: true, passive: true });
  });

  return cleanup;
}
