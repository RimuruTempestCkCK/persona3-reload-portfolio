<script>
  import { siteConfig, hudText } from "../data/site.js";
  import { skillsPageData } from "../data/skills.js";
  import GeometricHeader from "./GeometricHeader.svelte";
  import { primeVideo } from "../lib/video.js";

  let {
    pageEl = $bindable(null),
    videoEl = $bindable(null),
    backBtnEl = $bindable(null),
    currentTab = skillsPageData.defaultCategory,
    headerAnimKey = 0,
    preloadVideo = false,
    onselecttab = () => {},
    onprevtab = () => {},
    onnexttab = () => {},
    onclose = () => {}
  } = $props();

  let activeGroup = $derived(
    skillsPageData.categories.find((g) => g.id === currentTab) ||
      skillsPageData.categories[0]
  );

  $effect(() => {
    if (preloadVideo && videoEl) {
      primeVideo(videoEl, "auto");
    }
  });
</script>

<section
  bind:this={pageEl}
  id="skill-page"
  class="p3r-slink-screen p3r-skill-screen"
  aria-label="Skills Stats Screen"
  aria-hidden="true"
>
  <div class="slink-video-container" aria-hidden="true">
    <video
      bind:this={videoEl}
      id="skill-bg-video"
      class="slink-bg-video"
      poster={skillsPageData.backgroundPoster}
      loop
      muted
      playsinline
      preload={preloadVideo ? "auto" : "none"}
    >
      <source src={skillsPageData.backgroundVideo} type="video/mp4" />
      {#if skillsPageData.backgroundVideoWebm}
        <source src={skillsPageData.backgroundVideoWebm} type="video/webm" />
      {/if}
    </video>
    <div class="slink-video-overlay" aria-hidden="true"></div>
  </div>

  <div class="slink-viewport p3r-skill-viewport">
    <div class="slink-left-column p3r-skill-left-column">
      <div class="slink-profile-header" aria-hidden="true">
        <div class="slink-profile-name">{siteConfig.profileName}</div>
      </div>

      {#key headerAnimKey}
        <GeometricHeader
          title={skillsPageData.headerTitle}
          headerId="skill-header-div"
          titleId="skill-header-text"
          animating={true}
        />
      {/key}

      <div class="p3r-skill-tabs" id="skill-tabs-nav" role="tablist" aria-label="Skill Categories">
        {#each skillsPageData.categories as tab (tab.id)}
          {@const isActive = tab.id === activeGroup.id}
          <button
            class="p3r-skill-tab"
            class:active={isActive}
            role="tab"
            aria-selected={isActive ? "true" : "false"}
            onclick={() => {
              if (currentTab !== tab.id) onselecttab(tab.id);
            }}
          >
            <span class="p3r-tab-tag">{tab.code}</span>
            <span class="p3r-tab-label">{tab.tabLabel}</span>
          </button>
        {/each}
      </div>

      <div id="p3r-skills-container" class="p3r-skills-container" role="region" aria-label="Skill Stats List">
        {#key activeGroup.id}
          <div class="p3r-skill-group" id={`skill-group-${activeGroup.id}`}>
            <div class="p3r-skill-group-header">
              <h3 class="p3r-group-title">{activeGroup.groupTitle}</h3>
              <div class="p3r-group-line"></div>
            </div>
            <div class="p3r-skill-rows-list">
              {#each activeGroup.skills as skill, idx (`${activeGroup.id}-${idx}`)}
                <div class="p3r-stat-row" style="animation-delay: {idx * 0.06}s;">
                  <div class="p3r-stat-name-col">
                    <span class="p3r-stat-name">{skill.name}</span>
                  </div>
                  <div class="p3r-stat-bar-track">
                    <div class="p3r-stat-bar-fill" data-v={skill.level} style="width: {skill.level}%;">
                      <div class="p3r-stat-bar-tip" aria-hidden="true"></div>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/key}
      </div>
    </div>

    <div class="slink-bottom-hud">
      <div class="buttons-row">
        <button id="skill-tab-prev-btn" class="control-item slink-hud-btn" aria-label="Previous Category" onclick={onprevtab}>
          <div class="control-key">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </div>
          <span class="control-text">{hudText.prev}</span>
        </button>
        <button id="skill-tab-next-btn" class="control-item slink-hud-btn" aria-label="Next Category" onclick={onnexttab}>
          <div class="control-key">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
          <span class="control-text">{hudText.next}</span>
        </button>
        <button
          bind:this={backBtnEl}
          id="skill-back-btn"
          class="control-item slink-hud-btn"
          aria-label="Close Skills Screen"
          onclick={onclose}
        >
          <div class="control-key">{hudText.escKey}</div>
          <span class="control-text">{hudText.close}</span>
        </button>
      </div>
    </div>
  </div>
</section>
