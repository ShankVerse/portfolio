/**
 * ============================================================================
 * PLAYER CONFIG — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit this file to customize every piece of text, project, skill node,
 * achievement, and social link across the entire portfolio.
 *
 * Pre-filled with M. Shashank (ShankVerse)'s authentic GitHub portfolio data.
 * Replace any field below (e.g., YouTube URL) whenever you want to update it.
 */

export type QuestRank = "S-RANK" | "A-RANK" | "B-RANK";
export type QuestCategory = "UNITY / C#" | "FULL-STACK WEB";

export interface QuestItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: QuestCategory;
  rank: QuestRank;
  status: string;
  year: string;
  summary: string;
  highlights: string[];
  loadout: string[];
  accent: "cyan" | "amber" | "magenta";
  previewType: "flappy" | "prism" | "rivalry";
  liveUrl: string;
  sourceUrl: string;
  extraLinks?: { label: string; url: string }[];
  creditNote?: string;
}

export type SkillBranch = "CORE" | "FRONTEND" | "BACKEND" | "TOOLS";

export interface SkillNode {
  id: string;
  label: string;
  branch: SkillBranch;
  rank: "MASTER" | "ADVANCED" | "PROFICIENT" | "EXPLORING";
  xp: string;
  /** Percentage position inside the 1000x560 SVG skill tree canvas */
  x: number;
  y: number;
  tools: string[];
  description: string;
  connections: string[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  tier: "CYAN" | "GOLD" | "MAGENTA";
}

export interface PlayerConfig {
  identity: {
    gamertag: string;
    fullName: string;
    roleTitle: string;
    statusBadge: string;
    location: string;
    college: string;
    yearLabel: string;
    email: string;
    youtubeLabel: string;
    /** Replace with your real YouTube handle URL when ready */
    youtubeUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    legacyPortfolioUrl: string;
    tagline: string;
    bioParagraphs: string[];
  };
  heroStats: { label: string; value: string; accent?: "cyan" | "amber" | "magenta" }[];
  profileStats: { label: string; value: string; sub: string }[];
  featuredWin: {
    badge: string;
    title: string;
    subtitle: string;
    detail: string;
  };
  quests: QuestItem[];
  skillBranches: { id: SkillBranch; label: string; color: string }[];
  skills: SkillNode[];
  achievements: Record<string, AchievementDef>;
  socials: { id: "email" | "github" | "linkedin" | "youtube" | "live"; label: string; handle: string; url: string; copyValue?: string }[];
}

export const playerConfig: PlayerConfig = {
  // ── 1. IDENTITY & PROFILE ──────────────────────────────────────────────────
  identity: {
    gamertag: "SHANKVERSE",
    fullName: "Muppa Shashank",
    roleTitle: "INDIE GAME DEV · UNITY 6 & C#",
    statusBadge: "ONLINE · OPEN TO COLLAB",
    location: "Hyderabad, India",
    college: "BVRIT Narsapur",
    yearLabel: "2nd-Year B.Tech CSE",
    email: "shankgamer999@gmail.com",
    youtubeLabel: "Shank Gamer",
    youtubeUrl: "https://youtube.com/@YOUR_SHANK_GAMER_HANDLE", // <-- swap your handle
    githubUrl: "https://github.com/ShankVerse",
    linkedinUrl: "https://www.linkedin.com/in/muppa-shashank-b93238436/",
    legacyPortfolioUrl: "https://shankverse.github.io/portfolio/",
    tagline:
      "BUILD · PLAY · REPEAT — crafting 2D / 2.5D Unity games with spring-driven Liquid Glass feel, plus two shipped full-stack web games.",
    bioParagraphs: [
      "I'm Muppa Shashank (ShankVerse), a 2nd-year B.Tech CSE student at BVRIT Narsapur, Hyderabad. I love learning how code, design, and gameplay come together — building tactile 2D & 2.5D games in Unity 6 & C# with custom flap physics, procedural spawning, iOS-inspired Liquid Glass UI, and automated WebGL, Android, and Windows CI/CD builds.",
      "Outside Unity, I run the Shank Gamer YouTube gaming channel, explore Godot, and shipped two full-stack web games — Prism Rush and RIVALRY: The Campus Wars (1st Prize at st.HACKATHON 2026 in 12 hours). I'm open to connecting with fellow developers, learning from new people, and exploring hackathon opportunities.",
    ],
  },

  // ── 2. HERO & PROFILE TELEMETRY ────────────────────────────────────────────
  heroStats: [
    { label: "QUESTS LIVE", value: "03", accent: "cyan" },
    { label: "HACKATHON", value: "1ST PRIZE", accent: "amber" },
    { label: "MAIN ENGINE", value: "UNITY 6" },
    { label: "PLATFORMS", value: "WEB·APK·WIN", accent: "magenta" },
  ],

  profileStats: [
    { label: "CLASS", value: "Indie Dev", sub: "2D / 2.5D Gameplay" },
    { label: "ENGINE", value: "Unity 6", sub: "C# · Physics · UI" },
    { label: "RANK", value: "Lvl. 02", sub: "B.Tech CSE · BVRIT" },
    { label: "BASE", value: "HYD, IN", sub: "Student Tribe Champ" },
  ],

  featuredWin: {
    badge: "1ST",
    title: "st.HACKATHON 2026 CHAMPION",
    subtitle: "Student Tribe · Hyderabad",
    detail: "Won 1st Prize building RIVALRY: The Campus Wars in 12 hours (team of two with Bhavya Sri).",
  },

  // ── 3. QUEST LOG (ALL AUTHENTIC GITHUB PROJECTS) ───────────────────────────
  quests: [
    {
      id: "flappy-fly",
      code: "MISSION // 001",
      title: "FLAPPY FLY — SKY EDITION",
      subtitle: "Unity 6 · C# Endless Arcade Flyer",
      category: "UNITY / C#",
      rank: "S-RANK",
      status: "LIVE · v2.1.1",
      year: "2026",
      summary:
        "Flagship 2D endless arcade flyer built in Unity 6 (6000.6.12f1) with C#. Features multi-layer Liquid Glass UI, underdamped spring transitions, dynamic Morning → Sunset → Twilight → Dawn parallax skies, procedural audio & particle juice, and automated GameCI builds.",
      highlights: [
        "Custom 2D rigidbody flap physics, procedural obstacle spawning & persistent high-score tracking",
        "Cross-platform WebGL, Android APK (ARM64/ARMv7), and Windows 64-bit ZIP via GameCI",
        "Responsive landscape safe-area fitting (16:9 to 21:9) & full settings modal with springs",
      ],
      loadout: ["Unity 6", "C#", "2D Physics", "WebGL", "Android", "Windows", "GameCI"],
      accent: "cyan",
      previewType: "flappy",
      liveUrl: "https://flappy-fly-sooty.vercel.app",
      sourceUrl: "https://github.com/ShankVerse/FLAPPY_FLY-game",
      extraLinks: [
        {
          label: "APK",
          url: "https://github.com/ShankVerse/FLAPPY_FLY-game/releases/latest/download/FlappyBird.apk",
        },
        {
          label: "WIN ZIP",
          url: "https://github.com/ShankVerse/FLAPPY_FLY-game/releases/latest/download/FlappyBird-Windows.zip",
        },
      ],
    },
    {
      id: "prism-rush",
      code: "MISSION // 002",
      title: "PRISM RUSH",
      subtitle: "Full-Stack Web Game · Reflex & Combo Arcade",
      category: "FULL-STACK WEB",
      rank: "S-RANK",
      status: "LIVE · v2.0.0",
      year: "2026",
      summary:
        "Full-stack Liquid Glass reflex & combo arcade game powered by React 19, Vite, Express 5, SQLite (node:sqlite), and Vercel. Ships 7 distinct game modes, precision timing rings, procedural Web Audio synth, Google Sign-In, rival duels, leaderboards, and desktop/mobile packaging.",
      highlights: [
        "7 modes: Blitz, Survival, Daily Seed, One Life, Puzzle, Rhythm Rush & Adaptive Practice",
        "Refresh-safe run auto-save, ghost pace bar, evolutions, fusions & boss waves",
        "Packaged across Web PWA, Windows Electron (.exe), and Android Capacitor (.apk)",
      ],
      loadout: ["React 19", "Vite", "Express 5", "SQLite", "Vercel", "Electron", "Capacitor"],
      accent: "magenta",
      previewType: "prism",
      liveUrl: "https://prism-rush-alpha.vercel.app",
      sourceUrl: "https://github.com/ShankVerse/prism-rush",
      extraLinks: [
        {
          label: "WIN .EXE",
          url: "https://github.com/ShankVerse/prism-rush/releases/latest/download/Prism-Rush-Portable.exe",
        },
        {
          label: "APK",
          url: "https://github.com/ShankVerse/prism-rush/releases/latest/download/Prism-Rush-Android.apk",
        },
      ],
    },
    {
      id: "rivalry",
      code: "MISSION // 003",
      title: "RIVALRY: THE CAMPUS WARS",
      subtitle: "Full-Stack Web Game · Hackathon Winner",
      category: "FULL-STACK WEB",
      rank: "A-RANK",
      status: "1ST PRIZE · LIVE",
      year: "2026",
      summary:
        "1st Prize winning project at Student Tribe's st.HACKATHON 2026 (Hyderabad). Turns campus pride across 12 Hyderabad colleges into a living hex territory war with 8 quick skill minigames, the Revenge Protocol, squads, and real-time Socket.IO duel rooms.",
      highlights: [
        "Built in 12 hours by a team of two (game feel & reward systems by Shashank)",
        "8 distinct minigames across Speed, Logic, Memory, Chaos, and Blind Defuse",
        "Real-time Socket.IO rooms hosted on Render with React/Vite/Tailwind on Vercel",
      ],
      loadout: ["React", "Vite", "Tailwind CSS", "Socket.IO", "Vercel", "Render"],
      accent: "amber",
      previewType: "rivalry",
      liveUrl: "https://rivalry-campus-wars-hqng.vercel.app",
      sourceUrl: "https://github.com/ShankVerse/rivalry-campus-wars",
      creditNote: "Team of 2 with Bhavya Sri (@bhavya1101-cse) — platform by Bhavya, game feel & rewards by Shashank.",
      extraLinks: [
        {
          label: "UPSTREAM",
          url: "https://github.com/bhavya1101-cse/rivalry-campus-wars",
        },
      ],
    },
  ],

  // ── 4. INTERACTIVE RPG SKILL TREE ──────────────────────────────────────────
  skillBranches: [
    { id: "CORE", label: "GAME DEV & CORE", color: "#00F0FF" },
    { id: "FRONTEND", label: "FRONTEND & UI", color: "#FF2A85" },
    { id: "BACKEND", label: "BACKEND & DATA", color: "#FFB800" },
    { id: "TOOLS", label: "TOOLS & CI/CD", color: "#7C8BFF" },
  ],

  skills: [
    // CORE / GAME DEV
    {
      id: "unity",
      label: "Unity 6",
      branch: "CORE",
      rank: "ADVANCED",
      xp: "Primary Engine",
      x: 17,
      y: 22,
      tools: ["Unity 6", "2D/2.5D", "WebGL", "Android Build", "URP 2D"],
      description: "Primary engine for building responsive arcade games, parallax skies, particle FX, and multi-platform exports.",
      connections: ["csharp", "godot", "gameci"],
    },
    {
      id: "csharp",
      label: "C#",
      branch: "CORE",
      rank: "ADVANCED",
      xp: "Core Gameplay",
      x: 14,
      y: 52,
      tools: ["Gameplay Loops", "Physics2D", "Spring UI", "Audio FX"],
      description: "Writes clean gameplay controllers, procedural UI animators, deterministic resets, and editor build scripts.",
      connections: ["unity", "cpp-java", "python"],
    },
    {
      id: "godot",
      label: "Godot",
      branch: "CORE",
      rank: "EXPLORING",
      xp: "Side Quest",
      x: 28,
      y: 44,
      tools: ["2D Nodes", "Lightweight Prototypes"],
      description: "Actively exploring Godot for rapid indie prototyping alongside my primary Unity workflow.",
      connections: ["unity"],
    },
    {
      id: "cpp-java",
      label: "C++ / Java",
      branch: "CORE",
      rank: "PROFICIENT",
      xp: "B.Tech CSE",
      x: 19,
      y: 79,
      tools: ["OOP", "Data Structures", "Algorithms"],
      description: "Strong computer science foundations powering problem solving, memory intuition, and clean software design.",
      connections: ["csharp", "python"],
    },
    {
      id: "python",
      label: "Python",
      branch: "CORE",
      rank: "PROFICIENT",
      xp: "Automation",
      x: 34,
      y: 75,
      tools: ["Scripting", "Tooling", "CS Basics"],
      description: "Go-to scripting language for quick utilities, prototyping logic, and coursework automation.",
      connections: ["csharp", "cpp-java", "node-express"],
    },

    // FRONTEND
    {
      id: "react",
      label: "React 19",
      branch: "FRONTEND",
      rank: "ADVANCED",
      xp: "Web Games",
      x: 52,
      y: 26,
      tools: ["React 19", "Hooks", "Canvas 2D", "State Architecture"],
      description: "Powers both Prism Rush and RIVALRY with silky 60fps UI updates, spring modals, and interactive game loops.",
      connections: ["typescript", "tailwind", "vite", "node-express"],
    },
    {
      id: "typescript",
      label: "TypeScript / JS",
      branch: "FRONTEND",
      rank: "ADVANCED",
      xp: "Full-Stack",
      x: 47,
      y: 52,
      tools: ["ES2022", "Web Audio API", "Seeded PRNG", "Type Safety"],
      description: "Builds deterministic game engines, procedural Web Audio synthesizers, and clean frontend/backend modules.",
      connections: ["react", "node-express"],
    },
    {
      id: "tailwind",
      label: "Tailwind / CSS",
      branch: "FRONTEND",
      rank: "ADVANCED",
      xp: "Glass & Motion",
      x: 63,
      y: 53,
      tools: ["Tailwind v4", "Liquid Glass", "Keyframes", "Responsive"],
      description: "Crafts tactile frosted glassmorphism, neon light effects, compositor animations, and mobile-first layouts.",
      connections: ["react", "vite"],
    },
    {
      id: "vite",
      label: "Vite / Next.js",
      branch: "FRONTEND",
      rank: "PROFICIENT",
      xp: "App Bundling",
      x: 60,
      y: 17,
      tools: ["Vite 6", "Next.js App Router", "Framer Motion", "PWA"],
      description: "Fast HMR workflows, modern static/SSR delivery, and silky Framer Motion transitions.",
      connections: ["react", "tailwind", "vercel"],
    },

    // BACKEND & DATA
    {
      id: "node-express",
      label: "Node / Express",
      branch: "BACKEND",
      rank: "PROFICIENT",
      xp: "Game APIs",
      x: 56,
      y: 76,
      tools: ["Node 24", "Express 5", "Socket.IO", "REST APIs"],
      description: "Builds lightweight APIs for leaderboards, HMAC sessions, rival duels, and real-time multiplayer rooms.",
      connections: ["python", "typescript", "react", "sqlite"],
    },
    {
      id: "sqlite",
      label: "SQLite",
      branch: "BACKEND",
      rank: "PROFICIENT",
      xp: "Persistence",
      x: 74,
      y: 78,
      tools: ["node:sqlite", "Schema Migrations", "Leaderboards"],
      description: "Zero-config embedded database backing player stats, XP milestones, daily streaks, and run history in Prism Rush.",
      connections: ["node-express", "vercel"],
    },

    // TOOLS & CI/CD
    {
      id: "git",
      label: "Git & GitHub",
      branch: "TOOLS",
      rank: "ADVANCED",
      xp: "Workflows",
      x: 82,
      y: 19,
      tools: ["Branches & PRs", "Releases", "Pages", "Repo Hygiene"],
      description: "Clean branch/PR collaboration, semantic versioned releases, and automated asset distribution.",
      connections: ["gameci", "vercel"],
    },
    {
      id: "gameci",
      label: "GitHub Actions",
      branch: "TOOLS",
      rank: "ADVANCED",
      xp: "CI/CD Pipelines",
      x: 84,
      y: 38,
      tools: ["GameCI", "unity-builder", "Android APK", "Windows ZIP"],
      description: "Automates cloud Unity & Capacitor builds on every tag/push to ship playable APKs, EXEs, and WebGL builds.",
      connections: ["unity", "git", "vercel"],
    },
    {
      id: "vercel",
      label: "Vercel / Pkg",
      branch: "TOOLS",
      rank: "PROFICIENT",
      xp: "Shipping",
      x: 85,
      y: 66,
      tools: ["Vercel", "Electron", "Capacitor", "Render"],
      description: "Deploys instant live demos globally and packages web games into installable Windows and Android builds.",
      connections: ["vite", "sqlite", "git", "gameci"],
    },
  ],

  // ── 5. ACHIEVEMENTS ────────────────────────────────────────────────────────
  achievements: {
    FIRST_BOOT: {
      id: "FIRST_BOOT",
      title: "Player Connected",
      description: "Entered the SHANKVERSE tactical lobby.",
      xpReward: 50,
      tier: "CYAN",
    },
    LORE_MASTER: {
      id: "LORE_MASTER",
      title: "Lore Master",
      description: "Inspected 3+ missions in the Quest Log.",
      xpReward: 150,
      tier: "GOLD",
    },
    SKILL_SCOUT: {
      id: "SKILL_SCOUT",
      title: "Build Inspector",
      description: "Analyzed nodes inside the RPG Skill Tree.",
      xpReward: 100,
      tier: "CYAN",
    },
    COOP_READY: {
      id: "COOP_READY",
      title: "Ready for Co-Op",
      description: "Opened the Party Invite comms terminal.",
      xpReward: 120,
      tier: "GOLD",
    },
    OVERDRIVE: {
      id: "OVERDRIVE",
      title: "OVERDRIVE UNLOCKED",
      description: "Entered the secret Konami Code (↑↑↓↓←→←→BA).",
      xpReward: 500,
      tier: "MAGENTA",
    },
  },

  // ── 6. QUICK SOCIAL LINKS ──────────────────────────────────────────────────
  socials: [
    {
      id: "linkedin",
      label: "LINKEDIN",
      handle: "linkedin.com/in/muppa-shashank-b93238436",
      url: "https://www.linkedin.com/in/muppa-shashank-b93238436/",
      copyValue: "https://www.linkedin.com/in/muppa-shashank-b93238436/",
    },
    {
      id: "github",
      label: "GITHUB",
      handle: "github.com/ShankVerse",
      url: "https://github.com/ShankVerse",
      copyValue: "https://github.com/ShankVerse",
    },
    {
      id: "email",
      label: "EMAIL",
      handle: "shankgamer999@gmail.com",
      url: "mailto:shankgamer999@gmail.com",
      copyValue: "shankgamer999@gmail.com",
    },
    {
      id: "live",
      label: "FLAPPY FLY WEBGL",
      handle: "flappy-fly-sooty.vercel.app",
      url: "https://flappy-fly-sooty.vercel.app",
    },
  ],
};
