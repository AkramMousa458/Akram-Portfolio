import type { NavItem, SocialLink } from "@/types";

export const profile = {
  name: "Akram Mousa",
  firstName: "Akram",
  lastName: "Mousa",
  email: "akrammousa458@gmail.com",
  openToOpportunities: true,
  resumePath: "/resume/Akram-Mousa-CV.pdf",
  photo: "/images/me.png",
  seo: {
    url: "https://akrammousa.dev",
    ogImage: "/images/og-image.svg",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/AkramMousa458",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/akram-mousa-29a83b206/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:akrammousa458@gmail.com",
    icon: "email",
  },
];
