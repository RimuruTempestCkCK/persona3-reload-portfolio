/**
 * Data Halaman CONTACT (MAIL UI)
 * Ubah email, link media sosial, dan teks yang ditampilkan di sini.
 */

export const contactPageData = {
  backgroundVideo: "assets/contact-bg.mp4",
  backgroundVideoWebm: "assets/contact-bg.webm",
  backgroundPoster: "assets/contact-bg-poster.webp",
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
