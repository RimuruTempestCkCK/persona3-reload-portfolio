/**
 * Data Halaman SKILLS
 * Daftar keahlian teknis, database/API/mobile, soft skills, dan bahasa dari CV Firdinal Juliandre.
 */

export const skillsPageData = {
  headerTitle: "SKILLS",
  backgroundVideo: "assets/makoto-wallpaper.mp4",
  backgroundVideoWebm: "assets/makoto-wallpaper.webm",
  backgroundPoster: "assets/makoto-wallpaper-poster.webp",
  defaultCategory: "backend",
  categories: [
    {
      id: "backend",
      code: "01",
      tabLabel: "WEB & BACKEND",
      groupTitle: "BACKEND & WEB DEVELOPMENT",
      skills: [
        { name: "C# & .NET Framework", level: 92 },
        { name: "ASP.NET MVC", level: 92 },
        { name: "PHP & Laravel", level: 90 },
        { name: "JavaScript", level: 86 },
        { name: "Golang (Gin Framework)", level: 82 }
      ]
    },
    {
      id: "data_mobile",
      code: "02",
      tabLabel: "DB, API & MOBILE",
      groupTitle: "DATABASE, API & MOBILE / AI",
      skills: [
        { name: "REST & SOAP API Integration", level: 92 },
        { name: "SQL Server", level: 90 },
        { name: "MySQL", level: 90 },
        { name: "Git, GitHub & Postman", level: 88 },
        { name: "Kotlin (Android)", level: 85 },
        { name: "Python (AI & Computer Vision)", level: 80 }
      ]
    },
    {
      id: "soft_skills",
      code: "03",
      tabLabel: "SOFT SKILLS",
      groupTitle: "PROFESSIONAL & SOFT SKILLS",
      skills: [
        { name: "Problem Solving", level: 92 },
        { name: "Teamwork & Collaboration", level: 92 },
        { name: "Analytical Thinking", level: 90 },
        { name: "Adaptability", level: 90 },
        { name: "Critical Thinking", level: 88 },
        { name: "Communication", level: 88 },
        { name: "Time Management", level: 88 }
      ]
    },
    {
      id: "languages",
      code: "04",
      tabLabel: "BAHASA",
      groupTitle: "LANGUAGE PROFICIENCY",
      skills: [
        { name: "Bahasa Indonesia", level: 100 },
        { name: "English", level: 80 }
      ]
    }
  ]
};
