/**
 * Data Halaman SKILLS
 * Daftar keahlian full-stack web, database/API/mobile, engineering/soft skills, dan bahasa Firdinal Juliandre.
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
      tabLabel: "FULL-STACK WEB",
      groupTitle: "WEB & FULL-STACK DEVELOPMENT",
      skills: [
        { name: "PHP (CodeIgniter 4 & Laravel)", level: 92 },
        { name: "JavaScript, React.js & Vite", level: 88 },
        { name: "C#, ASP.NET MVC & .NET", level: 90 },
        { name: "Golang (Gin Framework)", level: 82 },
        { name: "HTML5, CSS3 & Bootstrap 5", level: 90 }
      ]
    },
    {
      id: "data_mobile",
      code: "02",
      tabLabel: "DB, API & MOBILE",
      groupTitle: "DATABASE, API & MOBILE / AI",
      skills: [
        { name: "PostgreSQL & MS SQL Server", level: 92 },
        { name: "MySQL", level: 92 },
        { name: "REST API & Multi-Tenant Integration", level: 92 },
        { name: "Git, GitHub & Postman", level: 90 },
        { name: "Kotlin (Android)", level: 85 },
        { name: "Python (AI & Computer Vision)", level: 80 }
      ]
    },
    {
      id: "soft_skills",
      code: "03",
      tabLabel: "SOFT SKILLS",
      groupTitle: "ENGINEERING & SOFT SKILLS",
      skills: [
        { name: "Code Review, Audit & Refactoring", level: 92 },
        { name: "Problem Solving & Troubleshooting", level: 92 },
        { name: "Teamwork & Collaboration", level: 92 },
        { name: "Analytical & Critical Thinking", level: 90 },
        { name: "Adaptability", level: 90 },
        { name: "Communication & Time Management", level: 88 }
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
