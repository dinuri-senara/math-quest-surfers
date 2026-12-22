(() => {
  "use strict";

  // ==========================================================
  // 1. WORLD DEFINITIONS, RANKS & CURATED + PROCEDURAL QUESTIONS
  // ==========================================================
  const WORLDS = [
    {
      id: 0,
      name: "Number Forest",
      si: "එකතු කිරීම හා අඩු කිරීම",
      icon: "🌳",
      skyTop: "#38a3ff",
      skyMid: "#8ad8ff",
      skyBot: "#dff8e5",
      hillBack: "#5ac27d",
      hillFront: "#3ea863",
      ground: "#48b66a",
      groundStripe: "#3da65e",
      track: "#5d6278",
      trackEdge: "#ffd257",
      sleeper: "#7a5337",
      rail: "#d7e3ff",
      propType: "forest",
      gateColor: "#24c27f",
      gateGlow: "#96ffd2"
    },
    {
      id: 1,
      name: "Times Table Bay",
      si: "ගුණ කිරීම හා බෙදීම",
      icon: "🏝️",
      skyTop: "#1398e6",
      skyMid: "#5ad4ff",
      skyBot: "#fff0be",
      hillBack: "#22b8cf",
      hillFront: "#f6cf71",
      ground: "#f2c66d",
      groundStripe: "#e8b95c",
      track: "#8a684a",
      trackEdge: "#ffffff",
      sleeper: "#6c4d34",
      rail: "#ffe394",
      propType: "beach",
      gateColor: "#1398e6",
      gateGlow: "#9ee8ff"
    },
    {
      id: 2,
      name: "Fraction Land",
      si: "භාග",
      icon: "🍭",
      skyTop: "#ff72b6",
      skyMid: "#ffb8df",
      skyBot: "#fff0fa",
      hillBack: "#d982ff",
      hillFront: "#ff8ac7",
      ground: "#ffa4d4",
      groundStripe: "#f792c8",
      track: "#7a4fb0",
      trackEdge: "#fff27a",
      sleeper: "#ffb7e2",
      rail: "#ffffff",
      propType: "candy",
      gateColor: "#d946ef",
      gateGlow: "#fbcfe8"
    },
    {
      id: 3,
      name: "Algebra Space",
      si: "වීජ ගණිතය",
      icon: "🪐",
      skyTop: "#090d29",
      skyMid: "#1e1b5c",
      skyBot: "#4d2c91",
      hillBack: "#241d5e",
      hillFront: "#1a1547",
      ground: "#151238",
      groundStripe: "#1e1a4c",
      track: "#24275c",
      trackEdge: "#38f3ff",
      sleeper: "#3d3c85",
      rail: "#7ef9ff",
      propType: "space",
      gateColor: "#6f4ef2",
      gateGlow: "#a5b4fc"
    },
    {
      id: 4,
      name: "Shape Kingdom",
      si: "ජ්‍යාමිතිය",
      icon: "🏰",
      skyTop: "#ff7b54",
      skyMid: "#ffb26b",
      skyBot: "#ffe6a7",
      hillBack: "#9d65c9",
      hillFront: "#7a49a5",
      ground: "#8758b5",
      groundStripe: "#784ba3",
      track: "#5b5c7d",
      trackEdge: "#ffd15c",
      sleeper: "#7b7ca0",
      rail: "#ffdf85",
      propType: "castle",
      gateColor: "#f59e0b",
      gateGlow: "#fde68a"
    },
    {
      id: 5,
      name: "Pattern Peaks",
      si: "රටා හා ප්‍රතිශත",
      icon: "⛰️",
      skyTop: "#1a3566",
      skyMid: "#3974b8",
      skyBot: "#bce6ff",
      hillBack: "#7db7e8",
      hillFront: "#a7d5f7",
      ground: "#d2ecff",
      groundStripe: "#bee1fa",
      track: "#4f6d94",
      trackEdge: "#7cf7ff",
      sleeper: "#8cb3d9",
      rail: "#e6faff",
      propType: "mountain",
      gateColor: "#06b6d4",
      gateGlow: "#a5f3fc"
    },
    {
      id: 6,
      name: "Power Volcano",
      si: "ඝාත හා ක්‍රියා අනුපිළිවෙළ",
      icon: "🌋",
      skyTop: "#2c0b1e",
      skyMid: "#8c1d2c",
      skyBot: "#ff6b2b",
      hillBack: "#4a1724",
      hillFront: "#33101a",
      ground: "#2b131c",
      groundStripe: "#3a1925",
      track: "#3c2a33",
      trackEdge: "#ff8c24",
      sleeper: "#5c271c",
      rail: "#ffbe4f",
      propType: "volcano",
      gateColor: "#ff5722",
      gateGlow: "#ffd180"
    }
  ];

  const RANKS = [
    { title: "EXPLORER", full: "Math Explorer", si: "🧭 ගවේෂකයා" },
    { title: "STAR SEEKER", full: "Star Seeker", si: "⭐ තරු සොයන්නා" },
    { title: "RANGER", full: "Number Ranger", si: "🌳 සංඛ්‍යා වීරයා" },
    { title: "KNIGHT", full: "Puzzle Knight", si: "🛡️ ප්‍රහේලිකා නයිට්" },
    { title: "WIZARD", full: "Space Wizard", si: "🪄 අභ්‍යවකාශ මායාකරු" },
    { title: "CHAMPION", full: "Math Champion", si: "🏆 ගණිත ශූරයා" },
    { title: "MASTER", full: "Grand Master", si: "👑 මහා ගණිතඥයා" },
    { title: "LEGEND", full: "Math Legend", si: "🚀 ගණිත පුරාවෘත්තය" }
  ];

  const CURATED_QUESTIONS = [
    // World 0: Addition & Subtraction
    { world: 0, topic: "ADDITION", q: "8 + 5 = ?", si: "8ට 5ක් එකතු කළාම කීයද?", a: 13, hint: "Start at 8 and count 5 forward / 8 සිට 5ක් ගණන් කරන්න", explain: "8 + 5 = 13! නියමයි!" },
    { world: 0, topic: "SUBTRACTION", q: "17 − 9 = ?", si: "17න් 9ක් අඩු කළාම කීයද?", a: 8, hint: "9 + 8 = 17 / 17 සිට පසුපසට 9ක් ගණන් කරන්න", explain: "17 − 9 = 8! හොඳයි!" },
    // World 1: Multiplication & Division
    { world: 1, topic: "MULTIPLICATION", q: "7 × 6 = ?", si: "7 හය වරක් කීයද?", a: 42, hint: "6 groups of 7 / 7 බැගින් කණ්ඩායම් 6ක්", explain: "7 × 6 = 42! සුපිරි!" },
    { world: 1, topic: "DIVISION", q: "56 ÷ 8 = ?", si: "56, 8න් බෙදුවාම කීයද?", a: 7, hint: "8 × ? = 56", explain: "56 ÷ 8 = 7 because 8 × 7 = 56!" },
    // World 2: Fractions
    { world: 2, topic: "FRACTIONS", q: "3/4 of 20 = ?", si: "20න් 4න් 3ක් කීයද?", a: 15, hint: "20 ÷ 4 = 5, then 5 × 3 / මුලින් 4න් බෙදන්න", explain: "20 ÷ 4 = 5, then 5 × 3 = 15!" },
    { world: 2, topic: "FRACTIONS", q: "1/2 of 36 = ?", si: "36න් භාගයක් කීයද?", a: 18, hint: "Divide 36 by 2 / 36 දෙකෙන් බෙදන්න", explain: "36 ÷ 2 = 18! භාගය 18යි!" },
    // World 3: Algebra
    { world: 3, topic: "ALGEBRA", q: "x + 9 = 21 → x = ?", si: "x + 9 = 21 නම් x කීයද?", a: 12, hint: "21 − 9 = x / 21න් 9 අඩු කරන්න", explain: "x = 21 − 9 = 12!" },
    { world: 3, topic: "ALGEBRA", q: "3x = 27 → x = ?", si: "3x = 27 නම් x කීයද?", a: 9, hint: "27 ÷ 3 = x / 27, 3න් බෙදන්න", explain: "x = 27 ÷ 3 = 9!" },
    // World 4: Geometry
    { world: 4, topic: "GEOMETRY", q: "Square side 6 → Area?", si: "පැත්ත 6 වර්ගයක වර්ගඵලය?", a: 36, hint: "Area = side × side / පැත්ත × පැත්ත", explain: "6 × 6 = 36 square units!" },
    { world: 4, topic: "GEOMETRY", q: "Triangle b=10, h=4 → Area?", si: "පාදය 10, උස 4 ත්‍රිකෝණ වර්ගඵලය?", a: 20, hint: "1/2 × base × height / 1/2 × 10 × 4", explain: "1/2 × 10 × 4 = 20!" },
    // World 5: Patterns & Percentages
    { world: 5, topic: "PATTERNS", q: "3, 6, 12, 24, ?", si: "ඊළඟ සංඛ්‍යාව කුමක්ද?", a: 48, hint: "Multiply by 2 each step / 2න් ගුණ කරන්න", explain: "24 × 2 = 48!" },
    { world: 5, topic: "PERCENTAGES", q: "25% of 200 = ?", si: "200න් 25%ක් කීයද?", a: 50, hint: "25% = 1/4 → 200 ÷ 4", explain: "200 ÷ 4 = 50!" },
    // World 6: Powers & Order of Ops
    { world: 6, topic: "POWERS", q: "12² = ?", si: "12හි වර්ගය කීයද?", a: 144, hint: "12 × 12 / 12 දෙවරක් ගුණ කරන්න", explain: "12² = 12 × 12 = 144!" },
    { world: 6, topic: "ORDER OF OPS", q: "6 + 4 × 3 = ?", si: "6 + 4 × 3 හි අගය?", a: 18, hint: "Multiply 4 × 3 first! / මුලින් ගුණ කරන්න", explain: "4 × 3 = 12, then 6 + 12 = 18!" }
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateQuestionForWorld(worldIdx) {
    const w = worldIdx % WORLDS.length;
    if (w === 0) {
      if (Math.random() < 0.5) {
        const a = randInt(5, 19), b = randInt(4, 15);
        return { world: 0, topic: "ADDITION", q: `${a} + ${b} = ?`, si: `${a}ට ${b}ක් එකතු කළාම?`, a: a + b, hint: `Add ${a} and ${b} step by step`, explain: `${a} + ${b} = ${a + b}!` };
      } else {
        const b = randInt(4, 14), ans = randInt(5, 16), a = b + ans;
        return { world: 0, topic: "SUBTRACTION", q: `${a} − ${b} = ?`, si: `${a}න් ${b}ක් අඩු කළාම?`, a: ans, hint: `Count back ${b} from ${a}`, explain: `${a} − ${b} = ${ans}!` };
      }
    }
    if (w === 1) {
      if (Math.random() < 0.55) {
        const a = randInt(3, 12), b = randInt(3, 9);
        return { world: 1, topic: "MULTIPLICATION", q: `${a} × ${b} = ?`, si: `${a} × ${b} කීයද?`, a: a * b, hint: `${b} groups of ${a}`, explain: `${a} × ${b} = ${a * b}!` };
      } else {
        const b = randInt(3, 9), ans = randInt(4, 12), a = b * ans;
        return { world: 1, topic: "DIVISION", q: `${a} ÷ ${b} = ?`, si: `${a}, ${b}න් බෙදුවාම?`, a: ans, hint: `${b} × ? = ${a}`, explain: `${a} ÷ ${b} = ${ans}!` };
      }
    }
    if (w === 2) {
      const den = [2, 4, 5][randInt(0, 2)];
      const num = den === 2 ? 1 : randInt(1, den - 1);
      const mult = randInt(3, 8);
      const total = den * mult;
      const ans = num * mult;
      return { world: 2, topic: "FRACTIONS", q: `${num}/${den} of ${total} = ?`, si: `${total}න් ${den}න් ${num}ක් කීයද?`, a: ans, hint: `${total} ÷ ${den} = ${mult}, then × ${num}`, explain: `${num}/${den} of ${total} = ${ans}!` };
    }
    if (w === 3) {
      if (Math.random() < 0.5) {
        const x = randInt(4, 18), b = randInt(5, 15);
        return { world: 3, topic: "ALGEBRA", q: `x + ${b} = ${x + b} → x = ?`, si: `x + ${b} = ${x + b} නම් x?`, a: x, hint: `Subtract ${b} from ${x + b}`, explain: `x = ${x + b} − ${b} = ${x}!` };
      } else {
        const m = randInt(2, 7), x = randInt(3, 12);
        return { world: 3, topic: "ALGEBRA", q: `${m}x = ${m * x} → x = ?`, si: `${m}x = ${m * x} නම් x?`, a: x, hint: `Divide ${m * x} by ${m}`, explain: `x = ${m * x} ÷ ${m} = ${x}!` };
      }
    }
    if (w === 4) {
      if (Math.random() < 0.5) {
        const s = randInt(4, 11);
        return { world: 4, topic: "GEOMETRY", q: `Square side ${s} → Area?`, si: `පැත්ත ${s} වර්ගයක වර්ගඵලය?`, a: s * s, hint: `Area = ${s} × ${s}`, explain: `${s} × ${s} = ${s * s}!` };
      } else {
        const l = randInt(5, 12), wid = randInt(3, 8);
        return { world: 4, topic: "GEOMETRY", q: `Rect ${l}×${wid} → Perimeter?`, si: `${l} සහ ${wid} ඍජුකෝණාස්‍ර පරිමිතිය?`, a: 2 * (l + wid), hint: `2 × (${l} + ${wid})`, explain: `2 × (${l} + ${wid}) = ${2 * (l + wid)}!` };
      }
    }
    if (w === 5) {
      if (Math.random() < 0.5) {
        const start = randInt(2, 6), step = randInt(3, 7);
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const ans = start + step * 4;
        return { world: 5, topic: "PATTERNS", q: `${seq.join(", ")}, ?`, si: "ඊළඟ සංඛ්‍යාව කුමක්ද?", a: ans, hint: `Add +${step} each time`, explain: `${seq[3]} + ${step} = ${ans}!` };
      } else {
        const pct = [10, 20, 25, 50][randInt(0, 3)];
        const base = [40, 80, 100, 120, 200][randInt(0, 4)];
        const ans = Math.round((pct / 100) * base);
        return { world: 5, topic: "PERCENTAGES", q: `${pct}% of ${base} = ?`, si: `${base}න් ${pct}%ක් කීයද?`, a: ans, hint: `${pct}% = ${pct}/100 of ${base}`, explain: `${pct}% of ${base} = ${ans}!` };
      }
    }
    if (Math.random() < 0.5) {
      const n = randInt(4, 13);
      return { world: 6, topic: "POWERS", q: `${n}² = ?`, si: `${n}හි වර්ගය කීයද?`, a: n * n, hint: `${n} × ${n}`, explain: `${n}² = ${n * n}!` };
    } else {
      const a = randInt(2, 10), b = randInt(2, 7), c = randInt(2, 6);
      const ans = a + b * c;
      return { world: 6, topic: "ORDER OF OPS", q: `${a} + ${b} × ${c} = ?`, si: `${a} + ${b} × ${c} හි අගය?`, a: ans, hint: `Multiply ${b} × ${c} first!`, explain: `${b}×${c} = ${b * c}, + ${a} = ${ans}!` };
    }
  }

  function makeChoices(correct) {
    const set = new Set([correct]);
    const offsets = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 10, -10];
    let guard = 0;
    while (set.size < 3 && guard < 40) {
      guard++;
      const off = offsets[randInt(0, offsets.length - 1)];
      const candidate = correct + off;
      if (candidate >= 0 && candidate !== correct) set.add(candidate);
    }
    while (set.size < 3) set.add(correct + set.size + 1);
    const arr = Array.from(set);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ==========================================================
  // 2. AUDIO SYNTHESIZER (WEB AUDIO API)
  // ==========================================================
  let soundEnabled = true;
  let audioCtx = null;

  function playSfx(type) {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;

      const tone = (freq, offset, dur, wave = "triangle", peak = 0.13, slideTo = null) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + offset);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + offset + dur);
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.exponentialRampToValueAtTime(peak, now + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + dur + 0.02);
      };

      if (type === "coin") {
        tone(987.77, 0, 0.09, "sine", 0.11);
        tone(1318.5, 0.055, 0.14, "sine", 0.11);
      } else if (type === "lane") {
        tone(340, 0, 0.07, "triangle", 0.07, 520);
      } else if (type === "jump") {
        tone(260, 0, 0.15, "sine", 0.12, 620);
      } else if (type === "correct") {
        tone(523.25, 0, 0.12, "triangle", 0.14);
        tone(659.25, 0.07, 0.14, "triangle", 0.14);
        tone(783.99, 0.14, 0.22, "sine", 0.15);
      } else if (type === "wrong") {
        tone(220, 0, 0.18, "sawtooth", 0.09, 130);
        tone(170, 0.12, 0.22, "sawtooth", 0.08, 110);
      } else if (type === "power") {
        tone(440, 0, 0.1, "sine", 0.12, 880);
        tone(660, 0.08, 0.18, "triangle", 0.12, 1180);
      } else if (type === "shield") {
        tone(620, 0, 0.22, "sine", 0.13, 310);
      } else if (type === "levelup") {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
          tone(f, i * 0.08, 0.26 + i * 0.03, "triangle", 0.15)
        );
      }
    } catch (_) {
      // ignore audio restrictions
    }
  }

  // ==========================================================
  // 3. DOM REFERENCES & GAME STATE
  // ==========================================================
  const $ = id => document.getElementById(id);
  const canvas = $("gameCanvas");
  const ctx = canvas.getContext("2d");

  const XP_PER_LEVEL = 50;
  const PLAYER_Z = 0.095;
  const DIFFICULTIES = {
    easy: { label: "EASY", icon: "🌱", hearts: 4, speedMult: 0.78, gateSpeedMult: 0.56, obstacleFreq: 1.25, scoreMult: 1.0 },
    normal: { label: "NORMAL", icon: "⚡", hearts: 3, speedMult: 1.0, gateSpeedMult: 0.66, obstacleFreq: 1.0, scoreMult: 1.0 },
    pro: { label: "PRO", icon: "🔥", hearts: 2, speedMult: 1.24, gateSpeedMult: 0.78, obstacleFreq: 0.82, scoreMult: 1.5 }
  };

  const SKINS = [
    {
      id: "classic",
      name: "Classic Finn",
      desc: "Original forest fox explorer • මුල් චරිතය",
      icon: "🦊",
      cost: 0,
      swatch: "linear-gradient(135deg, #ffb347, #ff6b24)",
      fur: "#ff8528",
      furDark: "#ff7824",
      earTip: "#4d2312",
      cheek: "#fff5e4",
      pack: "#6f4ef2",
      packTrim: "#ffd559",
      scarf: "#ff3b6b",
      goggles: "#24d3ff",
      shoes: "#2b2547",
      trailColor: null
    },
    {
      id: "frost",
      name: "Frost Fox",
      desc: "Arctic snow dasher with icy trail • හිම හිවලා",
      icon: "❄️",
      cost: 30,
      swatch: "linear-gradient(135deg, #9be7ff, #3b82f6)",
      fur: "#dff6ff",
      furDark: "#9ad9f8",
      earTip: "#1e5ea8",
      cheek: "#ffffff",
      pack: "#2563eb",
      packTrim: "#a5f3fc",
      scarf: "#06b6d4",
      goggles: "#fde047",
      shoes: "#1e3a8a",
      trailColor: "#8ceeff"
    },
    {
      id: "astro",
      name: "Cyber Astro",
      desc: "Neon space voyager with plasma trail • අභ්‍යවකාශ වීරයා",
      icon: "🚀",
      cost: 60,
      swatch: "linear-gradient(135deg, #a855f7, #38bdf8)",
      fur: "#7c3aed",
      furDark: "#5b21b6",
      earTip: "#38f3ff",
      cheek: "#e9d5ff",
      pack: "#0f172a",
      packTrim: "#38f3ff",
      scarf: "#f43f5e",
      goggles: "#facc15",
      shoes: "#0ea5e9",
      trailColor: "#c084fc"
    },
    {
      id: "golden",
      name: "Golden Legend",
      desc: "Shimmering champion with gold sparkles • රන් වීරයා",
      icon: "👑",
      cost: 100,
      swatch: "linear-gradient(135deg, #fff176, #f59e0b)",
      fur: "#ffca28",
      furDark: "#f59e0b",
      earTip: "#92400e",
      cheek: "#fffbeb",
      pack: "#b91c1c",
      packTrim: "#fde047",
      scarf: "#fef08a",
      goggles: "#38f3ff",
      shoes: "#78350f",
      trailColor: "#ffe066"
    }
  ];

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let state = "menu"; // "menu" | "playing" | "paused" | "levelup" | "gameover"
  let selectedDifficulty = DIFFICULTIES[localStorage.getItem("mqs_diff")] ? localStorage.getItem("mqs_diff") : "normal";
  let selectedStartWorld = 0;
  let worldIndex = 0;
  let level = 1;
  let xp = 0;
  let score = 0;
  let distance = 0;
  let coins = 0;
  let streak = 0;
  let solvedCount = 0;
  let hearts = DIFFICULTIES[selectedDifficulty].hearts;
  let bestScore = Number(localStorage.getItem("mqs_best") || 0);
  let bankCoins = Number(localStorage.getItem("mqs_bank_coins") || 0);
  let unlockedSkins = new Set(["classic"]);
  try {
    const savedSkins = JSON.parse(localStorage.getItem("mqs_skins") || "[]");
    if (Array.isArray(savedSkins)) savedSkins.forEach(s => unlockedSkins.add(s));
  } catch (_) {
    // ignore corrupted storage
  }
  let equippedSkinId = unlockedSkins.has(localStorage.getItem("mqs_skin")) ? localStorage.getItem("mqs_skin") : "classic";

  function getDifficulty() {
    return DIFFICULTIES[selectedDifficulty] || DIFFICULTIES.normal;
  }

  function getSkin() {
    return SKINS.find(s => s.id === equippedSkinId) || SKINS[0];
  }

  function saveShopState() {
    localStorage.setItem("mqs_bank_coins", String(bankCoins));
    localStorage.setItem("mqs_skins", JSON.stringify(Array.from(unlockedSkins)));
    localStorage.setItem("mqs_skin", equippedSkinId);
  }

  function syncBankDisplays() {
    if ($("bankCoinsStart")) $("bankCoinsStart").textContent = bankCoins;
    if ($("bankCoinsGo")) $("bankCoinsGo").textContent = bankCoins;
    if ($("shopCoins")) $("shopCoins").textContent = bankCoins;
  }

  function addCoins(amount) {
    coins += amount;
    bankCoins += amount;
    saveShopState();
    syncBankDisplays();
  }

  let mathStats = { topics: {}, bestStreak: 0 };
  try {
    const savedStats = JSON.parse(localStorage.getItem("mqs_stats") || "null");
    if (savedStats && typeof savedStats === "object") {
      mathStats = {
        topics: savedStats.topics && typeof savedStats.topics === "object" ? savedStats.topics : {},
        bestStreak: Number(savedStats.bestStreak || 0)
      };
    }
  } catch (_) {
    // ignore corrupted storage
  }

  function saveMathStats() {
    localStorage.setItem("mqs_stats", JSON.stringify(mathStats));
  }

  const ACHIEVEMENTS = [
    { id: "first_gate", icon: "🎯", title: "First Gate Smashed", desc: "Solve your very first Math Gate • පළමු ප්‍රශ්නය විසඳන්න", reward: 10 },
    { id: "streak_5", icon: "🔥", title: "Hot Streak", desc: "Reach a 5-answer streak • එක දිගට උත්තර 5ක් හරි යන්න", reward: 10 },
    { id: "coins_50", icon: "🪙", title: "Coin Collector", desc: "Hold 50+ coins in your Coin Bank • කාසි 50+ එකතු කරන්න", reward: 10 },
    { id: "world_3", icon: "🍭", title: "World Hopper", desc: "Reach Level 3 (Fraction Land) • මට්ටම 3ට යන්න", reward: 10 },
    { id: "skin_unlock", icon: "🦊", title: "Style Icon", desc: "Unlock any custom Finn skin • අලුත් skin එකක් unlock කරන්න", reward: 10 },
    { id: "pro_500", icon: "⚡", title: "Pro Challenger", desc: "Score 500+ in Pro Mode • Pro mode එකේ ලකුණු 500+", reward: 10 },
    { id: "solved_15", icon: "🧠", title: "Math Whiz", desc: "Solve 15 total Math Gates • මුළු ප්‍රශ්න 15ක් විසඳන්න", reward: 10 },
    { id: "volcano_7", icon: "👑", title: "Math Quest Legend", desc: "Reach Level 7 (Power Volcano) • මට්ටම 7 ජයගන්න", reward: 10 }
  ];

  let unlockedBadges = new Set();
  try {
    const savedBadges = JSON.parse(localStorage.getItem("mqs_badges") || "[]");
    if (Array.isArray(savedBadges)) savedBadges.forEach(id => unlockedBadges.add(id));
  } catch (_) {
    // ignore corrupted storage
  }

  function saveBadges() {
    localStorage.setItem("mqs_badges", JSON.stringify(Array.from(unlockedBadges)));
  }

  function syncBadgeCounts() {
    const label = `${unlockedBadges.size}/${ACHIEVEMENTS.length}`;
    if ($("badgeCountStart")) $("badgeCountStart").textContent = label;
    if ($("badgeCountGo")) $("badgeCountGo").textContent = label;
    if ($("trophyCountText")) $("trophyCountText").textContent = `${unlockedBadges.size} / ${ACHIEVEMENTS.length}`;
  }

  function getTotalSolvedLifetime() {
    return Object.values(mathStats.topics).reduce((sum, t) => sum + Number(t.correct || 0), 0);
  }

  const toastQueue = [];
  let showingAchToast = false;

  function drainAchievementQueue() {
    if (showingAchToast || toastQueue.length === 0) return;
    showingAchToast = true;
    const badge = toastQueue.shift();
    const el = $("achievementToast");
    if (!el) {
      showingAchToast = false;
      return;
    }
    $("achToastIcon").textContent = badge.icon;
    $("achToastTitle").textContent = badge.title;
    $("achToastDesc").textContent = badge.desc;
    el.hidden = false;
    playSfx("power");
    setTimeout(() => {
      el.hidden = true;
      showingAchToast = false;
      setTimeout(drainAchievementQueue, 240);
    }, 3100);
  }

  function unlockAchievement(id) {
    if (unlockedBadges.has(id)) return;
    const badge = ACHIEVEMENTS.find(a => a.id === id);
    if (!badge) return;
    unlockedBadges.add(id);
    saveBadges();
    bankCoins += badge.reward;
    saveShopState();
    syncBankDisplays();
    syncBadgeCounts();
    toastQueue.push(badge);
    drainAchievementQueue();
  }

  function checkAchievements() {
    const lifetimeSolved = getTotalSolvedLifetime();
    if (solvedCount >= 1 || lifetimeSolved >= 1) unlockAchievement("first_gate");
    if (streak >= 5 || mathStats.bestStreak >= 5) unlockAchievement("streak_5");
    if (bankCoins >= 50) unlockAchievement("coins_50");
    if (level >= 3) unlockAchievement("world_3");
    if (unlockedSkins.size > 1) unlockAchievement("skin_unlock");
    if (selectedDifficulty === "pro" && score >= 500) unlockAchievement("pro_500");
    if (lifetimeSolved >= 15) unlockAchievement("solved_15");
    if (level >= 7) unlockAchievement("volcano_7");
  }

  function recordMathAttempt(topic, isCorrect) {
    const key = topic || "MATH";
    if (!mathStats.topics[key]) {
      mathStats.topics[key] = { correct: 0, total: 0 };
    }
    mathStats.topics[key].total += 1;
    if (isCorrect) {
      mathStats.topics[key].correct += 1;
      if (streak > mathStats.bestStreak) {
        mathStats.bestStreak = streak;
      }
    }
    saveMathStats();
  }

  // Track & timing
  let trackOffset = 0;
  let runTime = 0;
  let baseRunSpeed = 0.34;
  let boostTimer = 0;
  let slowMoTimer = 0;
  let shakeTimer = 0;
  let shakeMagnitude = 0;
  let invulnTimer = 0;
  let worldFlashAlpha = 0;
  let nextGateCooldown = 2.2;
  let obstacleCooldown = 1.4;
  let coinCooldown = 0.7;
  let usedCurated = new Set();

  // Player state
  const player = {
    lane: 0,       // -1, 0, +1
    x: 0,          // smoothly interpolated lane position
    y: 0,          // jump height (0 = ground)
    vy: 0,
    tilt: 0,
    runCycle: 0,
    cheerTimer: 0,
    stumbleTimer: 0,
    magnetTimer: 0,
    shieldActive: false
  };

  // World entities
  let entities = [];       // coins, barriers, powerups
  let activeGate = null;   // { z, question, choices: [vL, vC, vR], correctLane: -1|0|1, passed: false }
  let scenery = [];        // roadside props
  let particles = [];      // 2D screen-space burst particles
  let floatingTexts = [];  // 2D screen-space floating texts
  let stars = [];          // background starfield for space/night worlds

  let feedbackTimer = null;

  // ==========================================================
  // 4. PERSPECTIVE PROJECTION
  // ==========================================================
  function project(lanePos, z, worldY = 0) {
    const horizonY = H * 0.34;
    const bottomY = H * 1.05;
    const clampedZ = Math.max(-0.08, Math.min(1.25, z));
    const p = 1 / (1 + clampedZ * 5.2);
    const pMin = 1 / 6.2;
    const t = (p - pMin) / (1 - pMin);
    const scale = Math.max(0.06, 0.14 + t * 1.18);
    const trackHalfW = Math.min(W * 0.44, 340) * scale;
    const laneW = (trackHalfW * 2) / 3;
    const x = W * 0.5 + lanePos * laneW;
    const groundY = horizonY + t * (bottomY - horizonY);
    const y = groundY - worldY * scale * 135;
    return { x, y, groundY, scale, trackHalfW, laneW, t };
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  resize();

  // Initialize stars and roadside scenery
  for (let i = 0; i < 65; i++) {
    stars.push({
      x: Math.random(),
      y: Math.random() * 0.34,
      r: 0.8 + Math.random() * 1.8,
      twinkle: Math.random() * Math.PI * 2
    });
  }

  function initScenery() {
    scenery = [];
    for (let i = 0; i < 24; i++) {
      const z = i / 24;
      scenery.push({ side: -1, z, seed: Math.random(), offset: 1.55 + Math.random() * 1.1 });
      scenery.push({ side: 1, z: (z + 0.02) % 1, seed: Math.random(), offset: 1.55 + Math.random() * 1.1 });
    }
  }
  initScenery();

  // ==========================================================
  // 5. UI HELPERS & BUILD WORLD SELECTOR
  // ==========================================================
  function buildWorldStrip() {
    const strip = $("worldStrip");
    strip.innerHTML = "";
    WORLDS.forEach((w, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "world-btn" + (idx === selectedStartWorld ? " selected" : "");
      btn.innerHTML = `<span>${w.icon}</span><b>${w.name}</b><small>LV ${idx + 1}</small>`;
      btn.addEventListener("click", () => {
        selectedStartWorld = idx;
        worldIndex = idx;
        document.querySelectorAll(".world-btn").forEach((b, j) =>
          b.classList.toggle("selected", j === idx)
        );
        playSfx("lane");
      });
      strip.append(btn);
    });
  }

  function bindDifficultyStrip() {
    const buttons = document.querySelectorAll(".diff-btn");
    const syncSelected = () => {
      buttons.forEach(btn => {
        const isSelected = btn.dataset.diff === selectedDifficulty;
        btn.classList.toggle("selected", isSelected);
        btn.setAttribute("aria-checked", String(isSelected));
      });
    };
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.diff;
        if (!DIFFICULTIES[key]) return;
        selectedDifficulty = key;
        localStorage.setItem("mqs_diff", key);
        hearts = getDifficulty().hearts;
        syncSelected();
        updateHud();
        playSfx("lane");
      });
    });
    syncSelected();
  }

  function renderShop() {
    syncBankDisplays();
    const grid = $("skinsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    SKINS.forEach(skin => {
      const owned = unlockedSkins.has(skin.id);
      const equipped = equippedSkinId === skin.id;
      const canAfford = bankCoins >= skin.cost;

      const card = document.createElement("button");
      card.type = "button";
      card.className = "skin-card" + (equipped ? " equipped" : owned ? "" : " locked");

      let actionText = `🪙 ${skin.cost} UNLOCK`;
      let actionClass = canAfford ? "buy" : "cant-afford";
      if (equipped) {
        actionText = "✓ EQUIPPED";
        actionClass = "equipped";
      } else if (owned) {
        actionText = "EQUIP";
        actionClass = "owned";
      }

      card.innerHTML = `
        <div class="skin-preview" style="background:${skin.swatch}">${skin.icon}</div>
        <b>${skin.name}</b>
        <small>${skin.desc}</small>
        <span class="skin-action ${actionClass}">${actionText}</span>
      `;

      card.addEventListener("click", () => {
        if (equipped) {
          $("shopStatus").textContent = `${skin.name} is already equipped!`;
          return;
        }
        if (owned) {
          equippedSkinId = skin.id;
          saveShopState();
          renderShop();
          $("shopStatus").textContent = `✨ Equipped ${skin.name}! Ready to dash!`;
          playSfx("power");
          return;
        }
        if (bankCoins >= skin.cost) {
          bankCoins -= skin.cost;
          unlockedSkins.add(skin.id);
          equippedSkinId = skin.id;
          saveShopState();
          renderShop();
          checkAchievements();
          spawnConfetti(32);
          $("shopStatus").textContent = `🎉 Unlocked & equipped ${skin.name}!`;
          playSfx("levelup");
        } else {
          const need = skin.cost - bankCoins;
          $("shopStatus").textContent = `Collect ${need} more 🪙 coins to unlock ${skin.name}!`;
          playSfx("wrong");
        }
      });

      grid.append(card);
    });
  }

  function openShop() {
    renderShop();
    $("shopStatus").textContent = "Pick a skin to equip or unlock!";
    $("shopOverlay").hidden = false;
    playSfx("lane");
  }

  function closeShop() {
    $("shopOverlay").hidden = true;
    syncBankDisplays();
  }

  function renderReportCard() {
    const entries = Object.entries(mathStats.topics).map(([topic, data]) => {
      const total = Number(data.total || 0);
      const correct = Number(data.correct || 0);
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      return { topic, correct, total, pct };
    });

    const totalCorrect = entries.reduce((sum, e) => sum + e.correct, 0);
    const totalAttempts = entries.reduce((sum, e) => sum + e.total, 0);
    const overallPct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    $("reportOverallPct").textContent = `${overallPct}%`;
    $("reportTotalCorrect").textContent = totalCorrect;
    $("reportTotalAttempts").textContent = totalAttempts;
    $("reportBestStreak").textContent = `🔥 ${mathStats.bestStreak}`;

    const insightsEl = $("reportInsights");
    const listEl = $("topicBarsList");
    insightsEl.innerHTML = "";
    listEl.innerHTML = "";

    if (entries.length === 0) {
      listEl.innerHTML = `<div class="report-empty">🏃 Start a run and smash through Math Gates to unlock your personal accuracy report!<br>ගණිත දොරටු හරහා දුවලා ඔයාගේ ප්‍රගතිය බලන්න!</div>`;
      return;
    }

    const sortedByAcc = [...entries].sort((a, b) => b.pct - a.pct || b.correct - a.correct);
    const strongest = sortedByAcc[0];
    const weakest = sortedByAcc[sortedByAcc.length - 1];

    insightsEl.innerHTML = `
      <div class="insight-chip strong">🌟 Strongest: <b>${strongest.topic}</b> (${strongest.pct}%)</div>
      ${weakest.topic !== strongest.topic && weakest.pct < 100
        ? `<div class="insight-chip practice">💪 Practice Next: <b>${weakest.topic}</b> (${weakest.pct}%)</div>`
        : `<div class="insight-chip strong">🏆 Amazing! Keep climbing worlds!</div>`}
    `;

    sortedByAcc.forEach(item => {
      const tier = item.pct >= 80 ? "high" : item.pct >= 50 ? "mid" : "low";
      const row = document.createElement("div");
      row.className = "topic-row";
      row.innerHTML = `
        <div class="topic-row-head">
          <span>${item.topic}</span>
          <small>${item.correct} / ${item.total} (${item.pct}%)</small>
        </div>
        <div class="topic-bar-track">
          <div class="topic-bar-fill ${tier}" style="width: 0%"></div>
        </div>
      `;
      listEl.append(row);
      requestAnimationFrame(() => {
        const fill = row.querySelector(".topic-bar-fill");
        if (fill) fill.style.width = `${item.pct}%`;
      });
    });
  }

  function openReportCard() {
    renderReportCard();
    $("reportOverlay").hidden = false;
    playSfx("lane");
  }

  function closeReportCard() {
    $("reportOverlay").hidden = true;
  }

  function resetMathStats() {
    mathStats = { topics: {}, bestStreak: 0 };
    saveMathStats();
    renderReportCard();
    playSfx("lane");
  }

  function renderTrophyRoom() {
    syncBadgeCounts();
    const grid = $("badgesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    ACHIEVEMENTS.forEach(badge => {
      const isUnlocked = unlockedBadges.has(badge.id);
      const card = document.createElement("div");
      card.className = "badge-card " + (isUnlocked ? "unlocked" : "locked");
      card.innerHTML = `
        <div class="badge-medal">${isUnlocked ? badge.icon : "🔒"}</div>
        <div class="badge-info">
          <b>${badge.title}</b>
          <small>${badge.desc}</small>
          <span class="badge-tag">${isUnlocked ? "✓ UNLOCKED" : `🪙 +${badge.reward} REWARD`}</span>
        </div>
      `;
      grid.append(card);
    });
    const note = $("trophyFooterNote");
    if (note) {
      note.textContent = unlockedBadges.size === ACHIEVEMENTS.length
        ? "👑 Incredible! You unlocked every single Math Quest badge!"
        : `Unlock ${ACHIEVEMENTS.length - unlockedBadges.size} more badge(s) to become a Trophy Champion!`;
    }
  }

  function openTrophyRoom() {
    checkAchievements();
    renderTrophyRoom();
    $("trophyOverlay").hidden = false;
    playSfx("lane");
  }

  function closeTrophyRoom() {
    $("trophyOverlay").hidden = true;
  }

  function pulseHud(id, cls = "pop", ms = 480) {
    const el = $(id);
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  }

  function updateHud() {
    const w = WORLDS[worldIndex % WORLDS.length];
    const diff = getDifficulty();
    $("heartsPill").textContent = "❤️".repeat(Math.max(0, hearts)) + "🖤".repeat(Math.max(0, diff.hearts - hearts));
    const diffEl = $("hudDifficulty");
    if (diffEl) {
      diffEl.textContent = `${diff.icon} ${diff.label}`;
      diffEl.className = `hud-pill diff-badge ${selectedDifficulty}`;
    }
    $("hudLevel").textContent = level;
    $("hudWorldName").textContent = `${w.icon} ${w.name}`;
    const xpInLevel = xp % XP_PER_LEVEL;
    $("hudXpText").textContent = `${xpInLevel}/${XP_PER_LEVEL} XP`;
    $("hudXpBar").style.width = `${(xpInLevel / XP_PER_LEVEL) * 100}%`;
    $("hudScore").textContent = Math.floor(score);
    $("hudCoins").textContent = coins;
    const mult = Math.min(5, 1 + Math.floor(streak / 2));
    $("hudStreak").textContent = `x${mult}`;

    const hasPower = player.magnetTimer > 0 || player.shieldActive;
    $("powerupBar").hidden = !hasPower;
    $("magnetChip").hidden = player.magnetTimer <= 0;
    if (player.magnetTimer > 0) $("magnetTimer").textContent = `${Math.ceil(player.magnetTimer)}s`;
    $("shieldChip").hidden = !player.shieldActive;
  }

  function showFeedback(good, title, detail) {
    const toast = $("feedbackToast");
    toast.classList.toggle("bad", !good);
    $("fbIcon").textContent = good ? "🎉" : "💡";
    $("fbTitle").textContent = title;
    $("fbDetail").textContent = detail;
    toast.hidden = false;
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2300);
  }

  function spawnConfetti(count = 36) {
    const layer = $("confettiLayer");
    const icons = ["⭐", "✨", "🎉", "🪙", "🌟", "🚀"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.textContent = icons[i % icons.length];
      el.style.left = `${Math.random() * 100}%`;
      el.style.animationDelay = `${Math.random() * 0.5}s`;
      layer.append(el);
      setTimeout(() => el.remove(), 2400);
    }
  }

  function spawnBurst(x, y, color, count = 18) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 90 + Math.random() * 240;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 60,
        size: 4 + Math.random() * 6,
        color,
        life: 0.55 + Math.random() * 0.4,
        maxLife: 0.95
      });
    }
  }

  function spawnFloat(text, x, y, color = "#ffe066") {
    floatingTexts.push({
      text,
      x,
      y,
      vy: -78,
      color,
      life: 1.0,
      maxLife: 1.0
    });
  }

  // ==========================================================
  // 6. GAME FLOW: START, LEVEL UP, PAUSE, GAME OVER
  // ==========================================================
  function pickQuestion() {
    const wIdx = worldIndex % WORLDS.length;
    const curatedIdx = CURATED_QUESTIONS.findIndex((q, i) => q.world === wIdx && !usedCurated.has(i));
    if (curatedIdx >= 0) {
      usedCurated.add(curatedIdx);
      return CURATED_QUESTIONS[curatedIdx];
    }
    return generateQuestionForWorld(wIdx);
  }

  function spawnMathGate() {
    const q = pickQuestion();
    const choices = makeChoices(q.a);
    const correctLane = choices.indexOf(q.a) - 1; // -1, 0, +1
    activeGate = {
      z: 1.05,
      question: q,
      choices,
      correctLane,
      passed: false
    };

    // Clear barriers in the upper track so approaching the math gates is clean and fair
    entities = entities.filter(e => e.type !== "barrier" || e.z < 0.45);

    $("qTopic").textContent = q.topic;
    $("qText").textContent = q.q;
    $("qSinhala").textContent = q.si;
    $("qHintBox").hidden = true;
    $("qHintBox").textContent = "💡 " + q.hint;
    $("questionHud").hidden = false;
  }

  function spawnCoinPattern() {
    const lane = randInt(-1, 1);
    const count = randInt(3, 5);
    const elevated = Math.random() < 0.28;
    for (let i = 0; i < count; i++) {
      const z = 1.02 + i * 0.065;
      const arcY = elevated ? Math.sin((i / (count - 1)) * Math.PI) * 0.72 : 0;
      entities.push({
        type: "coin",
        lane,
        x: lane,
        z,
        y: arcY,
        spin: i * 0.5,
        collected: false
      });
    }
  }

  function spawnBarrierOrPowerup() {
    // Don't spawn barriers too close to an active gate
    if (activeGate && Math.abs(activeGate.z - 1.0) < 0.34) return;

    if (Math.random() < 0.16 && !player.shieldActive && player.magnetTimer <= 0) {
      const pType = Math.random() < 0.5 ? "magnet" : "shield";
      entities.push({
        type: pType,
        lane: randInt(-1, 1),
        z: 1.04,
        y: 0.18,
        collected: false
      });
      return;
    }

    // Spawn 1 (or occasionally 2 at higher levels) jumpable hurdle barriers, always leaving at least 1 open lane
    const barrierCount = level >= 3 && Math.random() < 0.35 ? 2 : 1;
    const lanes = [-1, 0, 1].sort(() => Math.random() - 0.5).slice(0, barrierCount);
    lanes.forEach(lane => {
      entities.push({
        type: "barrier",
        lane,
        z: 1.04,
        y: 0,
        hit: false
      });
    });
  }

  function startRun(startW = selectedStartWorld) {
    worldIndex = startW;
    level = startW + 1;
    xp = 0;
    score = 0;
    distance = 0;
    coins = 0;
    streak = 0;
    solvedCount = 0;
    hearts = getDifficulty().hearts;
    usedCurated.clear();

    player.lane = 0;
    player.x = 0;
    player.y = 0;
    player.vy = 0;
    player.tilt = 0;
    player.cheerTimer = 0;
    player.stumbleTimer = 0;
    player.magnetTimer = 0;
    player.shieldActive = false;

    entities = [];
    activeGate = null;
    particles = [];
    floatingTexts = [];
    nextGateCooldown = 1.6;
    obstacleCooldown = 1.1;
    coinCooldown = 0.4;
    boostTimer = 0;
    slowMoTimer = 0;
    shakeTimer = 0;
    invulnTimer = 0;

    $("startOverlay").hidden = true;
    $("pauseOverlay").hidden = true;
    $("gameOverOverlay").hidden = true;
    $("levelUpOverlay").hidden = true;
    $("feedbackToast").hidden = true;
    $("questionHud").hidden = true;
    $("hudTop").hidden = false;
    $("touchControls").hidden = false;

    state = "playing";
    updateHud();
    playSfx("jump");
  }

  function triggerLevelUp(newLevel) {
    level = newLevel;
    worldIndex = (worldIndex + 1) % WORLDS.length;
    const w = WORLDS[worldIndex];
    const rank = RANKS[Math.min(level - 1, RANKS.length - 1)];

    addCoins(15);
    let healed = false;
    if (hearts < getDifficulty().hearts) {
      hearts++;
      healed = true;
    }

    $("luNumber").textContent = level;
    $("luWorldTitle").textContent = `${w.icon} ${w.name} Unlocked!`;
    $("luRank").textContent = `${rank.si} • ${rank.full.toUpperCase()}`;
    $("luBonusChip").textContent = "+15 🪙 Bonus Coins";
    $("luHealChip").textContent = healed ? "❤️ +1 Heart Restored" : "🛡️ Bonus Shield!";
    if (!healed) player.shieldActive = true;

    const shieldEl = $("luShield");
    shieldEl.style.animation = "none";
    void shieldEl.offsetWidth;
    shieldEl.style.animation = "";

    $("levelUpOverlay").hidden = false;
    $("questionHud").hidden = true;
    state = "levelup";
    worldFlashAlpha = 0.85;
    updateHud();
    checkAchievements();
    spawnConfetti(50);
    playSfx("levelup");
  }

  function resumeFromLevelUp() {
    if (state !== "levelup") return;
    $("levelUpOverlay").hidden = true;
    state = "playing";
    boostTimer = 1.6;
    player.cheerTimer = 1.0;
    nextGateCooldown = 1.8;
    invulnTimer = 1.5;
    playSfx("power");
  }

  function triggerGameOver() {
    state = "gameover";
    $("questionHud").hidden = true;
    $("feedbackToast").hidden = true;
    $("touchControls").hidden = true;

    const finalScore = Math.floor(score);
    let isNewBest = false;
    if (finalScore > bestScore) {
      bestScore = finalScore;
      localStorage.setItem("mqs_best", String(bestScore));
      isNewBest = true;
    }

    $("goBadge").textContent = isNewBest ? "🌟 NEW HIGH SCORE!" : "RUN COMPLETE!";
    $("goFox").textContent = solvedCount >= 6 ? "🏆" : "🦊";
    $("goTitle").textContent = solvedCount >= 6 ? "Super Math Runner!" : "Great Effort, Explorer!";
    const diff = getDifficulty();
    $("goSubtitle").textContent = `${diff.icon} ${diff.label} Mode • Level ${level} (${WORLDS[worldIndex].icon} ${WORLDS[worldIndex].name})!`;
    $("goScore").textContent = finalScore;
    $("goLevel").textContent = level;
    $("goCoins").textContent = coins;
    $("goSolved").textContent = solvedCount;
    $("goBestLine").textContent = `🏆 Best Score: ${bestScore}`;
    $("bestScoreStart").textContent = bestScore;
    $("gameOverOverlay").hidden = false;
  }

  function takeHit(reasonText, detailText) {
    if (player.shieldActive) {
      player.shieldActive = false;
      invulnTimer = 1.2;
      playSfx("shield");
      const pPos = project(player.x, PLAYER_Z, player.y + 0.4);
      spawnBurst(pPos.x, pPos.y, "#38f3ff", 24);
      spawnFloat("🛡️ SHIELD SAVED!", pPos.x, pPos.y - 30, "#7cf7ff");
      if (detailText) showFeedback(false, reasonText, detailText);
      updateHud();
      return;
    }

    hearts--;
    streak = 0;
    shakeTimer = 0.42;
    shakeMagnitude = 12;
    invulnTimer = 1.3;
    player.stumbleTimer = 0.55;
    playSfx("wrong");
    pulseHud("heartsPill", "hurt", 450);

    const pPos = project(player.x, PLAYER_Z, player.y + 0.4);
    spawnBurst(pPos.x, pPos.y, "#ff4f64", 20);
    if (reasonText) showFeedback(false, reasonText, detailText || "Watch out & keep going!");
    updateHud();

    if (hearts <= 0) {
      setTimeout(() => {
        if (state === "playing") triggerGameOver();
      }, 480);
    }
  }

  // ==========================================================
  // 7. CONTROLS (KEYBOARD, SWIPE, ON-SCREEN BUTTONS)
  // ==========================================================
  function moveLeft() {
    if (state !== "playing") return;
    if (player.lane > -1) {
      player.lane--;
      player.tilt = -0.35;
      playSfx("lane");
    }
  }

  function moveRight() {
    if (state !== "playing") return;
    if (player.lane < 1) {
      player.lane++;
      player.tilt = 0.35;
      playSfx("lane");
    }
  }

  function jump() {
    if (state !== "playing") return;
    if (player.y <= 0.02) {
      player.vy = 3.15;
      playSfx("jump");
      const pPos = project(player.x, PLAYER_Z, 0);
      spawnBurst(pPos.x, pPos.y, "#ffffff", 8);
    }
  }

  document.addEventListener("keydown", e => {
    if (state === "levelup" && (e.key === "Enter" || e.key === " " || e.key === "Escape")) {
      e.preventDefault();
      resumeFromLevelUp();
      return;
    }
    if (e.key === "p" || e.key === "P" || e.key === "Escape") {
      if (state === "playing") {
        state = "paused";
        $("pauseOverlay").hidden = false;
      } else if (state === "paused") {
        state = "playing";
        $("pauseOverlay").hidden = true;
      }
      return;
    }
    if (state !== "playing") return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      e.preventDefault();
      moveLeft();
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      e.preventDefault();
      moveRight();
    } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") {
      e.preventDefault();
      jump();
    }
  });

  // Swipe gestures on canvas
  let touchStartX = 0, touchStartY = 0;
  canvas.addEventListener("touchstart", e => {
    if (!e.touches.length) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  canvas.addEventListener("touchend", e => {
    if (!e.changedTouches.length || state !== "playing") return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 28) {
      if (dx < 0) moveLeft();
      else moveRight();
    } else if (dy < -28) {
      jump();
    }
  }, { passive: true });

  // Button bindings
  $("btnLeft").addEventListener("click", moveLeft);
  $("btnRight").addEventListener("click", moveRight);
  $("btnJump").addEventListener("click", jump);
  $("startBtn").addEventListener("click", () => startRun(selectedStartWorld));
  $("playAgainBtn").addEventListener("click", () => startRun(selectedStartWorld));
  $("luContinueBtn").addEventListener("click", resumeFromLevelUp);

  $("openShopStartBtn").addEventListener("click", openShop);
  $("openShopGoBtn").addEventListener("click", openShop);
  $("closeShopBtn").addEventListener("click", closeShop);
  $("shopOverlay").addEventListener("click", e => {
    if (e.target === $("shopOverlay")) closeShop();
  });

  $("openReportStartBtn").addEventListener("click", openReportCard);
  $("openReportGoBtn").addEventListener("click", openReportCard);
  $("closeReportBtn").addEventListener("click", closeReportCard);
  $("resetStatsBtn").addEventListener("click", resetMathStats);
  $("reportOverlay").addEventListener("click", e => {
    if (e.target === $("reportOverlay")) closeReportCard();
  });

  $("openTrophyStartBtn").addEventListener("click", openTrophyRoom);
  $("openTrophyGoBtn").addEventListener("click", openTrophyRoom);
  $("closeTrophyBtn").addEventListener("click", closeTrophyRoom);
  $("trophyOverlay").addEventListener("click", e => {
    if (e.target === $("trophyOverlay")) closeTrophyRoom();
  });

  $("pauseBtn").addEventListener("click", () => {
    if (state === "playing") {
      state = "paused";
      $("pauseOverlay").hidden = false;
    }
  });
  $("resumeBtn").addEventListener("click", () => {
    if (state === "paused") {
      state = "playing";
      $("pauseOverlay").hidden = true;
    }
  });
  $("pauseRestartBtn").addEventListener("click", () => startRun(selectedStartWorld));
  $("pauseMenuBtn").addEventListener("click", () => {
    state = "menu";
    $("pauseOverlay").hidden = true;
    $("hudTop").hidden = true;
    $("questionHud").hidden = true;
    $("touchControls").hidden = true;
    $("startOverlay").hidden = false;
  });
  $("goMenuBtn").addEventListener("click", () => {
    state = "menu";
    $("gameOverOverlay").hidden = true;
    $("hudTop").hidden = true;
    $("startOverlay").hidden = false;
  });

  $("soundBtn").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    $("soundBtn").textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) playSfx("coin");
  });

  $("hintBtn").addEventListener("click", () => {
    const box = $("qHintBox");
    box.hidden = false;
    slowMoTimer = 2.6; // give player extra reading time!
    playSfx("lane");
  });

  // ==========================================================
  // 8. UPDATE LOOP
  // ==========================================================
  function update(dt) {
    runTime += dt;

    // Demo attract animation on menu
    if (state === "menu") {
      trackOffset = (trackOffset + dt * 0.22) % 1;
      player.runCycle += dt * 11;
      scenery.forEach(s => {
        s.z -= dt * 0.22;
        if (s.z < -0.05) {
          s.z += 1.08;
          s.seed = Math.random();
        }
      });
      return;
    }

    if (state !== "playing") return;

    // Speed scales gently with level and selected difficulty, eases slightly during active Math Gate
    const diff = getDifficulty();
    const levelSpeedBonus = Math.min(0.16, (level - 1) * 0.02);
    let speed = (baseRunSpeed + levelSpeedBonus) * diff.speedMult;
    if (activeGate) {
      speed *= diff.gateSpeedMult; // readable gate approach speed
      if (slowMoTimer > 0) speed *= 0.62;
    }
    if (boostTimer > 0) {
      boostTimer -= dt;
      speed *= 1.45;
    }
    if (slowMoTimer > 0) slowMoTimer -= dt;
    if (shakeTimer > 0) shakeTimer -= dt;
    if (invulnTimer > 0) invulnTimer -= dt;
    if (worldFlashAlpha > 0) worldFlashAlpha = Math.max(0, worldFlashAlpha - dt * 1.4);

    // Distance & score
    const mult = Math.min(5, 1 + Math.floor(streak / 2));
    distance += speed * dt * 60;
    score += speed * dt * 35 * mult * diff.scoreMult;
    trackOffset = (trackOffset + speed * dt * 2.2) % 1;

    // Player physics
    player.x += (player.lane - player.x) * Math.min(1, dt * 15);
    player.tilt *= Math.pow(0.06, dt);
    player.runCycle += dt * (13 + speed * 14);
    if (player.cheerTimer > 0) player.cheerTimer -= dt;
    if (player.stumbleTimer > 0) player.stumbleTimer -= dt;
    if (player.magnetTimer > 0) {
      player.magnetTimer = Math.max(0, player.magnetTimer - dt);
    }

    if (player.y > 0 || player.vy > 0) {
      player.y += player.vy * dt;
      player.vy -= 9.8 * dt;
      if (player.y <= 0) {
        player.y = 0;
        player.vy = 0;
      }
    }

    // Custom skin trail sparkles while dashing
    const activeSkin = getSkin();
    if (activeSkin.trailColor && Math.random() < dt * 28) {
      const tPos = project(player.x, PLAYER_Z + 0.01, player.y + 0.14);
      particles.push({
        x: tPos.x + (Math.random() - 0.5) * 26 * tPos.scale,
        y: tPos.y + (Math.random() - 0.5) * 12,
        vx: (Math.random() - 0.5) * 32,
        vy: 30 + Math.random() * 40,
        size: 3 + Math.random() * 3.5,
        color: activeSkin.trailColor,
        life: 0.35 + Math.random() * 0.2,
        maxLife: 0.55
      });
    }

    // Move scenery
    for (const s of scenery) {
      s.z -= speed * dt;
      if (s.z < -0.06) {
        s.z += 1.12;
        s.seed = Math.random();
      }
    }

    // Spawners
    if (!activeGate) {
      nextGateCooldown -= dt;
      if (nextGateCooldown <= 0) {
        spawnMathGate();
      }
    }

    coinCooldown -= dt;
    if (coinCooldown <= 0) {
      spawnCoinPattern();
      coinCooldown = 1.05 + Math.random() * 0.7;
    }

    obstacleCooldown -= dt;
    if (obstacleCooldown <= 0) {
      spawnBarrierOrPowerup();
      obstacleCooldown = (Math.max(0.85, 1.55 - level * 0.06) + Math.random() * 0.5) * diff.obstacleFreq;
    }

    // Update entities (coins, barriers, power-ups)
    for (const e of entities) {
      e.z -= speed * dt;

      if (e.type === "coin" && !e.collected) {
        e.spin += dt * 7;
        // Magnet attraction
        if (player.magnetTimer > 0 && e.z < 0.45 && e.z > PLAYER_Z - 0.05) {
          e.x += (player.x - e.x) * Math.min(1, dt * 12);
          e.y += (player.y + 0.2 - e.y) * Math.min(1, dt * 10);
        }
        const laneDist = Math.abs(e.x - player.x);
        const zDist = Math.abs(e.z - PLAYER_Z);
        const yDist = Math.abs(e.y - player.y);
        if (zDist < 0.048 && laneDist < 0.44 && yDist < 0.55) {
          e.collected = true;
          addCoins(1);
          score += 10 * mult;
          playSfx("coin");
          pulseHud("coinPill");
          const pos = project(e.x, e.z, e.y + 0.25);
          spawnBurst(pos.x, pos.y, "#ffd84d", 7);
          spawnFloat("+1 🪙", pos.x, pos.y - 12, "#ffe066");
        }
      } else if ((e.type === "magnet" || e.type === "shield") && !e.collected) {
        if (Math.abs(e.z - PLAYER_Z) < 0.05 && Math.abs(e.lane - player.x) < 0.48) {
          e.collected = true;
          playSfx("power");
          const pos = project(e.lane, e.z, 0.35);
          if (e.type === "magnet") {
            player.magnetTimer = 9;
            spawnBurst(pos.x, pos.y, "#ff5c8a", 18);
            spawnFloat("🧲 MAGNET!", pos.x, pos.y - 20, "#ff99b8");
          } else {
            player.shieldActive = true;
            spawnBurst(pos.x, pos.y, "#38f3ff", 18);
            spawnFloat("🛡️ SHIELD ON!", pos.x, pos.y - 20, "#8cf8ff");
          }
        }
      } else if (e.type === "barrier" && !e.hit) {
        if (Math.abs(e.z - PLAYER_Z) < 0.036 && Math.abs(e.lane - player.x) < 0.42) {
          // Player can jump cleanly over the barrier!
          if (player.y < 0.34 && invulnTimer <= 0) {
            e.hit = true;
            takeHit("OUCH! Barrier hit!", "Press ↑ or Space to jump over barriers!");
          }
        }
      }
    }

    entities = entities.filter(e => e.z > -0.08 && !e.collected);

    // Update Active Math Gate
    if (activeGate) {
      activeGate.z -= speed * dt;
      if (!activeGate.passed && activeGate.z <= PLAYER_Z + 0.015) {
        activeGate.passed = true;
        const q = activeGate.question;
        const pPos = project(player.x, PLAYER_Z, player.y + 0.55);
        $("questionHud").hidden = true;

        if (player.lane === activeGate.correctLane) {
          // CORRECT GATE SMASHED!
          solvedCount++;
          streak++;
          recordMathAttempt(q.topic, true);
          const xpGain = 25 + (streak >= 2 ? 5 : 0);
          const coinGain = 10;
          addCoins(coinGain);
          score += Math.round(120 * Math.min(5, 1 + Math.floor(streak / 2)) * diff.scoreMult);
          player.cheerTimer = 0.7;
          boostTimer = 0.75;

          const oldLvl = Math.floor(xp / XP_PER_LEVEL);
          xp += xpGain;
          const newLvl = Math.floor(xp / XP_PER_LEVEL);

          playSfx("correct");
          pulseHud("scorePill");
          pulseHud("coinPill");
          pulseHud("streakPill");
          pulseHud("levelPill");
          spawnBurst(pPos.x, pPos.y, "#42f59e", 28);
          spawnBurst(pPos.x, pPos.y, "#ffd84d", 18);
          spawnFloat(`+${xpGain} XP ⚡`, pPos.x - 36, pPos.y - 34, "#7dffbe");
          spawnFloat(`+${coinGain} 🪙`, pPos.x + 42, pPos.y - 18, "#ffe066");
          spawnConfetti(18);
          showFeedback(true, `SMASHED IT! +${xpGain} XP • +${coinGain} 🪙`, q.explain);

          activeGate = null;
          nextGateCooldown = 2.6;

          if (newLvl > oldLvl) {
            triggerLevelUp(level + 1);
          }
          checkAchievements();
        } else {
          // WRONG GATE
          recordMathAttempt(q.topic, false);
          activeGate = null;
          nextGateCooldown = 2.7;
          takeHit(`Wrong Gate! Answer was ${q.a}`, q.explain);
        }
      }
    }

    // Update particles & floating texts
    for (const p of particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 420 * dt;
      p.life -= dt;
    }
    particles = particles.filter(p => p.life > 0);

    for (const f of floatingTexts) {
      f.y += f.vy * dt;
      f.life -= dt;
    }
    floatingTexts = floatingTexts.filter(f => f.life > 0);

    if (selectedDifficulty === "pro" && score >= 500 && !unlockedBadges.has("pro_500")) {
      checkAchievements();
    }

    updateHud();
  }

  // ==========================================================
  // 9. 3D-PERSPECTIVE CANVAS RENDERER
  // ==========================================================
  function drawSkyAndHorizon(w) {
    const horizonY = H * 0.34;
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 30);
    skyGrad.addColorStop(0, w.skyTop);
    skyGrad.addColorStop(0.6, w.skyMid);
    skyGrad.addColorStop(1, w.skyBot);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, horizonY + 30);

    // Stars for space / volcano / mountain
    if (w.propType === "space" || w.propType === "mountain" || w.propType === "volcano") {
      stars.forEach(st => {
        const a = 0.4 + 0.6 * Math.sin(runTime * 3 + st.twinkle);
        ctx.fillStyle = w.propType === "volcano" ? `rgba(255,190,90,${a * 0.7})` : `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(st.x * W, st.y * H, st.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Sun / Planet / Volcano centerpiece on horizon
    if (w.propType === "space") {
      // Giant ringed Saturn-like planet
      ctx.save();
      ctx.translate(W * 0.72, horizonY * 0.56);
      ctx.fillStyle = "#9d7bff";
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffd56b";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(0, 2, 66, 15, -0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (w.propType === "volcano") {
      // Glowing volcano silhouette
      ctx.fillStyle = "#3a1019";
      ctx.beginPath();
      ctx.moveTo(W * 0.5 - 150, horizonY + 12);
      ctx.lineTo(W * 0.5 - 32, horizonY - 90);
      ctx.lineTo(W * 0.5 + 32, horizonY - 90);
      ctx.lineTo(W * 0.5 + 150, horizonY + 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ff7b24";
      ctx.beginPath();
      ctx.ellipse(W * 0.5, horizonY - 88, 30, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Bright sun / glowing orb
      const sunX = W * 0.76, sunY = horizonY * 0.46;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 54);
      sunGrad.addColorStop(0, "#fff8d6");
      sunGrad.addColorStop(0.5, "rgba(255, 224, 118, 0.7)");
      sunGrad.addColorStop(1, "rgba(255, 224, 118, 0)");
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 54, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft rolling background hills
    ctx.fillStyle = w.hillBack;
    ctx.beginPath();
    ctx.moveTo(0, horizonY + 10);
    for (let x = 0; x <= W; x += 60) {
      const h = Math.sin(x * 0.008 + w.id * 1.3) * 24 + 26;
      ctx.lineTo(x, horizonY - h + 18);
    }
    ctx.lineTo(W, horizonY + 20);
    ctx.closePath();
    ctx.fill();

    // Ground plane
    ctx.fillStyle = w.ground;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // Speed ground stripes for vivid forward motion
    const stripeCount = 12;
    for (let i = 0; i < stripeCount; i++) {
      const z1 = ((i - trackOffset) / stripeCount + 1) % 1;
      const z2 = Math.min(1, z1 + 0.045);
      const p1 = project(0, z1);
      const p2 = project(0, z2);
      ctx.fillStyle = w.groundStripe;
      ctx.fillRect(0, p2.groundY, W, Math.max(1, p1.groundY - p2.groundY));
    }
  }

  function drawTrack(w) {
    const far = project(0, 1.0);
    const near = project(0, -0.02);

    // Main track bed trapezoid
    ctx.fillStyle = w.track;
    ctx.beginPath();
    ctx.moveTo(far.x - far.trackHalfW, far.groundY);
    ctx.lineTo(far.x + far.trackHalfW, far.groundY);
    ctx.lineTo(near.x + near.trackHalfW, near.groundY);
    ctx.lineTo(near.x - near.trackHalfW, near.groundY);
    ctx.closePath();
    ctx.fill();

    // Glowing side curbs
    ctx.strokeStyle = w.trackEdge;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(far.x - far.trackHalfW, far.groundY);
    ctx.lineTo(near.x - near.trackHalfW, near.groundY);
    ctx.moveTo(far.x + far.trackHalfW, far.groundY);
    ctx.lineTo(near.x + near.trackHalfW, near.groundY);
    ctx.stroke();

    // Wooden/neon railway sleepers rushing toward camera
    const sleeperCount = 18;
    for (let i = 0; i < sleeperCount; i++) {
      const z = ((i - trackOffset) / sleeperCount + 1) % 1;
      const p = project(0, z);
      const h = Math.max(2, p.scale * 9);
      ctx.fillStyle = w.sleeper;
      ctx.fillRect(p.x - p.trackHalfW * 0.96, p.groundY - h * 0.5, p.trackHalfW * 1.92, h);
    }

    // 3-lane glowing track rails + lane dividers
    [-1, 0, 1].forEach(lane => {
      const f = project(lane, 1.0);
      const n = project(lane, -0.02);
      const railOffF = f.laneW * 0.28;
      const railOffN = n.laneW * 0.28;

      ctx.strokeStyle = w.rail;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(f.x - railOffF, f.groundY);
      ctx.lineTo(n.x - railOffN, n.groundY);
      ctx.moveTo(f.x + railOffF, f.groundY);
      ctx.lineTo(n.x + railOffN, n.groundY);
      ctx.stroke();
    });

    // Subtle lane dividers
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 2;
    [-0.5, 0.5].forEach(div => {
      const f = project(div, 1.0);
      const n = project(div, -0.02);
      ctx.beginPath();
      ctx.moveTo(f.x, f.groundY);
      ctx.lineTo(n.x, n.groundY);
      ctx.stroke();
    });

    // Highlight active player lane slightly
    const fL = project(player.lane, 0.92);
    const nL = project(player.lane, PLAYER_Z - 0.04);
    ctx.fillStyle = "rgba(255, 224, 102, 0.09)";
    ctx.beginPath();
    ctx.moveTo(fL.x - fL.laneW * 0.46, fL.groundY);
    ctx.lineTo(fL.x + fL.laneW * 0.46, fL.groundY);
    ctx.lineTo(nL.x + nL.laneW * 0.46, nL.groundY);
    ctx.lineTo(nL.x - nL.laneW * 0.46, nL.groundY);
    ctx.closePath();
    ctx.fill();
  }

  function drawSceneryProp(s, w) {
    const pos = project(s.side * s.offset, s.z, 0);
    const sc = pos.scale;
    if (sc < 0.09) return;
    ctx.save();
    ctx.translate(pos.x, pos.groundY);

    if (w.propType === "forest") {
      // Lush pine tree
      ctx.fillStyle = "#6e472b";
      ctx.fillRect(-6 * sc, -26 * sc, 12 * sc, 26 * sc);
      ctx.fillStyle = "#1c8c50";
      for (let tier = 0; tier < 3; tier++) {
        const yOff = -22 * sc - tier * 20 * sc;
        const rad = (34 - tier * 8) * sc;
        ctx.beginPath();
        ctx.moveTo(0, yOff - 32 * sc);
        ctx.lineTo(-rad, yOff);
        ctx.lineTo(rad, yOff);
        ctx.closePath();
        ctx.fill();
      }
    } else if (w.propType === "beach") {
      // Tropical palm tree
      ctx.strokeStyle = "#8a5a36";
      ctx.lineWidth = 10 * sc;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(s.side * -14 * sc, -40 * sc, s.side * -6 * sc, -78 * sc);
      ctx.stroke();
      ctx.fillStyle = "#1eb864";
      for (let a = 0; a < 5; a++) {
        const ang = -Math.PI + (a / 4) * Math.PI * 1.2;
        ctx.beginPath();
        ctx.ellipse(s.side * -6 * sc + Math.cos(ang) * 22 * sc, -78 * sc + Math.sin(ang) * 10 * sc, 24 * sc, 7 * sc, ang, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (w.propType === "candy") {
      // Giant colorful lollipop
      ctx.fillStyle = "#fff";
      ctx.fillRect(-4 * sc, -58 * sc, 8 * sc, 58 * sc);
      ctx.fillStyle = s.seed > 0.5 ? "#ff4d94" : "#38d9ff";
      ctx.beginPath();
      ctx.arc(0, -68 * sc, 22 * sc, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3.5 * sc;
      ctx.beginPath();
      ctx.arc(0, -68 * sc, 12 * sc, 0, Math.PI * 1.5);
      ctx.stroke();
    } else if (w.propType === "space") {
      // Neon glowing space crystal
      ctx.fillStyle = s.seed > 0.5 ? "#38f3ff" : "#a855f7";
      ctx.beginPath();
      ctx.moveTo(0, -68 * sc);
      ctx.lineTo(18 * sc, -22 * sc);
      ctx.lineTo(0, 0);
      ctx.lineTo(-18 * sc, -22 * sc);
      ctx.closePath();
      ctx.fill();
    } else if (w.propType === "castle") {
      // Castle turret tower
      ctx.fillStyle = "#e8dcf7";
      ctx.fillRect(-16 * sc, -66 * sc, 32 * sc, 66 * sc);
      ctx.fillStyle = "#7c3aed";
      ctx.beginPath();
      ctx.moveTo(0, -96 * sc);
      ctx.lineTo(22 * sc, -64 * sc);
      ctx.lineTo(-22 * sc, -64 * sc);
      ctx.closePath();
      ctx.fill();
    } else if (w.propType === "mountain") {
      // Snowy pine / ice spire
      ctx.fillStyle = "#3f8fd4";
      ctx.beginPath();
      ctx.moveTo(0, -82 * sc);
      ctx.lineTo(26 * sc, 0);
      ctx.lineTo(-26 * sc, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(0, -82 * sc);
      ctx.lineTo(11 * sc, -48 * sc);
      ctx.lineTo(-11 * sc, -48 * sc);
      ctx.closePath();
      ctx.fill();
    } else {
      // Volcanic obsidian pillar with glowing magma top
      ctx.fillStyle = "#26121b";
      ctx.fillRect(-14 * sc, -62 * sc, 28 * sc, 62 * sc);
      ctx.fillStyle = "#ff6d1f";
      ctx.beginPath();
      ctx.arc(0, -64 * sc, 11 * sc, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCoin(e) {
    const pos = project(e.x, e.z, e.y + 0.16);
    const r = 17 * pos.scale;
    if (r < 2) return;
    const widthScale = 0.35 + 0.65 * Math.abs(Math.cos(e.spin));

    // Ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.groundY, r * 0.75, r * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.scale(widthScale, 1);
    ctx.fillStyle = "#ffae19";
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffe359";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d97b00";
    ctx.font = `900 ${Math.max(8, r * 0.9)}px Nunito, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("★", 0, 1);
    ctx.restore();
  }

  function drawPowerup(e) {
    const bob = Math.sin(runTime * 6) * 0.08;
    const pos = project(e.lane, e.z, e.y + bob + 0.2);
    const r = 24 * pos.scale;
    if (r < 3) return;
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.fillStyle = e.type === "magnet" ? "rgba(255, 71, 126, 0.32)" : "rgba(39, 211, 255, 0.32)";
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = e.type === "magnet" ? "#ff477e" : "#24b6ff";
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3 * pos.scale;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = `${Math.max(12, r * 1.15)}px Segoe UI Emoji, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(e.type === "magnet" ? "🧲" : "🛡️", 0, 2);
    ctx.restore();
  }

  function drawBarrier(e) {
    const pos = project(e.lane, e.z, 0);
    const w = pos.laneW * 0.78;
    const h = 44 * pos.scale;
    if (h < 3) return;

    ctx.save();
    ctx.translate(pos.x, pos.groundY);

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.fillRect(-w * 0.52, -4 * pos.scale, w * 1.04, 8 * pos.scale);

    // Side posts
    ctx.fillStyle = "#3a3f5c";
    ctx.fillRect(-w * 0.45, -h, w * 0.11, h);
    ctx.fillRect(w * 0.34, -h, w * 0.11, h);

    // Red & white striped hurdle board
    const boardH = h * 0.54;
    const boardY = -h * 0.96;
    ctx.fillStyle = "#ff4558";
    ctx.beginPath();
    ctx.roundRect(-w * 0.48, boardY, w * 0.96, boardH, 6 * pos.scale);
    ctx.fill();

    // Diagonal white hazard stripes
    ctx.fillStyle = "#fff";
    for (let s = -2; s <= 2; s++) {
      ctx.fillRect(s * w * 0.19 - w * 0.04, boardY + 2, w * 0.08, boardH - 4);
    }

    // "JUMP" arrow hint on barrier when close
    if (e.z < 0.55) {
      ctx.fillStyle = "#ffe066";
      ctx.font = `1000 ${Math.max(9, 13 * pos.scale)}px Nunito, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("▲ JUMP", 0, boardY - 6 * pos.scale);
    }
    ctx.restore();
  }

  function drawMathGate(gate, w) {
    if (!gate || gate.z < -0.04) return;
    [-1, 0, 1].forEach((lane, idx) => {
      const pos = project(lane, gate.z, 0);
      const gw = pos.laneW * 0.86;
      const gh = 112 * pos.scale;
      if (gh < 8) return;

      const isTargeted = player.lane === lane;
      const val = gate.choices[idx];

      ctx.save();
      ctx.translate(pos.x, pos.groundY);

      // Glowing target floor pad when aligned
      if (isTargeted) {
        ctx.fillStyle = "rgba(255, 224, 92, 0.34)";
        ctx.beginPath();
        ctx.ellipse(0, 0, gw * 0.54, 14 * pos.scale, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Portal translucent energy curtain
      const grad = ctx.createLinearGradient(0, -gh, 0, 0);
      grad.addColorStop(0, isTargeted ? "rgba(255, 206, 68, 0.92)" : "rgba(111, 78, 242, 0.84)");
      grad.addColorStop(1, isTargeted ? "rgba(255, 138, 36, 0.55)" : "rgba(44, 30, 118, 0.45)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-gw * 0.44, -gh, gw * 0.88, gh, [18 * pos.scale, 18 * pos.scale, 4, 4]);
      ctx.fill();

      // Portal bright arch border
      ctx.strokeStyle = isTargeted ? "#fff39c" : w.gateGlow;
      ctx.lineWidth = (isTargeted ? 5.5 : 3.5) * pos.scale;
      ctx.beginPath();
      ctx.roundRect(-gw * 0.44, -gh, gw * 0.88, gh, [18 * pos.scale, 18 * pos.scale, 4, 4]);
      ctx.stroke();

      // Big Answer Plaque inside the portal
      const pillW = gw * 0.72;
      const pillH = Math.max(18, 44 * pos.scale);
      ctx.fillStyle = isTargeted ? "#ffffff" : "rgba(255,255,255,0.94)";
      ctx.beginPath();
      ctx.roundRect(-pillW * 0.5, -gh * 0.74, pillW, pillH, 12 * pos.scale);
      ctx.fill();

      ctx.fillStyle = isTargeted ? "#c94a00" : "#221e54";
      ctx.font = `1000 ${Math.max(12, Math.min(40, 31 * pos.scale))}px Nunito, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(val), 0, -gh * 0.74 + pillH * 0.52);

      ctx.restore();
    });
  }

  function drawFinn() {
    const pos = project(player.x, PLAYER_Z, player.y);
    const sc = pos.scale;
    const skin = getSkin();

    // Blink briefly during invulnerability
    if (invulnTimer > 0 && Math.floor(runTime * 16) % 2 === 0) return;

    // Ground shadow shrinks when jumping
    const shadowScale = Math.max(0.4, 1 - player.y * 0.42);
    ctx.fillStyle = "rgba(10, 12, 32, 0.36)";
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.groundY + 3, 30 * sc * shadowScale, 10 * sc * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(pos.x, pos.y);
    const runBob = player.y <= 0.01 ? Math.abs(Math.sin(player.runCycle)) * 7 * sc : 0;
    const cheerLift = player.cheerTimer > 0 ? Math.sin(player.cheerTimer * Math.PI * 3) * 10 * sc : 0;
    ctx.translate(0, -runBob - cheerLift);
    ctx.rotate(player.tilt + (player.stumbleTimer > 0 ? Math.sin(runTime * 35) * 0.22 : 0));

    // Magnet aura rings
    if (player.magnetTimer > 0) {
      const pulse = 1 + Math.sin(runTime * 10) * 0.1;
      ctx.strokeStyle = "rgba(255, 82, 136, 0.65)";
      ctx.lineWidth = 3 * sc;
      ctx.beginPath();
      ctx.arc(0, -42 * sc, 54 * sc * pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Pumping legs (behind body)
    const legSwing = Math.sin(player.runCycle) * 14 * sc;
    ctx.fillStyle = skin.shoes;
    // Left shoe
    ctx.beginPath();
    ctx.ellipse(-11 * sc, -6 * sc + Math.max(0, legSwing * 0.4), 9 * sc, 6 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    // Right shoe
    ctx.beginPath();
    ctx.ellipse(11 * sc, -6 * sc + Math.max(0, -legSwing * 0.4), 9 * sc, 6 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy swaying fox tail
    const tailWag = Math.sin(player.runCycle * 0.7) * 8 * sc;
    ctx.fillStyle = skin.furDark;
    ctx.beginPath();
    ctx.ellipse(tailWag * 0.5, -26 * sc, 15 * sc, 20 * sc, tailWag * 0.02, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = skin.cheek;
    ctx.beginPath();
    ctx.arc(tailWag * 0.7, -36 * sc, 7 * sc, 0, Math.PI * 2);
    ctx.fill();

    // Explorer Backpack
    ctx.fillStyle = skin.pack;
    ctx.beginPath();
    ctx.roundRect(-18 * sc, -56 * sc, 36 * sc, 30 * sc, 10 * sc);
    ctx.fill();
    ctx.fillStyle = skin.packTrim;
    ctx.fillRect(-12 * sc, -48 * sc, 24 * sc, 5 * sc);

    // Fluttering hero scarf
    const scarfWave = Math.sin(runTime * 18) * 6 * sc;
    ctx.fillStyle = skin.scarf;
    ctx.beginPath();
    ctx.moveTo(-14 * sc, -56 * sc);
    ctx.quadraticCurveTo(0, -50 * sc, 16 * sc, -54 * sc);
    ctx.lineTo(24 * sc + scarfWave, -38 * sc);
    ctx.lineTo(10 * sc + scarfWave * 0.5, -42 * sc);
    ctx.closePath();
    ctx.fill();

    // Fox Head
    ctx.fillStyle = skin.fur;
    ctx.beginPath();
    ctx.ellipse(0, -72 * sc, 22 * sc, 19 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pointed Fox Ears
    [-1, 1].forEach(side => {
      ctx.fillStyle = skin.furDark;
      ctx.beginPath();
      ctx.moveTo(side * 6 * sc, -86 * sc);
      ctx.lineTo(side * 22 * sc, -104 * sc);
      ctx.lineTo(side * 19 * sc, -76 * sc);
      ctx.closePath();
      ctx.fill();
      // Ear tip accent
      ctx.fillStyle = skin.earTip;
      ctx.beginPath();
      ctx.moveTo(side * 15 * sc, -95 * sc);
      ctx.lineTo(side * 22 * sc, -104 * sc);
      ctx.lineTo(side * 21 * sc, -90 * sc);
      ctx.closePath();
      ctx.fill();
    });

    // Cheek tufts
    ctx.fillStyle = skin.cheek;
    ctx.beginPath();
    ctx.ellipse(-16 * sc, -66 * sc, 8 * sc, 5 * sc, -0.3, 0, Math.PI * 2);
    ctx.ellipse(16 * sc, -66 * sc, 8 * sc, 5 * sc, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Explorer goggles on forehead
    ctx.fillStyle = skin.goggles;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2.5 * sc;
    ctx.beginPath();
    ctx.roundRect(-14 * sc, -82 * sc, 12 * sc, 8 * sc, 4 * sc);
    ctx.roundRect(2 * sc, -82 * sc, 12 * sc, 8 * sc, 4 * sc);
    ctx.fill();
    ctx.stroke();

    // Floating crown for Golden Legend skin
    if (skin.id === "golden") {
      ctx.fillStyle = "#ffe047";
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 2 * sc;
      ctx.beginPath();
      ctx.moveTo(-10 * sc, -92 * sc);
      ctx.lineTo(-12 * sc, -106 * sc);
      ctx.lineTo(-4 * sc, -98 * sc);
      ctx.lineTo(0, -109 * sc);
      ctx.lineTo(4 * sc, -98 * sc);
      ctx.lineTo(12 * sc, -106 * sc);
      ctx.lineTo(10 * sc, -92 * sc);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Shield energy bubble
    if (player.shieldActive) {
      const sGrad = ctx.createRadialGradient(0, -52 * sc, 12 * sc, 0, -52 * sc, 56 * sc);
      sGrad.addColorStop(0, "rgba(56, 243, 255, 0.05)");
      sGrad.addColorStop(0.75, "rgba(56, 243, 255, 0.25)");
      sGrad.addColorStop(1, "rgba(180, 252, 255, 0.78)");
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.arc(0, -52 * sc, 56 * sc, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawSpeedLines() {
    if (boostTimer <= 0 && streak < 3) return;
    ctx.save();
    ctx.strokeStyle = boostTimer > 0 ? "rgba(255, 224, 102, 0.45)" : "rgba(255, 255, 255, 0.22)";
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + runTime * 2;
      const r1 = Math.min(W, H) * 0.26;
      const r2 = Math.max(W, H) * 0.65;
      ctx.beginPath();
      ctx.moveTo(W * 0.5 + Math.cos(ang) * r1, H * 0.36 + Math.sin(ang) * r1);
      ctx.lineTo(W * 0.5 + Math.cos(ang) * r2, H * 0.36 + Math.sin(ang) * r2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function render() {
    const w = WORLDS[worldIndex % WORLDS.length];
    ctx.save();

    if (shakeTimer > 0) {
      const mag = shakeMagnitude * (shakeTimer / 0.42);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    drawSkyAndHorizon(w);
    drawTrack(w);

    // Depth-sort scenery, entities, and gate back-to-front (largest z first)
    const drawList = [];
    for (const s of scenery) drawList.push({ z: s.z, kind: "scenery", item: s });
    for (const e of entities) drawList.push({ z: e.z, kind: "entity", item: e });
    if (activeGate) drawList.push({ z: activeGate.z, kind: "gate", item: activeGate });
    drawList.push({ z: PLAYER_Z, kind: "player" });

    drawList.sort((a, b) => b.z - a.z);

    for (const node of drawList) {
      if (node.kind === "scenery") drawSceneryProp(node.item, w);
      else if (node.kind === "entity") {
        if (node.item.type === "coin") drawCoin(node.item);
        else if (node.item.type === "barrier") drawBarrier(node.item);
        else drawPowerup(node.item);
      } else if (node.kind === "gate") {
        drawMathGate(node.item, w);
      } else if (node.kind === "player") {
        drawFinn();
      }
    }

    drawSpeedLines();

    // Screen-space burst particles
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating reward texts
    for (const f of floatingTexts) {
      ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
      ctx.font = "1000 20px Nunito, sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(18, 16, 46, 0.85)";
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;

    // World warp flash on Level Up
    if (worldFlashAlpha > 0) {
      ctx.fillStyle = `rgba(255, 240, 175, ${worldFlashAlpha})`;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.restore();
  }

  // ==========================================================
  // 10. PWA REGISTRATION & INSTALL PROMPT
  // ==========================================================
  let deferredInstallPrompt = null;
  const installBtn = $("installAppBtn");

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.hidden = false;
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch (_) {
        // ignore dismissal
      }
      deferredInstallPrompt = null;
      installBtn.hidden = true;
    });
  }

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.hidden = true;
  });

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // service worker optional in restricted contexts
      });
    });
  }

  // ==========================================================
  // 11. MAIN ANIMATION LOOP
  // ==========================================================
  let lastTs = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // Boot
  $("bestScoreStart").textContent = bestScore;
  syncBankDisplays();
  syncBadgeCounts();
  bindDifficultyStrip();
  buildWorldStrip();
  updateHud();
  requestAnimationFrame(loop);
})();
