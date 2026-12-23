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
    // World 0: Number Forest — Addition, Subtraction, Word Problems, Rounding & Place Value
    { world: 0, sub: "c0_1", topic: "ADDITION", q: "8 + 5 = ?", si: "8ට 5ක් එකතු කළාම කීයද?", a: 13, hint: "Start at 8 and count 5 forward / 8 සිට 5ක් ගණන් කරන්න", explain: "8 + 5 = 13! නියමයි!" },
    { world: 0, sub: "c0_2", topic: "SUBTRACTION", q: "17 − 9 = ?", si: "17න් 9ක් අඩු කළාම කීයද?", a: 8, hint: "9 + 8 = 17 / 17 සිට පසුපසට 9ක් ගණන් කරන්න", explain: "17 − 9 = 8! හොඳයි!" },
    { world: 0, sub: "c0_3", topic: "ADDITION", q: "27 + 16 = ?", si: "27ට 16ක් එකතු කළාම කීයද?", a: 43, hint: "27 + 10 = 37, then + 6 / 27 + 10 = 37, තව 6ක්", explain: "27 + 16 = 43!" },
    { world: 0, sub: "c0_4", topic: "SUBTRACTION", q: "50 − 18 = ?", si: "50න් 18ක් අඩු කළාම කීයද?", a: 32, hint: "50 − 20 = 30, then + 2 / 50න් 20 අඩු කර 2ක් එකතු කරන්න", explain: "50 − 18 = 32!" },
    { world: 0, sub: "c0_5", topic: "WORD PROBLEM", q: "14 apples, eat 6 → left?", si: "ඇපල් 14න් 6ක් කෑවාම ඉතිරි කීයද?", a: 8, hint: "Subtract 6 from 14 / 14න් 6ක් අඩු කරන්න", explain: "14 − 6 = 8 apples left!" },
    { world: 0, sub: "c0_6", topic: "WORD PROBLEM", q: "Bus has 18, 9 get on → total?", si: "බසයේ 18යි, තව 9ක් නැග්ගාම මුළු ගණන?", a: 27, hint: "18 + 9 = ? / 18ට 9ක් එකතු කරන්න", explain: "18 + 9 = 27 passengers!" },
    { world: 0, sub: "c0_7", topic: "PLACE VALUE", q: "Value of 6 in 364?", si: "364හි 6 ඉලක්කමේ ස්ථානීය අගය?", a: 60, hint: "6 is in the tens place / 6 තියෙන්නේ දහයේ ස්ථානයේ", explain: "6 tens = 60!" },
    { world: 0, sub: "c0_8", topic: "ROUNDING", q: "Round 68 to nearest 10?", si: "68 ආසන්නතම දහයට වටයන්න", a: 70, hint: "8 ≥ 5, so round up / 8 නිසා ඉහළට වටයන්න", explain: "68 rounds up to 70!" },
    { world: 0, sub: "c0_9", topic: "NUMBER SENSE", q: "Double of 24 = ?", si: "24හි දෙගුණය කීයද?", a: 48, hint: "24 + 24 / 24 දෙවරක් එකතු කරන්න", explain: "24 + 24 = 48!" },
    { world: 0, sub: "c0_10", topic: "ADDITION", q: "9 + ? = 25", si: "9ට කීයක් එකතු කළාම 25ද?", a: 16, hint: "25 − 9 = ? / 25න් 9 අඩු කරන්න", explain: "9 + 16 = 25!" },

    // World 1: Times Table Bay — Multiplication, Division, Remainders, HCF/LCM & Primes
    { world: 1, sub: "c1_1", topic: "MULTIPLICATION", q: "7 × 6 = ?", si: "7 හය වරක් කීයද?", a: 42, hint: "6 groups of 7 / 7 බැගින් කණ්ඩායම් 6ක්", explain: "7 × 6 = 42! සුපිරි!" },
    { world: 1, sub: "c1_2", topic: "DIVISION", q: "56 ÷ 8 = ?", si: "56, 8න් බෙදුවාම කීයද?", a: 7, hint: "8 × ? = 56", explain: "56 ÷ 8 = 7 because 8 × 7 = 56!" },
    { world: 1, sub: "c1_3", topic: "MULTIPLICATION", q: "12 × 8 = ?", si: "12 අට වරක් කීයද?", a: 96, hint: "10×8 + 2×8 = 80 + 16", explain: "12 × 8 = 96!" },
    { world: 1, sub: "c1_4", topic: "REMAINDERS", q: "29 ÷ 5 → Remainder?", si: "29, 5න් බෙදූ විට ශේෂය කීයද?", a: 4, hint: "5 × 5 = 25, 29 − 25 = ? / 25ට කීයක් වැඩිද?", explain: "29 = 5×5 + 4, remainder is 4!" },
    { world: 1, sub: "c1_5", topic: "FACTORS & LCM", q: "LCM of 4 and 6?", si: "4 සහ 6හි කුඩාම පොදු ගුණාකාරය?", a: 12, hint: "Multiples of 4: 4,8,12 • 6: 6,12", explain: "LCM(4, 6) = 12!" },
    { world: 1, sub: "c1_6", topic: "FACTORS & LCM", q: "HCF of 12 and 18?", si: "12 සහ 18හි මහා පොදු සාධකය?", a: 6, hint: "Largest number dividing 12 & 18", explain: "HCF(12, 18) = 6!" },
    { world: 1, sub: "c1_7", topic: "WORD PROBLEM", q: "6 boxes × 9 pencils = ?", si: "පෙට්ටි 6ක පැන්සල් 9 බැගින් මුළු ගණන?", a: 54, hint: "Multiply 6 by 9 / 6 × 9", explain: "6 × 9 = 54 pencils!" },
    { world: 1, sub: "c1_8", topic: "DIVISION", q: "72 sweets ÷ 9 kids = ?", si: "ටොෆි 72ක් ළමයි 9ට බෙදුවාම එක්කෙනෙකුට?", a: 8, hint: "9 × ? = 72", explain: "72 ÷ 9 = 8 sweets each!" },
    { world: 1, sub: "c1_9", topic: "PRIMES", q: "Next prime after 11?", si: "11ට පසු ඊළඟ ප්‍රථමක සංඛ්‍යාව?", a: 13, hint: "12 is even, check 13 / 12 ඉරට්ටේ, 13 බලන්න", explain: "13 is only divisible by 1 and 13!" },
    { world: 1, sub: "c1_10", topic: "MULTIPLICATION", q: "15 × 6 = ?", si: "15 හය වරක් කීයද?", a: 90, hint: "15 × 2 = 30, then × 3", explain: "15 × 6 = 90!" },

    // World 2: Fraction Land — Fractions, Decimals, Ratios, Time & Measurements
    { world: 2, sub: "c2_1", topic: "FRACTIONS", q: "3/4 of 20 = ?", si: "20න් 4න් 3ක් කීයද?", a: 15, hint: "20 ÷ 4 = 5, then 5 × 3 / මුලින් 4න් බෙදන්න", explain: "20 ÷ 4 = 5, then 5 × 3 = 15!" },
    { world: 2, sub: "c2_2", topic: "FRACTIONS", q: "1/2 of 36 = ?", si: "36න් භාගයක් කීයද?", a: 18, hint: "Divide 36 by 2 / 36 දෙකෙන් බෙදන්න", explain: "36 ÷ 2 = 18! භාගය 18යි!" },
    { world: 2, sub: "c2_3", topic: "FRACTIONS", q: "2/3 = ?/12", si: "2/3 = ?/12 හි හිස්තැනට අගය?", a: 8, hint: "3 × 4 = 12, so 2 × 4 = ?", explain: "Multiply top & bottom by 4 → 8/12!" },
    { world: 2, sub: "c2_4", topic: "DECIMALS", q: "2.5 + 1.5 = ?", si: "2.5ට 1.5ක් එකතු කළාම?", a: 4, hint: "2 + 1 = 3 and 0.5 + 0.5 = 1", explain: "2.5 + 1.5 = 4!" },
    { world: 2, sub: "c2_5", topic: "DECIMALS", q: "6.4 − 2.9 = ?", si: "6.4න් 2.9ක් අඩු කළාම?", a: 3.5, hint: "6.4 − 3 = 3.4, then + 0.1", explain: "6.4 − 2.9 = 3.5!" },
    { world: 2, sub: "c2_6", topic: "DECIMALS", q: "4.7 × 10 = ?", si: "4.7 දහයෙන් ගුණ කළාම?", a: 47, hint: "Shift decimal 1 place right / දශම තිත දකුණට 1ක්", explain: "4.7 × 10 = 47!" },
    { world: 2, sub: "c2_7", topic: "RATIOS", q: "Ratio 2:5 → 6 : ?", si: "2:5 අනුපාතයට 6 : ? සමාන වේ", a: 15, hint: "2 × 3 = 6, so 5 × 3 = ?", explain: "Multiply both by 3 → 6 : 15!" },
    { world: 2, sub: "c2_8", topic: "TIME", q: "2 hrs 15 min = ? min", si: "පැය 2 මිනිත්තු 15 = මිනිත්තු කීයද?", a: 135, hint: "2 × 60 = 120, then + 15", explain: "120 + 15 = 135 minutes!" },
    { world: 2, sub: "c2_9", topic: "MEASUREMENTS", q: "3.5 km = ? meters", si: "කි.මී. 3.5 = මීටර් කීයද?", a: 3500, choices: [350, 3500, 3050], hint: "1 km = 1000 m → 3.5 × 1000", explain: "3.5 × 1000 = 3500 m!" },
    { world: 2, sub: "c2_10", topic: "FRACTIONS", q: "1/2 + 1/4 = ?", si: "1/2ට 1/4ක් එකතු කළාම?", a: "3/4", choices: ["3/4", "2/6", "2/4"], hint: "1/2 = 2/4, so 2/4 + 1/4", explain: "2/4 + 1/4 = 3/4!" },

    // World 3: Algebra Space — Equations, Two-Step Algebra, Substitution & Integers
    { world: 3, sub: "c3_1", topic: "ALGEBRA", q: "x + 9 = 21 → x = ?", si: "x + 9 = 21 නම් x කීයද?", a: 12, hint: "21 − 9 = x / 21න් 9 අඩු කරන්න", explain: "x = 21 − 9 = 12!" },
    { world: 3, sub: "c3_2", topic: "ALGEBRA", q: "3x = 27 → x = ?", si: "3x = 27 නම් x කීයද?", a: 9, hint: "27 ÷ 3 = x / 27, 3න් බෙදන්න", explain: "x = 27 ÷ 3 = 9!" },
    { world: 3, sub: "c3_3", topic: "ALGEBRA", q: "2x + 5 = 19 → x = ?", si: "2x + 5 = 19 නම් x කීයද?", a: 7, hint: "2x = 19 − 5 = 14, then ÷ 2", explain: "2x = 14 → x = 7!" },
    { world: 3, sub: "c3_4", topic: "ALGEBRA", q: "x ÷ 4 = 8 → x = ?", si: "x ÷ 4 = 8 නම් x කීයද?", a: 32, hint: "Multiply 8 × 4 / 8 හතරෙන් ගුණ කරන්න", explain: "x = 8 × 4 = 32!" },
    { world: 3, sub: "c3_5", topic: "ALGEBRA", q: "If a=6, 4a − 5 = ?", si: "a = 6 නම් 4a − 5 කීයද?", a: 19, hint: "4 × 6 = 24, then − 5", explain: "24 − 5 = 19!" },
    { world: 3, sub: "c3_6", topic: "INTEGERS", q: "−5 + 12 = ?", si: "−5ට 12ක් එකතු කළාම?", a: 7, hint: "Same as 12 − 5 / 12න් 5ක් අඩු කළා හා සමානයි", explain: "−5 + 12 = 7!" },
    { world: 3, sub: "c3_7", topic: "INTEGERS", q: "4 − 11 = ?", si: "4න් 11ක් අඩු කළාම?", a: -7, hint: "Goes 7 below zero / බිංදුවට වඩා 7ක් අඩුයි", explain: "4 − 11 = −7!" },
    { world: 3, sub: "c3_8", topic: "INTEGERS", q: "−4 × 6 = ?", si: "−4 × 6 කීයද?", a: -24, hint: "Negative × Positive = Negative", explain: "−4 × 6 = −24!" },
    { world: 3, sub: "c3_9", topic: "ALGEBRA", q: "3x − 7 = 20 → x = ?", si: "3x − 7 = 20 නම් x කීයද?", a: 9, hint: "3x = 20 + 7 = 27, then ÷ 3", explain: "3x = 27 → x = 9!" },
    { world: 3, sub: "c3_10", topic: "FUNCTIONS", q: "f(x) = 3x + 2 → f(5)?", si: "f(x) = 3x + 2 නම් f(5) කීයද?", a: 17, hint: "3 × 5 + 2 = ?", explain: "3(5) + 2 = 15 + 2 = 17!" },

    // World 4: Shape Kingdom — Area, Perimeter, Angles, Volume & Shapes
    { world: 4, sub: "c4_1", topic: "GEOMETRY", q: "Square side 6 → Area?", si: "පැත්ත 6 වර්ගයක වර්ගඵලය?", a: 36, hint: "Area = side × side / පැත්ත × පැත්ත", explain: "6 × 6 = 36 square units!" },
    { world: 4, sub: "c4_2", topic: "GEOMETRY", q: "Triangle b=10, h=4 → Area?", si: "පාදය 10, උස 4 ත්‍රිකෝණ වර්ගඵලය?", a: 20, hint: "1/2 × base × height / 1/2 × 10 × 4", explain: "1/2 × 10 × 4 = 20!" },
    { world: 4, sub: "c4_3", topic: "ANGLES", q: "Triangle: 50°, 60° → 3rd?", si: "ත්‍රිකෝණයේ කෝණ 50°, 60° නම් 3වන කෝණය?", a: 70, hint: "Angles sum to 180° → 180 − 110", explain: "180° − (50° + 60°) = 70°!" },
    { world: 4, sub: "c4_4", topic: "ANGLES", q: "Straight line: 125° + ? = 180°", si: "සරල රේඛාවක 125°ට ඉතිරි කෝණය?", a: 55, hint: "180 − 125 = ?", explain: "180° − 125° = 55°!" },
    { world: 4, sub: "c4_5", topic: "GEOMETRY", q: "Square Area 64 → side?", si: "වර්ගඵලය 64 වර්ගයක පැත්ත?", a: 8, hint: "? × ? = 64 / √64 කීයද?", explain: "8 × 8 = 64 → side is 8!" },
    { world: 4, sub: "c4_6", topic: "VOLUME", q: "Cube side 4 → Volume?", si: "පැත්ත 4 ඝනකයක පරිමාව?", a: 64, hint: "4 × 4 × 4 = ?", explain: "4 × 4 × 4 = 64 cubic units!" },
    { world: 4, sub: "c4_7", topic: "VOLUME", q: "Box 5×4×3 → Volume?", si: "5×4×3 පෙට්ටියක පරිමාව?", a: 60, hint: "Multiply length × width × height", explain: "5 × 4 × 3 = 60!" },
    { world: 4, sub: "c4_8", topic: "GEOMETRY", q: "Circle radius 9 → Diameter?", si: "අරය 9 වෘත්තයක විෂ්කම්භය?", a: 18, hint: "Diameter = 2 × radius / අරය × 2", explain: "2 × 9 = 18!" },
    { world: 4, sub: "c4_9", topic: "GEOMETRY", q: "Hexagon has ? sides", si: "ෂඩස්‍රයකට පැති කීයක් තියෙනවද?", a: 6, hint: "Hex = 6 / ෂඩ් = 6", explain: "A hexagon has 6 sides!" },
    { world: 4, sub: "c4_10", topic: "ANGLES", q: "Right angle = ? degrees", si: "සෘජු කෝණයක අංශක ගණන?", a: 90, choices: [45, 90, 180], hint: "Corner of a square / වර්ගයක කෙළවර කෝණය", explain: "A right angle is 90°!" },

    // World 5: Pattern Peaks — Patterns, Percentages, Averages, Discounts & Profit
    { world: 5, sub: "c5_1", topic: "PATTERNS", q: "3, 6, 12, 24, ?", si: "ඊළඟ සංඛ්‍යාව කුමක්ද?", a: 48, hint: "Multiply by 2 each step / 2න් ගුණ කරන්න", explain: "24 × 2 = 48!" },
    { world: 5, sub: "c5_2", topic: "PERCENTAGES", q: "25% of 200 = ?", si: "200න් 25%ක් කීයද?", a: 50, hint: "25% = 1/4 → 200 ÷ 4", explain: "200 ÷ 4 = 50!" },
    { world: 5, sub: "c5_3", topic: "PATTERNS", q: "1, 4, 9, 16, 25, ?", si: "ඊළඟ වර්ග සංඛ්‍යාව කුමක්ද?", a: 36, hint: "Squares: 1², 2², 3², 4², 5², 6²", explain: "6² = 36!" },
    { world: 5, sub: "c5_4", topic: "PATTERNS", q: "2, 3, 5, 8, 13, ?", si: "රටාවේ ඊළඟ සංඛ්‍යාව?", a: 21, hint: "Add the last two: 8 + 13", explain: "8 + 13 = 21 (Fibonacci pattern)!" },
    { world: 5, sub: "c5_5", topic: "PERCENTAGES", q: "15% of 200 = ?", si: "200න් 15%ක් කීයද?", a: 30, hint: "10% = 20, 5% = 10 → 20 + 10", explain: "15% of 200 = 30!" },
    { world: 5, sub: "c5_6", topic: "DISCOUNTS", q: "Rs.200 with 20% off → Price?", si: "රු.200ට 20% වට්ටමක් පසු මිල?", a: 160, hint: "20% of 200 = 40 → 200 − 40", explain: "200 − 40 = Rs.160!" },
    { world: 5, sub: "c5_7", topic: "AVERAGES", q: "Average of 8, 12, 16?", si: "8, 12, 16 හි මධ්‍යන්‍යය කීයද?", a: 12, hint: "(8 + 12 + 16) ÷ 3 = 36 ÷ 3", explain: "36 ÷ 3 = 12!" },
    { world: 5, sub: "c5_8", topic: "PROFIT & LOSS", q: "Buy 85, Sell 120 → Profit?", si: "රු.85ට ගෙන 120ට විකුණූ විට ලාභය?", a: 35, hint: "Profit = Sell − Buy / 120 − 85", explain: "120 − 85 = 35 profit!" },
    { world: 5, sub: "c5_9", topic: "PATTERNS", q: "80, 40, 20, 10, ?", si: "ඊළඟ සංඛ්‍යාව කුමක්ද?", a: 5, hint: "Divide by 2 each step / 2න් බෙදන්න", explain: "10 ÷ 2 = 5!" },
    { world: 5, sub: "c5_10", topic: "PERCENTAGES", q: "Increase 60 by 50% = ?", si: "60ක් 50%කින් වැඩි කළාම?", a: 90, hint: "50% of 60 = 30 → 60 + 30", explain: "60 + 30 = 90!" },

    // World 6: Power Volcano — Powers, Roots, BODMAS, Index Laws & Factorials
    { world: 6, sub: "c6_1", topic: "POWERS", q: "12² = ?", si: "12හි වර්ගය කීයද?", a: 144, hint: "12 × 12 / 12 දෙවරක් ගුණ කරන්න", explain: "12² = 12 × 12 = 144!" },
    { world: 6, sub: "c6_2", topic: "ORDER OF OPS", q: "6 + 4 × 3 = ?", si: "6 + 4 × 3 හි අගය?", a: 18, hint: "Multiply 4 × 3 first! / මුලින් ගුණ කරන්න", explain: "4 × 3 = 12, then 6 + 12 = 18!" },
    { world: 6, sub: "c6_3", topic: "ROOTS", q: "√121 = ?", si: "121හි වර්ගමූලය කීයද?", a: 11, hint: "? × ? = 121", explain: "11 × 11 = 121 → √121 = 11!" },
    { world: 6, sub: "c6_4", topic: "POWERS", q: "2⁵ = ?", si: "2හි 5වන බලය කීයද?", a: 32, hint: "2 × 2 × 2 × 2 × 2", explain: "2⁵ = 32!" },
    { world: 6, sub: "c6_5", topic: "POWERS", q: "5³ = ?", si: "5හි ඝනය (5×5×5) කීයද?", a: 125, hint: "5 × 5 = 25, then × 5", explain: "5³ = 125!" },
    { world: 6, sub: "c6_6", topic: "ORDER OF OPS", q: "(7 + 5) × 4 = ?", si: "(7 + 5) × 4 හි අගය?", a: 48, hint: "Brackets first: 7 + 5 = 12", explain: "12 × 4 = 48!" },
    { world: 6, sub: "c6_7", topic: "POWERS", q: "3² + 4² = ?", si: "3² + 4² කීයද?", a: 25, hint: "9 + 16 = ?", explain: "3² + 4² = 9 + 16 = 25!" },
    { world: 6, sub: "c6_8", topic: "INDEX LAWS", q: "2³ × 2⁴ = 2^?", si: "2³ × 2⁴ = 2හි කීවන බලයද?", a: 7, hint: "Add exponents: 3 + 4 / දර්ශක එකතු කරන්න", explain: "2³ × 2⁴ = 2^(3+4) = 2⁷!" },
    { world: 6, sub: "c6_9", topic: "FACTORIAL", q: "4! = 4×3×2×1 = ?", si: "4! හි අගය කීයද?", a: 24, hint: "4 × 3 = 12, then × 2", explain: "4! = 24!" },
    { world: 6, sub: "c6_10", topic: "ROOTS", q: "√169 = ?", si: "169හි වර්ගමූලය කීයද?", a: 13, hint: "13 × 13 = 169", explain: "√169 = 13!" }
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pickOne(arr) {
    return arr[randInt(0, arr.length - 1)];
  }

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  // Diverse multi-template procedural math question engine across all 7 worlds
  function generateQuestionForWorld(worldIdx) {
    const w = worldIdx % WORLDS.length;

    const generatorsByWorld = [
      // World 0: Number Forest (8 distinct types)
      [
        () => {
          const a = randInt(12, 48), b = randInt(7, 36);
          return { world: 0, sub: "w0_add", topic: "ADDITION", q: `${a} + ${b} = ?`, si: `${a}ට ${b}ක් එකතු කළාම?`, a: a + b, hint: `Split tens & ones: ${a} + ${b}`, explain: `${a} + ${b} = ${a + b}!` };
        },
        () => {
          const b = randInt(7, 29), ans = randInt(9, 42), a = b + ans;
          return { world: 0, sub: "w0_sub", topic: "SUBTRACTION", q: `${a} − ${b} = ?`, si: `${a}න් ${b}ක් අඩු කළාම?`, a: ans, hint: `Count back ${b} from ${a}`, explain: `${a} − ${b} = ${ans}!` };
        },
        () => {
          const a = randInt(5, 16), b = randInt(4, 14), c = randInt(3, 12);
          return { world: 0, sub: "w0_add3", topic: "ADDITION", q: `${a} + ${b} + ${c} = ?`, si: `${a} + ${b} + ${c} එකතුව?`, a: a + b + c, hint: `First ${a} + ${b} = ${a + b}, then + ${c}`, explain: `${a} + ${b} + ${c} = ${a + b + c}!` };
        },
        () => {
          const a = randInt(7, 24), ans = randInt(6, 22), total = a + ans;
          return { world: 0, sub: "w0_missAdd", topic: "ADDITION", q: `${a} + ? = ${total}`, si: `${a}ට කීයක් එකතු කළාම ${total}ද?`, a: ans, hint: `${total} − ${a} = ?`, explain: `${a} + ${ans} = ${total}!` };
        },
        () => {
          const ans = randInt(6, 19), rem = randInt(8, 25), a = ans + rem;
          return { world: 0, sub: "w0_missSub", topic: "SUBTRACTION", q: `${a} − ? = ${rem}`, si: `${a}න් කීයක් අඩු කළාම ${rem}ද?`, a: ans, hint: `${a} − ${rem} = ?`, explain: `${a} − ${ans} = ${rem}!` };
        },
        () => {
          const a = randInt(12, 28), b = randInt(6, 16), c = randInt(4, 12);
          const ans = a + b - c;
          return { world: 0, sub: "w0_mix", topic: "ADD & SUB", q: `${a} + ${b} − ${c} = ?`, si: `${a} + ${b} − ${c} කීයද?`, a: ans, hint: `${a} + ${b} = ${a + b}, then − ${c}`, explain: `${a + b} − ${c} = ${ans}!` };
        },
        () => {
          const n = randInt(13, 46);
          return { world: 0, sub: "w0_double", topic: "NUMBER SENSE", q: `Double of ${n} = ?`, si: `${n}හි දෙගුණය කීයද?`, a: n * 2, hint: `${n} + ${n} = ?`, explain: `${n} × 2 = ${n * 2}!` };
        },
        () => {
          const tens = randInt(2, 8) * 10;
          const ones = pickOne([1, 2, 3, 4, 6, 7, 8, 9]);
          const num = tens + ones;
          const ans = ones >= 5 ? tens + 10 : tens;
          return { world: 0, sub: "w0_round", topic: "ROUNDING", q: `Round ${num} to nearest 10?`, si: `${num} ආසන්නතම දහයට වටයන්න`, a: ans, choices: [tens, tens + 10, Math.max(10, tens - 10)], hint: ones >= 5 ? `${ones} ≥ 5 → round up` : `${ones} < 5 → round down`, explain: `${num} rounds to ${ans}!` };
        }
      ],

      // World 1: Times Table Bay (8 distinct types)
      [
        () => {
          const a = randInt(4, 14), b = randInt(3, 12);
          return { world: 1, sub: "w1_mul", topic: "MULTIPLICATION", q: `${a} × ${b} = ?`, si: `${a} × ${b} කීයද?`, a: a * b, hint: `${b} groups of ${a}`, explain: `${a} × ${b} = ${a * b}!` };
        },
        () => {
          const b = randInt(3, 12), ans = randInt(4, 14), a = b * ans;
          return { world: 1, sub: "w1_div", topic: "DIVISION", q: `${a} ÷ ${b} = ?`, si: `${a}, ${b}න් බෙදුවාම?`, a: ans, hint: `${b} × ? = ${a}`, explain: `${a} ÷ ${b} = ${ans}!` };
        },
        () => {
          const a = randInt(4, 11), ans = randInt(4, 12);
          return { world: 1, sub: "w1_missMul", topic: "MULTIPLICATION", q: `${a} × ? = ${a * ans}`, si: `${a} කීයෙන් ගුණ කළාම ${a * ans}ද?`, a: ans, hint: `${a * ans} ÷ ${a} = ?`, explain: `${a} × ${ans} = ${a * ans}!` };
        },
        () => {
          const d = randInt(4, 9), qVal = randInt(3, 8), rem = randInt(1, d - 1);
          const n = d * qVal + rem;
          return { world: 1, sub: "w1_rem", topic: "REMAINDERS", q: `${n} ÷ ${d} → Remainder?`, si: `${n}, ${d}න් බෙදූ විට ශේෂය?`, a: rem, hint: `${d} × ${qVal} = ${d * qVal}, left over?`, explain: `${n} = ${d}×${qVal} + ${rem} → remainder ${rem}!` };
        },
        () => {
          const a = randInt(12, 48), mult = pickOne([10, 100]);
          const ans = a * mult;
          return { world: 1, sub: "w1_mul10", topic: "MULTIPLICATION", q: `${a} × ${mult} = ?`, si: `${a} × ${mult} කීයද?`, a: ans, choices: [ans, ans / 10, ans * 10], hint: `Add ${mult === 10 ? "one 0" : "two 0s"} to ${a}`, explain: `${a} × ${mult} = ${ans}!` };
        },
        () => {
          const pairs = [[4, 6], [6, 8], [4, 10], [6, 9], [8, 12], [5, 6], [3, 8], [9, 12]];
          const [a, b] = pickOne(pairs);
          const lcm = (a * b) / gcd(a, b);
          return { world: 1, sub: "w1_lcm", topic: "FACTORS & LCM", q: `LCM of ${a} & ${b}?`, si: `${a} සහ ${b}හි කු.පො.ගු. (LCM)?`, a: lcm, hint: `Smallest common multiple of ${a} & ${b}`, explain: `LCM(${a}, ${b}) = ${lcm}!` };
        },
        () => {
          const pairs = [[12, 18], [16, 24], [15, 25], [14, 21], [18, 27], [20, 30], [12, 20], [24, 36]];
          const [a, b] = pickOne(pairs);
          const h = gcd(a, b);
          return { world: 1, sub: "w1_hcf", topic: "FACTORS & LCM", q: `HCF of ${a} & ${b}?`, si: `${a} සහ ${b}හි ම.පො.සා. (HCF)?`, a: h, hint: `Largest number dividing both ${a} & ${b}`, explain: `HCF(${a}, ${b}) = ${h}!` };
        },
        () => {
          const boxes = randInt(4, 11), each = randInt(5, 12);
          const items = pickOne([["bags", "candies", "බෑග්", "ටොෆි"], ["packs", "stickers", "පැකට්", "ස්ටිකර්"], ["trays", "cupcakes", "තැටි", "කේක්"]]);
          return { world: 1, sub: "w1_word", topic: "WORD PROBLEM", q: `${boxes} ${items[0]} × ${each} ${items[1]}?`, si: `${items[2]} ${boxes}ක ${items[3]} ${each} බැගින් මුළු ගණන?`, a: boxes * each, hint: `Multiply ${boxes} × ${each}`, explain: `${boxes} × ${each} = ${boxes * each}!` };
        }
      ],

      // World 2: Fraction Land (8 distinct types)
      [
        () => {
          const den = pickOne([2, 3, 4, 5, 6, 8, 10]);
          const num = den === 2 ? 1 : randInt(1, den - 1);
          const mult = randInt(3, 11);
          const total = den * mult;
          const ans = num * mult;
          return { world: 2, sub: "w2_fracOf", topic: "FRACTIONS", q: `${num}/${den} of ${total} = ?`, si: `${total}න් ${den}න් ${num}ක් කීයද?`, a: ans, hint: `${total} ÷ ${den} = ${mult}, then × ${num}`, explain: `${num}/${den} of ${total} = ${ans}!` };
        },
        () => {
          const base = pickOne([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [5, 6]]);
          const k = randInt(2, 6);
          return { world: 2, sub: "w2_equiv", topic: "FRACTIONS", q: `${base[0]}/${base[1]} = ?/${base[1] * k}`, si: `${base[0]}/${base[1]} = ?/${base[1] * k} හි හිස්තැන?`, a: base[0] * k, hint: `${base[1]} × ${k} = ${base[1] * k}, so ${base[0]} × ${k}`, explain: `${base[0] * k}/${base[1] * k} = ${base[0]}/${base[1]}!` };
        },
        () => {
          const a = randInt(11, 55) / 10;
          const b = randInt(11, 45) / 10;
          const ans = Number((a + b).toFixed(1));
          return { world: 2, sub: "w2_decAdd", topic: "DECIMALS", q: `${a.toFixed(1)} + ${b.toFixed(1)} = ?`, si: `${a.toFixed(1)} + ${b.toFixed(1)} කීයද?`, a: ans, hint: `Line up the decimal points / දශම තිත එක එල්ලේ තබන්න`, explain: `${a.toFixed(1)} + ${b.toFixed(1)} = ${ans}!` };
        },
        () => {
          const b = randInt(12, 39) / 10;
          const diff = randInt(11, 45) / 10;
          const a = Number((b + diff).toFixed(1));
          const ans = Number(diff.toFixed(1));
          return { world: 2, sub: "w2_decSub", topic: "DECIMALS", q: `${a.toFixed(1)} − ${b.toFixed(1)} = ?`, si: `${a.toFixed(1)}න් ${b.toFixed(1)} අඩු කළාම?`, a: ans, hint: `Subtract tenths then whole numbers`, explain: `${a.toFixed(1)} − ${b.toFixed(1)} = ${ans}!` };
        },
        () => {
          const d = randInt(12, 89) / 10;
          const ans = Math.round(d * 10);
          return { world: 2, sub: "w2_dec10", topic: "DECIMALS", q: `${d.toFixed(1)} × 10 = ?`, si: `${d.toFixed(1)} දහයෙන් ගුණ කළාම?`, a: ans, hint: `Move decimal point 1 step right`, explain: `${d.toFixed(1)} × 10 = ${ans}!` };
        },
        () => {
          const r1 = randInt(2, 5), r2 = randInt(2, 6);
          const k = randInt(2, 6);
          return { world: 2, sub: "w2_ratio", topic: "RATIOS", q: `Ratio ${r1}:${r2} → ${r1 * k} : ?`, si: `${r1}:${r2} අනුපාතයේ ${r1 * k} : ?`, a: r2 * k, hint: `${r1} × ${k} = ${r1 * k}, so ${r2} × ${k}`, explain: `${r1 * k} : ${r2 * k} simplifies to ${r1}:${r2}!` };
        },
        () => {
          const hrs = randInt(1, 4), mins = pickOne([10, 15, 20, 25, 30, 40, 45]);
          const ans = hrs * 60 + mins;
          return { world: 2, sub: "w2_time", topic: "TIME", q: `${hrs}h ${mins}m = ? min`, si: `පැය ${hrs} මිනිත්තු ${mins} = මිනිත්තු කීයද?`, a: ans, hint: `${hrs} × 60 = ${hrs * 60}, then + ${mins}`, explain: `${hrs * 60} + ${mins} = ${ans} min!` };
        },
        () => {
          const fracList = [
            { q: "1/2 + 1/4 = ?", si: "1/2 + 1/4 කීයද?", a: "3/4", choices: ["3/4", "2/6", "1/3"], hint: "2/4 + 1/4 = ?", explain: "1/2 + 1/4 = 3/4!" },
            { q: "3/4 − 1/2 = ?", si: "3/4න් 1/2ක් අඩු කළාම?", a: "1/4", choices: ["1/4", "2/2", "1/2"], hint: "3/4 − 2/4 = ?", explain: "3/4 − 2/4 = 1/4!" },
            { q: "2/5 + 1/5 = ?", si: "2/5 + 1/5 කීයද?", a: "3/5", choices: ["3/5", "3/10", "2/5"], hint: "Same denominator: add tops", explain: "2/5 + 1/5 = 3/5!" },
            { q: "5/6 − 1/6 = ?", si: "5/6න් 1/6ක් අඩු කළාම?", a: "2/3", choices: ["2/3", "4/12", "1/3"], hint: "4/6 simplifies to ?", explain: "4/6 = 2/3!" },
            { q: "1/5 as a % = ?", si: "1/5 ප්‍රතිශතයක් ලෙස?", a: "20%", choices: ["20%", "25%", "15%"], hint: "100 ÷ 5 = ?", explain: "1/5 = 20%!" },
            { q: "3/4 as a % = ?", si: "3/4 ප්‍රතිශතයක් ලෙස?", a: "75%", choices: ["75%", "60%", "80%"], hint: "3 × 25% = ?", explain: "3/4 = 75%!" }
          ];
          const item = pickOne(fracList);
          return { world: 2, sub: "w2_fracOp", topic: "FRACTIONS", ...item };
        }
      ],

      // World 3: Algebra Space (8 distinct types)
      [
        () => {
          const x = randInt(5, 24), b = randInt(6, 19);
          return { world: 3, sub: "w3_addX", topic: "ALGEBRA", q: `x + ${b} = ${x + b} → x = ?`, si: `x + ${b} = ${x + b} නම් x?`, a: x, hint: `Subtract ${b} from ${x + b}`, explain: `x = ${x + b} − ${b} = ${x}!` };
        },
        () => {
          const b = randInt(5, 18), res = randInt(6, 22), x = b + res;
          return { world: 3, sub: "w3_subX", topic: "ALGEBRA", q: `x − ${b} = ${res} → x = ?`, si: `x − ${b} = ${res} නම් x?`, a: x, hint: `Add ${res} + ${b}`, explain: `x = ${res} + ${b} = ${x}!` };
        },
        () => {
          const m = randInt(2, 9), x = randInt(3, 13);
          return { world: 3, sub: "w3_mulX", topic: "ALGEBRA", q: `${m}x = ${m * x} → x = ?`, si: `${m}x = ${m * x} නම් x?`, a: x, hint: `Divide ${m * x} by ${m}`, explain: `x = ${m * x} ÷ ${m} = ${x}!` };
        },
        () => {
          const m = randInt(2, 6), x = randInt(3, 11), b = randInt(3, 14);
          const rhs = m * x + b;
          return { world: 3, sub: "w3_twoStepAdd", topic: "ALGEBRA", q: `${m}x + ${b} = ${rhs} → x?`, si: `${m}x + ${b} = ${rhs} නම් x?`, a: x, hint: `${m}x = ${rhs} − ${b} = ${m * x}`, explain: `${m}x = ${m * x} → x = ${x}!` };
        },
        () => {
          const m = randInt(2, 6), x = randInt(4, 11), b = randInt(2, 10);
          const rhs = m * x - b;
          return { world: 3, sub: "w3_twoStepSub", topic: "ALGEBRA", q: `${m}x − ${b} = ${rhs} → x?`, si: `${m}x − ${b} = ${rhs} නම් x?`, a: x, hint: `${m}x = ${rhs} + ${b} = ${m * x}`, explain: `${m}x = ${m * x} → x = ${x}!` };
        },
        () => {
          const d = randInt(3, 8), res = randInt(4, 12);
          return { world: 3, sub: "w3_divX", topic: "ALGEBRA", q: `x ÷ ${d} = ${res} → x?`, si: `x ÷ ${d} = ${res} නම් x?`, a: d * res, hint: `Multiply ${res} × ${d}`, explain: `x = ${res} × ${d} = ${d * res}!` };
        },
        () => {
          const m = randInt(2, 6), a = randInt(3, 9), b = randInt(2, 10);
          return { world: 3, sub: "w3_eval", topic: "FUNCTIONS", q: `If a=${a}, ${m}a + ${b} = ?`, si: `a = ${a} නම් ${m}a + ${b} කීයද?`, a: m * a + b, hint: `${m} × ${a} = ${m * a}, then + ${b}`, explain: `${m}(${a}) + ${b} = ${m * a + b}!` };
        },
        () => {
          const mode = randInt(0, 2);
          if (mode === 0) {
            const a = randInt(3, 12), b = randInt(a + 2, a + 14);
            return { world: 3, sub: "w3_int", topic: "INTEGERS", q: `−${a} + ${b} = ?`, si: `−${a}ට ${b}ක් එකතු කළාම?`, a: b - a, hint: `Same as ${b} − ${a}`, explain: `−${a} + ${b} = ${b - a}!` };
          } else if (mode === 1) {
            const a = randInt(2, 9), b = randInt(a + 3, a + 12);
            return { world: 3, sub: "w3_int", topic: "INTEGERS", q: `${a} − ${b} = ?`, si: `${a}න් ${b}ක් අඩු කළාම?`, a: a - b, hint: `Difference is ${b - a}, below zero`, explain: `${a} − ${b} = ${a - b}!` };
          }
          const a = randInt(2, 8), b = randInt(3, 8);
          return { world: 3, sub: "w3_int", topic: "INTEGERS", q: `−${a} × ${b} = ?`, si: `−${a} × ${b} කීයද?`, a: -(a * b), hint: `Negative × Positive = Negative`, explain: `−${a} × ${b} = −${a * b}!` };
        }
      ],

      // World 4: Shape Kingdom (8 distinct types)
      [
        () => {
          const s = randInt(4, 14);
          return { world: 4, sub: "w4_sqArea", topic: "GEOMETRY", q: `Square side ${s} → Area?`, si: `පැත්ත ${s} වර්ගයක වර්ගඵලය?`, a: s * s, hint: `Area = ${s} × ${s}`, explain: `${s} × ${s} = ${s * s}!` };
        },
        () => {
          const s = randInt(5, 18);
          return { world: 4, sub: "w4_sqPerim", topic: "GEOMETRY", q: `Square side ${s} → Perimeter?`, si: `පැත්ත ${s} වර්ගයක පරිමිතිය?`, a: s * 4, hint: `4 equal sides: 4 × ${s}`, explain: `4 × ${s} = ${s * 4}!` };
        },
        () => {
          const l = randInt(5, 14), wid = randInt(3, 9);
          return { world: 4, sub: "w4_rectArea", topic: "GEOMETRY", q: `Rect ${l}×${wid} → Area?`, si: `${l} සහ ${wid} ඍජුකෝණාස්‍ර වර්ගඵලය?`, a: l * wid, hint: `Area = length × width`, explain: `${l} × ${wid} = ${l * wid}!` };
        },
        () => {
          const l = randInt(5, 14), wid = randInt(3, 9);
          return { world: 4, sub: "w4_rectPerim", topic: "GEOMETRY", q: `Rect ${l}×${wid} → Perimeter?`, si: `${l} සහ ${wid} ඍජුකෝණාස්‍ර පරිමිතිය?`, a: 2 * (l + wid), hint: `2 × (${l} + ${wid})`, explain: `2 × (${l} + ${wid}) = ${2 * (l + wid)}!` };
        },
        () => {
          const b = randInt(4, 14) * 2, h = randInt(3, 10);
          return { world: 4, sub: "w4_triArea", topic: "GEOMETRY", q: `Triangle b=${b}, h=${h} → Area?`, si: `පාදය ${b}, උස ${h} ත්‍රිකෝණ වර්ගඵලය?`, a: (b * h) / 2, hint: `1/2 × ${b} × ${h}`, explain: `1/2 × ${b} × ${h} = ${(b * h) / 2}!` };
        },
        () => {
          const a1 = randInt(30, 80), a2 = randInt(30, 80);
          const ans = 180 - a1 - a2;
          return { world: 4, sub: "w4_triAng", topic: "ANGLES", q: `Triangle: ${a1}°, ${a2}° → 3rd?`, si: `ත්‍රිකෝණ කෝණ ${a1}°, ${a2}° නම් 3වන කෝණය?`, a: ans, hint: `180 − (${a1} + ${a2}) = 180 − ${a1 + a2}`, explain: `180° − ${a1 + a2}° = ${ans}°!` };
        },
        () => {
          const ang = randInt(25, 145);
          const ans = 180 - ang;
          return { world: 4, sub: "w4_lineAng", topic: "ANGLES", q: `Line angle: ${ang}° + ? = 180°`, si: `සරල රේඛාවක ${ang}°ට ඉතිරි කෝණය?`, a: ans, hint: `180 − ${ang} = ?`, explain: `180° − ${ang}° = ${ans}°!` };
        },
        () => {
          const l = randInt(3, 7), wBox = randInt(2, 6), h = randInt(2, 5);
          return { world: 4, sub: "w4_vol", topic: "VOLUME", q: `Box ${l}×${wBox}×${h} → Volume?`, si: `${l}×${wBox}×${h} ඝනකාභයක පරිමාව?`, a: l * wBox * h, hint: `${l} × ${wBox} × ${h}`, explain: `${l} × ${wBox} × ${h} = ${l * wBox * h}!` };
        }
      ],

      // World 5: Pattern Peaks (8 distinct types)
      [
        () => {
          const start = randInt(2, 12), step = randInt(3, 9);
          const seq = [start, start + step, start + step * 2, start + step * 3];
          const ans = start + step * 4;
          return { world: 5, sub: "w5_arithUp", topic: "PATTERNS", q: `${seq.join(", ")}, ?`, si: "ඊළඟ සංඛ්‍යාව කුමක්ද?", a: ans, hint: `Add +${step} each time`, explain: `${seq[3]} + ${step} = ${ans}!` };
        },
        () => {
          const step = randInt(4, 9), ans = randInt(5, 22);
          const seq = [ans + step * 4, ans + step * 3, ans + step * 2, ans + step];
          return { world: 5, sub: "w5_arithDown", topic: "PATTERNS", q: `${seq.join(", ")}, ?`, si: "අඩු වන රටාවේ ඊළඟ සංඛ්‍යාව?", a: ans, hint: `Subtract −${step} each step`, explain: `${seq[3]} − ${step} = ${ans}!` };
        },
        () => {
          const mult = pickOne([2, 3]), start = randInt(1, mult === 2 ? 5 : 2);
          const seq = [start, start * mult, start * mult * mult, start * mult * mult * mult];
          const ans = seq[3] * mult;
          return { world: 5, sub: "w5_geom", topic: "PATTERNS", q: `${seq.join(", ")}, ?`, si: "ගුණ වන රටාවේ ඊළඟ සංඛ්‍යාව?", a: ans, hint: `Multiply by ${mult} each time`, explain: `${seq[3]} × ${mult} = ${ans}!` };
        },
        () => {
          const a = randInt(1, 5), b = randInt(2, 6);
          const c = a + b, d = b + c, e = c + d;
          return { world: 5, sub: "w5_fibo", topic: "PATTERNS", q: `${a}, ${b}, ${c}, ${d}, ?`, si: "රටාවේ ඊළඟ සංඛ්‍යාව?", a: e, hint: `Add previous two: ${c} + ${d}`, explain: `${c} + ${d} = ${e}!` };
        },
        () => {
          const pct = pickOne([10, 20, 25, 30, 40, 50, 75]);
          const basePool = pct === 25 || pct === 75 ? [40, 80, 120, 160, 200] : [50, 80, 100, 120, 150, 200, 300];
          const base = pickOne(basePool);
          const ans = Math.round((pct / 100) * base);
          return { world: 5, sub: "w5_pct", topic: "PERCENTAGES", q: `${pct}% of ${base} = ?`, si: `${base}න් ${pct}%ක් කීයද?`, a: ans, hint: `${pct}/100 × ${base}`, explain: `${pct}% of ${base} = ${ans}!` };
        },
        () => {
          const price = pickOne([100, 150, 200, 250, 300, 400]);
          const disc = pickOne([10, 20, 50]);
          const off = (price * disc) / 100;
          const ans = price - off;
          return { world: 5, sub: "w5_disc", topic: "DISCOUNTS", q: `Rs.${price} (${disc}% off) → ?`, si: `රු.${price}ට ${disc}% වට්ටමක් පසු මිල?`, a: ans, hint: `${disc}% of ${price} = ${off} → ${price} − ${off}`, explain: `${price} − ${off} = Rs.${ans}!` };
        },
        () => {
          const mid = randInt(6, 22), gap = randInt(2, 7);
          const nums = [mid - gap, mid, mid + gap];
          return { world: 5, sub: "w5_avg", topic: "AVERAGES", q: `Average of ${nums.join(", ")}?`, si: `${nums.join(", ")} හි මධ්‍යන්‍යය?`, a: mid, hint: `(${nums[0]} + ${nums[1]} + ${nums[2]}) ÷ 3`, explain: `Sum is ${mid * 3}, ÷ 3 = ${mid}!` };
        },
        () => {
          const buy = randInt(40, 150), profit = randInt(15, 65), sell = buy + profit;
          return { world: 5, sub: "w5_profit", topic: "PROFIT & LOSS", q: `Buy ${buy}, Sell ${sell} → Profit?`, si: `රු.${buy}ට ගෙන ${sell}ට විකුණූ විට ලාභය?`, a: profit, hint: `Sell − Buy = ${sell} − ${buy}`, explain: `${sell} − ${buy} = ${profit}!` };
        }
      ],

      // World 6: Power Volcano (8 distinct types)
      [
        () => {
          const n = randInt(4, 16);
          return { world: 6, sub: "w6_sq", topic: "POWERS", q: `${n}² = ?`, si: `${n}හි වර්ගය කීයද?`, a: n * n, hint: `${n} × ${n}`, explain: `${n}² = ${n * n}!` };
        },
        () => {
          const n = randInt(2, 6);
          return { world: 6, sub: "w6_cube", topic: "POWERS", q: `${n}³ = ?`, si: `${n}හි ඝනය (${n}×${n}×${n})?`, a: n * n * n, hint: `${n} × ${n} = ${n * n}, then × ${n}`, explain: `${n}³ = ${n * n * n}!` };
        },
        () => {
          const r = randInt(4, 15);
          return { world: 6, sub: "w6_sqrt", topic: "ROOTS", q: `√${r * r} = ?`, si: `${r * r}හි වර්ගමූලය කීයද?`, a: r, hint: `? × ? = ${r * r}`, explain: `${r} × ${r} = ${r * r} → √${r * r} = ${r}!` };
        },
        () => {
          const a = randInt(3, 14), b = randInt(2, 8), c = randInt(2, 7);
          const ans = a + b * c;
          return { world: 6, sub: "w6_bodmas1", topic: "ORDER OF OPS", q: `${a} + ${b} × ${c} = ?`, si: `${a} + ${b} × ${c} හි අගය?`, a: ans, hint: `Multiply ${b} × ${c} first!`, explain: `${b}×${c} = ${b * c}, + ${a} = ${ans}!` };
        },
        () => {
          const a = randInt(3, 10), b = randInt(2, 9), c = randInt(2, 6);
          const ans = (a + b) * c;
          return { world: 6, sub: "w6_bodmas2", topic: "ORDER OF OPS", q: `(${a} + ${b}) × ${c} = ?`, si: `(${a} + ${b}) × ${c} හි අගය?`, a: ans, hint: `Brackets first: ${a} + ${b} = ${a + b}`, explain: `${a + b} × ${c} = ${ans}!` };
        },
        () => {
          const c = randInt(2, 7), qVal = randInt(3, 9), b = c * qVal, a = randInt(4, 15);
          const ans = a + qVal;
          return { world: 6, sub: "w6_bodmas3", topic: "ORDER OF OPS", q: `${a} + ${b} ÷ ${c} = ?`, si: `${a} + ${b} ÷ ${c} හි අගය?`, a: ans, hint: `Divide first: ${b} ÷ ${c} = ${qVal}`, explain: `${qVal} + ${a} = ${ans}!` };
        },
        () => {
          const a = randInt(2, 7), b = randInt(2, 6);
          const ans = a * a + b * b;
          return { world: 6, sub: "w6_powSum", topic: "POWERS", q: `${a}² + ${b}² = ?`, si: `${a}² + ${b}² කීයද?`, a: ans, hint: `${a * a} + ${b * b} = ?`, explain: `${a * a} + ${b * b} = ${ans}!` };
        },
        () => {
          const base = pickOne([2, 3, 5, 10]);
          const isMul = Math.random() < 0.55;
          if (isMul) {
            const p1 = randInt(2, 5), p2 = randInt(2, 5);
            return { world: 6, sub: "w6_idx", topic: "INDEX LAWS", q: `${base}^${p1} × ${base}^${p2} = ${base}^?`, si: `${base}^${p1} × ${base}^${p2} = ${base}හි කීවන බලයද?`, a: p1 + p2, hint: `Add powers: ${p1} + ${p2}`, explain: `${p1} + ${p2} = ${p1 + p2}!` };
          }
          const p2 = randInt(2, 4), ans = randInt(2, 5), p1 = p2 + ans;
          return { world: 6, sub: "w6_idx", topic: "INDEX LAWS", q: `${base}^${p1} ÷ ${base}^${p2} = ${base}^?`, si: `${base}^${p1} ÷ ${base}^${p2} = ${base}හි කීවන බලයද?`, a: ans, hint: `Subtract powers: ${p1} − ${p2}`, explain: `${p1} − ${p2} = ${ans}!` };
        }
      ]
    ];

    const list = generatorsByWorld[w];
    return list[randInt(0, list.length - 1)]();
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function makeChoices(q) {
    if (Array.isArray(q.choices) && q.choices.length === 3) {
      return shuffleArray(q.choices);
    }
    const correct = q.a;
    const set = new Set([correct]);
    const isFloat = typeof correct === "number" && !Number.isInteger(correct);

    let offsets;
    if (isFloat) {
      offsets = [-1.5, -1, -0.5, -0.4, -0.2, 0.2, 0.4, 0.5, 1, 1.5];
    } else if (Math.abs(correct) >= 100) {
      offsets = [-20, -15, -12, -10, -5, -4, 4, 5, 10, 12, 15, 20];
    } else if (correct < 0) {
      offsets = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
    } else {
      offsets = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 10, -10];
    }

    let guard = 0;
    while (set.size < 3 && guard < 50) {
      guard++;
      const off = offsets[randInt(0, offsets.length - 1)];
      const raw = correct + off;
      const candidate = isFloat ? Number(raw.toFixed(1)) : raw;
      const allowNeg = correct < 0;
      if ((allowNeg || candidate >= 0) && candidate !== correct) {
        set.add(candidate);
      }
    }
    let fallbackStep = isFloat ? 0.5 : 1;
    while (set.size < 3) {
      const candidate = isFloat ? Number((correct + fallbackStep).toFixed(1)) : correct + fallbackStep;
      set.add(candidate);
      fallbackStep += isFloat ? 0.5 : 1;
    }
    return shuffleArray(Array.from(set));
  }

  // ==========================================================
  // 2. AUDIO SYNTHESIZER & ANIME ARCADE BGM (WEB AUDIO API)
  // ==========================================================
  let soundEnabled = true;
  let bgmEnabled = localStorage.getItem("mqs_bgm") !== "off";
  let audioCtx = null;
  let bgmTimer = null;
  let bgmStep = 0;

  function ensureAudioCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  // Upbeat 32-step shonen anime arcade melody & bassline (frequencies in Hz, 0 = rest)
  const BGM_LEAD = [
    523.25, 0, 659.25, 783.99, 880.0, 0, 783.99, 659.25,
    587.33, 659.25, 783.99, 0, 659.25, 0, 523.25, 0,
    698.46, 0, 880.0, 1046.5, 987.77, 0, 880.0, 783.99,
    659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 0
  ];
  const BGM_BASS = [
    130.81, 0, 196.0, 0, 164.81, 0, 196.0, 0,
    146.83, 0, 220.0, 0, 196.0, 0, 146.83, 0,
    174.61, 0, 220.0, 0, 196.0, 0, 246.94, 0,
    130.81, 0, 196.0, 0, 196.0, 146.83, 130.81, 0
  ];

  function playBgmNote(freq, dur, wave, vol) {
    if (!audioCtx || !freq) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function tickBgm() {
    if (!bgmEnabled || state !== "playing" || document.hidden) return;
    try {
      const ctxA = ensureAudioCtx();
      if (!ctxA || ctxA.state !== "running") return;
      const idx = bgmStep % BGM_LEAD.length;
      const worldShift = [1, 1.059, 1.122, 0.944, 1.0, 1.059, 1.189][worldIndex % 7] || 1;
      const leadFreq = BGM_LEAD[idx] ? BGM_LEAD[idx] * worldShift : 0;
      const bassFreq = BGM_BASS[idx] ? BGM_BASS[idx] * worldShift : 0;

      if (leadFreq) playBgmNote(leadFreq, 0.145, "triangle", 0.042);
      if (bassFreq) playBgmNote(bassFreq, 0.16, "sine", 0.055);
      if (idx % 4 === 2) playBgmNote(1567.98 * worldShift, 0.045, "sine", 0.014);

      bgmStep = (bgmStep + 1) % BGM_LEAD.length;
    } catch (_) {
      // ignore autoplay blocks until user gesture
    }
  }

  function startBgm() {
    if (!bgmEnabled || bgmTimer) return;
    ensureAudioCtx();
    bgmTimer = setInterval(tickBgm, 175);
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function syncBgmButton() {
    const btn = $("bgmBtn");
    if (!btn) return;
    btn.textContent = bgmEnabled ? "🎵" : "🔇";
    btn.classList.toggle("muted", !bgmEnabled);
    btn.title = bgmEnabled ? "Anime BGM: ON" : "Anime BGM: OFF";
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopBgm();
    else if (state === "playing" && bgmEnabled) startBgm();
  });

  function playSfx(type) {
    if (!soundEnabled) return;
    try {
      if (!ensureAudioCtx()) return;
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
      name: "Sora • Sky Striker",
      shortName: "SORA",
      jpName: "そら",
      avatar: "assets/anime-sora.svg",
      desc: "Shonen speed runner with crimson jacket • ප්‍රධාන වීරයා",
      abilityName: "Sky Boost",
      abilityTag: "★ +15% SCORE",
      abilityDetail: "+15% Score Bonus on every run",
      scoreMult: 1.15,
      gateSpeedBonus: 1.0,
      magnetMult: 1.0,
      boostMult: 1.0,
      startShield: false,
      icon: "★",
      cost: 0,
      hair: "#1d4ed8",
      hairShade: "#102a7a",
      hairAccent: "#ff3358",
      hairStyle: "spiky",
      jacket: "#ff3358",
      jacketTrim: "#fffaf0",
      pants: "#1f2544",
      scarf: "#ffd026",
      goggles: "#1cc5ff",
      shoes: "#ff3358",
      trailColor: null
    },
    {
      id: "frost",
      name: "Yuki • Frost Blade",
      shortName: "YUKI",
      jpName: "ゆき",
      avatar: "assets/anime-yuki.svg",
      desc: "Cool frost heroine with icy aura trail • හිම වීරවරිය",
      abilityName: "Frost Focus",
      abilityTag: "❄ +22% GATE SLOW-MO",
      abilityDetail: "Math Gates approach 22% slower",
      scoreMult: 1.0,
      gateSpeedBonus: 0.78,
      magnetMult: 1.0,
      boostMult: 1.0,
      startShield: false,
      icon: "❄",
      cost: 30,
      hair: "#e6f7ff",
      hairShade: "#8cd6ff",
      hairAccent: "#00b4ff",
      hairStyle: "long",
      jacket: "#1966d2",
      jacketTrim: "#ffffff",
      pants: "#182447",
      scarf: "#00d2ff",
      goggles: "#ffffff",
      shoes: "#00b4ff",
      trailColor: "#7ceeff"
    },
    {
      id: "astro",
      name: "Kai • Cyber Drift",
      shortName: "KAI",
      jpName: "かい",
      avatar: "assets/anime-kai.svg",
      desc: "Mecha pilot runner with neon cyber trail • සයිබර් නියමුවා",
      abilityName: "Hyper Magnet",
      abilityTag: "⚡ 2x MAGNET & BOOST",
      abilityDetail: "2x Magnet duration & 1.5x Boost",
      scoreMult: 1.0,
      gateSpeedBonus: 1.0,
      magnetMult: 2.0,
      boostMult: 1.5,
      startShield: false,
      icon: "⚡",
      cost: 60,
      hair: "#1e2447",
      hairShade: "#0e1129",
      hairAccent: "#00f5d4",
      hairStyle: "cyber",
      jacket: "#1b2240",
      jacketTrim: "#ff3358",
      pants: "#11152b",
      scarf: "#00f5d4",
      goggles: "#00f5d4",
      shoes: "#ff3358",
      trailColor: "#00f5d4"
    },
    {
      id: "golden",
      name: "Hikari • Star Legend",
      shortName: "HIKARI",
      jpName: "ひかり",
      avatar: "assets/anime-hikari.svg",
      desc: "Radiant golden champion with star sparks • තරු ශූරිය",
      abilityName: "Star Aegis",
      abilityTag: "♛ FREE START SHIELD",
      abilityDetail: "Starts every stage with Barrier Shield",
      scoreMult: 1.0,
      gateSpeedBonus: 1.0,
      magnetMult: 1.0,
      boostMult: 1.0,
      startShield: true,
      icon: "♛",
      cost: 100,
      hair: "#ffcf33",
      hairShade: "#e68a00",
      hairAccent: "#fff4a3",
      hairStyle: "legend",
      jacket: "#d92647",
      jacketTrim: "#ffd026",
      pants: "#2b1636",
      scarf: "#fffaf0",
      goggles: "#ffd026",
      shoes: "#d92647",
      trailColor: "#ffe066"
    }
  ];

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let state = "menu"; // "menu" | "playing" | "paused" | "levelup" | "gameover"
  const LANG_MODES = ["both", "en", "si"];
  let langMode = LANG_MODES.includes(localStorage.getItem("mqs_lang")) ? localStorage.getItem("mqs_lang") : "both";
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

  function syncHeroPortraits() {
    const hero = getSkin();
    const imgIds = ["heroPortraitImg", "qHeroAvatar", "luHeroImg", "pauseHeroImg", "goHeroImg"];
    imgIds.forEach(id => {
      const el = $(id);
      if (el) {
        el.src = hero.avatar;
        el.alt = hero.name;
      }
    });
    if ($("heroJpTag")) $("heroJpTag").textContent = hero.jpName;
    if ($("heroNameTag")) $("heroNameTag").textContent = hero.shortName;
    if ($("heroSkillBadge")) $("heroSkillBadge").textContent = hero.abilityTag;
    if ($("qHeroName")) $("qHeroName").textContent = hero.shortName;
    if ($("heroPassiveChip")) $("heroPassiveChip").textContent = `${hero.shortName}: ${hero.abilityTag}`;
  }

  function formatHintForLang(hintText) {
    if (!hintText || langMode === "both" || !hintText.includes(" / ")) return hintText;
    const [enPart, siPart] = hintText.split(" / ");
    return langMode === "si" ? (siPart || enPart) : enPart;
  }

  function applyLanguageMode() {
    document.body.dataset.lang = langMode;
    const labels = {
      both: { start: "🌐 EN + සිං", hud: "EN+සිං" },
      en: { start: "🌐 ENGLISH", hud: "EN" },
      si: { start: "🌐 සිංහල", hud: "සිංහල" }
    };
    const lbl = labels[langMode] || labels.both;
    if ($("langToggleBtn")) $("langToggleBtn").textContent = lbl.start;
    if ($("hudLangBtn")) $("hudLangBtn").textContent = lbl.hud;
    if (activeGate && activeGate.question) {
      $("qHintBox").textContent = "💡 " + formatHintForLang(activeGate.question.hint);
    }
    updateHud();
  }

  function cycleLanguageMode() {
    const nextIdx = (LANG_MODES.indexOf(langMode) + 1) % LANG_MODES.length;
    langMode = LANG_MODES[nextIdx];
    localStorage.setItem("mqs_lang", langMode);
    applyLanguageMode();
    playSfx("lane");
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
    { id: "skin_unlock", icon: "★", title: "Hero Collector", desc: "Unlock any anime runner hero • අලුත් චරිතයක් unlock කරන්න", reward: 10 },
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
  let baseRunSpeed = 0.23;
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
  let lastQuestionSub = "";
  let recentQuestionKeys = [];
  try {
    const savedRecent = JSON.parse(localStorage.getItem("mqs_recent_q") || "[]");
    if (Array.isArray(savedRecent)) recentQuestionKeys = savedRecent.slice(-50);
  } catch (_) {
    // ignore corrupted storage
  }

  function rememberQuestion(qText) {
    recentQuestionKeys.push(qText);
    if (recentQuestionKeys.length > 50) {
      recentQuestionKeys = recentQuestionKeys.slice(-50);
    }
    try {
      localStorage.setItem("mqs_recent_q", JSON.stringify(recentQuestionKeys));
    } catch (_) {
      // ignore storage quota errors
    }
  }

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

      let actionText = `★ ${skin.cost} UNLOCK`;
      let actionClass = canAfford ? "buy" : "cant-afford";
      if (equipped) {
        actionText = "✓ ACTIVE";
        actionClass = "equipped";
      } else if (owned) {
        actionText = "SELECT";
        actionClass = "owned";
      }

      card.innerHTML = `
        <div class="skin-preview"><img src="${skin.avatar}" alt="${skin.name}"></div>
        <div class="skin-card-body">
          <span class="skin-jp">${skin.jpName} • ${skin.abilityName}</span>
          <b>${skin.name}</b>
          <small>${skin.desc}</small>
          <span class="skin-ability">${skin.abilityTag}</span>
          <span class="skin-action ${actionClass}">${actionText}</span>
        </div>
      `;

      card.addEventListener("click", () => {
        if (equipped) {
          $("shopStatus").textContent = `${skin.name} is already active!`;
          return;
        }
        if (owned) {
          equippedSkinId = skin.id;
          saveShopState();
          syncHeroPortraits();
          renderShop();
          $("shopStatus").textContent = `Selected ${skin.name}! Ready to dash!`;
          playSfx("power");
          return;
        }
        if (bankCoins >= skin.cost) {
          bankCoins -= skin.cost;
          unlockedSkins.add(skin.id);
          equippedSkinId = skin.id;
          saveShopState();
          syncHeroPortraits();
          renderShop();
          checkAchievements();
          spawnConfetti(32);
          $("shopStatus").textContent = `Unlocked & selected ${skin.name}!`;
          playSfx("levelup");
        } else {
          const need = skin.cost - bankCoins;
          $("shopStatus").textContent = `Collect ${need} more ★ stars to unlock ${skin.name}!`;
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
    $("hudWorldName").textContent = langMode === "si" ? `${w.icon} ${w.si}` : `${w.icon} ${w.name}`;
    const xpInLevel = xp % XP_PER_LEVEL;
    $("hudXpText").textContent = `${xpInLevel}/${XP_PER_LEVEL} XP`;
    $("hudXpBar").style.width = `${(xpInLevel / XP_PER_LEVEL) * 100}%`;
    $("hudScore").textContent = Math.floor(score);
    $("hudCoins").textContent = coins;
    const mult = Math.min(5, 1 + Math.floor(streak / 2));
    $("hudStreak").textContent = `x${mult}`;

    const hero = getSkin();
    if ($("heroPassiveChip")) $("heroPassiveChip").textContent = `${hero.shortName}: ${hero.abilityTag}`;
    $("powerupBar").hidden = state !== "playing";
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

    // Collect unused curated questions for this world that weren't asked recently
    const freshCurated = [];
    CURATED_QUESTIONS.forEach((q, i) => {
      if (q.world === wIdx && !usedCurated.has(i) && !recentQuestionKeys.includes(q.q)) {
        freshCurated.push(i);
      }
    });

    // Mix curated & procedural dynamically (~35% curated, ~65% procedural) so every run feels completely new
    if (freshCurated.length > 0 && Math.random() < 0.35) {
      const chosenIdx = freshCurated[randInt(0, freshCurated.length - 1)];
      usedCurated.add(chosenIdx);
      const q = CURATED_QUESTIONS[chosenIdx];
      lastQuestionSub = q.sub || "";
      rememberQuestion(q.q);
      return q;
    }

    // Generate a fresh procedural question, retrying to avoid repeats and consecutive identical templates
    let candidate = null;
    for (let attempt = 0; attempt < 18; attempt++) {
      const q = generateQuestionForWorld(wIdx);
      const isSameSub = q.sub && q.sub === lastQuestionSub;
      const isRecent = recentQuestionKeys.includes(q.q);
      if (!isRecent && !isSameSub) {
        candidate = q;
        break;
      }
      if (!isRecent && !candidate) {
        candidate = q;
      }
    }
    if (!candidate) {
      candidate = generateQuestionForWorld(wIdx);
    }
    lastQuestionSub = candidate.sub || "";
    rememberQuestion(candidate.q);
    return candidate;
  }

  function spawnMathGate() {
    const q = pickQuestion();
    const choices = makeChoices(q);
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
    $("qHintBox").textContent = "💡 " + formatHintForLang(q.hint);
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
    const hero = getSkin();
    player.magnetTimer = 0;
    player.shieldActive = Boolean(hero.startShield);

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
    bgmStep = 0;
    startBgm();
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
    stopBgm();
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
    startBgm();
    const hero = getSkin();
    boostTimer = 1.6 * (hero.boostMult || 1.0);
    if (hero.startShield) player.shieldActive = true;
    player.cheerTimer = 1.0;
    nextGateCooldown = 1.8;
    invulnTimer = 1.5;
    playSfx("power");
  }

  function triggerGameOver() {
    state = "gameover";
    stopBgm();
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

    $("goBadge").textContent = isNewBest ? "NEW HIGH SCORE!!" : "STAGE RESULT";
    syncHeroPortraits();
    $("goTitle").textContent = solvedCount >= 6 ? "Awesome Run, Math Hero!" : "Nice Effort, Runner!";
    const diff = getDifficulty();
    $("goSubtitle").textContent = `${diff.label} Mode • Stage ${level} (${WORLDS[worldIndex].name})`;
    $("goScore").textContent = finalScore;
    $("goLevel").textContent = level;
    $("goCoins").textContent = coins;
    $("goSolved").textContent = solvedCount;
    $("goBestLine").textContent = `HIGH SCORE: ${bestScore}`;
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
        stopBgm();
        $("pauseOverlay").hidden = false;
      } else if (state === "paused") {
        state = "playing";
        $("pauseOverlay").hidden = true;
        startBgm();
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
  if ($("heroMangaPanel")) $("heroMangaPanel").addEventListener("click", openShop);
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
      stopBgm();
      $("pauseOverlay").hidden = false;
    }
  });
  $("resumeBtn").addEventListener("click", () => {
    if (state === "paused") {
      state = "playing";
      $("pauseOverlay").hidden = true;
      startBgm();
    }
  });
  $("pauseRestartBtn").addEventListener("click", () => startRun(selectedStartWorld));
  $("pauseMenuBtn").addEventListener("click", () => {
    state = "menu";
    stopBgm();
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

  if ($("langToggleBtn")) $("langToggleBtn").addEventListener("click", cycleLanguageMode);
  if ($("hudLangBtn")) $("hudLangBtn").addEventListener("click", cycleLanguageMode);
  if ($("bgmBtn")) {
    $("bgmBtn").addEventListener("click", () => {
      bgmEnabled = !bgmEnabled;
      localStorage.setItem("mqs_bgm", bgmEnabled ? "on" : "off");
      syncBgmButton();
      if (bgmEnabled && state === "playing") startBgm();
      else stopBgm();
    });
  }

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
    const hero = getSkin();
    const levelSpeedBonus = Math.min(0.10, (level - 1) * 0.012);
    let speed = (baseRunSpeed + levelSpeedBonus) * diff.speedMult;
    if (activeGate) {
      speed *= diff.gateSpeedMult * (hero.gateSpeedBonus || 1.0); // readable gate approach speed + Yuki Frost Focus
      if (slowMoTimer > 0) speed *= 0.62;
    }
    if (boostTimer > 0) {
      boostTimer -= dt;
      speed *= 1.25;
    }
    if (slowMoTimer > 0) slowMoTimer -= dt;
    if (shakeTimer > 0) shakeTimer -= dt;
    if (invulnTimer > 0) invulnTimer -= dt;
    if (worldFlashAlpha > 0) worldFlashAlpha = Math.max(0, worldFlashAlpha - dt * 1.4);

    // Distance & score
    const mult = Math.min(5, 1 + Math.floor(streak / 2));
    const heroScoreMult = hero.scoreMult || 1.0;
    distance += speed * dt * 60;
    score += speed * dt * 35 * mult * diff.scoreMult * heroScoreMult;
    trackOffset = (trackOffset + speed * dt * 2.2) % 1;

    // Player physics
    player.x += (player.lane - player.x) * Math.min(1, dt * 15);
    player.tilt *= Math.pow(0.06, dt);
    player.runCycle += dt * (9.5 + speed * 12);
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
      obstacleCooldown = (Math.max(1.15, 1.95 - level * 0.06) + Math.random() * 0.6) * diff.obstacleFreq;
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
          score += Math.round(10 * mult * heroScoreMult);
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
            const magSec = Math.round(9 * (hero.magnetMult || 1.0));
            player.magnetTimer = magSec;
            spawnBurst(pos.x, pos.y, "#ff5c8a", 18);
            spawnFloat(`MAGNET ${magSec}s!`, pos.x, pos.y - 20, "#ff99b8");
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
          score += Math.round(120 * Math.min(5, 1 + Math.floor(streak / 2)) * diff.scoreMult * heroScoreMult);
          player.cheerTimer = 0.7;
          boostTimer = 0.75 * (hero.boostMult || 1.0);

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

      // Portal cel-shaded anime arch
      const grad = ctx.createLinearGradient(0, -gh, 0, 0);
      grad.addColorStop(0, isTargeted ? "rgba(255, 208, 38, 0.96)" : "rgba(255, 51, 88, 0.88)");
      grad.addColorStop(1, isTargeted ? "rgba(255, 136, 0, 0.72)" : "rgba(24, 20, 43, 0.65)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-gw * 0.44, -gh, gw * 0.88, gh, [14 * pos.scale, 14 * pos.scale, 4, 4]);
      ctx.fill();

      // Bold manga ink outline
      ctx.strokeStyle = "#18142b";
      ctx.lineWidth = (isTargeted ? 5 : 3.8) * pos.scale;
      ctx.beginPath();
      ctx.roundRect(-gw * 0.44, -gh, gw * 0.88, gh, [14 * pos.scale, 14 * pos.scale, 4, 4]);
      ctx.stroke();

      // Big Cel-Shaded Answer Plaque inside the portal
      const pillW = gw * 0.76;
      const pillH = Math.max(18, 46 * pos.scale);
      ctx.fillStyle = "#18142b";
      ctx.beginPath();
      ctx.roundRect(-pillW * 0.5 + 3 * pos.scale, -gh * 0.74 + 3 * pos.scale, pillW, pillH, 10 * pos.scale);
      ctx.fill();

      ctx.fillStyle = isTargeted ? "#fffaf0" : "#ffffff";
      ctx.strokeStyle = "#18142b";
      ctx.lineWidth = 3 * pos.scale;
      ctx.beginPath();
      ctx.roundRect(-pillW * 0.5, -gh * 0.74, pillW, pillH, 10 * pos.scale);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isTargeted ? "#ff3358" : "#18142b";
      ctx.font = `900 ${Math.max(12, Math.min(40, 31 * pos.scale))}px 'M PLUS Rounded 1c', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(val), 0, -gh * 0.74 + pillH * 0.52, pillW * 0.88);

      ctx.restore();
    });
  }

  function drawFinn() {
    const pos = project(player.x, PLAYER_Z, player.y);
    const sc = pos.scale;
    const hero = getSkin();
    const ink = "#18142b";

    // Blink briefly during invulnerability
    if (invulnTimer > 0 && Math.floor(runTime * 16) % 2 === 0) return;

    // Ground cel shadow shrinks when jumping
    const shadowScale = Math.max(0.38, 1 - player.y * 0.42);
    ctx.fillStyle = "rgba(24, 20, 43, 0.42)";
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.groundY + 3, 30 * sc * shadowScale, 10 * sc * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(pos.x, pos.y);
    const runBob = player.y <= 0.01 ? Math.abs(Math.sin(player.runCycle)) * 7 * sc : 0;
    const cheerLift = player.cheerTimer > 0 ? Math.sin(player.cheerTimer * Math.PI * 3) * 10 * sc : 0;
    ctx.translate(0, -runBob - cheerLift);
    ctx.rotate(player.tilt + (player.stumbleTimer > 0 ? Math.sin(runTime * 35) * 0.22 : 0));

    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // Magnet aura rings
    if (player.magnetTimer > 0) {
      const pulse = 1 + Math.sin(runTime * 10) * 0.1;
      ctx.strokeStyle = "rgba(255, 51, 88, 0.75)";
      ctx.lineWidth = 3.5 * sc;
      ctx.beginPath();
      ctx.arc(0, -48 * sc, 56 * sc * pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    const legSwing = Math.sin(player.runCycle) * 14 * sc;
    const armSwing = Math.sin(player.runCycle) * 10 * sc;

    // Pumping Legs & Anime Sneakers (with ink outline)
    const drawLeg = (xOff, lift) => {
      ctx.fillStyle = hero.pants;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.6 * sc;
      ctx.beginPath();
      ctx.roundRect((xOff - 5.5) * sc, -26 * sc - lift * 0.45, 11 * sc, 20 * sc, 4 * sc);
      ctx.fill();
      ctx.stroke();

      // Sneaker
      ctx.fillStyle = hero.shoes;
      ctx.beginPath();
      ctx.ellipse(xOff * sc, -5 * sc - lift * 0.45, 9 * sc, 5.5 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // White sneaker sole
      ctx.fillStyle = "#fffaf0";
      ctx.fillRect((xOff - 7) * sc, -3.5 * sc - lift * 0.45, 14 * sc, 2.5 * sc);
    };
    drawLeg(-9, Math.max(0, legSwing));
    drawLeg(9, Math.max(0, -legSwing));

    // Pumping Arms
    ctx.fillStyle = hero.jacket;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.6 * sc;
    ctx.beginPath();
    ctx.roundRect(-24 * sc, -56 * sc + armSwing * 0.4, 9 * sc, 22 * sc, 4 * sc);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(15 * sc, -56 * sc - armSwing * 0.4, 9 * sc, 22 * sc, 4 * sc);
    ctx.fill();
    ctx.stroke();

    // Anime Torso / Sporty Streetwear Jacket
    ctx.fillStyle = hero.jacket;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3 * sc;
    ctx.beginPath();
    ctx.roundRect(-16 * sc, -60 * sc, 32 * sc, 36 * sc, 9 * sc);
    ctx.fill();
    ctx.stroke();

    // Jacket Back Racing Stripe / Emblem
    ctx.fillStyle = hero.jacketTrim;
    ctx.beginPath();
    ctx.roundRect(-6 * sc, -57 * sc, 12 * sc, 30 * sc, 3 * sc);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2 * sc;
    ctx.stroke();

    // Fluttering Anime Hero Scarf / Cape
    const scarfWave = Math.sin(runTime * 16) * 8 * sc;
    const scarfWave2 = Math.cos(runTime * 14) * 5 * sc;
    ctx.fillStyle = hero.scarf;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.8 * sc;
    ctx.beginPath();
    if (hero.hairStyle === "legend") {
      // Flowing champion cape
      ctx.moveTo(-16 * sc, -58 * sc);
      ctx.lineTo(16 * sc, -58 * sc);
      ctx.quadraticCurveTo(22 * sc + scarfWave * 0.6, -34 * sc, 24 * sc + scarfWave, -18 * sc);
      ctx.lineTo(-24 * sc + scarfWave * 0.5, -20 * sc + scarfWave2 * 0.4);
      ctx.closePath();
    } else {
      // Dynamic anime action scarf streaming in the wind
      ctx.moveTo(-15 * sc, -59 * sc);
      ctx.quadraticCurveTo(0, -52 * sc, 15 * sc, -59 * sc);
      ctx.lineTo(28 * sc + scarfWave, -40 * sc + scarfWave2);
      ctx.lineTo(15 * sc + scarfWave * 0.7, -34 * sc + scarfWave2);
      ctx.lineTo(4 * sc + scarfWave * 0.3, -49 * sc);
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();

    // Anime Head Base (from behind)
    ctx.fillStyle = "#ffe4c8";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3 * sc;
    ctx.beginPath();
    ctx.arc(0, -78 * sc, 19 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Distinct Cel-Shaded Anime Hair per Character!
    ctx.fillStyle = hero.hair;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3 * sc;

    if (hero.hairStyle === "long" || hero.hairStyle === "legend") {
      // Flowing anime hair fluttering behind (Yuki / Hikari)
      const hairSway = Math.sin(runTime * 13) * 5 * sc;
      ctx.beginPath();
      ctx.moveTo(-21 * sc, -80 * sc);
      ctx.quadraticCurveTo(-24 * sc + hairSway * 0.4, -56 * sc, -17 * sc + hairSway, -42 * sc);
      ctx.lineTo(-4 * sc + hairSway * 0.7, -50 * sc);
      ctx.lineTo(5 * sc + hairSway * 0.8, -40 * sc);
      ctx.lineTo(18 * sc + hairSway, -44 * sc);
      ctx.quadraticCurveTo(24 * sc + hairSway * 0.4, -58 * sc, 21 * sc, -80 * sc);
      ctx.arc(0, -80 * sc, 21 * sc, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gloss highlight arc
      ctx.strokeStyle = hero.hairAccent;
      ctx.lineWidth = 3.2 * sc;
      ctx.beginPath();
      ctx.arc(0, -80 * sc, 13 * sc, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();

      // Hairpin / Crown accent
      if (hero.hairStyle === "legend") {
        ctx.fillStyle = "#ffd026";
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.4 * sc;
        ctx.beginPath();
        ctx.moveTo(-11 * sc, -98 * sc);
        ctx.lineTo(-13 * sc, -112 * sc);
        ctx.lineTo(-4 * sc, -104 * sc);
        ctx.lineTo(0, -115 * sc);
        ctx.lineTo(4 * sc, -104 * sc);
        ctx.lineTo(13 * sc, -112 * sc);
        ctx.lineTo(11 * sc, -98 * sc);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Yuki snowflake pin
        ctx.fillStyle = "#00d2ff";
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.2 * sc;
        ctx.beginPath();
        ctx.arc(14 * sc, -84 * sc, 5.5 * sc, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else {
      // Shonen Spiky Anime Hair (Sora / Kai)
      ctx.beginPath();
      ctx.moveTo(-20 * sc, -72 * sc);
      ctx.lineTo(-27 * sc, -82 * sc);
      ctx.lineTo(-18 * sc, -88 * sc);
      ctx.lineTo(-22 * sc, -102 * sc);
      ctx.lineTo(-8 * sc, -97 * sc);
      ctx.lineTo(-2 * sc, -111 * sc);
      ctx.lineTo(8 * sc, -98 * sc);
      ctx.lineTo(22 * sc, -104 * sc);
      ctx.lineTo(18 * sc, -89 * sc);
      ctx.lineTo(27 * sc, -82 * sc);
      ctx.lineTo(20 * sc, -72 * sc);
      ctx.quadraticCurveTo(0, -63 * sc, -20 * sc, -72 * sc);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Signature colored anime streak
      ctx.fillStyle = hero.hairAccent;
      ctx.beginPath();
      ctx.moveTo(-2 * sc, -111 * sc);
      ctx.lineTo(6 * sc, -94 * sc);
      ctx.lineTo(-5 * sc, -92 * sc);
      ctx.closePath();
      ctx.fill();

      // Goggles strap / Cyber headphones
      if (hero.hairStyle === "cyber") {
        ctx.fillStyle = "#ff3358";
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.5 * sc;
        ctx.beginPath();
        ctx.roundRect(-24 * sc, -84 * sc, 7 * sc, 15 * sc, 3 * sc);
        ctx.roundRect(17 * sc, -84 * sc, 7 * sc, 15 * sc, 3 * sc);
        ctx.fill();
        ctx.stroke();
      } else {
        // Sora racing goggle band
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4 * sc;
        ctx.beginPath();
        ctx.moveTo(-19 * sc, -84 * sc);
        ctx.quadraticCurveTo(0, -79 * sc, 19 * sc, -84 * sc);
        ctx.stroke();
        ctx.fillStyle = hero.goggles;
        ctx.lineWidth = 2.2 * sc;
        ctx.beginPath();
        ctx.roundRect(-12 * sc, -90 * sc, 10 * sc, 7 * sc, 3 * sc);
        ctx.roundRect(2 * sc, -90 * sc, 10 * sc, 7 * sc, 3 * sc);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Shield energy bubble
    if (player.shieldActive) {
      const sGrad = ctx.createRadialGradient(0, -54 * sc, 12 * sc, 0, -54 * sc, 58 * sc);
      sGrad.addColorStop(0, "rgba(0, 180, 255, 0.05)");
      sGrad.addColorStop(0.75, "rgba(0, 180, 255, 0.24)");
      sGrad.addColorStop(1, "rgba(180, 252, 255, 0.85)");
      ctx.fillStyle = sGrad;
      ctx.strokeStyle = "#18142b";
      ctx.lineWidth = 2.5 * sc;
      ctx.beginPath();
      ctx.arc(0, -54 * sc, 58 * sc, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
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
  syncHeroPortraits();
  syncBgmButton();
  syncBadgeCounts();
  bindDifficultyStrip();
  buildWorldStrip();
  applyLanguageMode();
  requestAnimationFrame(loop);
})();
