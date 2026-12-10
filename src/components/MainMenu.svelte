<script>
  import { siteConfig, hudText } from "../data/site.js";
  import { mainMenuData } from "../data/menu.js";
  import { primeVideo } from "../lib/video.js";

  const SELECTOR_PATH =
    "M 24.853754, 93.31573 135.14625, 49.684266 114.14751, 97.331142 Z";
  const SELECTOR_BG_PATH =
    "M 12.7428765,95.50088 144.25712,47.499123 116.75625,95.465764 Z";

  let {
    selectedIndex = 0,
    menuEntered = false,
    supportsFineHover = false,
    introVideoEl = $bindable(null),
    loopVideoEl = $bindable(null),
    hasSwitchedToLoop = $bindable(false),
    onselect = () => {},
    onconfirm = () => {}
  } = $props();

  let introFading = $state(false);
  let introHidden = $state(false);

  export function switchToLoopVideo() {
    if (hasSwitchedToLoop) return;
    hasSwitchedToLoop = true;

    if (loopVideoEl) {
      primeVideo(loopVideoEl, "auto");
      if (loopVideoEl.readyState >= 1) {
        try {
          loopVideoEl.currentTime = 0;
        } catch (_) {}
      }
      const playPromise = loopVideoEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            introFading = true;
            setTimeout(() => {
              if (introVideoEl) introVideoEl.pause();
              introHidden = true;
            }, 300);
          })
          .catch(() => {
            introFading = true;
          });
      } else {
        introFading = true;
      }
    }
  }

  function handleIntroTimeUpdate() {
    if (!introVideoEl || hasSwitchedToLoop || !(introVideoEl.duration > 0)) return;
    if (introVideoEl.currentTime >= introVideoEl.duration * 0.4) {
      primeVideo(loopVideoEl, "auto");
    }
    if (introVideoEl.currentTime >= introVideoEl.duration - 0.08) {
      switchToLoopVideo();
    }
  }

  function getSelectorTransform(opt) {
    const cleanName = opt.name.replace(/ /g, "");
    const bannerScaleFactorX = opt.bannerScaleX || 1.0;
    const bannerScaleY = opt.bannerScaleY || 3.2;
    const scaleX = (cleanName.length * 0.52 + 1.6) * bannerScaleFactorX;
    return `translate(-60, -9) rotate(8, 0, 100) scale(${scaleX}, ${bannerScaleY})`;
  }
</script>

<main class="p3r-main">
  <div class="p3r-global-vignette" aria-hidden="true"></div>

  <video
    bind:this={introVideoEl}
    id="background-video-intro"
    class="background-video bg-video-intro"
    class:fade-out={introFading}
    style:display={introHidden ? "none" : undefined}
    poster={mainMenuData.introPoster}
    muted
    playsinline
    preload="auto"
    oncanplay={() => primeVideo(loopVideoEl, "auto")}
    onended={switchToLoopVideo}
    onerror={switchToLoopVideo}
    ontimeupdate={handleIntroTimeUpdate}
  >
    <source src={mainMenuData.introVideo} type="video/mp4" />
    {#if mainMenuData.introVideoWebm}
      <source src={mainMenuData.introVideoWebm} type="video/webm" />
    {/if}
  </video>

  <video
    bind:this={loopVideoEl}
    id="background-video-loop"
    class="background-video bg-video-loop"
    poster={mainMenuData.loopPoster}
    loop
    muted
    playsinline
    preload="none"
  >
    <source src={mainMenuData.loopVideo} type="video/mp4" />
    {#if mainMenuData.loopVideoWebm}
      <source src={mainMenuData.loopVideoWebm} type="video/webm" />
    {/if}
  </video>

  <div id="side-number" class="side-number">
    <span>{String(selectedIndex + 1).padStart(2, "0")}</span>
  </div>

  <div id="menu-profile-header" class="menu-profile-header" class:menu-entered={menuEntered} aria-hidden="true">
    <div class="profile-name-text">{siteConfig.profileName}</div>
    <div class="profile-accent-line"></div>
  </div>

  <div id="menu-column" class="menu-column" class:menu-entered={menuEntered}>
    <div id="options-list" class="options-list">
      {#each mainMenuData.options as opt, index (opt.id)}
        {@const colorClass = mainMenuData.colors[(index + 2) % mainMenuData.colors.length]}
        {@const selectorTransform = getSelectorTransform(opt)}
        {@const maskId = `selector-mask-${index}`}
        {@const isSelected = index === selectedIndex}
        <div
          class="option-item"
          class:selected={isSelected}
          id={`option-item-${index}`}
          style="z-index: {isSelected ? 15 : opt.zIndex};"
        >
          <button
            class="option-hitbox"
            data-index={index}
            aria-label={opt.name}
            onmouseenter={() => {
              if (supportsFineHover && selectedIndex !== index) {
                onselect(index);
              }
            }}
            onclick={(e) => {
              onselect(index);
              onconfirm(index, e);
            }}
          ></button>

          <svg
            width="950"
            height="200"
            viewBox="0 0 950 200"
            xmlns="http://www.w3.org/2000/svg"
            class="option-svg"
            style="transform: translate({opt.offsetX}px, {opt.offsetY}px) rotate({opt.rotation}deg);"
          >
            <defs>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                maskContentUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="950"
                height="200"
              >
                <rect width="100%" height="100%" fill="black" />
                <g transform={selectorTransform} transform-origin="left center">
                  <path fill="white" d={SELECTOR_PATH} />
                  <path class="pulse-anim" transform-origin="52 100" fill="white" d={SELECTOR_BG_PATH} />
                </g>
              </mask>
            </defs>

            <g class="selector-group" transform={selectorTransform} transform-origin="left center">
              <path class="fill-pink pulse-anim" transform-origin="52 100" d={SELECTOR_BG_PATH} />
              <path class="fill-fg" d={SELECTOR_PATH} />
            </g>

            <text
              x="150"
              y="122"
              class="option-text base-text {colorClass}"
              style="font-size: {opt.fontSize || '4.8rem'};"
            >
              {opt.name}
            </text>

            <g class="masked-red-group" mask="url(#{maskId})">
              <text
                x="150"
                y="122"
                class="option-text fill-red"
                style="font-size: {opt.fontSize || '4.8rem'};"
              >
                {opt.name}
              </text>
            </g>
          </svg>
        </div>
      {/each}
    </div>
  </div>

  <div class="hud-controls">
    <div class="buttons-row">
      <div class="control-item">
        <div class="control-key">{hudText.enterKey}</div>
        <span class="control-text">{hudText.confirm}</span>
      </div>
      <div class="control-item">
        <div class="control-key">{hudText.escKey}</div>
        <span class="control-text">{hudText.close}</span>
      </div>
    </div>
  </div>
</main>
