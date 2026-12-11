<script>
  import { onMount } from "svelte";
  import { siteConfig } from "./data/site.js";
  import { mainMenuData } from "./data/menu.js";
  import { projectsPageData } from "./data/projects.js";
  import { skillsPageData } from "./data/skills.js";
  import { contactPageData } from "./data/contact.js";
  import {
    getAudioContext,
    loadAudioBuffers,
    playNavSFX,
    playMenuUtamaSFX,
    markExperienceEntry,
    setupAudioUnlocker
  } from "./lib/audio.js";
  import {
    getOptionCenter,
    getElementOrigin,
    executeWavyReveal,
    executeWavyClose
  } from "./lib/transition.js";
  import { primeVideo, waitForFirstFrame } from "./lib/video.js";

  import LoadingScreen from "./components/LoadingScreen.svelte";
  import MainMenu from "./components/MainMenu.svelte";
  import ProjectScreen from "./components/ProjectScreen.svelte";
  import ProjectDetailScreen from "./components/ProjectDetailScreen.svelte";
  import SkillScreen from "./components/SkillScreen.svelte";
  import AboutScreen from "./components/AboutScreen.svelte";
  import ContactScreen from "./components/ContactScreen.svelte";

  // App state
  let isLoaded = $state(false);
  let isStarted = $state(false);
  let loadingProgress = $state(0);
  let loadingDismissed = $state(false);
  let loadingVisible = $state(true);
  let menuEntered = $state(false);

  let selectedIndex = $state(0);
  let isProjectPageOpen = $state(false);
  let isProjectDetailOpen = $state(false);
  let selectedSlinkIndex = $state(0);

  let isSkillPageOpen = $state(false);
  let currentSkillTab = $state(skillsPageData.defaultCategory);

  let isAboutPageOpen = $state(false);
  let isContactPageOpen = $state(false);
  let selectedContactIndex = $state(0);
  let isWavyTransitionRunning = $state(false);

  // Header animation counters (bump to replay header slide-in)
  let projectHeaderKey = $state(0);
  let detailHeaderKey = $state(0);
  let skillHeaderKey = $state(0);
  let aboutHeaderKey = $state(0);

  // Speculative video preload flags (gated behind main video readiness + hover debounce)
  let preloadProjectVideo = $state(false);
  let preloadDetailVideo = $state(false);
  let preloadSkillVideo = $state(false);
  let preloadAboutVideo = $state(false);
  let preloadContactVideo = $state(false);
  let mainVideoReady = $state(false);
  let hoverPreloadTimer = null;

  // DOM bindings
  let mainMenuRef = $state(null);
  let introVideoEl = $state(null);
  let loopVideoEl = $state(null);
  let hasSwitchedToLoop = $state(false);

  let projectPageEl = $state(null);
  let slinkBgVideo = $state(null);
  let slinkBackBtn = $state(null);

  let detailPageEl = $state(null);
  let detailBgVideo = $state(null);
  let detailBackBtn = $state(null);

  let skillPageEl = $state(null);
  let skillBgVideo = $state(null);
  let skillBackBtn = $state(null);

  let aboutPageEl = $state(null);
  let aboutBgVideo = $state(null);
  let aboutBackBtn = $state(null);

  let contactPageEl = $state(null);
  let contactBgVideo = $state(null);
  let contactBackBtn = $state(null);

  let supportsFineHover = $state(
    typeof window !== "undefined" &&
      Boolean(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches)
  );

  let activeProject = $derived(
    projectsPageData.projects[selectedSlinkIndex] || projectsPageData.projects[0]
  );

  function scheduleSubVideoPreload(index, delayMs = 160) {
    if (hoverPreloadTimer) {
      clearTimeout(hoverPreloadTimer);
      hoverPreloadTimer = null;
    }
    if (!mainVideoReady) return;

    hoverPreloadTimer = setTimeout(() => {
      hoverPreloadTimer = null;
      if (index === 0) {
        preloadProjectVideo = true;
        primeVideo(slinkBgVideo, "auto");
      } else if (index === 1) {
        preloadSkillVideo = true;
        primeVideo(skillBgVideo, "auto");
      } else if (index === 2) {
        preloadAboutVideo = true;
        primeVideo(aboutBgVideo, "auto");
      } else if (index === 3) {
        preloadContactVideo = true;
        primeVideo(contactBgVideo, "auto");
      }
    }, delayMs);
  }

  function markMainVideoReady() {
    if (mainVideoReady) return;
    mainVideoReady = true;
    scheduleSubVideoPreload(selectedIndex, 100);
  }

  $effect(() => {
    if (hasSwitchedToLoop) {
      markMainVideoReady();
    }
  });

  function setMenuIndex(index, silent = false) {
    if (index === selectedIndex && silent) return;
    const changed = index !== selectedIndex;
    selectedIndex = index;

    if (!silent && changed) {
      playNavSFX(isStarted);
    }

    scheduleSubVideoPreload(index, 160);
  }

  function pauseMainLoopVideo() {
    if (loopVideoEl && !loopVideoEl.paused) {
      loopVideoEl.pause();
    }
  }

  function resumeMainLoopVideo() {
    if (loopVideoEl && loopVideoEl.paused) {
      loopVideoEl.play().catch(() => {});
    }
  }

  function openProjectPage(clickEvent) {
    if (isProjectPageOpen || isWavyTransitionRunning) return;
    isProjectPageOpen = true;
    isWavyTransitionRunning = true;
    selectedSlinkIndex = 0;
    projectHeaderKey += 1;
    playNavSFX(isStarted);
    pauseMainLoopVideo();

    executeWavyReveal({
      pageEl: projectPageEl,
      origin: getOptionCenter(0, clickEvent),
      bodyClass: "project-screen-active",
      videoEl: slinkBgVideo,
      onComplete: () => {
        isWavyTransitionRunning = false;
        preloadDetailVideo = true;
        primeVideo(detailBgVideo, "auto");
      }
    });
  }

  function closeProjectPage() {
    if (!isProjectPageOpen || isWavyTransitionRunning) return;
    isProjectPageOpen = false;
    isWavyTransitionRunning = true;

    executeWavyClose({
      pageEl: projectPageEl,
      exitOrigin: getElementOrigin(slinkBackBtn, window.innerWidth - 120, window.innerHeight - 55),
      bodyClass: "project-screen-active",
      videoEl: slinkBgVideo,
      onComplete: () => {
        resumeMainLoopVideo();
        isWavyTransitionRunning = false;
      }
    });
  }

  function selectSlinkCard(index, shouldScroll = false) {
    selectedSlinkIndex = index;
    playNavSFX(isStarted);
    if (shouldScroll) {
      const cardEl = document.getElementById(`slink-card-${index}`);
      cardEl?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function openProjectDetail(clickEvent) {
    if (isProjectDetailOpen || isWavyTransitionRunning) return;
    isProjectDetailOpen = true;
    isWavyTransitionRunning = true;
    detailHeaderKey += 1;
    playNavSFX(isStarted);

    if (slinkBgVideo && !slinkBgVideo.paused) {
      slinkBgVideo.pause();
    }

    const activeCard = document.getElementById(`slink-card-${selectedSlinkIndex}`);
    const origin =
      clickEvent && typeof clickEvent.clientX === "number" && (clickEvent.clientX > 0 || clickEvent.clientY > 0)
        ? { x: clickEvent.clientX, y: clickEvent.clientY }
        : getElementOrigin(activeCard, window.innerWidth * 0.35, window.innerHeight * 0.5);

    executeWavyReveal({
      pageEl: detailPageEl,
      origin,
      bodyClass: "project-detail-active",
      videoEl: detailBgVideo,
      onComplete: () => {
        isWavyTransitionRunning = false;
      }
    });
  }

  function closeProjectDetail() {
    if (!isProjectDetailOpen || isWavyTransitionRunning) return;
    isProjectDetailOpen = false;
    isWavyTransitionRunning = true;

    executeWavyClose({
      pageEl: detailPageEl,
      exitOrigin: getElementOrigin(detailBackBtn, window.innerWidth - 120, window.innerHeight - 55),
      bodyClass: "project-detail-active",
      videoEl: detailBgVideo,
      onComplete: () => {
        if (isProjectPageOpen && slinkBgVideo && slinkBgVideo.paused) {
          slinkBgVideo.play().catch(() => {});
        } else if (!isProjectPageOpen) {
          resumeMainLoopVideo();
        }
        isWavyTransitionRunning = false;
      }
    });
  }

  function openSkillPage(clickEvent) {
    if (isSkillPageOpen || isWavyTransitionRunning) return;
    isSkillPageOpen = true;
    isWavyTransitionRunning = true;
    skillHeaderKey += 1;
    playNavSFX(isStarted);
    pauseMainLoopVideo();

    executeWavyReveal({
      pageEl: skillPageEl,
      origin: getOptionCenter(1, clickEvent),
      bodyClass: "skill-screen-active",
      videoEl: skillBgVideo,
      onComplete: () => {
        isWavyTransitionRunning = false;
      }
    });
  }

  function closeSkillPage() {
    if (!isSkillPageOpen || isWavyTransitionRunning) return;
    isSkillPageOpen = false;
    isWavyTransitionRunning = true;

    executeWavyClose({
      pageEl: skillPageEl,
      exitOrigin: getElementOrigin(skillBackBtn, window.innerWidth - 120, window.innerHeight - 55),
      bodyClass: "skill-screen-active",
      videoEl: skillBgVideo,
      onComplete: () => {
        resumeMainLoopVideo();
        isWavyTransitionRunning = false;
      }
    });
  }

  function setSkillTab(tabId) {
    currentSkillTab = tabId;
    playNavSFX(isStarted);
  }

  function prevSkillTab() {
    const list = skillsPageData.categories;
    const currIdx = list.findIndex((t) => t.id === currentSkillTab);
    const prevIdx = (currIdx - 1 + list.length) % list.length;
    setSkillTab(list[prevIdx].id);
  }

  function nextSkillTab() {
    const list = skillsPageData.categories;
    const currIdx = list.findIndex((t) => t.id === currentSkillTab);
    const nextIdx = (currIdx + 1) % list.length;
    setSkillTab(list[nextIdx].id);
  }

  function openAboutPage(clickEvent) {
    if (isAboutPageOpen || isWavyTransitionRunning) return;
    isAboutPageOpen = true;
    isWavyTransitionRunning = true;
    aboutHeaderKey += 1;
    playNavSFX(isStarted);
    pauseMainLoopVideo();

    executeWavyReveal({
      pageEl: aboutPageEl,
      origin: getOptionCenter(2, clickEvent),
      bodyClass: "about-screen-active",
      videoEl: aboutBgVideo,
      onComplete: () => {
        isWavyTransitionRunning = false;
      }
    });
  }

  function closeAboutPage() {
    if (!isAboutPageOpen || isWavyTransitionRunning) return;
    isAboutPageOpen = false;
    isWavyTransitionRunning = true;

    executeWavyClose({
      pageEl: aboutPageEl,
      exitOrigin: getElementOrigin(aboutBackBtn, window.innerWidth - 120, window.innerHeight - 55),
      bodyClass: "about-screen-active",
      videoEl: aboutBgVideo,
      onComplete: () => {
        resumeMainLoopVideo();
        isWavyTransitionRunning = false;
      }
    });
  }

  function selectContactRow(index) {
    const len = contactPageData.channels.length;
    if (len === 0) return;
    selectedContactIndex = Math.max(0, Math.min(index, len - 1));
    playNavSFX(isStarted);
  }

  function openContactPage(clickEvent) {
    if (isContactPageOpen || isWavyTransitionRunning) return;
    isContactPageOpen = true;
    isWavyTransitionRunning = true;
    playNavSFX(isStarted);
    pauseMainLoopVideo();

    executeWavyReveal({
      pageEl: contactPageEl,
      origin: getOptionCenter(3, clickEvent),
      bodyClass: "contact-screen-active",
      videoEl: contactBgVideo,
      onStart: () => {
        selectedContactIndex = 0;
      },
      onComplete: () => {
        isWavyTransitionRunning = false;
      }
    });
  }

  function closeContactPage() {
    if (!isContactPageOpen || isWavyTransitionRunning) return;
    isContactPageOpen = false;
    isWavyTransitionRunning = true;

    executeWavyClose({
      pageEl: contactPageEl,
      exitOrigin: getElementOrigin(contactBackBtn, window.innerWidth - 120, window.innerHeight - 55),
      bodyClass: "contact-screen-active",
      videoEl: contactBgVideo,
      onComplete: () => {
        resumeMainLoopVideo();
        isWavyTransitionRunning = false;
      }
    });
  }

  function handleOptionConfirm(index, clickEvent) {
    if (index === 0) openProjectPage(clickEvent);
    else if (index === 1) openSkillPage(clickEvent);
    else if (index === 2) openAboutPage(clickEvent);
    else if (index === 3) openContactPage(clickEvent);
  }

  function enterExperience() {
    if (isStarted) return;
    isStarted = true;
    markExperienceEntry();
    playMenuUtamaSFX();

    loadingDismissed = true;
    setTimeout(() => {
      loadingVisible = false;
    }, 450);

    menuEntered = true;

    if (introVideoEl) {
      primeVideo(introVideoEl, "auto");
      if (introVideoEl.readyState >= 1) {
        try {
          introVideoEl.currentTime = 0;
        } catch (_) {}
      }
      introVideoEl.muted = true;
      introVideoEl.addEventListener("canplaythrough", markMainVideoReady, { once: true });
      setTimeout(markMainVideoReady, 1200);
      const playP = introVideoEl.play();
      if (playP !== undefined) {
        playP.catch(() => {
          mainMenuRef?.switchToLoopVideo();
        });
      }
    } else {
      markMainVideoReady();
    }
  }

  async function startLoadingSequence() {
    let current = 0;
    let target = 20;

    const tickerPromise = new Promise((resolve) => {
      function tick() {
        if (current < target) {
          const step = Math.max(1, Math.ceil((target - current) * 0.35));
          current = Math.min(target, current + step);
          loadingProgress = current;
        }
        if (current >= 100) {
          loadingProgress = 100;
          resolve();
        } else {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });

    if (introVideoEl) {
      introVideoEl.muted = true;
      introVideoEl.defaultMuted = true;
      primeVideo(introVideoEl, "auto");
    }
    if (loopVideoEl) {
      loopVideoEl.muted = true;
      loopVideoEl.defaultMuted = true;
    }

    target = 60;

    const fontsReady =
      document.fonts && document.fonts.ready
        ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 180))]).catch(() => {})
        : Promise.resolve();

    await Promise.all([waitForFirstFrame(introVideoEl, 380), fontsReady]);

    target = 100;
    await tickerPromise;
    loadingProgress = 100;
    isLoaded = true;

    await new Promise((r) => setTimeout(r, 40));

    const ctx = getAudioContext();
    if (ctx && ctx.state !== "running") {
      ctx.resume().catch(() => {});
    }

    enterExperience();
  }

  function handleKeyDown(e) {
    if (!isStarted) {
      if (isLoaded || e.key === "Enter" || e.key === " ") {
        enterExperience();
      }
      return;
    }

    if (isProjectDetailOpen) {
      if (e.key === "Escape" || e.key === "Backspace" || e.key.toLowerCase() === "b") {
        e.preventDefault();
        closeProjectDetail();
      }
      return;
    }

    if (isProjectPageOpen) {
      const total = projectsPageData.projects.length;
      if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
        e.preventDefault();
        closeProjectPage();
      } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
        e.preventDefault();
        selectSlinkCard((selectedSlinkIndex + 1) % total, true);
      } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
        e.preventDefault();
        selectSlinkCard((selectedSlinkIndex - 1 + total) % total, true);
      } else if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "a") {
        e.preventDefault();
        openProjectDetail();
      }
      return;
    }

    if (isSkillPageOpen) {
      if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
        e.preventDefault();
        closeSkillPage();
      } else if (e.key.toLowerCase() === "q" || e.key === "ArrowLeft") {
        e.preventDefault();
        prevSkillTab();
      } else if (e.key.toLowerCase() === "e" || e.key === "ArrowRight") {
        e.preventDefault();
        nextSkillTab();
      }
      return;
    }

    if (isAboutPageOpen) {
      if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
        e.preventDefault();
        closeAboutPage();
      }
      return;
    }

    if (isContactPageOpen) {
      const total = contactPageData.channels.length;
      if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
        e.preventDefault();
        closeContactPage();
      } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
        e.preventDefault();
        selectContactRow((selectedContactIndex + 1) % total);
      } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
        e.preventDefault();
        selectContactRow((selectedContactIndex - 1 + total) % total);
      } else if (e.key === "Enter" || e.key === " ") {
        const rows = contactPageEl?.querySelectorAll(".p3r-mail-row:not(.p3r-mail-row-empty)");
        if (rows && rows[selectedContactIndex]) {
          rows[selectedContactIndex].click();
        }
      }
      return;
    }

    const totalOpts = mainMenuData.options.length;
    if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
      e.preventDefault();
      setMenuIndex((selectedIndex + 1) % totalOpts);
    } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
      e.preventDefault();
      setMenuIndex((selectedIndex - 1 + totalOpts) % totalOpts);
    } else if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "b") {
      e.preventDefault();
      handleOptionConfirm(selectedIndex);
    } else if (e.key === "Escape" || e.key.toLowerCase() === "a") {
      playNavSFX(isStarted);
    }
  }

  onMount(() => {
    document.title = siteConfig.title;
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(() => loadAudioBuffers(), { timeout: 600 });
    } else {
      setTimeout(() => loadAudioBuffers(), 150);
    }

    const cleanupUnlocker = setupAudioUnlocker(({ shouldPlayMenuUtama }) => {
      if (isStarted && shouldPlayMenuUtama()) {
        playMenuUtamaSFX();
      }
      if (isStarted && !isProjectPageOpen && !isSkillPageOpen && !isAboutPageOpen && !isContactPageOpen) {
        if (hasSwitchedToLoop && loopVideoEl && loopVideoEl.paused) {
          loopVideoEl.play().catch(() => {});
        } else if (!hasSwitchedToLoop && introVideoEl && introVideoEl.paused) {
          introVideoEl.play().catch(() => {});
        }
      }
    });

    const urlParams = new URLSearchParams(window.location.search);
    const initialSelect = parseInt(urlParams.get("select"), 10);
    if (!isNaN(initialSelect) && initialSelect >= 0 && initialSelect < mainMenuData.options.length) {
      setMenuIndex(initialSelect, true);
    }

    const pageParam = urlParams.get("page");
    const idParam = urlParams.get("id");

    function skipToMenuState() {
      loadingVisible = false;
      isStarted = true;
      isLoaded = true;
      menuEntered = true;
      mainMenuRef?.switchToLoopVideo();
    }

    if (idParam) {
      const idx = projectsPageData.projects.findIndex((p) => p.id === idParam);
      skipToMenuState();
      isProjectPageOpen = true;
      selectedSlinkIndex = idx >= 0 ? idx : 0;
      if (projectPageEl) {
        projectPageEl.classList.add("active");
        projectPageEl.setAttribute("aria-hidden", "false");
        document.body.classList.add("project-screen-active");
      }
      openProjectDetail();
    } else if (pageParam === "project") {
      skipToMenuState();
      openProjectPage();
    } else if (pageParam === "skill" || pageParam === "skills") {
      skipToMenuState();
      const tabParam = urlParams.get("tab") || urlParams.get("cat");
      if (tabParam && skillsPageData.categories.some((t) => t.id === tabParam)) {
        currentSkillTab = tabParam;
      }
      openSkillPage();
    } else if (pageParam === "about") {
      skipToMenuState();
      openAboutPage();
    } else if (pageParam === "contact") {
      skipToMenuState();
      openContactPage();
    } else if (urlParams.get("skip_loading") === "1") {
      loadingVisible = false;
      enterExperience();
      mainMenuRef?.switchToLoopVideo();
    } else {
      startLoadingSequence();
    }

    const adSelector = '.server-footer-ad, [class*="server-footer-ad"], div[id*="server-footer-ad"]';
    const removeAdsIn = (root) => {
      if (!root || root.nodeType !== 1) return;
      if (root.matches && root.matches(adSelector)) {
        root.remove();
        return;
      }
      if (root.querySelectorAll) {
        root.querySelectorAll(adSelector).forEach((ad) => ad.remove());
      }
    };
    removeAdsIn(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) {
            removeAdsIn(node);
          }
        }
      }
    });
    if (document.body) {
      observer.observe(document.body, { childList: true });
    }

    const hoverMq =
      typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(hover: hover) and (pointer: fine)")
        : null;
    const handleHoverMqChange = (e) => {
      supportsFineHover = e.matches;
    };
    if (hoverMq) {
      supportsFineHover = hoverMq.matches;
      hoverMq.addEventListener("change", handleHoverMqChange);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (hoverPreloadTimer) clearTimeout(hoverPreloadTimer);
      if (hoverMq) hoverMq.removeEventListener("change", handleHoverMqChange);
      cleanupUnlocker();
      observer.disconnect();
      window.removeEventListener("keydown", handleKeyDown);
    };
  });
</script>

<LoadingScreen
  progress={loadingProgress}
  dismissed={loadingDismissed}
  visible={loadingVisible}
  ondismiss={() => {
    if (isLoaded) enterExperience();
  }}
/>

<MainMenu
  bind:this={mainMenuRef}
  bind:introVideoEl
  bind:loopVideoEl
  bind:hasSwitchedToLoop
  {selectedIndex}
  {menuEntered}
  {supportsFineHover}
  onselect={(idx) => setMenuIndex(idx)}
  onconfirm={handleOptionConfirm}
/>

<audio id="sfx-menu-utama-el" src="sfx/menu-utama.mp3" preload="none"></audio>
<audio id="sfx-navigation-el" src="sfx/navigation.wav" preload="none"></audio>
<audio id="sfx-close-menu-el" src="sfx/close-menu.mp3" preload="none"></audio>

<ProjectScreen
  bind:pageEl={projectPageEl}
  bind:videoEl={slinkBgVideo}
  bind:backBtnEl={slinkBackBtn}
  selectedIndex={selectedSlinkIndex}
  isOpen={isProjectPageOpen}
  isTransitioning={isWavyTransitionRunning}
  {supportsFineHover}
  headerAnimKey={projectHeaderKey}
  preloadVideo={preloadProjectVideo}
  onselect={selectSlinkCard}
  onconfirm={openProjectDetail}
  onclose={closeProjectPage}
/>

<ProjectDetailScreen
  bind:pageEl={detailPageEl}
  bind:videoEl={detailBgVideo}
  bind:backBtnEl={detailBackBtn}
  project={activeProject}
  headerAnimKey={detailHeaderKey}
  preloadVideo={preloadDetailVideo}
  onclose={closeProjectDetail}
/>

<SkillScreen
  bind:pageEl={skillPageEl}
  bind:videoEl={skillBgVideo}
  bind:backBtnEl={skillBackBtn}
  currentTab={currentSkillTab}
  headerAnimKey={skillHeaderKey}
  preloadVideo={preloadSkillVideo}
  onselecttab={setSkillTab}
  onprevtab={prevSkillTab}
  onnexttab={nextSkillTab}
  onclose={closeSkillPage}
/>

<AboutScreen
  bind:pageEl={aboutPageEl}
  bind:videoEl={aboutBgVideo}
  bind:backBtnEl={aboutBackBtn}
  headerAnimKey={aboutHeaderKey}
  preloadVideo={preloadAboutVideo}
  onclose={closeAboutPage}
/>

<ContactScreen
  bind:pageEl={contactPageEl}
  bind:videoEl={contactBgVideo}
  bind:backBtnEl={contactBackBtn}
  selectedIndex={selectedContactIndex}
  {supportsFineHover}
  preloadVideo={preloadContactVideo}
  onselect={selectContactRow}
  onclose={closeContactPage}
/>
