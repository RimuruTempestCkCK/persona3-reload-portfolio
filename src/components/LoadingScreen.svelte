<script>
  import { siteConfig } from "../data/site.js";

  let {
    progress = 0,
    dismissed = false,
    visible = true,
    ondismiss = () => {}
  } = $props();
</script>

{#if visible}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    id="loading-screen"
    class="p3r-loading-screen"
    class:dismissed
    role="progressbar"
    aria-valuenow={progress}
    aria-valuemin="0"
    aria-valuemax="100"
    onclick={ondismiss}
  >
    <div class="loading-hud-bottom">
      <div class="loading-text-row">
        <h2 class="loading-title">
          {siteConfig.loadingTitle}<span class="loading-dots"><span>.</span><span>.</span><span>.</span></span>
        </h2>
      </div>

      <div class="loading-bar-wrap">
        <div class="loading-track">
          <div id="loading-bar" class="loading-fill" style="width: {progress}%;"></div>
        </div>
        <div id="loading-percent" class="loading-percent">{progress}%</div>
      </div>
    </div>
  </div>
{/if}
