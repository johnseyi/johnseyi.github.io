export type SkillGroup = { title: string; items: string[]; usedIn: string };

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "Dart", "SQL", "Python (basic)"],
    usedIn: "TypeScript and PHP at Okelcor and Century Cinemax. Dart for WellaPath.",
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Responsive design", "Accessibility"],
    usedIn: "The Okelcor storefront and Vitorra Holdings.",
  },
  {
    title: "Backend",
    items: ["Laravel", "Node.js", "REST APIs", "Authentication", "Background jobs"],
    usedIn: "The Okelcor API and Century Cinemax queues.",
  },
  {
    title: "Mobile",
    items: ["Flutter", "React Native", "Expo", "Progressive web apps", "Offline-first"],
    usedIn: "WellaPath, Okelcor Ops and Okelcor Partner.",
  },
  {
    title: "Data",
    items: ["PostgreSQL", "Redis", "Supabase", "IndexedDB"],
    usedIn: "Century Cinemax, Healthy Steps and Okelcor Partner.",
  },
  {
    title: "Infrastructure",
    items: ["Docker", "GitHub Actions", "AWS", "Vercel", "Railway"],
    usedIn: "Docker for Century Cinemax. GitHub Actions for WellaPath and this site.",
  },
  {
    title: "Payments and integrations",
    items: ["Stripe", "Adyen", "Airtel Money", "MTN Mobile Money"],
    usedIn: "Stripe and Adyen at Okelcor. Airtel Money instructions for Humble Vessel. MTN flow in the Chicken Tonight prototype.",
  },
  {
    title: "Security",
    items: ["Role-based access", "OAuth", "JWT", "Two-factor authentication", "Secure storage"],
    usedIn: "Okelcor sign-in and permissions, and secure token storage in Okelcor Ops.",
  },
];
