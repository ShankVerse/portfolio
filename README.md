# SHANKVERSE // Indie Game Developer Portfolio

Personal portfolio of **Muppa Shashank (`ShankVerse`)** — Indie Game Developer focused on **Unity 6 & C# (2D/2.5D)** from Hyderabad, India (2nd-year B.Tech CSE, BVRIT Narsapur).

**[View Live Portfolio](https://shankverse.github.io/portfolio/)** · **[LinkedIn](https://www.linkedin.com/in/muppa-shashank-b93238436/)** · **[GitHub](https://github.com/ShankVerse)** · **[Email](mailto:shankgamer999@gmail.com)**

Built as an interactive **iOS Liquid Glass × AAA Game Lobby** using **Next.js (App Router, Static Export)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **procedural Web Audio API** SFX.

---

## Featured Games

### Unity Games (C#) — Primary Craft
- **[Flappy Fly — Sky Edition](https://github.com/ShankVerse/FLAPPY_FLY-game)** (`v2.1.1`) — 2D endless arcade flyer built in Unity 6 (`6000.6.12f1`) & C# with custom 2D rigidbody flap physics, procedural obstacle spawning, persistent high-score tracking, Liquid Glass UI, dynamic parallax skies, and automated GameCI builds.
  [Play WebGL](https://flappy-fly-sooty.vercel.app) · [Android APK](https://github.com/ShankVerse/FLAPPY_FLY-game/releases/latest/download/FlappyBird.apk) · [Windows ZIP](https://github.com/ShankVerse/FLAPPY_FLY-game/releases/latest/download/FlappyBird-Windows.zip)

### Full-Stack Web Games
- **[Prism Rush](https://github.com/ShankVerse/prism-rush)** (`v2.0.0`) — Reflex & combo arcade game built with React 19, Vite, Express 5, SQLite (`node:sqlite`), and Vercel (7 modes, duels, leaderboards, Google Sign-In, PWA / Electron `.exe` / Capacitor `.apk`).
  [Play Live](https://prism-rush-alpha.vercel.app) · [Windows `.exe`](https://github.com/ShankVerse/prism-rush/releases/latest/download/Prism-Rush-Portable.exe) · [Android APK](https://github.com/ShankVerse/prism-rush/releases/latest/download/Prism-Rush-Android.apk)
- **[RIVALRY: The Campus Wars](https://github.com/ShankVerse/rivalry-campus-wars)** — **1st Prize · st.HACKATHON 2026** (Student Tribe, Hyderabad). Campus territory war game across 12 Hyderabad colleges with 8 skill minigames, Revenge Protocol, squads, and real-time Socket.IO duels. Built in a team of two with [Bhavya Sri](https://github.com/bhavya1101-cse).
  [Play Live](https://rivalry-campus-wars-hqng.vercel.app) · [Upstream Repo](https://github.com/bhavya1101-cse/rivalry-campus-wars)

---

## Features

- Soft **iOS Liquid Glass** translucent panels, aurora orbs, luminous rims, and damped spring transitions (`stiffness: 245, damping: 25`)
- **Quick Boot-Up Intro (1.2s)** with instant skip button
- **5 Interactive Game Screens:** `BOOT`, `PLAYER PROFILE`, `QUEST LOG` (with interactive Flappy Fly flap, Prism Rush mini-grid & RIVALRY hex map), `RPG SKILL TREE`, and `PARTY INVITE` comms terminal
- **Dual Navigation Mode:** Keyboard (`←/→`, `A/D`, `1-5`) + Bottom HUD bar, OR toggle **Classic Scroll Mode** in the top HUD
- **Gamification:** Dynamic XP bar & levels, Xbox/PS-style Achievement toasts, muted-by-default procedural Web Audio SFX toggle, and secret **Konami Code** (`↑ ↑ ↓ ↓ ← → ← → B A`) **Overdrive Mode**
- **Single Config File:** Edit all content in [`src/data/playerConfig.ts`](./src/data/playerConfig.ts)
- **GitHub Pages Ready:** Automated static export deployment via [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) (`NEXT_PUBLIC_BASE_PATH=/portfolio`)

---

## Local Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run typecheck
npm run build     # generates static ./out export
```

> **Windows PowerShell:** Use `npm.cmd` if script execution policy blocks `npm.ps1`.
