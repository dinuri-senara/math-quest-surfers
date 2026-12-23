# 🎌 Math Quest Adventure • 算数クエスト

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/HTML5_Canvas-Cel--Shaded_3D-ff3358?style=for-the-badge)
![License: MIT](https://img.shields.io/badge/License-MIT-00c476?style=for-the-badge)
[![Live Demo](https://img.shields.io/badge/Play_Live-GitHub_Pages-ffd026?style=for-the-badge&logo=github&logoColor=18142b)](https://dinuri-senara.github.io/math-quest-surfers/)

> 🎮 **Play Live Now:** https://dinuri-senara.github.io/math-quest-surfers/

An interactive **cel-shaded anime arcade 3D endless runner** bilingual (**English + සිංහල**) mathematics game built with **zero external dependencies** using pure HTML5 Canvas, custom cel-shaded SVG anime artwork, CSS3 manga-style animations, Vanilla JavaScript, and the Web Audio API.

Sprint across 3 lanes with **4 playable anime heroes** (**Sora**, **Yuki**, **Kai**, and **Hikari**), leap barriers, collect stars & power-ups, and burst through the right math gate to level up across 7 transforming worlds!

---

## ✨ Key Features

- **Cel-Shaded Anime Arcade & Manga UI**: Crisp ink outlines, halftone manga screentones, slanted arcade HUD plates, JRPG-style math battle dialogue box with live hero portraits, and animated anime cut-in Level-Up screens.
- **4 Playable Anime Heroes (`HEROES` Roster)**: Collect persistent stars (`★`) across runs to unlock and switch between **Sora (そら • Sky Striker)**, **Yuki (ゆき • Frost Blade)**, **Kai (かい • Cyber Drift)**, and **Hikari (ひかり • Star Legend)** — complete with custom SVG portraits, unique 3D runner hairstyles, fluttering scarves/capes, and aura trails!
- **70+ Curated & 56 Procedural Math Templates**: Wide bilingual variety across 25+ math topics (Word Problems, Rounding, Place Value, Remainders, HCF/LCM, Primes, Fractions, Decimals, Ratios, Time, 2-Step Algebra, Negative Integers, Angles, Volume, Patterns, Discounts, Averages, Profit & Loss, Roots, BODMAS, Index Laws, and Factorials) with a 50-question `localStorage` anti-repeat engine.
- **Bilingual Language Toggle (`EN+සිං` / `EN` / `සිංහල`)**: Switch smoothly anytime between dual bilingual mode, English-only, or Sinhala-focused mode.
- **3-Lane 3D-Perspective Endless Runner Engine**: Custom 60fps HTML5 Canvas perspective projection with tuned comfortable pacing, depth-sorted scenery, particles, and screen shake.
- **Arcade Power-Ups & Combos**: Collect stars (`★`), build combo multipliers (`COMBO`), grab **Magnets** and **Barrier Shields**, and trigger **Hint Slow-Mo** when reading tricky questions.
- **Trophy Hall (`BADGES`) & Accuracy Report Card (`STATS`)**: Unlock 8 explorer badges with live animated unlock toasts (`+10 ★` rewards) and track per-topic accuracy and best streaks in `localStorage`.
- **3 Difficulty Modes**: **Easy (`かんたん`)** (4 hearts, calm pace), **Normal (`ふつう`)** (3 hearts, balanced), and **Pro (`げきむず`)** (2 hearts, `1.5x` score bonus).
- **Offline PWA Support**: Installable as a standalone app on mobile and desktop with custom anime SVG app icon, Web App Manifest, and Service Worker caching.

---

## 🗺️ Explore 7 Math Worlds

| Stage | World | Math Topics | සිංහල මාතෘකා |
| :---: | :--- | :--- | :--- |
| 1 | 🌳 **Number Forest** | Addition, Subtraction, Word Problems, Rounding & Place Value | එකතු කිරීම, අඩු කිරීම හා ස්ථානීය අගය |
| 2 | 🏝️ **Times Table Bay** | Multiplication, Division, Remainders, HCF/LCM & Primes | ගුණ කිරීම, බෙදීම, ශේෂය හා සාධක |
| 3 | 🍭 **Fraction Land** | Fractions, Decimals, Ratios, Time & Units | භාග, දශම, අනුපාත හා කාලය |
| 4 | 🪐 **Algebra Space** | 1- & 2-Step Algebra (`x`), Functions & Negative Integers | වීජ ගණිතය හා ඍණ සංඛ්‍යා |
| 5 | 🏰 **Shape Kingdom** | Area, Perimeter, Missing Angles, Volume & Polygons | ජ්‍යාමිතිය, කෝණ හා පරිමාව |
| 6 | ⛰️ **Pattern Peaks** | Sequences, Percentages, Discounts, Averages & Profit/Loss | රටා, ප්‍රතිශත, මධ්‍යන්‍යය හා ලාභ/අලාභ |
| 7+ | 🌋 **Power Volcano** | Squares, Cubes, Roots, BODMAS, Index Laws & Factorials | ඝාත, වර්ගමූල හා ක්‍රියා අනුපිළිවෙළ |

---

## 🎮 Controls

| Action | Keyboard | Mobile / Touch |
| :--- | :--- | :--- |
| **Switch Left / Right Lane** | `←` / `→` or `A` / `D` | Swipe Left / Right or tap `◀` `▶` |
| **Jump Over Barriers** | `↑`, `W`, or `Space` | Swipe Up or tap `▲ JUMP` |
| **Pause / Resume** | `P` or `Esc` | Tap `⏸` button |
| **Show Math Hint (+ Slow-Mo)** | Click `HINT` | Tap `HINT` |
| **Switch Language** | Click `EN+සිං` toggle | Tap `EN+සිං` toggle |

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
   - Run a local static server (recommended for PWA features):
     ```bash
     npx serve .
     # or
     python -m http.server 8000
     ```

---

## 🛠️ Tech Stack

- **HTML5 & Canvas 2D** — Semantic accessible HUD + 3D-perspective cel-shaded runner engine
- **Custom SVG Artwork** — Hand-crafted cel-shaded anime character illustrations (`assets/anime-*.svg`)
- **CSS3** — Manga halftone textures, hard ink shadows, slanted arcade plates, responsive mobile layout
- **Vanilla JavaScript (ES6+)** — 3D projection physics, 70+ curated & 56 procedural math generators, `localStorage` persistence
- **Web Audio API** — Procedural arcade sound synthesizer with zero external audio files

---

## 🗺️ Roadmap

- [x] Cel-Shaded Anime Arcade UI & 4 Playable Anime Heroes
- [x] 70+ Curated & 56 Procedural Math Question Templates + Anti-Repeat Engine
- [x] Bilingual Language Toggle (`EN+සිං` / `EN` / `සිංහල`)
- [x] Difficulty Selector, Accuracy Report Card, Trophy Hall & Offline PWA
- [ ] Unique Passive Hero Abilities (Sora, Yuki, Kai, Hikari)
- [ ] Procedural Anime Arcade Background Music (BGM)
- [ ] World-End Anime Math Boss Battles & Reactions
- [ ] Overhead Barriers & Slide/Duck Mechanics (`↓`)
- [ ] Wrong Answers Review & Daily Math Quests

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

Made with curiosity & ✨ by **Dinuri Senara** • *ගණිතය විනෝදයෙන් ඉගෙන ගනිමු!*
