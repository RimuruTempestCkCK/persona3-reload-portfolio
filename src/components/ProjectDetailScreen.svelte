<script>
  import { siteConfig, hudText } from "../data/site.js";
  import { projectsPageData } from "../data/projects.js";
  import GeometricHeader from "./GeometricHeader.svelte";
  import { playNavSFX } from "../lib/audio.js";
  import { primeVideo } from "../lib/video.js";

  let {
    pageEl = $bindable(null),
    videoEl = $bindable(null),
    backBtnEl = $bindable(null),
    project = projectsPageData.projects[0],
    headerAnimKey = 0,
    preloadVideo = false,
    onclose = () => {}
  } = $props();

  let hasLiveDemo = $derived(Boolean(project?.demoUrl && project.demoUrl !== "#"));

  $effect(() => {
    if (preloadVideo && videoEl) {
      primeVideo(videoEl, "auto");
    }
  });
</script>

<section
  bind:this={pageEl}
  id="project-detail-page"
  class="p3r-slink-screen p3r-detail-screen"
  aria-label="Project Detail Screen"
  aria-hidden="true"
>
  <div class="slink-video-container" style="position: fixed; inset: 0; z-index: 0;" aria-hidden="true">
    <video
      bind:this={videoEl}
      id="detail-bg-video"
      class="slink-bg-video"
      poster={projectsPageData.detailBackgroundPoster}
      loop
      muted
      playsinline
      preload={preloadVideo ? "auto" : "none"}
    >
      <source src={projectsPageData.detailBackgroundVideo} type="video/mp4" />
      {#if projectsPageData.detailBackgroundVideoWebm}
        <source src={projectsPageData.detailBackgroundVideoWebm} type="video/webm" />
      {/if}
    </video>
    <div class="slink-video-overlay p3r-detail-overlay" aria-hidden="true"></div>
  </div>

  <div class="detail-container">
    <div class="detail-header-row">
      <div class="detail-left-header">
        <div class="detail-profile-name">{siteConfig.profileName}</div>

        {#key headerAnimKey}
          <GeometricHeader
            title={projectsPageData.detailHeaderTitle}
            titleId="detail-banner-title"
            animating={true}
          />
        {/key}
      </div>

      <div id="project-numeral" class="detail-numeral">{project?.numeral || "I"}</div>
    </div>

    <div class="detail-main-layout">
      <div class="detail-card">
        <div class="detail-meta-badge" id="project-meta-badge">
          {project?.metaBadge || projectsPageData.defaultMetaBadge}
        </div>
        <h2 class="detail-project-title" id="project-title">{project?.title}</h2>
        <div class="detail-project-tagline" id="project-tagline">{project?.tagline}</div>

        <div class="detail-divider"></div>

        <div class="detail-text-block" id="project-desc-1">
          {project?.desc1}
        </div>

        {#if project?.desc2}
          <div class="detail-text-block" id="project-desc-2">
            {#if project?.highlightsLabel}
              <strong>{project.highlightsLabel}</strong>{" "}
            {/if}
            {project.desc2}
          </div>
        {/if}

        <div class="detail-actions-row">
          <a
            id="project-live-btn"
            href={hasLiveDemo ? project.demoUrl : "#"}
            target={hasLiveDemo ? "_blank" : undefined}
            rel={hasLiveDemo ? "noopener noreferrer" : undefined}
            class="p3r-btn-primary"
            onclick={(e) => {
              if (!hasLiveDemo) {
                e.preventDefault();
                playNavSFX(true);
              }
            }}
          >
            <span>{projectsPageData.demoButtonLabel}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </div>

      <div class="detail-side-column">
        <div class="detail-info-box">
          <h3 class="detail-info-heading">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
            {projectsPageData.techStackHeading}
          </h3>
          <div class="detail-tags-row" id="project-tags">
            {#each project?.tags || [] as tag (tag)}
              <span class="detail-tag">{tag}</span>
            {/each}
          </div>
        </div>

        <div class="detail-info-box">
          <h3 class="detail-info-heading">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            {projectsPageData.specsHeading}
          </h3>
          <div class="detail-specs-list">
            <div>
              <strong>{projectsPageData.specLabels.status}:</strong>{" "}
              <span id="project-status" class="detail-status-val">{project?.status}</span>
            </div>
            <div>
              <strong>{projectsPageData.specLabels.category}:</strong>{" "}
              <span id="project-category">{project?.category}</span>
            </div>
            <div>
              <strong>{projectsPageData.specLabels.year}:</strong>{" "}
              <span id="project-year">{project?.year}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="detail-bottom-hud">
      <div class="buttons-row">
        <button
          bind:this={backBtnEl}
          id="detail-back-btn"
          class="control-item slink-hud-btn"
          onclick={onclose}
          aria-label="Back to Projects"
        >
          <div class="control-key">{hudText.escKey}</div>
          <span class="control-text">{hudText.back}</span>
        </button>
      </div>
    </div>
  </div>
</section>
