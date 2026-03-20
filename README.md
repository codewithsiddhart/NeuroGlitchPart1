# Self-Sabotage Builder

**© 2026 NeuroGlitch. All Rights Reserved.**

NeuroGlitch is an independent game development and software initiative. This project and the game "Self-Sabotage Builder" are the intellectual property of NeuroGlitch. Founders: Siddharth (Discord: perfect_humann), Harshit (Discord: mehuman123). All rights reserved.

---

Build levels, then beat the booby-traps. Local browser game with optional hosting.

## Run locally (browser only)

Open `index.html` in a browser. No server required; progress is saved in localStorage.

## Run on localhost (same WiFi access)

1. Install dependencies: `npm install`
2. Start server: `npm start`
3. Open **http://localhost:3000** (or the port shown).
4. On the same WiFi, other devices can use **http://YOUR_IP:3000** (e.g. 192.168.1.5:3000).

The server does **not** show a file directory; it serves the game UI directly.

## Features

- **Build / Play** – Design levels, then play with sabotage active.
- **20+ built-in levels** – Easy, Medium, Hard.
- **Random levels** – Always validated so the goal is reachable (BFS).
- **Tiles** – Platform, Spikes, Jump Pad, Hex, Lava, Speed Boost, Food.
- **Hammer** – One per level; falls from above with random offset (play mode only).
- **Powerups** (preconfigured levels only) – Double Jump, Speed Boost (3.5s), Protection (one hit). Earned randomly after winning Medium/Hard; use before starting a level.
- **Timer** – Easy 2 min, Medium 1.5 min, Hard 1 min on built-in levels.
- **Device mode** – Choose Mobile (touch) or Desktop (keyboard) on first visit. Exit button returns to main menu.
- **Themes** – Dark, Light, Green Forest, Indian.
- **Audio** – Indian-style menu music (menus only); SFX; volume in Settings.
- **Players & leaderboard** – Local profiles, points, difficulty, most completed level.

## Controls

- **Desktop**: WASD or Arrows, Space/W/Up to jump, R to restart, B/P to switch mode.
- **Mobile**: Use the on-screen Left / Right / Jump buttons.

---

© 2026 NeuroGlitch. All Rights Reserved. Unauthorized copying, redistribution, or reproduction is strictly prohibited.
