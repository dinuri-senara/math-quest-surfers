# 🦊 Math Quest Adventure 🚀

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/HTML5_Canvas-3D_Perspective-6f4ef2?style=for-the-badge)
![License: MIT](https://img.shields.io/badge/License-MIT-24c27f?style=for-the-badge)
[![Live Demo](https://img.shields.io/badge/Play_Live-GitHub_Pages-ff8c24?style=for-the-badge&logo=github)](https://dinuri-senara.github.io/math-quest-surfers/)

> 🎮 **Play Live Now:** https://dinuri-senara.github.io/math-quest-surfers/

An interactive **3D-perspective endless runner** bilingual (**English + Sinhala**) mathematics adventure game built with **zero external dependencies** using pure HTML5 Canvas, CSS3 animations, Vanilla JavaScript, and the Web Audio API.

Dash across 3 lanes with **Finn the Fox**, dodge barriers, collect coins & power-ups, and smash through the right math answer gate to level up and transform the world around you!

---

## ✨ Key Features

- **3-Lane 3D-Perspective Endless Runner Engine**: Custom 60fps HTML5 Canvas perspective projection with animated rails, depth-sorted roadside scenery, particles, and screen shake.
- **Bilingual Math Gates (English + Sinhala)**: Solve math challenges on the fly by switching into the lane of the correct answer portal, complete with a **Hint** button (which also gently slows the approaching gate!).
- **Animated Level-Up & 7 Transforming Worlds**: Fill your XP bar to trigger a sunburst Level-Up celebration, unlock new Explorer ranks, and seamlessly transform the entire 3D world theme.
- **Endless Procedural Question Generator**: Starts with 14 curated bilingual quests across 7 math topics, then generates fresh problems dynamically so you can run endlessly.
- **Arcade Power-Ups & Streaks**: Collect spinning coins (`🪙`), combo multipliers (`🔥`), **Coin Magnets (`🧲`)**, and **Protective Shields (`🛡️`)**.
- **Built-in Synthesizer SFX**: Web Audio API sound effects for coins, jumps, lane switches, shield blocks, and level-up fanfares (with mute toggle).
- **Achievements & Trophy Room (`🏆`)**: Unlock 8 bilingual explorer badges with live animated unlock notifications and `+10 🪙` bonus coin rewards.
- **Math Accuracy Report Card (`📊`)**: Tracks per-topic accuracy and best streaks in `localStorage`, displaying animated progress bars, strongest topic highlights, and practice recommendations.
- **Runner Skins Shop**: Collect persistent coins (`🪙`) across runs to unlock & equip **🦊 Classic Finn**, **❄️ Frost Fox**, **🚀 Cyber Astro**, and **👑 Golden Legend** (with custom glowing trail particles & crown!).
- **3 Difficulty Modes**: Choose between **🌱 Easy** (4 hearts, calm pace), **⚡ Normal** (3 hearts, balanced), and **🔥 Pro** (2 hearts, fast pace, `1.5x` score bonus).
- **Offline PWA Support (`📲`)**: Installable as a standalone app on mobile and desktop with custom SVG icon, Web App Manifest, and Service Worker offline caching.
- **Desktop & Mobile Friendly**: Supports keyboard arrows/WASD, touch swipe gestures, and on-screen controls.

---

## 🗺️ Explore 7 Math Worlds

| Level | World | Math Topics | සිංහල මාතෘකා |
| :---: | :--- | :--- | :--- |
| 1 | 🌳 **Number Forest** | Addition & Subtraction | එකතු කිරීම හා අඩු කිරීම |
| 2 | 🏝️ **Times Table Bay** | Multiplication & Division | ගුණ කිරීම හා බෙදීම |
| 3 | 🍭 **Fraction Land** | Fractions | භාග |
| 4 | 🪐 **Algebra Space** | Basic Algebra (`x`) | වීජ ගණිතය |
| 5 | 🏰 **Shape Kingdom** | Area & Perimeter Geometry | ජ්‍යාමිතිය |
| 6 | ⛰️ **Pattern Peaks** | Number Patterns & Percentages | රටා හා ප්‍රතිශත |
| 7+ | 🌋 **Power Volcano** | Powers & Order of Operations | ඝාත හා ක්‍රියා අනුපිළිවෙළ |

---

## 🎮 Controls

| Action | Keyboard | Mobile / Touch |
| :--- | :--- | :--- |
| **Switch Left / Right Lane** | `←` / `→` or `A` / `D` | Swipe Left / Right or tap `◀` `▶` |
| **Jump Over Barriers** | `↑`, `W`, or `Space` | Swipe Up or tap `▲ JUMP` |
| **Pause / Resume** | `P` or `Esc` | Tap `⏸` button |
| **Show Math Hint (+ Slow-Mo)** | Click `💡 HINT` | Tap `💡 HINT` |

---

## 🚀 Run Locally

No build tools or `npm install` required!

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dinuri-senara/math-quest-surfers.git
   cd math-quest-surfers
   ```
2. **Play:**
   - Double-click `index.html` to open directly in any modern browser, **or**
   - Run a local static server (e.g. VS Code Live Server or `npx serve .`).

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure, accessible HUD overlays, `<canvas>` rendering surface
- **CSS3** — Glassmorphic arcade HUD, keyframe animations, responsive mobile layout
- **Vanilla JavaScript (ES6+)** — 3D projection math, physics, procedural math engine, `localStorage` high score persistence
- **Web Audio API** — Procedural arcade sound effects with zero external audio files

---

## 🗺️ Roadmap (Upcoming Features)

- [x] Coin Shop & Unlockable Runner Skins
- [x] Difficulty Selector (Easy / Normal / Pro)
- [x] Per-Topic Math Accuracy Report Card
- [x] Progressive Web App (PWA) offline install support
- [x] Achievements & Badges Trophy Room 🏆

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

Made with curiosity & ✨ by **Dinuri Senara** • *ගණිතය විනෝදයෙන් ඉගෙන ගනිමු!*
