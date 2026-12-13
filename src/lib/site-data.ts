export const SECTION_IDS = {
  home: "home",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  writing: "writing",
  contact: "contact",
} as const;

export const profile = {
  name: "Harmanpreet Singh",
  tag: "harman",
  title: "Backend Engineer · Java · C++ · Go · Python",
  tagline: "Backend & Distributed Systems",
  university: "University of Alberta",
  degree: "BSc Computer Science",
  location: "Edmonton, Canada",
  email: "harmanbofficial@gmail.com",
  github: "https://github.com/harmanD-MAX",
  linkedin: "https://www.linkedin.com/in/harmanp01",
  hindiQuote:
    "हारने का डर और जीतने की उम्मीद... इन दोनों के बीच जो एक टेंशन वाला वक़्त होता है ना... कमाल का होता है।",
};

export const skills = [
  {
    title: "Languages",
    items: ["Java", "C++", "Go", "Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    title: "Systems & data",
    items: [
      "Distributed systems",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "MongoDB",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Kubernetes",
      "Docker",
      "AWS",
      "Azure",
      "Firebase",
      "Cloudflare",
      "CI/CD",
      "GitHub Actions",
      "Linux",
      "Git",
    ],
  },
  {
    title: "Frameworks & AI",
    items: [
      "Spring Boot",
      ".NET / ASP.NET Core",
      "Node.js",
      "Express",
      "React",
      "Next.js",
      "Android",
      "Gemini",
      "Spring AI",
      "LLMs",
      "Diffusion models",
    ],
  },
  {
    title: "Engineering practice",
    items: [
      "Code reviews",
      "Unit and E2E testing",
      "Debugging",
      "Agile / Scrum",
    ],
  },
] as const;

export type ExperienceEntry = {
  role: string;
  company: string;
  duration: string;
  /** Path to the organization's logo in /public. */
  logo?: string;
  /** Show a live table of merged PRs from this allowlisted GitHub source. */
  mergedPrs?: { source: "meshery" | "volcano"; label: string };
  bullets: string[];
  /** Inline links rendered wherever their `text` appears inside a bullet. */
  links?: { text: string; href: string }[];
  certLink?: string;
  certText?: string;
};

export const experiences: ExperienceEntry[] = [
  {
    role: "Open-source contributor",
    company: "Meshery (CNCF)",
    duration: "Oct 2026 – Present",
    logo: "/assets/logos/meshery.svg",
    mergedPrs: { source: "meshery", label: "Meshery" },
    bullets: [
      "Contributing across the Go server and React UI for Meshery, the CNCF cloud-native infrastructure manager.",
      "Added timeout bounds and context propagation to Kubernetes cluster discovery so unreachable clusters fail cleanly instead of hanging (#23812).",
      "Deduplicated connection transfer lists and fixed active-environment state tracking in the Meshery UI (#23820).",
    ],
    links: [
      {
        text: "#23812",
        href: "https://github.com/meshery/meshery/pull/23812",
      },
      {
        text: "#23820",
        href: "https://github.com/meshery/meshery/pull/23820",
      },
    ],
  },
  {
    role: "Open-source contributor",
    company: "Volcano-sh (CNCF)",
    duration: "Jan 2026 – Present",
    logo: "/assets/logos/volcano.svg",
    mergedPrs: { source: "volcano", label: "Volcano" },
    bullets: [
      "Contributing Go fixes and tests to Volcano-sh, a CNCF batch scheduling engine for high-performance computing.",
      "Root-caused a Redis pipeline failure under LRU memory pressure that silently aborted GC batches to premature redis.Nil returns, and added a miniredis regression test (PR #281).",
      "Fixed container startup failures in non-default workspaces (PR #274).",
      "Separated test fixtures from workflow examples across the E2E scheduling test suite (PR #795).",
    ],
    links: [
      {
        text: "PR #281",
        href: "https://github.com/volcano-sh/agentcube/pull/281",
      },
      {
        text: "PR #274",
        href: "https://github.com/volcano-sh/agentcube/pull/274",
      },
      {
        text: "PR #795",
        href: "https://github.com/volcano-sh/kthena/pull/795",
      },
    ],
  },
  {
    role: "Software engineering intern",
    company: "La Connexional",
    duration: "Jan 2026 – Apr 2026",
    bullets: [
      "Built and maintained backend APIs for UNTAPPED, a production platform serving 500+ users across Alberta.",
      "Implemented endpoints for authentication, OAuth login, password resets, profile management, payment tracking, and invoicing.",
      "Added event hooks, scheduled reminders, and idempotent payment processing backed by integration tests.",
      "Shipped releases end to end with Docker, Git, and CI/CD pipelines.",
    ],
    certLink:
      "https://certificates.laconnexional.com/en/verify/28092057714046?ref=email",
    certText: "Verified certificate",
  },
];

export type ProjectEntry = {
  name: string;
  kicker: string;
  description: string;
  href: string;
  stack: string[];
  image?: string;
  /** Show a demo request control that opens an email draft. */
  demo?: boolean;
  award?: {
    label: string;
    links: { label: string; href: string }[];
  };
};

export const projects: ProjectEntry[] = [
  {
    name: "GeoScope",
    kicker: "Location intelligence platform",
    description:
      "Evaluates commercial sites using Google Maps Platform APIs and scoring models for foot traffic, safety, competition, and transit access. Includes 3D map visualizations and hourly traffic trends.",
    href: "https://github.com/harmanD-MAX/GeoScope",
    image: "/assets/projects/geoscope.webp",
    award: {
      label: "Awards",
      links: [
        {
          label: "GMP Hackathon 2025 Winner",
          href: "https://developers.google.com/profile/badges/events/gmp/hackathon/2025?u=110687617829643686175",
        },
        {
          label: "GMP Awards Nominee",
          href: "https://mapsplatform.google.com/awards/nominees/geoscope/",
        },
      ],
    },
    stack: [
      "Next.js 14",
      "TypeScript",
      "Google Maps API",
      "Three.js",
      "Tailwind CSS",
    ],
  },
  {
    name: "Lyra",
    kicker: "AI vocal studio",
    description:
      "Corrects pitch and timing on vocal takes and renders them in a trained voice via diffusion-based voice conversion. Exports studio stems and MIDI, with a Voice Lab, Google sign-in library, and low-resource Lite mode.",
    href: "https://github.com/harmanD-MAX/Lyra",
    demo: true,
    image: "/assets/projects/lyra.webp",
    stack: [
      "Python",
      "Seed-VC (Diffusion)",
      "RVC v2",
      "Whisper",
      "Firebase Auth",
      "Cloudflare D1",
      "Cloudflare R2",
    ],
  },
  {
    name: "ArenaNet",
    kicker: "Multiplayer game backend",
    description:
      "C++20 game backend for Unity and Godot covering login, friends, parties, lobbies, and matchmaking. Built on Asio async TCP with a custom binary protocol, PostgreSQL window-function ELO rankings, and Redis online tokens.",
    href: "https://github.com/harmanD-MAX/ArenaNet",
    image: "/assets/projects/arenanet.webp",
    stack: ["C++20", "Asio", "TCP/IP", "PostgreSQL", "Redis"],
  },
  {
    name: "TripWise",
    kicker: "AI travel planner",
    description:
      "Builds day-by-day itineraries from a destination, budget, and travel style. Uses a TSP solver over OSRM for route optimization, local-currency budget forecasts, issue flagging, and an in-app assistant.",
    href: "https://github.com/harmanD-MAX/TripWise",
    image: "/assets/projects/tripwise.webp",
    stack: [
      "Spring Boot 3",
      "Next.js 16",
      "Spring AI",
      "PostgreSQL",
      "AWS",
      "OSRM",
      "Clerk",
    ],
  },
  {
    name: "Echo",
    kicker: "Music streaming app",
    description:
      "Web music player backed by the YouTube catalog with search, playlists, likes, and share codes. Features a real-time canvas audio visualizer, Google sign-in, and Firestore-synced playback history.",
    href: "https://github.com/harmanD-MAX/Echo",
    image: "/assets/projects/echo.webp",
    stack: [
      "React 18",
      "Tailwind CSS",
      "Firebase",
      "Framer Motion",
      "YouTube Data API",
      "ReactPlayer",
    ],
  },
  {
    name: "Blueprint",
    kicker: "Repository architecture analyzer",
    description:
      "Analyzes any GitHub repository to generate dependency graphs, technical debt audits, and REST endpoint maps across ASP.NET Core, Spring Boot, Express, Flask, and FastAPI using LibGit2Sharp, Gemini, and Cytoscape.js.",
    href: "https://github.com/harmanD-MAX/Blueprint",
    image: "/assets/projects/blueprint.webp",
    stack: [
      ".NET 10",
      "React 19",
      "Gemini AI",
      "Astra DB",
      "SignalR",
      "Hangfire",
    ],
  },
  {
    name: "Mood Tracker",
    kicker: "Android social app",
    description:
      "University team-built Android application for logging mood entries with locations, timeline views, interactive maps, and a social feed synced in real time through Firebase.",
    href: "https://github.com/cmput301-w25/project-team_16",
    image: "/assets/projects/mood.webp",
    stack: [
      "Java",
      "Android Studio",
      "Firebase",
      "Google Maps API",
      "Spotify API",
    ],
  },
];

export const moreProjectsUrl =
  "https://github.com/harmanD-MAX?tab=repositories";
