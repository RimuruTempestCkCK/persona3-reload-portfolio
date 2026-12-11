<script>
  import { siteConfig, hudText } from "../data/site.js";
  import { aboutPageData } from "../data/about.js";
  import GeometricHeader from "./GeometricHeader.svelte";
  import { primeVideo } from "../lib/video.js";

  let {
    pageEl = $bindable(null),
    videoEl = $bindable(null),
    backBtnEl = $bindable(null),
    headerAnimKey = 0,
    preloadVideo = false,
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
  id="about-page"
  class="p3r-slink-screen p3r-about-screen"
  aria-label="About Screen"
  aria-hidden="true"
>
  <div class="slink-video-container" aria-hidden="true">
    <video
      bind:this={videoEl}
      id="about-bg-video"
      class="slink-bg-video"
      poster={aboutPageData.backgroundPoster}
      loop
      muted
      playsinline
      preload={preloadVideo ? "auto" : "none"}
    >
      <source src={aboutPageData.backgroundVideo} type="video/mp4" />
      {#if aboutPageData.backgroundVideoWebm}
        <source src={aboutPageData.backgroundVideoWebm} type="video/webm" />
      {/if}
    </video>
    <div class="slink-video-overlay" aria-hidden="true"></div>
  </div>

  <div class="slink-viewport p3r-about-viewport">
    <div class="slink-left-column p3r-about-left-column">
      <div class="slink-profile-header" aria-hidden="true">
        <div class="slink-profile-name">{siteConfig.profileName}</div>
      </div>

      {#key headerAnimKey}
        <GeometricHeader
          title={aboutPageData.headerTitle}
          headerId="about-header-div"
          titleId="about-header-text"
          animating={true}
        />
      {/key}

      <div class="p3r-about-card" role="region" aria-label="About Profile Card">
        <div class="p3r-about-card-inner">
          <div class="p3r-about-top-row">
            <div class="p3r-photo-box" aria-label="Profile Photo">
              <img src={aboutPageData.photo} alt={aboutPageData.photoAlt} class="p3r-photo-img" loading="lazy" decoding="async" />
            </div>

            <div class="p3r-about-identity">
              <h2 class="p3r-about-name">{aboutPageData.name}</h2>
              {#if aboutPageData.role}
                <div class="p3r-about-title">{aboutPageData.role}</div>
              {/if}
              {#if aboutPageData.location}
                <div class="p3r-about-location">{aboutPageData.location}</div>
              {/if}
            </div>
          </div>

          <div class="p3r-about-bio">
            {#each aboutPageData.paragraphs as paragraph, i (i)}
              <p class="p3r-about-p">{paragraph}</p>
            {/each}
          </div>

          {#if aboutPageData.sections?.length}
            {#each aboutPageData.sections as section (section.title)}
              <div class="p3r-about-section">
                <h3 class="p3r-about-section-title">{section.title}</h3>
                <div class="p3r-about-exp-list" class:two-col={section.twoColumn}>
                  {#each section.items as item (`${section.title}-${item.role}-${item.org}`)}
                    <div class="p3r-about-exp-item">
                      <div class="p3r-about-exp-head">
                        <span class="p3r-about-exp-role">{item.role}</span>
                        <span class="p3r-about-exp-period">{item.period}</span>
                      </div>
                      <div class="p3r-about-exp-org">
                        {item.org}{#if item.location}{" • "}{item.location}{/if}
                      </div>
                      {#if item.desc}
                        <p class="p3r-about-exp-desc">{item.desc}</p>
                      {/if}
                      {#if item.highlights?.length}
                        <div class="p3r-about-exp-subblock">
                          {#if item.highlightsHeading}
                            <div class="p3r-about-exp-subheading">{item.highlightsHeading}</div>
                          {/if}
                          <ul class="p3r-about-exp-bullets" class:two-col-bullets={item.highlights.length >= 4}>
                            {#each item.highlights as point, idx (`${item.org}-hl-${idx}`)}
                              <li>{point}</li>
                            {/each}
                          </ul>
                        </div>
                      {/if}
                      {#if item.tech?.length}
                        <div class="p3r-about-exp-tech-wrap">
                          {#if item.techHeading}
                            <div class="p3r-about-exp-subheading">{item.techHeading}</div>
                          {/if}
                          <div class="p3r-about-exp-tags">
                            {#each item.tech as t (`${item.org}-tech-${t}`)}
                              <span class="p3r-about-exp-tag">{t}</span>
                            {/each}
                          </div>
                        </div>
                      {/if}
                    </div>
                  {/each}
                </div>
              </div>
            {/each}
          {/if}

          {#if aboutPageData.quote?.text}
            <div class="p3r-about-quote">
              <div class="p3r-quote-mark" aria-hidden="true">“</div>
              <div class="p3r-quote-content">
                <blockquote class="p3r-quote-text">{aboutPageData.quote.text}</blockquote>
                {#if aboutPageData.quote.author}
                  <cite class="p3r-quote-author">{aboutPageData.quote.author}</cite>
                {/if}
              </div>
            </div>
          {/if}
        </div>
      </div>
    </div>

    <div class="slink-bottom-hud">
      <div class="buttons-row">
        <button
          bind:this={backBtnEl}
          id="about-back-btn"
          class="control-item slink-hud-btn"
          aria-label="Close About Screen"
          onclick={onclose}
        >
          <div class="control-key">{hudText.escKey}</div>
          <span class="control-text">{hudText.close}</span>
        </button>
      </div>
    </div>
  </div>
</section>
