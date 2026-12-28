import type { Link } from "./types";

export const profile = {
  name: "John Oluwaseyi",
  role: "Full-Stack Software Developer",
  location: "Based in Kampala, Uganda",
  availability: "Open to international remote work and relocation",
  intro:
    "I build web and mobile applications for businesses across Germany, Uganda and Nigeria, specialising in payment infrastructure, offline-first applications and backend systems.",
  email: "leojohnseyi@gmail.com",
  github: "https://github.com/johnseyi",
  linkedin: "https://www.linkedin.com/in/johnoluwaseyi/",
};

/**
 * The address stays the same when the CV is replaced, so links already shared keep working.
 * Set `cv` to null to hide every download button.
 */
export const cv: { href: string; filename: string } | null = {
  href: "/John-Oluwaseyi-CV.pdf",
  filename: "Ayodele-John-Oluwaseyi-CV.pdf",
};

export const facts = [
  { label: "Now", value: "Building software for Okelcor GmbH, a German B2B exporter serving more than 40 countries" },
  { label: "Core stack", value: "TypeScript, React, Next.js, Laravel, Flutter and React Native" },
  { label: "Time zone", value: "UTC+3, close to European working hours" },
];

export const navLinks: Link[] = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const about = [
  "I'm a full-stack software developer in Kampala, Uganda. I work across web, mobile and backend systems, and I've built software for organisations in Germany, Nigeria and Uganda.",
  "My background in networking and cybersecurity shapes how I approach reliability, access control and data handling. I tend to ask how something will fail before I ask how it will look.",
  "The problems I enjoy most involve unreliable connections, payments and the daily operations of a business: a sale recorded without signal, a tax service that is slow to answer, a document pack someone used to assemble by hand.",
];

export const education = [
  { award: "BSc Networking and Cybersecurity", school: "ISBAT University, Kampala", period: "2023 – 2026" },
  { award: "Diploma in Cybersecurity", school: "AltSchool Africa", period: "2024 – 2025" },
];
