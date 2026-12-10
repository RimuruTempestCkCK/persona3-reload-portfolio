<script>
  import { siteConfig, hudText } from "../data/site.js";
  import { projectsPageData } from "../data/projects.js";
  import GeometricHeader from "./GeometricHeader.svelte";
  import { primeVideo } from "../lib/video.js";

  let {
    pageEl = $bindable(null),
    videoEl = $bindable(null),
    backBtnEl = $bindable(null),
    selectedIndex = 0,
    isOpen = false,
    isTransitioning = false,
    supportsFineHover = false,
    headerAnimKey = 0,
    preloadVideo = false,
    onselect = () => {},
    onconfirm = () => {},
    onclose = () => {}
  } = $props();

  $effect(() => {
    if (preloadVideo && videoEl) {
      primeVideo(videoEl, "auto");
    }
  });
</script>

<section
  bind:this={pageEl}
  id="project-page"
  class="p3r-slink-screen"
  aria-label="Projects Social Link Screen"
  aria-hidden="true"
>
  <div class="slink-video-container" aria-hidden="true">
    <video
      bind:this={videoEl}
      id="slink-bg-video"
      class="slink-bg-video"
      poster={projectsPageData.backgroundPoster}
      loop
      muted
      playsinline
      preload={preloadVideo ? "auto" : "none"}
    >
      <source src={projectsPageData.backgroundVideo} type="video/mp4" />
      {#if projectsPageData.backgroundVideoWebm}
        <source src={projectsPageData.backgroundVideoWebm} type="video/webm" />
      {/if}
    </video>
    <div class="slink-video-overlay" aria-hidden="true"></div>
  </div>

  <div class="slink-viewport">
    <div class="slink-left-column">
      <div class="slink-profile-header" aria-hidden="true">
        <div class="slink-profile-name">{siteConfig.profileName}</div>
      </div>

      {#key headerAnimKey}
        <GeometricHeader
          title={projectsPageData.headerTitle}
          headerId="slink-project-div"
          titleId="slink-project-text"
          animating={true}
        />
      {/key}

      <div id="slink-cards-container" class="slink-cards-container" role="tablist" aria-label="Project List">
        {#each projectsPageData.projects as item, idx (item.id)}
          {@const isActive = idx === selectedIndex}
          <button
            class="slink-card"
            class:active={isActive}
            id={`slink-card-${idx}`}
            role="tab"
            aria-selected={isActive ? "true" : "false"}
            style="--card-idx: {idx};"
            onmouseenter={() => {
              if (supportsFineHover && isOpen && !isTransitioning && selectedIndex !== idx) {
                onselect(idx);
              }
            }}
            onclick={(e) => {
              if (isOpen && !isTransitioning) {
                if (selectedIndex !== idx) {
                  onselect(idx);
                } else {
                  onconfirm(e);
                }
              }
            }}
          >
            <div class="card-unified-row">
              <div class="card-numeral-box">
                <span class="card-numeral-text">{item.numeral}</span>
              </div>

              <div class="card-main-body">
                <div class="card-title-text">{item.title}</div>
                <div class="card-subtitle-text">{item.subtitle}</div>
                <div class="card-red-accent" aria-hidden="true"></div>
              </div>
            </div>
          </button>
        {/each}
      </div>
    </div>

    <div class="slink-bottom-hud">
      <div class="buttons-row">
        <button
          id="slink-confirm-btn"
          class="control-item slink-hud-btn"
          aria-label="Confirm Selection"
          onclick={(e) => onconfirm(e)}
        >
          <div class="control-key">{hudText.enterKey}</div>
          <span class="control-text">{hudText.confirm}</span>
        </button>
        <button
          bind:this={backBtnEl}
          id="slink-back-btn"
          class="control-item slink-hud-btn"
          aria-label="Back to Main Menu"
          onclick={onclose}
        >
          <div class="control-key">{hudText.escKey}</div>
          <span class="control-text">{hudText.back}</span>
        </button>
      </div>
    </div>
  </div>
</section>
