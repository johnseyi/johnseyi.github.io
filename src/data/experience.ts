export type Role = {
  company: string;
  title: string;
  type?: string;
  period: string;
  location: string;
  points: string[];
  href?: string;
};

export type ExperienceGroup = { label: string; roles: Role[] };

/** Grouped by the kind of work, because several of these overlap in time. */
export const experience: ExperienceGroup[] = [
  {
    label: "Primary employment",
    roles: [
      {
        company: "Okelcor GmbH",
        title: "Software Engineer",
        type: "Full-time",
        period: "March 2026 – Present",
        location: "Munich, Germany · Remote",
        points: [
          "Building commerce, payment and mobile applications for a German B2B tyre exporter operating across international markets, as the sole software engineer.",
          "Work remotely with a team in Germany and partners in Ghana and Nigeria, from requirements through release and support.",
          "Responsible for payment integrations, access control and automated API regression testing.",
        ],
        href: "#okelcor",
      },
    ],
  },
  {
    label: "Project and contract work",
    roles: [
      {
        company: "Cinema platform in development",
        title: "Full-Stack Developer",
        period: "July 2026 – Present",
        location: "Kampala, Uganda",
        points: [
          "Collaborative two-person project building a multi-tenant cinema platform.",
          "Contribute to scheduling, pricing, seating, booking and offline ticketing.",
        ],
        href: "#cinema",
      },
      {
        company: "Vitorra Holdings Ltd",
        title: "Full-Stack Developer",
        type: "Contract",
        period: "May 2026 – Present",
        location: "Kampala, Uganda",
        points: [
          "Lead the move from a legacy React and Firebase site to Next.js, Laravel and PostgreSQL.",
          "Cover requirements analysis, platform architecture and implementation.",
        ],
        href: "#more-work",
      },
    ],
  },
  {
    label: "Volunteer",
    roles: [
      {
        company: "WellaPath",
        title: "Mobile and Platform Developer",
        type: "Volunteer",
        period: "March 2026 – Present",
        location: "Remote · Nigeria",
        points: ["Build the team's Flutter app for Android and iOS, and the automated testing behind it."],
        href: "#wellapath",
      },
    ],
  },
  {
    label: "Freelance",
    roles: [
      {
        company: "Humble Vessel Foundation",
        title: "Web Developer",
        type: "Freelance",
        period: "May – August 2025",
        location: "Uganda",
        points: [
          "Built a bilingual website with donation instructions by email and a way for clinic staff to match pledges to payments.",
        ],
        href: "#more-work",
      },
    ],
  },
];
