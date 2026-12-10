/**
 * Data Halaman PROJECT & PROJECT DETAIL
 * Tambah, hapus, atau ubah daftar project di array `projects`.
 */

export const projectsPageData = {
  headerTitle: "PROJECT",
  detailHeaderTitle: "PROJECT DETAIL",
  backgroundVideo: "assets/skills-bg.mp4",
  backgroundVideoWebm: "assets/skills-bg.webm",
  backgroundPoster: "assets/skills-bg-poster.webp",
  detailBackgroundVideo: "assets/makoto-wallpaper.mp4",
  detailBackgroundVideoWebm: "assets/makoto-wallpaper.webm",
  detailBackgroundPoster: "assets/makoto-wallpaper-poster.webp",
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
