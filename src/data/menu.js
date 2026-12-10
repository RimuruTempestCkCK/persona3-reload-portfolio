/**
 * Data Menu Utama (Main Menu) & Video Background Intro/Loop
 */

export const mainMenuData = {
  introVideo: "assets/bg-intro.mp4",
  introVideoWebm: "assets/bg-intro.webm",
  introPoster: "assets/bg-intro-poster.webp",
  loopVideo: "assets/bg-loop.mp4",
  loopVideoWebm: "assets/bg-loop.webm",
  loopPoster: "assets/bg-loop-poster.webp",
  colors: ["fill-button-1", "fill-button-2", "fill-button-3"],
  options: [
    {
      id: "project",
      name: "PROJECT",
      rotation: -20,
      zIndex: 1,
      offsetX: -40,
      offsetY: 25,
      fontSize: "5.15rem",
      bannerScaleX: 1.07,
      bannerScaleY: 3.35
    },
    {
      id: "skill",
      name: "SKILLS",
      rotation: -12,
      zIndex: 2,
      offsetX: -65,
      offsetY: 30,
      fontSize: "4.55rem",
      bannerScaleX: 0.96,
      bannerScaleY: 3.05
    },
    {
      id: "about",
      name: "ABOUT",
      rotation: -4,
      zIndex: 3,
      offsetX: -80,
      offsetY: 35,
      fontSize: "4.85rem",
      bannerScaleX: 1.02,
      bannerScaleY: 3.25
    },
    {
      id: "contact",
      name: "CONTACT",
      rotation: 5,
      zIndex: 4,
      offsetX: -85,
      offsetY: 40,
      fontSize: "4.65rem",
      bannerScaleX: 1.04,
      bannerScaleY: 3.2
    }
  ]
};
