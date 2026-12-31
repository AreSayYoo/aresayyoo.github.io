// Featured projects. Curated from the GitHub API for AreSayYoo.
// Default filter: public, non-fork, non-archived. Edit this file to add,
// remove, or reorder cards. The site reads this file at build time and does
// not call the GitHub API at runtime.
//
// Explicitly requested extras:
// - ClearMic (public; exact repo name ClearMic)
// - Docklink (private; exact repo name Docklink). Card has no GitHub link.
//
// Excluded on purpose:
// - Other private repos
// - Forks (30-Days-Of-Python)
// - Empty repo FullStackPractice
// - This website repo (aresayyoo.github.io)
// - Anything owned by the dakcs organization

export const projects = [
  {
    slug: "fightforcast",
    name: "FightForcast",
    repo: "FightForcast",
    featured: true,
    privateRepo: false,
    summary:
      "A UFC PPV fight picker with sign-in, saved picks, and a leaderboard. Users choose winners and method of victory; the app stores those picks through a server API.",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "NextAuth",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/AreSayYoo/FightForcast",
    liveUrl: "https://fight-forecast.vercel.app",
  },
  {
    slug: "csg",
    name: "Covenant Sports Group",
    repo: "csg",
    featured: true,
    privateRepo: false,
    summary:
      "A responsive landing page for Covenant Sports Group, built as a first web presence with a highlight reel, logo, and social links.",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    githubUrl: "https://github.com/AreSayYoo/csg",
    liveUrl: "https://csg-zeta.vercel.app",
  },
  {
    slug: "shadesofgreen",
    name: "Shades of Green",
    repo: "shadesofgreen",
    featured: true,
    privateRepo: false,
    summary:
      "A lawn-care site for a small business, designed to be simple to use. It covers services, about, a photo carousel, and a contact form.",
    stack: ["Next.js", "React", "Bootstrap", "JavaScript"],
    githubUrl: "https://github.com/AreSayYoo/shadesofgreen",
    liveUrl: "https://shadesofgreen.vercel.app",
  },
  {
    slug: "docklink",
    name: "Docklink",
    repo: "Docklink",
    featured: true,
    privateRepo: true,
    summary:
      "A Mac-hosted Switch 2 remote-play prototype. It streams capture-card video to an iPhone or iPad player over WebRTC, with touch and controller input.",
    stack: [
      "Node.js",
      "JavaScript",
      "WebRTC",
      "Swift",
      "FFmpeg",
      "Tailscale",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "clearmic",
    name: "ClearMic",
    repo: "ClearMic",
    featured: true,
    privateRepo: false,
    summary:
      "A native macOS menu bar app that suppresses microphone noise locally with RNNoise and routes the processed signal through BlackHole.",
    stack: ["Swift", "SwiftUI", "C++", "CMake", "RNNoise", "Homebrew"],
    githubUrl: "https://github.com/AreSayYoo/ClearMic",
    liveUrl: null,
  },
  {
    slug: "nexus-mac",
    name: "NEXUS",
    repo: "nexus-mac",
    featured: true,
    privateRepo: false,
    summary:
      "A Mac Mini companion panel you can control from an iPad. It launches apps and workspaces, runs Shortcuts, and shares clipboard text on a trusted home network.",
    stack: ["Node.js", "JavaScript", "HTML", "CSS"],
    githubUrl: "https://github.com/AreSayYoo/nexus-mac",
    liveUrl: null,
  },
  {
    slug: "meethub",
    name: "MeetHub",
    repo: "homebrew-meethub",
    featured: true,
    privateRepo: false,
    summary:
      "A native SwiftUI meeting launcher for macOS. It reads calendar events, finds meeting links, and can join through Chrome, Edge, or Safari.",
    stack: ["Swift", "SwiftUI", "Homebrew"],
    githubUrl: "https://github.com/AreSayYoo/homebrew-meethub",
    liveUrl: null,
  },
  {
    slug: "python-restfulapi",
    name: "Python RESTful API",
    repo: "Python-RESTfulAPI",
    featured: true,
    privateRepo: false,
    summary:
      "A FastAPI CRUD service for a mock people list, with Pydantic validation and uv for the Python environment. Code only; there is no public demo.",
    stack: ["Python", "FastAPI", "Pydantic", "Uvicorn", "uv"],
    githubUrl: "https://github.com/AreSayYoo/Python-RESTfulAPI",
    liveUrl: null,
  },
  {
    slug: "my-office-setup",
    name: "My Office Setup",
    repo: "my-office-setup",
    featured: true,
    privateRepo: false,
    summary:
      "A static GitHub Pages site that lists work-from-home office gear, with client-side search and tag filters driven by a JSON file.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    githubUrl: "https://github.com/AreSayYoo/my-office-setup",
    liveUrl: "https://aresayyoo.github.io/my-office-setup/",
  },
  {
    slug: "shipboard",
    name: "Shipboard",
    repo: "shipboard",
    featured: true,
    privateRepo: false,
    summary:
      "A FastAPI to-do and project tracker for keeping work organized, with endpoints for projects, tasks, and progress.",
    stack: ["Python", "FastAPI", "pytest", "uv"],
    githubUrl: "https://github.com/AreSayYoo/shipboard",
    liveUrl: null,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
