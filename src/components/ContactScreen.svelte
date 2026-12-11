<script>
  import { hudText } from "../data/site.js";
  import { contactPageData } from "../data/contact.js";
  import { primeVideo } from "../lib/video.js";

  let {
    pageEl = $bindable(null),
    videoEl = $bindable(null),
    backBtnEl = $bindable(null),
    selectedIndex = 0,
    supportsFineHover = false,
    preloadVideo = false,
    onselect = () => {},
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
  id="contact-page"
  class="p3r-slink-screen p3r-contact-screen"
  aria-label="Contact Mail Screen"
  aria-hidden="true"
>
  <div class="slink-video-container" aria-hidden="true">
    <video
      bind:this={videoEl}
      id="contact-bg-video"
      class="slink-bg-video"
      poster={contactPageData.backgroundPoster}
      loop
      muted
      playsinline
      preload={preloadVideo ? "auto" : "none"}
    >
      {#if contactPageData.backgroundVideoWebm}
        <source src={contactPageData.backgroundVideoWebm} type="video/webm" />
      {/if}
      <source src={contactPageData.backgroundVideo} type="video/mp4" />
    </video>
    <div class="slink-video-overlay p3r-contact-overlay" aria-hidden="true"></div>
  </div>

  <div class="slink-viewport p3r-contact-viewport">
    <div class="p3r-mail-phone-wrap">
      <svg class="p3r-mail-chassis-svg" viewBox="0 0 880 860" preserveAspectRatio="none" aria-hidden="true">
        <polygon class="p3r-mail-black-body" points="10,28 875,56 875,836 10,858" fill="#070a12" />
        <polygon
          class="p3r-mail-white-frame"
          points="22,50 832,96 828,806 18,838"
          fill="none"
          stroke="#ffffff"
          stroke-width="4.5"
          stroke-linejoin="round"
        />
      </svg>

      <div class="p3r-mail-phone-card">
        <div class="p3r-mail-header-row">
          <div class="p3r-mail-watermark" aria-hidden="true">{contactPageData.watermark}</div>
        </div>

        <div class="p3r-mail-list-container" aria-label="Contact Channels">
          {#each contactPageData.channels as channel, idx (channel.id)}
            <a
              href={channel.href}
              target={channel.newTab ? "_blank" : undefined}
              rel={channel.newTab ? "noopener noreferrer" : undefined}
              class="p3r-mail-row"
              class:active={idx === selectedIndex}
              data-idx={idx}
              aria-label={channel.ariaLabel}
              onmouseenter={() => {
                if (supportsFineHover) onselect(idx);
              }}
              onclick={() => onselect(idx)}
            >
              <div class="p3r-mail-icon-block {channel.themeClass}" aria-hidden="true">
                {#if channel.id === "gmail"}
                  <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                {:else if channel.id === "whatsapp"}
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12.031 2C6.506 2 2.01 6.494 2.01 12.019c0 1.766.462 3.49 1.339 5.008L2 22l5.107-1.339a9.975 9.975 0 0 0 4.924 1.298h.004c5.524 0 10.02-4.494 10.02-10.019A9.958 9.958 0 0 0 19.12 4.86 9.946 9.946 0 0 0 12.031 2zm5.851 14.167c-.246.693-1.434 1.326-1.976 1.409-.506.077-1.147.11-1.851-.116-.427-.136-.976-.319-1.678-.622-2.954-1.275-4.883-4.252-5.03-4.448-.147-.196-1.201-1.599-1.201-3.05 0-1.451.76-2.164 1.03-2.459.27-.295.589-.369.785-.369.196 0 .393.002.565.01.181.009.424-.069.663.506.246.591.835 2.039.909 2.187.074.147.123.319.025.515-.098.196-.147.319-.295.491-.147.172-.31.384-.442.515-.147.147-.3.307-.129.602.172.295.763 1.258 1.638 2.038 1.125 1.004 2.074 1.315 2.369 1.462.295.147.467.123.639-.074.172-.196.737-.86.933-1.155.196-.295.393-.246.663-.147.27.098 1.719.811 2.014.958.295.147.491.221.565.344.074.123.074.712-.172 1.405z" />
                  </svg>
                {:else if channel.id === "linkedin"}
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 0 0-1.67 1.66 1.67 1.67 0 0 0 1.67 1.67 1.66 1.66 0 0 0 1.66-1.67c0-.92-.74-1.66-1.66-1.66Z" />
                  </svg>
                {:else if channel.id === "instagram"}
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                {:else}
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                {/if}
              </div>
              <div class="p3r-mail-content-block">
                <div class="p3r-mail-sender-row">
                  <svg class="p3r-mail-env-icon" width="18" height="14" viewBox="0 0 24 18" fill="currentColor" aria-hidden="true">
                    <path d="M22 0H2C0.9 0 0 0.9 0 2v14c0 1.1 0.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zm0 4.2l-10 6.3L2 4.2V2.5l10 6.3 10-6.3v1.7z" />
                  </svg>
                  <span class="p3r-mail-sender-name">{channel.sender}</span>
                </div>
                <div class="p3r-mail-row-line" aria-hidden="true"></div>
                <div class="p3r-mail-msg-text">{channel.displayText}</div>
              </div>
            </a>
          {/each}

          {#if contactPageData.emptySlotText}
            <div class="p3r-mail-row p3r-mail-row-empty" aria-hidden="true">
              <div class="p3r-mail-icon-block p3r-mail-empty-icon" aria-hidden="true"></div>
              <div class="p3r-mail-content-block">
                <div class="p3r-mail-sender-row">
                  <span class="p3r-mail-sender-name"></span>
                </div>
                <div class="p3r-mail-row-line" aria-hidden="true"></div>
                <div class="p3r-mail-msg-text p3r-mail-empty-text">{contactPageData.emptySlotText}</div>
              </div>
            </div>
          {/if}
        </div>
      </div>
    </div>

    <div class="p3r-contact-bottom-hud">
      <div class="buttons-row">
        <button
          bind:this={backBtnEl}
          id="contact-back-btn"
          class="control-item slink-hud-btn"
          aria-label="Close Contact Screen"
          onclick={onclose}
        >
          <div class="control-key">{hudText.escKey}</div>
          <span class="control-text">{hudText.close}</span>
        </button>
      </div>
    </div>
  </div>
</section>
