/**
 * ==========================================================================
 * Centralized Portfolio Data & Text Configuration
 * Edit all text, links, skills, projects, bio, and media paths here.
 * ==========================================================================
 */

export const siteConfig = {
  title: "Persona 3 Reload Pause Menu | Portfolio",
  description:
    "Pixel-perfect recreation of Persona 3 Reload's Pause Menu built with Svelte.",
  themeColor: "#001233",
  favicon: "assets/favicon.png",
  profileName: "FIRDINAL JULIANDRE",
  loadingTitle: "NOW LOADING"
};

export const hudText = {
  enterKey: "ENTER",
  escKey: "ESC",
  confirm: "Confirm",
  close: "Close",
  back: "Back",
  prev: "Prev",
  next: "Next"
};

export const mainMenuData = {
  introVideo: "assets/bg-intro.mp4",
  loopVideo: "assets/bg-loop.mp4",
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

export const projectsPageData = {
  headerTitle: "PROJECT",
  detailHeaderTitle: "PROJECT DETAIL",
  backgroundVideo: "assets/skills-bg.mp4",
  detailBackgroundVideo: "assets/makoto-wallpaper.mp4",
  defaultMetaBadge: "SYSTEM ARCHIVE // DUMMY DATA",
  demoButtonLabel: "EXPLORE DEMO",
  techStackHeading: "TECH STACK",
  specsHeading: "SPECIFICATIONS",
  specLabels: {
    status: "Status",
    category: "Category",
    year: "Year"
  },
  projects: [
    {
      id: "1",
      numeral: "I",
      title: "PROJECT 01",
      subtitle: "Dummy Project Description & Overview",
      metaBadge: "SYSTEM ARCHIVE // DUMMY DATA",
      tagline: "High-Fidelity Interface Prototype & Interactive Component System",
      desc1:
        "Project 01 is an experimental frontend showcase focused on micro-interactions, responsive fluidity, and game-inspired design aesthetics.",
      highlightsLabel: "Key Highlights:",
      desc2:
        "Built using modular architectures with hardware-accelerated transforms, crisp SVG vector assets, and synchronized audio feedback.",
      tags: [
        "HTML5",
        "Modern CSS",
        "Svelte / JavaScript",
        "Web Audio API",
        "P3R Engine"
      ],
      status: "Completed",
      category: "Frontend & UI Engineering",
      year: "2026",
      demoUrl: "#"
    },
    {
      id: "2",
      numeral: "II",
      title: "PROJECT 02",
      subtitle: "Dummy Project Description & Overview",
      metaBadge: "SYSTEM ARCHIVE // DUMMY DATA",
      tagline: "Dynamic Web Application & State-Driven Architecture",
      desc1:
        "Project 02 demonstrates complex client-side state handling, responsive data visualization, and streamlined user navigation flows.",
      highlightsLabel: "Key Highlights:",
      desc2:
        "Optimized rendering cycle, component reusability, accessibility compliant contrast ratios, and seamless mobile responsiveness.",
      tags: [
        "JavaScript / TypeScript",
        "Tailwind CSS",
        "REST API",
        "UI/UX Design"
      ],
      status: "Completed",
      category: "Web Application",
      year: "2026",
      demoUrl: "#"
    },
    {
      id: "3",
      numeral: "III",
      title: "PROJECT 03",
      subtitle: "Dummy Project Description & Overview",
      metaBadge: "SYSTEM ARCHIVE // DUMMY DATA",
      tagline: "Typography & Creative Design Playground",
      desc1:
        "Project 03 explores dynamic typographic manipulation, cut-out font rendering, and custom graphic rasterization algorithms.",
      highlightsLabel: "Key Highlights:",
      desc2:
        "Canvas rendering engine, instant preview generation, downloadable vector/PNG outputs, and interactive controls.",
      tags: [
        "HTML5 Canvas",
        "Typography Engine",
        "SVG Manipulation",
        "Modern CSS"
      ],
      status: "Completed",
      category: "Creative Tooling",
      year: "2026",
      demoUrl: "#"
    },
    {
      id: "4",
      numeral: "IV",
      title: "PROJECT 04",
      subtitle: "Dummy Project Description & Overview",
      metaBadge: "SYSTEM ARCHIVE // DUMMY DATA",
      tagline: "Simulation Engine & Interactive Testing Platform",
      desc1:
        "Project 04 is a testing simulator featuring real-time timers, adaptive score calculations, and high-contrast neumorphic UI palettes.",
      highlightsLabel: "Key Highlights:",
      desc2:
        "High-performance client-side calculation, local storage persistence, modular test question bank, and smooth analytics graphs.",
      tags: [
        "Web Architecture",
        "Neumorphism UI",
        "Analytics Grid",
        "Interactive Forms"
      ],
      status: "In Development",
      category: "Simulation & EdTech",
      year: "2026",
      demoUrl: "#"
    },
    {
      id: "5",
      numeral: "V",
      title: "PROJECT 05",
      subtitle: "Dummy Project Description & Overview",
      metaBadge: "SYSTEM ARCHIVE // DUMMY DATA",
      tagline: "Modern Agency Showcase & Performance-First Web Platform",
      desc1:
        "Project 05 is a high-performance modern web platform crafted with fluid animations, sleek dark-mode aesthetics, and clean architecture.",
      highlightsLabel: "Key Highlights:",
      desc2:
        "100/100 Lighthouse performance metrics, SEO-optimized markup, smooth scroll-triggered reveal animations, and minimal bundle size.",
      tags: [
        "Performance Optimization",
        "Responsive Design",
        "Modern Layouts",
        "CSS Grid"
      ],
      status: "Completed",
      category: "Creative Agency Platform",
      year: "2026",
      demoUrl: "#"
    }
  ]
};

export const skillsPageData = {
  headerTitle: "SKILLS",
  backgroundVideo: "assets/makoto-wallpaper.mp4",
  defaultCategory: "frontend",
  categories: [
    {
      id: "frontend",
      code: "01",
      tabLabel: "SKILL CAT 01",
      groupTitle: "TECHNICAL CATEGORY 01",
      skills: [
        { name: "Dummy Skill Item 01", level: 90 },
        { name: "Dummy Skill Item 02", level: 85 },
        { name: "Dummy Skill Item 03", level: 95 },
        { name: "Dummy Skill Item 04", level: 80 },
        { name: "Dummy Skill Item 05", level: 75 },
        { name: "Dummy Skill Item 06", level: 88 }
      ]
    },
    {
      id: "backend",
      code: "02",
      tabLabel: "SKILL CAT 02",
      groupTitle: "TECHNICAL CATEGORY 02",
      skills: [
        { name: "Dummy Skill Item 01", level: 85 },
        { name: "Dummy Skill Item 02", level: 80 },
        { name: "Dummy Skill Item 03", level: 88 },
        { name: "Dummy Skill Item 04", level: 75 },
        { name: "Dummy Skill Item 05", level: 92 },
        { name: "Dummy Skill Item 06", level: 78 }
      ]
    },
    {
      id: "ai",
      code: "03",
      tabLabel: "SKILL CAT 03",
      groupTitle: "TECHNICAL CATEGORY 03",
      skills: [
        { name: "Dummy Skill Item 01", level: 90 },
        { name: "Dummy Skill Item 02", level: 82 },
        { name: "Dummy Skill Item 03", level: 85 },
        { name: "Dummy Skill Item 04", level: 80 },
        { name: "Dummy Skill Item 05", level: 84 }
      ]
    },
    {
      id: "languages",
      code: "04",
      tabLabel: "SKILL CAT 04",
      groupTitle: "TECHNICAL CATEGORY 04",
      skills: [
        { name: "Dummy Proficiency 01", level: 95 },
        { name: "Dummy Proficiency 02", level: 85 },
        { name: "Dummy Proficiency 03", level: 90 },
        { name: "Dummy Proficiency 04", level: 80 }
      ]
    }
  ]
};

export const aboutPageData = {
  headerTitle: "ABOUT",
  backgroundVideo: "assets/about-bg.mp4",
  photo: "assets/profile.jpg",
  photoAlt: "Firdinal Juliandre",
  name: "FIRDINAL JULIANDRE",
  role: "",
  paragraphs: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
    "Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra."
  ],
  quote: {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  }
};

export const contactPageData = {
  backgroundVideo: "assets/contact-bg.mp4",
  watermark: "MAIL",
  emptySlotText: "No Message",
  channels: [
    {
      id: "gmail",
      sender: "Gmail",
      displayText: "rimurudotcom@gmail.com",
      href: "mailto:rimurudotcom@gmail.com",
      newTab: false,
      themeClass: "p3r-mail-gmail",
      ariaLabel: "Email via Gmail"
    },
    {
      id: "linkedin",
      sender: "LinkedIn",
      displayText: "linkedin.com/in/firdinal-juliandre",
      href: "https://linkedin.com/in/firdinal-juliandre",
      newTab: true,
      themeClass: "p3r-mail-linkedin",
      ariaLabel: "LinkedIn Profile"
    },
    {
      id: "instagram",
      sender: "Instagram",
      displayText: "@ajogalehlauak",
      href: "https://instagram.com/ajogalehlauak",
      newTab: true,
      themeClass: "p3r-mail-instagram",
      ariaLabel: "Instagram Profile"
    },
    {
      id: "github",
      sender: "GitHub",
      displayText: "github.com/RimuruTempestCkCK",
      href: "https://github.com/RimuruTempestCkCK",
      newTab: true,
      themeClass: "p3r-mail-github",
      ariaLabel: "GitHub Profile"
    }
  ]
};
