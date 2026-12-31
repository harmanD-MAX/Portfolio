export const SECTION_IDS = {
  home: "home",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
} as const;

export const profile = {
  name: "Harman",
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
  language: string;
  id: string;
  award?: {
    label: string;
    links: { label: string; href: string }[];
  };
};

export const projects: ProjectEntry[] = [
  {
    id: "geoscope",
    language: "TypeScript",
    name: "GeoScope",
    kicker: "Location intelligence platform",
    description:
      "GeoScope helps small businesses choose where to open. It scores locations on foot traffic, transit, safety, and competition, then shows hourly trends on a 3D map.",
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
          label: "Best of Finance · 1st place & Top Fan Vote",
          href: "https://mapsplatform.google.com/resources/blog/announcing-the-winners-of-the-first-annual-google-maps-platform-awards/",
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
    id: "blueprint",
    language: "C#",
    name: "Blueprint",
    kicker: "Repository architecture analyzer",
    description:
      "Turn a GitHub repository into a dependency graph. Blueprint maps API routes and uses Gemini to document the code and flag technical debt.",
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
    id: "tripwise",
    language: "Java",
    name: "TripWise",
    kicker: "AI travel planner",
    description:
      "TripWise turns a budget and destination into a daily itinerary. A route solver orders stops using real travel times and estimates costs in local currency.",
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
    id: "arenanet",
    language: "C++",
    name: "ArenaNet",
    kicker: "Multiplayer game backend",
    description:
      "A multiplayer backend for Unity and Godot. I built matchmaking over async TCP, tracked online players with Redis, and ranked them with PostgreSQL window functions.",
    href: "https://github.com/harmanD-MAX/ArenaNet",
    image: "/assets/projects/arenanet.webp",
    stack: ["C++20", "Asio", "TCP/IP", "PostgreSQL", "Redis"],
  },
  {
    id: "echo",
    language: "JavaScript",
    name: "Echo",
    kicker: "Music streaming app",
    description:
      "A music player with shareable playlists, a live audio visualizer, and playback history synced across devices through Firestore.",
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
    id: "mood",
    language: "Java",
    name: "Mood Tracker",
    kicker: "Android social app",
    description:
      "An Android app our team built to log moods, map entries, and share updates in a live Firebase feed. We covered core flows with unit and UI tests.",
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
  {
    id: "lyra",
    language: "Python",
    name: "Lyra",
    kicker: "AI vocal studio",
    description:
      "A vocal studio for correcting pitch and timing, converting voices with diffusion models, and exporting stems and MIDI.",
    href: "https://github.com/harmanD-MAX/Lyra",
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
];

export const moreProjectsUrl =
  "https://github.com/harmanD-MAX?tab=repositories";

export const contributions = [
  {
    href: "https://github.com/meshery/meshery/pull/23820",
    title: "Fix duplicate connections and active environment selection",
    area: "React UI",
    merged: "Nov 17, 2026",
    added: 440,
    removed: 43,
    files: 4,
  },
  {
    href: "https://github.com/meshery/meshery/pull/23812",
    title: "Bound Kubernetes discovery with timeouts and cancellation",
    area: "Go server",
    merged: "Nov 17, 2026",
    added: 164,
    removed: 15,
    files: 4,
  },
  {
    href: "https://github.com/meshery/meshery/pull/23263",
    title: "Exclude deleted connections from environment queries",
    area: "Go server",
    merged: "Nov 11, 2026",
    added: 426,
    removed: 15,
    files: 2,
  },
  {
    href: "https://github.com/volcano-sh/agentcube/pull/343",
    title: "Respect custom idle timeouts during garbage collection",
    area: "AgentCube",
    merged: "May 25, 2026",
    added: 96,
    removed: 12,
    files: 2,
  },
  {
    href: "https://github.com/volcano-sh/agentcube/pull/341",
    title: "Correct the HTTP status comment in the router",
    area: "AgentCube",
    merged: "May 19, 2026",
    added: 1,
    removed: 1,
    files: 1,
  },
  {
    href: "https://github.com/volcano-sh/agentcube/pull/274",
    title: "Create and select the workspace at container startup",
    area: "AgentCube",
    merged: "Apr 17, 2026",
    added: 163,
    removed: 21,
    files: 7,
  },
  {
    href: "https://github.com/volcano-sh/agentcube/pull/281",
    title: "Keep Redis cleanup running when a key disappears",
    area: "AgentCube",
    merged: "Apr 17, 2026",
    added: 39,
    removed: 1,
    files: 2,
  },
  {
    href: "https://github.com/volcano-sh/kthena/pull/795",
    title: "Separate router test fixtures from workflow examples",
    area: "Kthena",
    merged: "Mar 4, 2026",
    added: 557,
    removed: 27,
    files: 24,
  },
];

export const contributionLinks = [
  "https://github.com/pulls?q=is%3Apr%20author%3AharmanD-MAX%20org%3Ameshery",
  "https://github.com/pulls?q=is%3Apr%20author%3Ahrmn3s%20org%3Avolcano-sh",
];
