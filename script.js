/**
 * script.js — Interactive Controller for byvikash.me
 * 1. Scroll-driven Day -> Golden Sunset -> Calm Night editorial palette
 * 2. 3D Product Showcase Inspector (1 Live: MoodShift + 3 Upcoming: RuleShift, Workspace Shield & AI Chrome Extension, UniPerks India)
 * 3. Real 3D Hinged Page-Turning Project Books (with interactive live demos on Page 2 + "Why I Made This" on Chapter 2)
 * 4. Direct-to-Gmail Idea & Collaboration Box (appissue.team@gmail.com)
 */

const SITE_CONFIG = {
  teamEmail: "appissue.team@gmail.com",
  instagramUrl: "https://www.instagram.com/vikashbuilds_app/",
  moodshiftPlayUrl: "https://play.google.com/store/apps/details?id=com.vikash.moodshift"
};

// ============================================================================
// 1. VERIFIED PROJECT CATALOG (1 LIVE + 3 UPCOMING)
// ============================================================================
const PROJECTS = {
  moodshift: {
    id: "moodshift",
    isLive: true,
    category: "ANDROID APP \u00B7 FLAGSHIP",
    statusBadge: "LIVE NOW",
    title: "MoodShift",
    bookHeaderTitle: "About MoodShift",
    bookTagline:
      "Calm your overthinking mind in 2 minutes \u2014 comes with Built-in App Lock and runs 100% offline on your phone.",
    topHighlights: [
      { text: "LIVE ON GOOGLE PLAY", live: true },
      { text: "Comes with Built-in App Lock", live: false },
      { text: "100% Offline & Local", live: false },
      { text: "100% Free \u00B7 Zero Data Collected", live: false }
    ],
    inspectorSummary:
      "My first live Android app! Track your mood locally with Built-in App Lock and actively calm overthinking in 2 minutes using Guided Breathing, Calm Music, Grounding Tips, and Mini Games.",
    releaseText: "Live on Google Play",
    archText: "100% Offline \u00B7 Built-in App Lock",
    highlightText: "Mood Tracker + 4 Calm Tools",
    primaryCtaLabel: "Try in App \u2014 Free on Google Play",
    primaryCtaHref: SITE_CONFIG.moodshiftPlayUrl,
    primaryExternal: true,
    ch1: {
      heading: "What Is MoodShift & How It Works",
      intro:
        "MoodShift is a 100% offline mental calm and mood companion built for moments when your thoughts refuse to slow down. Everything runs locally on your phone \u2014 even in Airplane Mode.",
      bullets: [
        "Comes with Built-in App Lock so your private feelings and 30-day mood history stay strictly yours.",
        "100% Local & Offline Mood Tracker \u2014 zero sign-up, zero cloud servers, and zero data tracking.",
        "4 Active Calm Tools: Guided Breathing, Calm Music, Grounding Tips, and Mindful Mini Games.",
        "Before vs. After Mood Check after every session so you feel and see the difference in 2 minutes."
      ],
      quote: "Try MoodShift's Mood Tracker, Breathing, and Calm Mini-Game live on the facing page \u2192"
    },
    ch2: {
      heading: "Why I Made MoodShift",
      paragraphs: [
        "I used to struggle with heavy late-night overthinking myself. Searching for relief, I downloaded and tried many popular mood and wellness apps \u2014 but every single one left me disappointed.",
        "Almost all of them only gave a diary screen to 'note down' my mood without actually helping me calm down in that moment. Even worse, they collected personal emotional data on cloud servers and charged monthly subscriptions.",
        "That frustration pushed me to build MoodShift myself: an app with Built-in App Lock that runs 100% offline, never collects a single byte of data, costs zero rupees, and actively shifts your mood within two minutes."
      ],
      comparisons: [
        {
          bad: "Other Apps: Only let you write mood notes",
          good: "MoodShift: Mood Tracker + 4 instant tools (Breathing, Music, Grounding & Mini Games)"
        },
        {
          bad: "Other Apps: Mandatory login & cloud data collection",
          good: "MoodShift: 100% Offline & Local + Built-in App Lock"
        },
        {
          bad: "Other Apps: Expensive monthly subscriptions",
          good: "MoodShift: 100% Free for everyone"
        }
      ]
    }
  },

  ruleshift: {
    id: "ruleshift",
    isLive: false,
    category: "OFFLINE PUZZLE GAME \u00B7 UPCOMING",
    statusBadge: "UPCOMING",
    title: "RuleShift",
    bookHeaderTitle: "About RuleShift",
    bookTagline:
      "An upcoming 100% offline math puzzle game packing 12 distinct types of math & logic puzzles where the rules keep shifting.",
    topHighlights: [
      { text: "UPCOMING RELEASE", live: false },
      { text: "12 Types of Math Puzzles", live: false },
      { text: "100% Offline Gameplay", live: false },
      { text: "Zero Internet Required", live: false }
    ],
    inspectorSummary:
      "Upcoming offline brain-training game featuring 12 unique types of math puzzles in one clean app \u2014 built for sharp logic without internet or ad spam.",
    releaseText: "Upcoming (In Development)",
    archText: "100% Offline Game Engine",
    highlightText: "12 Distinct Math Puzzle Modes",
    primaryCtaLabel: "Upcoming \u2014 Share Puzzle Idea or Get Notified",
    primaryCtaHref: "#idea-box",
    primaryExternal: false,
    ch1: {
      heading: "What Is RuleShift & How It Works",
      intro:
        "RuleShift is an upcoming offline math and logic puzzle game where your brain never gets bored of repeating a single formula. It packs 12 different math puzzle modes that run completely offline.",
      bullets: [
        "12 Types of Math Puzzles: Sequence Shift, Hidden Operator, Target Grid, Balance Equation, Prime Path, Mirror Sums, Modulo Lock, Speed Chain, and more.",
        "Dynamic Rule-Shifting rounds that train quick mental adaptability rather than rote memorization.",
        "Runs 100% Offline anywhere \u2014 travel, college breaks, or low-network zones.",
        "Clean, distraction-free interface with instant local score & streak tracking."
      ],
      quote: "Test your brain on a live playable RuleShift sample puzzle on the facing page \u2192"
    },
    ch2: {
      heading: "Why I Am Making RuleShift",
      paragraphs: [
        "As a B.Sc. student who genuinely enjoys numbers and logic puzzles, I noticed two big flaws in almost every math game on mobile.",
        "First, most puzzle apps repeat only one repetitive puzzle mechanic forever. Second, they force you to stay online just so they can play 30-second video ads after every tiny level \u2014 completely breaking your concentration.",
        "I started building RuleShift to bring 12 genuinely different math puzzle challenges together inside one fast, 100% offline game."
      ],
      comparisons: [
        {
          bad: "Typical Math Games: 1 repetitive mode forever",
          good: "RuleShift: 12 distinct math & logic puzzle types in one game"
        },
        {
          bad: "Typical Math Games: Require internet & interrupt with ads",
          good: "RuleShift: 100% Offline focus-friendly gameplay"
        },
        {
          bad: "Typical Math Games: Static predictable formulas",
          good: "RuleShift: Dynamic rule shifts that sharpen real thinking"
        }
      ]
    }
  },

  extension: {
    id: "extension",
    isLive: false,
    category: "CHROME BROWSER EXTENSION \u00B7 UPCOMING",
    statusBadge: "UPCOMING EXTENSION",
    title: "Workspace Shield & AI",
    bookHeaderTitle: "About Workspace Shield & AI",
    bookTagline:
      "An upcoming Google Chrome Browser Extension (not a mobile app) \u2014 smart privacy blur, 4-digit PIN tab lock, offline Gmail-to-Excel extractor & AI reply assistant.",
    topHighlights: [
      { text: "UPCOMING CHROME EXTENSION", live: false },
      { text: "Browser Extension (Not an App)", live: false },
      { text: "Smart Privacy Blur + PIN Tab Lock", live: false },
      { text: "Offline Gmail-to-Excel Extractor", live: false }
    ],
    inspectorSummary:
      "Upcoming Chrome Browser Extension (not a mobile app \u2014 runs inside desktop Chrome) featuring smart privacy blur, 4-digit PIN tab lock, 1-click offline Gmail-to-Excel extractor, and AI reply assistant.",
    releaseText: "Upcoming Chrome Extension",
    archText: "Chrome Extension MV3 (Browser)",
    highlightText: "Privacy Blur + PIN Lock + Gmail-to-Excel",
    primaryCtaLabel: "Upcoming Chrome Extension \u2014 Request Early Access",
    primaryCtaHref: "#idea-box",
    primaryExternal: false,
    ch1: {
      heading: "What Is Workspace Shield & AI?",
      intro:
        "Workspace Shield & AI is an upcoming Google Chrome Browser Extension (not a phone app \u2014 it runs directly inside your Chrome browser on laptop/desktop) combining local screen privacy with zero-API Gmail productivity.",
      bullets: [
        "Smart Privacy Blur: Auto-blurs OTPs, phones, emails, and \u20B9/$ amounts on web pages with Hover-to-Reveal, Click-to-Blur, and Alt+B Panic Blur.",
        "Local 4-Digit PIN Tab Lock: Protects open Gmail and Google Sheets tabs with PBKDF2-SHA256 local PIN lock (Alt+L) and inactivity auto-lock.",
        "100% Offline Gmail-to-Excel Extractor: Extracts Name, Email, Phone, Amount, Date & Summary from Gmail straight into Excel (.csv / Ctrl+V) with zero cloud API.",
        "Optional Hinglish-to-Professional AI Reply assistant inside your browser."
      ],
      quote: "Test Workspace Shield & AI's live Browser Privacy Blur simulator on the facing page \u2192"
    },
    ch2: {
      heading: "Why I Am Making This Chrome Extension",
      paragraphs: [
        "Most sensitive work \u2014 checking Gmail, copying OTPs, viewing Google Sheets, or sharing screens on video calls \u2014 happens inside the Chrome browser on a laptop or PC, not inside a separate mobile app.",
        "One accidental screen-share or someone looking over your shoulder in a lab or office can expose private OTPs, client emails, and amounts. And copying email leads into Excel manually wastes hours.",
        "That is why I built Workspace Shield & AI specifically as a lightweight, offline-first Chrome Extension that protects and speeds up your browser workspace locally."
      ],
      comparisons: [
        {
          bad: "Normal Browser Tabs: OTPs, emails & balances stay exposed on screen",
          good: "Workspace Shield & AI: Auto Privacy Blur + 4-Digit PIN Tab Lock inside Chrome"
        },
        {
          bad: "Cloud Add-ons: Require OAuth permissions & upload email data to servers",
          good: "Workspace Shield & AI: 100% Local Offline Gmail-to-Excel Extractor"
        }
      ]
    }
  },

  student: {
    id: "student",
    isLive: false,
    category: "STUDENT PERKS APP \u00B7 UPCOMING",
    statusBadge: "UPCOMING",
    title: "UniPerks India",
    bookHeaderTitle: "About UniPerks India",
    bookTagline:
      "An upcoming student perks platform (uniperks-india) showing every college student all active national & worldwide offers unlocked by their Student ID card.",
    topHighlights: [
      { text: "UPCOMING RELEASE", live: false },
      { text: "uniperks-india", live: false },
      { text: "Student ID Card Perks & Scholarships", live: false },
      { text: "Hinglish + English Claim Guides", live: false }
    ],
    inspectorSummary:
      "Upcoming student offers & perks app (uniperks-india) helping every college student discover and claim active pan-India & global discounts, free pro tools, and scholarships using their Student ID card.",
    releaseText: "Upcoming (In Development)",
    archText: "Student ID Perks & Campus Pass",
    highlightText: "National + Global Student ID Offers",
    primaryCtaLabel: "Upcoming (UniPerks India) \u2014 Suggest an Offer",
    primaryCtaHref: "#idea-box",
    primaryExternal: false,
    ch1: {
      heading: "What Is UniPerks India & How It Works",
      intro:
        "UniPerks India (uniperks-india) is an upcoming student perks and scholarships discovery app built so every college student knows every active national and global offer their Student ID card unlocks.",
      bullets: [
        "Verified pan-India & worldwide student offers across Tech/Software, Laptops, Travel/Metro, Music/OTT, Campus Banking, and Scholarships.",
        "'Kaise Milega' step-by-step claim blueprints in both Hinglish and English \u2014 especially helpful for students without a .edu/.ac.in email.",
        "Student Profile & Digital Campus Pass readiness check so you immediately see which offers match your college ID.",
        "Tracks active student deals in one clean place so no student misses benefits meant for them."
      ],
      quote: "Preview sample Student ID offers from UniPerks India on the facing page \u2192"
    },
    ch2: {
      heading: "Why I Am Making UniPerks India",
      paragraphs: [
        "Being a 20-year-old B.Sc. student studying at Maharaja Agrasen Mahavidyalaya in Bareilly, I see thousands of college students around me every day who carry a valid college ID card in their pocket.",
        "Yet almost nobody knows that the exact same Student ID card unlocks massive global and Indian perks \u2014 free pro developer & design tools, learning platforms, scholarships, and big student discounts \u2014 or they get stuck when a website asks for a .edu email.",
        "I am building UniPerks India (uniperks-india) so every student can easily discover and claim every single offer meant for them."
      ],
      comparisons: [
        {
          bad: "Right Now: Best student perks & scholarships stay hidden or scattered",
          good: "UniPerks India: All active national & global student offers in one place"
        },
        {
          bad: "Right Now: Students without .edu emails get stuck during verification",
          good: "UniPerks India: Hinglish & English College ID Card claim blueprints"
        }
      ]
    }
  }
};

// ============================================================================
// 2. SCROLL-DRIVEN DAY -> GOLDEN SUNSET -> CALM NIGHT ATMOSPHERE
// ============================================================================
const THEME_STOPS = {
  day: {
    bg: [234, 227, 217],
    card: [245, 240, 232],
    icon: [223, 211, 195],
    accent: [140, 82, 69],
    accentInk: [248, 244, 238],
    heading: [45, 34, 30],
    subtitle: [105, 89, 81],
    skyTop: [232, 223, 210],
    skyMid: [240, 231, 218],
    skyBottom: [226, 212, 194]
  },
  sunset: {
    bg: [46, 30, 26],
    card: [62, 40, 34],
    icon: [92, 61, 50],
    accent: [217, 138, 84],
    accentInk: [29, 18, 15],
    heading: [250, 240, 230],
    subtitle: [210, 182, 165],
    skyTop: [44, 27, 34],
    skyMid: [86, 46, 38],
    skyBottom: [152, 82, 52]
  },
  night: {
    bg: [20, 22, 26],
    card: [29, 32, 38],
    icon: [47, 52, 62],
    accent: [196, 154, 108],
    accentInk: [22, 21, 20],
    heading: [242, 237, 231],
    subtitle: [163, 154, 144],
    skyTop: [13, 16, 22],
    skyMid: [20, 23, 30],
    skyBottom: [28, 30, 36]
  }
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpRgb(c1, c2, t) {
  return `rgb(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))})`;
}

const rootStyle = document.documentElement.style;
const phaseLabelEl = document.getElementById("phaseLabel");
const phasePctEl = document.getElementById("phasePct");

function updateScrollAtmosphere() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

  let fromTheme, toTheme, localT;
  if (progress < 0.45) {
    fromTheme = THEME_STOPS.day;
    toTheme = THEME_STOPS.sunset;
    localT = progress / 0.45;
  } else {
    fromTheme = THEME_STOPS.sunset;
    toTheme = THEME_STOPS.night;
    localT = (progress - 0.45) / 0.55;
  }

  const eased = localT * localT * (3 - 2 * localT);

  rootStyle.setProperty("--bg", lerpRgb(fromTheme.bg, toTheme.bg, eased));
  rootStyle.setProperty("--card", lerpRgb(fromTheme.card, toTheme.card, eased));
  rootStyle.setProperty("--icon", lerpRgb(fromTheme.icon, toTheme.icon, eased));
  rootStyle.setProperty("--accent", lerpRgb(fromTheme.accent, toTheme.accent, eased));
  rootStyle.setProperty("--accent-ink", lerpRgb(fromTheme.accentInk, toTheme.accentInk, eased));
  rootStyle.setProperty("--heading", lerpRgb(fromTheme.heading, toTheme.heading, eased));
  rootStyle.setProperty("--subtitle", lerpRgb(fromTheme.subtitle, toTheme.subtitle, eased));

  rootStyle.setProperty("--sky-top", lerpRgb(fromTheme.skyTop, toTheme.skyTop, eased));
  rootStyle.setProperty("--sky-mid", lerpRgb(fromTheme.skyMid, toTheme.skyMid, eased));
  rootStyle.setProperty("--sky-bottom", lerpRgb(fromTheme.skyBottom, toTheme.skyBottom, eased));

  const sunY = lerp(12, 76, Math.min(1, progress / 0.65));
  const sunOpacity = progress < 0.65 ? lerp(0.75, 0.9, progress / 0.45) : Math.max(0, lerp(0.85, 0, (progress - 0.65) / 0.2));
  const moonY = lerp(74, 14, Math.max(0, (progress - 0.45) / 0.55));
  const moonOpacity = Math.max(0, Math.min(0.92, (progress - 0.52) / 0.35));
  const starsOpacity = Math.max(0, Math.min(0.85, (progress - 0.56) / 0.34));

  rootStyle.setProperty("--sun-y", `${sunY.toFixed(1)}%`);
  rootStyle.setProperty("--sun-opacity", sunOpacity.toFixed(2));
  rootStyle.setProperty("--moon-y", `${moonY.toFixed(1)}%`);
  rootStyle.setProperty("--moon-opacity", moonOpacity.toFixed(2));
  rootStyle.setProperty("--stars-opacity", starsOpacity.toFixed(2));

  if (phaseLabelEl) {
    if (progress < 0.28) phaseLabelEl.textContent = "Daylight";
    else if (progress < 0.68) phaseLabelEl.textContent = "Golden Sunset";
    else phaseLabelEl.textContent = "Calm Night";
  }
  if (phasePctEl) {
    phasePctEl.textContent = `${Math.round(progress * 100)}%`;
  }

  if (window.byvikash3D && typeof window.byvikash3D.setScrollProgress === "function") {
    window.byvikash3D.setScrollProgress(progress);
  }
}

let scrollRaf = null;
window.addEventListener(
  "scroll",
  () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      updateScrollAtmosphere();
      scrollRaf = null;
    });
  },
  { passive: true }
);

// ============================================================================
// 3. 3D SHOWCASE INSPECTOR SYNC
// ============================================================================
const artifactPills = Array.from(document.querySelectorAll(".artifact-pill"));
const inspectorCategory = document.getElementById("inspectorCategory");
const inspectorStatus = document.getElementById("inspectorStatus");
const inspectorTitle = document.getElementById("inspectorTitle");
const inspectorSummary = document.getElementById("inspectorSummary");
const inspectorRelease = document.getElementById("inspectorRelease");
const inspectorArch = document.getElementById("inspectorArch");
const inspectorHighlight = document.getElementById("inspectorHighlight");
const inspectorPrimaryCta = document.getElementById("inspectorPrimaryCta");
const inspectorOpenBookBtn = document.getElementById("inspectorOpenBookBtn");

let activeArtifactId = "moodshift";

function updateInspector(id) {
  const item = PROJECTS[id];
  if (!item) return;
  activeArtifactId = id;

  artifactPills.forEach((btn) => {
    const active = btn.dataset.artifact === id;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  inspectorCategory.textContent = item.category;
  inspectorStatus.textContent = item.statusBadge;
  inspectorStatus.classList.toggle("status-live", item.isLive);
  inspectorTitle.textContent = item.title;
  inspectorSummary.textContent = item.inspectorSummary;
  inspectorRelease.textContent = item.releaseText;
  inspectorArch.textContent = item.archText;
  inspectorHighlight.textContent = item.highlightText;

  inspectorPrimaryCta.textContent = item.primaryCtaLabel;
  inspectorPrimaryCta.href = item.primaryCtaHref;
  if (item.primaryExternal) {
    inspectorPrimaryCta.target = "_blank";
    inspectorPrimaryCta.rel = "noopener noreferrer";
  } else {
    inspectorPrimaryCta.removeAttribute("target");
    inspectorPrimaryCta.removeAttribute("rel");
  }
}

artifactPills.forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.artifact;
    updateInspector(id);
    selectProjectBook(id);
    if (window.byvikash3D) window.byvikash3D.focusArtifact(id);
  });
});

window.onArtifactSelected = (id) => {
  updateInspector(id);
  selectProjectBook(id);
};

if (inspectorOpenBookBtn) {
  inspectorOpenBookBtn.addEventListener("click", () => {
    selectProjectBook(activeArtifactId);
    document.getElementById("book-section")?.scrollIntoView({ behavior: "smooth" });
  });
}

const resetCameraBtn = document.getElementById("resetCameraBtn");
if (resetCameraBtn) {
  resetCameraBtn.addEventListener("click", () => {
    if (window.byvikash3D) window.byvikash3D.resetCamera();
  });
}

// ============================================================================
// 4. REAL 3D PAGE-TURNING BOOK + INTERACTIVE RIGHT-PAGE MINI APPS
// ============================================================================
const bookSwitchBtns = Array.from(document.querySelectorAll(".book-switch-btn"));
const bookTopBadges = document.getElementById("bookTopBadges");
const bookMainTitle = document.getElementById("bookMainTitle");
const bookMainTagline = document.getElementById("bookMainTagline");
const chapBtn0 = document.getElementById("chapBtn0");
const chapBtn1 = document.getElementById("chapBtn1");
const bookLeftPage = document.getElementById("bookLeftPage");
const bookRightPage = document.getElementById("bookRightPage");
const turningLeaf = document.getElementById("turningLeaf");
const leafFront = document.getElementById("leafFront");
const leafBack = document.getElementById("leafBack");
const bookPrevBtn = document.getElementById("bookPrevBtn");
const bookNextBtn = document.getElementById("bookNextBtn");
const bookSpreadIndicator = document.getElementById("bookSpreadIndicator");
const bookBottomCta = document.getElementById("bookBottomCta");

let activeBookId = "moodshift";
let activeSpread = 0; // 0 = Chapter 1 (What It Is + Live Interactive Demo), 1 = Chapter 2 (Why I Made This)
let isTurningPage = false;
let bookBreathTimers = [];

function clearBookTimers() {
  bookBreathTimers.forEach((t) => clearTimeout(t));
  bookBreathTimers = [];
  if (window.byvikash3D) window.byvikash3D.setBreathingScale(1);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === "string") node.textContent = text;
  return node;
}

// Builds Left Page DOM cleanly
function buildLeftPageDOM(proj, spreadIdx) {
  const frag = document.createDocumentFragment();
  if (spreadIdx === 0) {
    frag.appendChild(el("span", "paper-eyebrow", "CHAPTER 01 \u00B7 WHAT IT IS & HOW IT WORKS"));
    frag.appendChild(el("h3", "paper-heading", proj.ch1.heading));
    frag.appendChild(el("p", "paper-copy", proj.ch1.intro));

    const ul = el("ul", "paper-list");
    proj.ch1.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
    frag.appendChild(ul);

    frag.appendChild(el("div", "paper-quote-box", proj.ch1.quote));
    const foot = el("div", "paper-page-num");
    foot.appendChild(el("span", "", proj.bookHeaderTitle));
    foot.appendChild(el("span", "", "PAGE 01"));
    frag.appendChild(foot);
  } else {
    frag.appendChild(el("span", "paper-eyebrow", "CHAPTER 02 \u00B7 WHY I MADE THIS"));
    frag.appendChild(el("h3", "paper-heading", proj.ch2.heading));
    proj.ch2.paragraphs.forEach((p) => frag.appendChild(el("p", "paper-copy", p)));

    const foot = el("div", "paper-page-num");
    foot.appendChild(el("span", "", "Builder Story \u00B7 Vikash Rathour"));
    foot.appendChild(el("span", "", "PAGE 03"));
    frag.appendChild(foot);
  }
  return frag;
}

// Interactive Right-Page Simulator for MoodShift (Mood Tracker + Breathing + Mini Game)
function buildMoodShiftInteractiveDemo() {
  const box = el("div", "sim-box");
  const tabs = el("div", "sim-tabs");
  const tabMood = el("button", "sim-tab is-active", "1. Mood Tracker");
  const tabBreath = el("button", "sim-tab", "2. Breathing");
  const tabGame = el("button", "sim-tab", "3. Mini Game");
  tabMood.type = "button";
  tabBreath.type = "button";
  tabGame.type = "button";
  tabs.append(tabMood, tabBreath, tabGame);
  box.appendChild(tabs);

  const stage = el("div", "");
  box.appendChild(stage);

  function renderMoodTrackerTab() {
    clearBookTimers();
    stage.replaceChildren();
    const label = el("p", "paper-copy", "Tap how you feel right now (runs 100% locally with App Lock):");
    const grid = el("div", "mood-grid");
    const feedback = el(
      "div",
      "sim-feedback",
      "Offline Status: Ready \u00B7 0 Bytes sent to cloud \u00B7 App Lock Enabled"
    );

    const moods = [
      { name: "Overthinking", tip: "Logged locally! Try the '3. Mini Game' tab to clear racing thoughts." },
      { name: "Anxious / Tense", tip: "Logged locally! Switch to '2. Breathing' for a 12-second calm reset." },
      { name: "Low / Tired", tip: "Logged locally! In the full Android app, Calm Music & Grounding lift you gently." },
      { name: "Calm & Focused", tip: "Logged locally! Saved to your private 30-day offline mood history." }
    ];

    moods.forEach((m) => {
      const b = el("button", "mood-choice-btn", m.name);
      b.type = "button";
      b.addEventListener("click", () => {
        grid.querySelectorAll(".mood-choice-btn").forEach((x) => x.classList.remove("is-picked"));
        b.classList.add("is-picked");
        feedback.textContent = m.tip;
      });
      grid.appendChild(b);
    });

    stage.append(label, grid, feedback);
  }

  function renderBreathingTab() {
    clearBookTimers();
    stage.replaceChildren();
    const arena = el("div", "book-breath-arena");
    const circle = el("div", "book-breath-circle");
    const cue = el("span", "", "Tap Start");
    const secText = el("span", "mono-note", "4-4-4");
    circle.append(cue, secText);
    arena.appendChild(circle);

    const btn = el("button", "paper-btn btn-block", "Start 12-Sec Breathing Reset");
    btn.type = "button";
    btn.style.marginTop = "10px";

    let running = false;
    btn.addEventListener("click", () => {
      clearBookTimers();
      if (running) {
        running = false;
        circle.classList.remove("is-inhale");
        cue.textContent = "Paused";
        secText.textContent = "4-4-4";
        btn.textContent = "Start 12-Sec Breathing Reset";
        return;
      }
      running = true;
      btn.textContent = "Stop Breathing";

      const phases = [
        { label: "Inhale", expand: true, scale: 1.25 },
        { label: "Hold", expand: true, scale: 1.25 },
        { label: "Exhale", expand: false, scale: 0.92 }
      ];

      phases.forEach((ph, idx) => {
        const t = setTimeout(() => {
          cue.textContent = ph.label;
          secText.textContent = "4 sec";
          circle.classList.toggle("is-inhale", ph.expand);
          if (window.byvikash3D) window.byvikash3D.setBreathingScale(ph.scale);
        }, idx * 4000);
        bookBreathTimers.push(t);
      });

      const doneT = setTimeout(() => {
        running = false;
        circle.classList.remove("is-inhale");
        cue.textContent = "Calmer!";
        secText.textContent = "Done";
        btn.textContent = "Breathe Again";
        if (window.byvikash3D) window.byvikash3D.setBreathingScale(1);
      }, 12000);
      bookBreathTimers.push(doneT);
    });

    stage.append(arena, btn);
  }

  function renderMiniGameTab() {
    clearBookTimers();
    stage.replaceChildren();
    const topMsg = el("p", "paper-copy", "Tap every overthinking bubble to clear your mind:");
    const arena = el("div", "bubble-arena");
    const scoreBox = el("div", "sim-feedback", "Before Mood: Overthinking (6 thoughts left)");

    const thoughts = ["2 AM Stress", "What If?", "Exam Fear", "Overthinking", "Self Doubt", "Mental Noise"];
    let remaining = thoughts.length;

    thoughts.forEach((th) => {
      const chip = el("button", "thought-bubble-btn", th);
      chip.type = "button";
      chip.addEventListener("click", () => {
        chip.remove();
        remaining--;
        if (remaining > 0) {
          scoreBox.textContent = `Clearing mind... (${remaining} thoughts left)`;
        } else {
          arena.appendChild(el("span", "paper-eyebrow", "MIND CLEARED \u2713"));
          scoreBox.textContent = "Before: Overthinking \u2192 After: Calm! (Try all 4 tools in the MoodShift app)";
        }
      });
      arena.appendChild(chip);
    });

    stage.append(topMsg, arena, scoreBox);
  }

  function activateTab(which) {
    [tabMood, tabBreath, tabGame].forEach((t) => t.classList.remove("is-active"));
    which.classList.add("is-active");
  }

  tabMood.addEventListener("click", () => {
    activateTab(tabMood);
    renderMoodTrackerTab();
  });
  tabBreath.addEventListener("click", () => {
    activateTab(tabBreath);
    renderBreathingTab();
  });
  tabGame.addEventListener("click", () => {
    activateTab(tabGame);
    renderMiniGameTab();
  });

  renderMoodTrackerTab();
  return box;
}

// Interactive Right-Page Simulator for RuleShift (Playable Math Rule-Shift Puzzle!)
function buildRuleShiftInteractiveDemo() {
  const puzzles = [
    {
      mode: "MODE 01 / 12 \u00B7 RULE-SHIFT SEQUENCE",
      q: "Rule: (\u00D72 then +1) \u2192  3 , 7 , 15 , 31 , ?",
      options: ["61", "63", "62", "65"],
      answer: "63"
    },
    {
      mode: "MODE 05 / 12 \u00B7 HIDDEN OPERATOR",
      q: "If 4 \u25C6 3 = 19  and  5 \u25C6 2 = 27,  then  6 \u25C6 4 = ?",
      options: ["40", "28", "38", "42"],
      answer: "40"
    },
    {
      mode: "MODE 09 / 12 \u00B7 BALANCE TARGET",
      q: "Shift one value: (18 \u00F7 3) + (? \u00D7 4) = 26",
      options: ["4", "5", "6", "7"],
      answer: "5"
    }
  ];

  let idx = 0;
  const box = el("div", "sim-box");
  const modeTag = el("span", "paper-eyebrow", "");
  const qText = el("p", "paper-copy", "");
  qText.style.fontWeight = "600";
  qText.style.color = "#251d18";
  const optsGrid = el("div", "puzzle-options");
  const status = el("div", "sim-feedback", "100% Offline Math Engine \u00B7 12 Puzzle Types Upcoming");
  const nextBtn = el("button", "paper-btn", "Try Next Puzzle Mode \u2192");
  nextBtn.type = "button";

  function loadPuzzle() {
    const p = puzzles[idx];
    modeTag.textContent = p.mode;
    qText.textContent = p.q;
    optsGrid.replaceChildren();
    p.options.forEach((opt) => {
      const b = el("button", "mood-choice-btn", opt);
      b.type = "button";
      b.addEventListener("click", () => {
        if (opt === p.answer) {
          b.classList.add("is-picked");
          status.textContent = "Correct! Rule solved. Full game will have 12 complete offline math modes.";
        } else {
          status.textContent = `Not quite (${opt}) \u2014 check how the rule shifts and try again!`;
        }
      });
      optsGrid.appendChild(b);
    });
  }

  nextBtn.addEventListener("click", () => {
    idx = (idx + 1) % puzzles.length;
    status.textContent = "Rule shifted! Solve this mode:";
    loadPuzzle();
  });

  loadPuzzle();
  box.append(modeTag, qText, optsGrid, status, nextBtn);
  return box;
}

// Interactive Right-Page Simulator for Chrome Extension (Live Screen-Share Blur Toggle)
function buildExtensionInteractiveDemo() {
  const box = el("div", "sim-box");
  box.appendChild(el("span", "paper-eyebrow", "WORKSPACE SHIELD & AI \u00B7 CHROME EXTENSION DEMO"));

  const rowsWrap = el("div", "compare-table");
  const sampleRows = [
    { label: "Bank OTP", val: "482910" },
    { label: "Wallet Balance", val: "\u20B9 42,850.00" },
    { label: "Private Email", val: "client.nda@company.in" }
  ];

  const secretSpans = [];
  sampleRows.forEach((r) => {
    const row = el("div", "blur-row-demo");
    row.appendChild(el("span", "", r.label));
    const s = el("span", "secret-val is-blurred", r.val);
    secretSpans.push(s);
    row.appendChild(s);
    rowsWrap.appendChild(row);
  });

  let blurred = true;
  const toggleBtn = el("button", "paper-btn", "Toggle Privacy Blur (Currently: PROTECTED)");
  toggleBtn.type = "button";
  const tip = el("div", "sim-feedback", "Hover any blurred value to peek locally, or click toggle above.");

  toggleBtn.addEventListener("click", () => {
    blurred = !blurred;
    secretSpans.forEach((s) => s.classList.toggle("is-blurred", blurred));
    toggleBtn.textContent = blurred
      ? "Toggle Privacy Blur (Currently: PROTECTED)"
      : "Toggle Privacy Blur (Currently: EXPOSED)";
  });

  box.append(rowsWrap, toggleBtn, tip);
  return box;
}

// Interactive Right-Page Simulator for UniPerks India (uniperks-india)
function buildStudentInteractiveDemo() {
  const box = el("div", "sim-box");
  box.appendChild(el("span", "paper-eyebrow", "UNIPERKS INDIA \u00B7 STUDENT ID OFFERS PREVIEW"));

  const tabs = el("div", "sim-tabs");
  const categories = [
    {
      name: "Coding & AI",
      deals: [
        "GitHub Student Developer Pack (Global Cloud & Domains)",
        "JetBrains All Pro IDEs \u2014 100% Free with Student ID",
        "Cloud & AI Credits unlocked via College ID verification"
      ]
    },
    {
      name: "Design & Study",
      deals: [
        "Figma Professional Education Plan \u2014 Free for Students",
        "Notion Plus & Productivity Perks for College Students",
        " Autodesk / Creative Tools Educational Licenses"
      ]
    },
    {
      name: "Laptops & OTT",
      deals: [
        "Apple, Samsung & Lenovo Verified Student Store Discounts",
        "Spotify / YouTube / Apple Music 50% Student Plans",
        "Flight & Travel Youth/Student Concession Alerts"
      ]
    }
  ];

  const listWrap = el("ul", "paper-list");
  const note = el("div", "sim-feedback", "Works with your College ID Card \u2014 step-by-step guides upcoming!");

  function showCat(catIdx) {
    tabs.querySelectorAll(".sim-tab").forEach((b, i) => b.classList.toggle("is-active", i === catIdx));
    listWrap.replaceChildren();
    categories[catIdx].deals.forEach((d) => listWrap.appendChild(el("li", "", d)));
  }

  categories.forEach((c, idx) => {
    const b = el("button", `sim-tab${idx === 0 ? " is-active" : ""}`, c.name);
    b.type = "button";
    b.addEventListener("click", () => showCat(idx));
    tabs.appendChild(b);
  });

  showCat(0);
  box.append(tabs, listWrap, note);
  return box;
}

// Builds Right Page DOM cleanly
function buildRightPageDOM(proj, spreadIdx) {
  const frag = document.createDocumentFragment();
  if (spreadIdx === 0) {
    const rightHeaderLabel =
      proj.id === "moodshift"
        ? "INTERACTIVE LIVE APP DEMO (TRY IT HERE)"
        : proj.id === "extension"
          ? "INTERACTIVE CHROME EXTENSION PREVIEW (BROWSER)"
          : "INTERACTIVE CONCEPT PREVIEW";
    frag.appendChild(el("span", "paper-eyebrow", rightHeaderLabel));

    if (proj.id === "moodshift") frag.appendChild(buildMoodShiftInteractiveDemo());
    else if (proj.id === "ruleshift") frag.appendChild(buildRuleShiftInteractiveDemo());
    else if (proj.id === "extension") frag.appendChild(buildExtensionInteractiveDemo());
    else frag.appendChild(buildStudentInteractiveDemo());

    const foot = el("div", "paper-page-num");
    foot.appendChild(el("span", "", proj.isLive ? "Live on Google Play" : "Upcoming Build"));
    foot.appendChild(el("span", "", "PAGE 02"));
    frag.appendChild(foot);
  } else {
    frag.appendChild(el("span", "paper-eyebrow", "WHAT MAKES IT DIFFERENT"));
    frag.appendChild(el("h3", "paper-heading", "The Problem vs. My Solution"));

    const table = el("div", "compare-table");
    proj.ch2.comparisons.forEach((cmp) => {
      const row = el("div", "compare-row");
      row.appendChild(el("span", "compare-bad", cmp.bad));
      row.appendChild(el("span", "compare-good", cmp.good));
      table.appendChild(row);
    });
    frag.appendChild(table);

    const foot = el("div", "paper-page-num");
    foot.appendChild(el("span", "", proj.bookHeaderTitle));
    foot.appendChild(el("span", "", "PAGE 04"));
    frag.appendChild(foot);
  }
  return frag;
}

function updateBookHeaderAndControls() {
  const proj = PROJECTS[activeBookId];
  if (!proj) return;

  // Dynamic Header ABOVE Book
  bookMainTitle.textContent = proj.bookHeaderTitle;
  bookMainTagline.textContent = proj.bookTagline;

  bookTopBadges.replaceChildren();
  proj.topHighlights.forEach((h) => {
    const pill = el("span", `book-highlight-pill${h.live ? " is-live" : ""}`, h.text);
    bookTopBadges.appendChild(pill);
  });

  // Switcher tabs state
  bookSwitchBtns.forEach((btn) => {
    const isAct = btn.dataset.book === activeBookId;
    btn.classList.toggle("is-active", isAct);
    btn.setAttribute("aria-selected", isAct ? "true" : "false");
  });

  // Chapter pills & page buttons
  chapBtn0.classList.toggle("is-active", activeSpread === 0);
  chapBtn1.classList.toggle("is-active", activeSpread === 1);

  if (activeSpread === 0) {
    bookSpreadIndicator.textContent = "CHAPTER 1 OF 2 \u00B7 PAGES 1\u20132";
    bookPrevBtn.disabled = true;
    bookPrevBtn.style.opacity = "0.45";
    bookNextBtn.disabled = false;
    bookNextBtn.style.opacity = "1";
    bookNextBtn.textContent = "Turn Page (Ch. 2: Why I Made This) \u2192";
  } else {
    bookSpreadIndicator.textContent = "CHAPTER 2 OF 2 \u00B7 PAGES 3\u20134";
    bookPrevBtn.disabled = false;
    bookPrevBtn.style.opacity = "1";
    bookPrevBtn.textContent = "\u2190 Turn Back (Ch. 1: Live Demo)";
    bookNextBtn.disabled = true;
    bookNextBtn.style.opacity = "0.45";
    bookNextBtn.textContent = "End of Book";
  }

  // Bottom "Try in App" CTA button
  bookBottomCta.textContent = proj.primaryCtaLabel;
  bookBottomCta.href = proj.primaryCtaHref;
  if (proj.primaryExternal) {
    bookBottomCta.target = "_blank";
    bookBottomCta.rel = "noopener noreferrer";
  } else {
    bookBottomCta.removeAttribute("target");
    bookBottomCta.removeAttribute("rel");
  }
}

function renderBookSpreadImmediate() {
  clearBookTimers();
  const proj = PROJECTS[activeBookId];
  if (!proj) return;
  bookLeftPage.replaceChildren(buildLeftPageDOM(proj, activeSpread));
  bookRightPage.replaceChildren(buildRightPageDOM(proj, activeSpread));
  updateBookHeaderAndControls();
}

// Physical 3D Page-Turn Animation across spine!
function turnBookToSpread(targetSpread) {
  if (isTurningPage || targetSpread === activeSpread || targetSpread < 0 || targetSpread > 1) return;
  const proj = PROJECTS[activeBookId];
  if (!proj) return;

  const isDesktop = window.innerWidth > 980;
  if (!isDesktop || !turningLeaf) {
    activeSpread = targetSpread;
    renderBookSpreadImmediate();
    return;
  }

  isTurningPage = true;
  clearBookTimers();

  if (targetSpread > activeSpread) {
    // Turning FORWARD (Spread 0 -> Spread 1):
    // Leaf starts on RIGHT showing current right page, flips -180deg to LEFT showing new left page;
    // Meanwhile static right page underneath reveals new Spread 1 right page!
    leafFront.replaceChildren(
      el("span", "paper-eyebrow", "TURNING PAGE..."),
      el("h3", "paper-heading", proj.ch1.heading),
      el("p", "paper-copy", "Opening Chapter 2: Why I Made This...")
    );
    leafBack.replaceChildren(buildLeftPageDOM(proj, targetSpread));

    bookRightPage.replaceChildren(buildRightPageDOM(proj, targetSpread));
    turningLeaf.classList.remove("is-turning-backward");
    turningLeaf.classList.add("is-turning-forward");
  } else {
    // Turning BACKWARD (Spread 1 -> Spread 0):
    leafFront.replaceChildren(buildRightPageDOM(proj, targetSpread));
    leafBack.replaceChildren(
      el("span", "paper-eyebrow", "TURNING BACK..."),
      el("h3", "paper-heading", proj.ch2.heading)
    );

    bookLeftPage.replaceChildren(buildLeftPageDOM(proj, targetSpread));
    turningLeaf.classList.remove("is-turning-forward");
    turningLeaf.classList.add("is-turning-backward");
  }

  setTimeout(() => {
    activeSpread = targetSpread;
    turningLeaf.classList.remove("is-turning-forward", "is-turning-backward");
    renderBookSpreadImmediate();
    isTurningPage = false;
  }, 680);
}

function selectProjectBook(bookId) {
  if (!PROJECTS[bookId]) return;
  if (activeBookId === bookId) return;
  activeBookId = bookId;
  activeSpread = 0;
  renderBookSpreadImmediate();
}

bookSwitchBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.book;
    selectProjectBook(id);
    updateInspector(id);
    if (window.byvikash3D) window.byvikash3D.focusArtifact(id);
  });
});

if (chapBtn0) chapBtn0.addEventListener("click", () => turnBookToSpread(0));
if (chapBtn1) chapBtn1.addEventListener("click", () => turnBookToSpread(1));
if (bookPrevBtn) bookPrevBtn.addEventListener("click", () => turnBookToSpread(activeSpread - 1));
if (bookNextBtn) bookNextBtn.addEventListener("click", () => turnBookToSpread(activeSpread + 1));

document.querySelectorAll("[data-open-book]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.openBook;
    selectProjectBook(id);
    updateInspector(id);
    if (window.byvikash3D) window.byvikash3D.focusArtifact(id);
    document.getElementById("book-section")?.scrollIntoView({ behavior: "smooth" });
  });
});

// ============================================================================
// 5. DIRECT-TO-GMAIL IDEA & COLLABORATION FORM (appissue.team@gmail.com)
// ============================================================================
const ideaForm = document.getElementById("ideaForm");
const senderName = document.getElementById("senderName");
const senderCity = document.getElementById("senderCity");
const senderWork = document.getElementById("senderWork");
const senderEmail = document.getElementById("senderEmail");
const senderMessage = document.getElementById("senderMessage");
const ideaHoney = document.getElementById("ideaHoney");
const ideaSubmitBtn = document.getElementById("ideaSubmitBtn");
const openGmailComposeBtn = document.getElementById("openGmailComposeBtn");
const ideaFormStatus = document.getElementById("ideaFormStatus");
const copyEmailBtn = document.getElementById("copyEmailBtn");

function buildFormattedEmailParts() {
  const nameVal = (senderName?.value || "").trim() || "Visitor";
  const cityVal = (senderCity?.value || "").trim() || "Not specified";
  const workVal = (senderWork?.value || "").trim() || "Not specified";
  const replyVal = (senderEmail?.value || "").trim() || "Not provided";
  const msgVal = (senderMessage?.value || "").trim() || "";

  const subject = `New Idea / Collaboration from ${nameVal} (${cityVal}) — byvikash.me`;
  const body = [
    `Name: ${nameVal}`,
    `City: ${cityVal}`,
    `Work / Role: ${workVal}`,
    `Reply Email: ${replyVal}`,
    "",
    "Idea / Message:",
    msgVal
  ].join("\n");

  return { nameVal, cityVal, workVal, replyVal, msgVal, subject, body };
}

function openDirectGmailCompose() {
  const { subject, body } = buildFormattedEmailParts();
  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE_CONFIG.teamEmail)}` +
    `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(gmailUrl, "_blank", "noopener,noreferrer");
}

if (openGmailComposeBtn) {
  openGmailComposeBtn.addEventListener("click", () => {
    openDirectGmailCompose();
  });
}

if (ideaForm) {
  ideaForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (ideaHoney && ideaHoney.value) return;

    const nameVal = (senderName?.value || "").trim();
    const cityVal = (senderCity?.value || "").trim();
    const workVal = (senderWork?.value || "").trim();
    const msgVal = (senderMessage?.value || "").trim();
    const replyVal = (senderEmail?.value || "").trim();

    if (!nameVal || !cityVal || !workVal || !msgVal) {
      ideaFormStatus.textContent = "Please fill in your Name, City, Work/Role, and Idea/Message first.";
      return;
    }

    ideaSubmitBtn.disabled = true;
    ideaSubmitBtn.textContent = "Sending to Vikash's Gmail...";
    ideaFormStatus.textContent = "";

    const payload = {
      name: nameVal,
      city: cityVal,
      work_or_role: workVal,
      message: msgVal,
      _subject: `New Idea / Collab from ${nameVal} (${cityVal}) — byvikash.me`,
      _template: "table",
      _captcha: "false"
    };
    if (replyVal) payload.email = replyVal;

    try {
      const resp = await fetch(`https://formsubmit.co/ajax/${SITE_CONFIG.teamEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await resp.json().catch(() => ({}));
      if (resp.ok && (data.success === "true" || data.success === true)) {
        ideaFormStatus.textContent =
          "Sent! Your idea/message has been delivered to appissue.team@gmail.com. Thank you!";
        ideaForm.reset();
      } else {
        ideaFormStatus.textContent =
          "Opening Gmail compose directly so your message reaches appissue.team@gmail.com right away...";
        openDirectGmailCompose();
      }
    } catch (_err) {
      ideaFormStatus.textContent =
        "Direct relay unavailable offline — opening Gmail with your message pre-filled!";
      openDirectGmailCompose();
    } finally {
      ideaSubmitBtn.disabled = false;
      ideaSubmitBtn.textContent = "Send Straight to My Gmail";
    }
  });
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.teamEmail);
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    } catch (_err) {
      copyEmailBtn.textContent = SITE_CONFIG.teamEmail;
    }
  });
}

const yearSpan = document.getElementById("yearSpan");
if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

// Boot
updateInspector("moodshift");
renderBookSpreadImmediate();
updateScrollAtmosphere();
