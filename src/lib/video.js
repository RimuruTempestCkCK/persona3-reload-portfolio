/**
 * Shared HTML5 Video Preload & First-Frame Readiness Helpers
 */

/**
 * Safely upgrades a <video>'s preload mode and triggers `.load()` ONLY when
 * `readyState === 0` (HAVE_NOTHING), ensuring <video><source> elements begin
 * buffering without resetting already-buffered playback.
 */
export function primeVideo(videoEl, mode = "auto") {
  if (!videoEl) return;
  const shouldUpgrade =
    videoEl.preload === "none" ||
    (mode === "auto" && videoEl.preload !== "auto");

  if (shouldUpgrade) {
    videoEl.preload = mode;
    if (videoEl.readyState === 0) {
      try {
        videoEl.load();
      } catch (_) {}
    }
  }
}

/**
 * Resolves as soon as the video has at least the first decoded frame
 * (`readyState >= 2` / `loadeddata` / `canplay`), or after `timeoutMs` so the
 * UI never blocks on slow networks.
 */
export function waitForFirstFrame(videoEl, timeoutMs = 380) {
  if (!videoEl || videoEl.readyState >= 2) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      videoEl.removeEventListener("loadeddata", done);
      videoEl.removeEventListener("canplay", done);
      videoEl.removeEventListener("error", done);
      resolve();
    };

    const timer = setTimeout(done, timeoutMs);
    videoEl.addEventListener("loadeddata", done, { once: true });
    videoEl.addEventListener("canplay", done, { once: true });
    videoEl.addEventListener("error", done, { once: true });
  });
}
