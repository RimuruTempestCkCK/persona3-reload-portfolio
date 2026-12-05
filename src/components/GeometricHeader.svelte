<script>
  let {
    title = "",
    headerId = undefined,
    titleId = undefined,
    animating = false
  } = $props();
</script>

<div class="p3r-geometric-header" class:animating id={headerId}>
  <div class="p3r-shard-back-band" aria-hidden="true"></div>
  <div class="p3r-header-slash-main" aria-hidden="true"></div>
  <h1 class="p3r-banner-title" id={titleId}>{title}</h1>
</div>
