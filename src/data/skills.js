/**
 * Data Halaman SKILLS
 * Ubah nama kategori tab, judul grup, serta daftar skill dan persentasenya (0-100).
 */

export const skillsPageData = {
  headerTitle: "SKILLS",
  backgroundVideo: "assets/makoto-wallpaper.mp4",
  backgroundVideoWebm: "assets/makoto-wallpaper.webm",
  backgroundPoster: "assets/makoto-wallpaper-poster.webp",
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
