import { CATEGORIES, DIFFICULTIES, TIMER_OPTIONS, AI_CONFIG, findCategory, findDifficulty, sanitizeCustomCategory } from "./config.js";
import { PoolStore, poolKey } from "./pools.js";
import { hasWebGPU, initEngine, generateCandidates } from "./ai.js";
import { setSafeMode, isSafeMode } from "./safety.js";
import { MotionController } from "./motion.js";
import { RoundTimer, formatClock } from "./timer.js";
import { getPref, setPref } from "./storage.js";

const app = document.getElementById("app");
const store = new PoolStore();

const DIFF_ICONS = { everyone: "smartphone", niche: "users", obscure: "shuffle", wtf: "trophy" };

const S = {
  screen: "boot", progress: 0, error: "",
  mode: null, categoryId: null, customCategory: "", difficultyId: null,
  timerDuration: getPref("timerDuration", 90),
  revealMode: getPref("revealMode", false), revealed: false,
  safeMode: getPref("safeMode", true),
  card: null, prep: 0, prepTarget: 0,
  remaining: 0, score: 0, flash: null, correct: [], skipped: [],
  countLabel: "3", motionMsg: ""
};
setSafeMode(S.safeMode);

let motion = null, refilling = false, usedKeys = new Set();
const timer = new RoundTimer({
  onTick: (s) => { S.remaining = s; paintClock(); },
  onEnd: () => endRound()
});

const set = (patch) => { Object.assign(S, patch); render(); };
const el = (tag, props = {}, children = []) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v !== null && v !== undefined) n.setAttribute(k, v);
  }
  for (const c of [].concat(children)) if (c) n.appendChild(c);
  return n;
};
const btn = (label, onClick, cls = "") => el("button", { class: `btn ${cls}`.trim(), type: "button", text: label, onClick });

const withIcon = (button, name) => { button.insertBefore(icon(name), button.firstChild); return button; };

const ICON_BASE = "https://unpkg.com/lucide-static@0.428.0/icons/";
const icon = (name, cls = "") => {
  const n = el("span", { class: `icon ${cls}`.trim(), "aria-hidden": "true" });
  const url = `url(${ICON_BASE}${name}.svg)`;
  n.style.webkitMaskImage = url;
  n.style.maskImage = url;
  return n;
};

/* WordCard.jsx fits the word by binary search rather than trusting a clamp */
function fitWord(box) {
  const t = box.querySelector("span");
  if (!t) return;
  const availW = box.clientWidth - 32, availH = box.clientHeight - 24;
  if (availW <= 0 || availH <= 0) return;
  const fits = (s) => { t.style.fontSize = s + "px"; return t.scrollWidth <= availW && t.scrollHeight <= availH; };
  let lo = 16, hi = 140, best = 16;
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (fits(mid)) { best = mid; lo = mid; } else hi = mid;
  }
  if (fits(hi)) best = hi;
  t.style.fontSize = best + "px";
}

/* ---------- data ---------- */
const key = () => poolKey(S.categoryId, S.difficultyId, S.customCategory);

function categoryMeta() {
  if (S.categoryId === "custom") return { label: S.customCategory, prompt: "", qualifier: null };
  const c = findCategory(S.categoryId) || {};
  return {
    label: c.name || "", prompt: c.prompt || "", qualifier: c.qualifier || null,
    examples: c.examples || null, avoid: c.avoid || null, mustBe: c.mustBe || null,
    recall: c.recall || null, singular: !!c.singular
  };
}

async function fillBatch(count, keyAtRequest) {
  const k = keyAtRequest || key();
  const meta = categoryMeta();
  const diff = findDifficulty(S.difficultyId) || {};
  const items = await generateCandidates({
    categoryLabel: meta.label, categoryPrompt: meta.prompt, qualifier: meta.qualifier,
    examples: meta.examples, avoid: meta.avoid, mustBe: meta.mustBe,
    safeMode: S.safeMode, difficulty: S.difficultyId, batchSize: count,
    verifyMeta: {
      categoryLabel: meta.label, categoryPrompt: meta.prompt, avoid: meta.avoid,
      mustBe: meta.mustBe, recall: meta.recall,
      difficultyName: diff.name || "", difficultyDefinition: diff.definition || ""
    }
  });
  return store.merge(k, items, { singular: meta.singular });
}

async function ensurePool(target, onProgress) {
  const k = key();
  let guard = 0, failures = 0, stalls = 0;
  while (store.size(k) < target && guard < 14) {
    guard++;
    const before = store.size(k);
    try { await fillBatch(AI_CONFIG.normalBatchSize, k); }
    catch (e) { if (++failures >= 3) throw e; }
    if (k !== key()) return;
    const after = store.size(k);
    onProgress && onProgress(after);
    if (after === before && ++stalls >= 2 && after >= 12) break;
  }
  if (store.size(k) < 8) throw new Error("no-candidates");
}

function maybeRefill() {
  if (refilling) return;
  const k = key();
  if (store.size(k) >= 24) return;
  refilling = true;
  fillBatch(AI_CONFIG.normalBatchSize, k).catch(() => {}).then(() => { refilling = false; });
}

/* ---------- flow ---------- */
async function startInit() {
  if (!hasWebGPU()) return set({ screen: "compat", error: "WebGPU was not found in this browser." });
  set({ screen: "loading", progress: 0, error: "" });
  try {
    await initEngine(({ progress }) => { S.progress = progress || 0; paintProgress(); });
    set({ screen: "menu" });
  } catch (e) {
    set({ screen: "compat", error: "The model could not load: " + ((e && e.message) || e) });
  }
}

async function startWhoAmI() {
  set({ screen: "prepare", prep: store.size(key()), prepTarget: 14, error: "" });
  try {
    await ensurePool(14, (n) => { S.prep = n; paintPrep(); });
    set({ screen: "card" });
    nextCard();
  } catch (_) {
    set({ screen: "error", error: "The model could not write cards for that category. Try again, or pick another category." });
  }
}

function nextCard() {
  set({ card: store.draw(key()), revealed: false });
  maybeRefill();
}

async function prepareRound() {
  const target = AI_CONFIG.timedTargetPoolSize;
  set({ screen: "prepare", prep: store.size(key()), prepTarget: target, error: "" });
  try {
    await ensurePool(target, (n) => { S.prep = n; paintPrep(); });
    set({ screen: "ready", motionMsg: "" });
  } catch (_) {
    set({ screen: "error", error: "Could not get enough cards ready for that round. Try again, or pick another category." });
  }
}

async function onReady() {
  if (!motion) motion = new MotionController(onGesture);
  let msg = "Tilt controls are off — use the buttons.";
  const perm = await motion.requestPermission();
  if (perm === "granted") {
    try { await motion.calibrate(); msg = "Tilt ready."; }
    catch (_) { msg = "No motion readings here — use the buttons."; }
  } else if (perm === "denied") msg = "Motion access was blocked — use the buttons.";
  set({ motionMsg: msg });
  runCountdown();
}

function runCountdown() {
  usedKeys = new Set();
  set({ screen: "countdown", countLabel: "3", correct: [], skipped: [], score: 0, flash: null });
  let n = 3;
  const tick = () => {
    n--;
    if (n > 0) { set({ countLabel: String(n) }); setTimeout(tick, 700); }
    else if (n === 0) { set({ countLabel: "Go" }); setTimeout(tick, 550); }
    else beginRound();
  };
  setTimeout(tick, 700);
}

function beginRound() {
  S.remaining = S.timerDuration;
  set({ screen: "round" });
  drawRoundCard();
  timer.start(S.timerDuration);
}

function drawRoundCard() {
  let item = store.drawUnused(key(), usedKeys);
  if (!item) { usedKeys.clear(); item = store.drawUnused(key(), usedKeys); }
  if (item) usedKeys.add(item.key);
  S.card = item;
  if (store.size(key()) - usedKeys.size < 12) maybeRefill();
}

const cardText = (item) => (!item ? "" : item.qualifier ? `${item.label} — ${item.qualifier}` : item.label);

function onGesture(action) {
  if (S.screen !== "round") return;
  action === "correct" ? markCorrect() : markSkip();
}

let flashTimer = null;
function mark(kind) {
  if (S.screen !== "round" || !S.card) return;
  const label = cardText(S.card);
  if (kind === "correct") { S.correct.push(label); S.score++; if (navigator.vibrate) try { navigator.vibrate(25); } catch (_) {} }
  else S.skipped.push(label);
  S.flash = kind;
  drawRoundCard();
  render();
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => set({ flash: null }), 300);
}
const markCorrect = () => mark("correct");
const markSkip = () => mark("skip");

function endRound() {
  timer.stop();
  motion && motion.stop();
  clearTimeout(flashTimer);
  set({ screen: "results", flash: null, remaining: 0, card: null });
}

function toMenu() {
  timer.stop();
  motion && motion.stop();
  set({ screen: "menu" });
}

document.addEventListener("keydown", (e) => {
  if (S.screen !== "round") return;
  if (e.key === "ArrowUp") { e.preventDefault(); markCorrect(); }
  if (e.key === "ArrowDown") { e.preventDefault(); markSkip(); }
});

/* ---------- partial paints (avoid a full rerender every frame) ---------- */
function paintClock() {
  const c = app.querySelector("[data-clock]");
  const bar = app.querySelector("[data-clockbar]");
  const pct = Math.max(0, Math.min(1, S.remaining / S.timerDuration));
  if (c) {
    c.textContent = formatClock(S.remaining);
    c.style.color = S.remaining <= 10 ? "var(--status-stop)" : "var(--text-strong)";
  }
  if (bar) {
    bar.firstElementChild.style.width = `${pct * 100}%`;
    // CountdownBar.jsx: go above half, warn above a fifth, stop below
    bar.classList.toggle("bar--warn", pct <= 0.5 && pct > 0.2);
    bar.classList.toggle("bar--stop", pct <= 0.2);
  }
}
function paintProgress() {
  const p = app.querySelector("[data-progress]");
  const b = app.querySelector("[data-progressbar] > i");
  if (p) p.textContent = `${Math.round(S.progress * 100)}%`;
  if (b) b.style.width = `${Math.round(S.progress * 100)}%`;
}
function paintPrep() {
  const t = app.querySelector("[data-prep]");
  const b = app.querySelector("[data-prepbar] > i");
  if (t) t.textContent = `${S.prep} of ${S.prepTarget} cards checked`;
  if (b) b.style.width = `${Math.min(100, Math.round((S.prep / Math.max(1, S.prepTarget)) * 100))}%`;
}

/* ---------- screens ---------- */
const screens = {
  boot: () => [
    el("span", { class: "eyebrow", text: "local ai party game" }),
    el("h1", { class: "hero", text: "Blurt" }),
    el("p", { class: "body", text: "One phone, a category, and a small AI model that runs on your own device. Pick a difficulty and it writes the cards." }),
    btn("Set up the game", startInit, "btn--primary btn--lg"),
    el("p", { class: "label", text: "First setup downloads the model once, then your browser keeps it cached. Nothing you type leaves the device." })
  ],

  loading: () => [
    el("span", { class: "eyebrow", text: "getting set up" }),
    el("span", { class: "hero mono", "data-progress": "", text: `${Math.round(S.progress * 100)}%` }),
    el("div", { class: "bar bar--setup", "data-progressbar": "" }, [el("i", { style: `width:${Math.round(S.progress * 100)}%` })]),
    el("p", { class: "body", text: "Downloading the model to this device. First time takes a few minutes on a normal connection." })
  ],

  compat: () => [
    el("div", { class: "card" }, [
      el("span", { class: "title", text: "This device needs WebGPU" }),
      el("p", { class: "body", text: "The game runs a small AI model directly on your device. Try a recent Chrome, Edge or Safari on a desktop or a newer phone." }),
      el("p", { class: "label", text: S.error }),
      el("div", { class: "row" }, [btn("Try again", startInit, "btn--primary")])
    ])
  ],

  menu: () => [
    el("span", { class: "eyebrow", text: "model ready on this device" }),
    el("h2", { class: "display", text: "Pick a game" }),
    el("div", { class: "grid-tiles" }, [
      el("button", { class: "tile", type: "button", onClick: () => set({ mode: "whoami", screen: "category" }) },
        [icon("smartphone"), el("span", { text: "Who am I?" }), el("small", { text: "One card, yes or no questions" })]),
      el("button", { class: "tile", type: "button", onClick: () => set({ mode: "timed", screen: "category" }) },
        [icon("timer"), el("span", { text: "Describe & guess" }), el("small", { text: "Beat the clock" })])
    ]),
    el("div", { class: "row" }, [
      el("button", {
        class: "btn btn--sm", type: "button", "aria-pressed": String(S.safeMode),
        text: S.safeMode ? "Family friendly on" : "Family friendly off",
        onClick: () => {
          const next = !S.safeMode;
          setSafeMode(next); setPref("safeMode", next);
          store.pools.clear(); store.recent.clear();
          set({ safeMode: next });
        }
      }),
      el("span", { class: "label", text: S.safeMode ? "Cards stay suitable for all ages." : "Anything the model writes can appear. Adults only." })
    ])
  ],

  category: () => [
    el("div", { class: "topbar" }, [btn("Back", () => toMenu(), "btn--ghost"), el("span", { class: "eyebrow", text: "pick a category" })]),
    el("div", { class: "grid-tiles" },
      CATEGORIES.map((c) => el("button", { class: "tile", type: "button", onClick: () => set({ categoryId: c.id, screen: "difficulty" }) },
        [icon(c.icon || "shuffle"), el("span", { text: c.name })]))
        .concat([el("button", { class: "tile", type: "button", onClick: () => set({ screen: "custom" }) },
          [icon("shuffle"), el("span", { text: "Something else" })])])
    )
  ],

  custom: () => {
    const input = el("input", { class: "input", type: "text", placeholder: "90s musicians", value: S.customCategory });
    const go = () => {
      const v = sanitizeCustomCategory(input.value);
      if (v.length >= 3) set({ categoryId: "custom", customCategory: v, screen: "difficulty" });
    };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    return [
      el("div", { class: "topbar" }, [btn("Back", () => set({ screen: "category" }), "btn--ghost"), el("span", { class: "eyebrow", text: "your own category" })]),
      input,
      el("span", { class: "label", text: "Try Formula 1 drivers, Pokémon, horror movie characters, famous scientists." }),
      btn("Use this category", go, "btn--primary btn--lg")
    ];
  },

  difficulty: () => [
    el("div", { class: "topbar" }, [btn("Back", () => set({ screen: "category" }), "btn--ghost"), el("span", { class: "eyebrow", text: "how evil are we feeling?" })]),
    el("div", { class: "grid-tiles" }, DIFFICULTIES.map((d) =>
      el("button", { class: "tile", type: "button", onClick: () => { S.difficultyId = d.id; S.mode === "whoami" ? startWhoAmI() : set({ screen: "time" }); } },
        [icon(DIFF_ICONS[d.id] || "shuffle"), el("span", { text: d.name }), el("small", { text: d.hint })])))
  ],

  time: () => [
    el("div", { class: "topbar" }, [btn("Back", () => set({ screen: "difficulty" }), "btn--ghost"), el("span", { class: "eyebrow", text: "how long?" })]),
    el("div", { class: "row" }, TIMER_OPTIONS.map((t) =>
      el("button", {
        class: "btn", type: "button", text: `${t} sec`, "aria-pressed": String(S.timerDuration === t),
        onClick: () => { setPref("timerDuration", t); set({ timerDuration: t }); }
      }))),
    btn("Get the cards ready", prepareRound, "btn--primary btn--lg btn--block")
  ],

  prepare: () => [
    el("span", { class: "eyebrow", text: `${categoryMeta().label} · ${(findDifficulty(S.difficultyId) || {}).name || ""}` }),
    el("h2", { class: "display", text: "Writing and checking the cards" }),
    el("span", { class: "mono body", "data-prep": "", text: `${S.prep} of ${S.prepTarget} cards checked` }),
    el("div", { class: "bar bar--setup", "data-prepbar": "" }, [el("i", { style: `width:${Math.min(100, Math.round((S.prep / Math.max(1, S.prepTarget)) * 100))}%` })]),
    btn("Cancel", toMenu, "btn--ghost")
  ],

  error: () => [
    el("div", { class: "card card--accent" }, [
      el("span", { class: "title", text: "That didn't work" }),
      el("p", { class: "body", text: S.error }),
      el("div", { class: "row" }, [
        btn("Try again", () => (S.mode === "timed" ? prepareRound() : startWhoAmI()), "btn--primary"),
        btn("Main menu", toMenu, "btn--sm")
      ])
    ])
  ],

  card: () => {
    const hidden = S.revealMode && !S.revealed;
    const card = el("div", { class: `wordcard${hidden ? " wordcard--hidden" : ""}` }, [
      el("span", { text: hidden ? "Tap to reveal" : (S.card ? S.card.label : "…") })
    ]);
    card.addEventListener("click", () => { if (hidden) set({ revealed: true }); });
    return [
      el("div", { class: "topbar" }, [
        el("span", { class: "badge", text: categoryMeta().label }),
        el("span", { class: "badge badge--accent", text: (findDifficulty(S.difficultyId) || {}).name || "" }),
        el("button", {
          class: "btn btn--ghost", type: "button", text: S.revealMode ? "Reveal mode on" : "Reveal mode off",
          onClick: () => { const n = !S.revealMode; setPref("revealMode", n); set({ revealMode: n, revealed: false }); }
        })
      ]),
      el("div", { class: "stage" }, [card]),
      el("div", { class: "screen", style: "padding:0; gap:var(--s-3); justify-items:stretch;" }, [
        btn("Next", nextCard, "btn--primary btn--lg btn--block"),
        el("div", { class: "row" }, [
          btn("Change category", () => set({ screen: "category" }), "btn--sm"),
          btn("Change difficulty", () => set({ screen: "difficulty" }), "btn--sm"),
          btn("Main menu", toMenu, "btn--ghost")
        ])
      ])
    ];
  },

  ready: () => [
    el("span", { class: "eyebrow", text: `${S.timerDuration} second round · ${categoryMeta().label}` }),
    el("h2", { class: "display", text: "Hold the phone to your forehead" }),
    el("p", { class: "body", text: "Screen facing your team. Tilt up when they guess it, tilt down to skip. Buttons work too." }),
    el("span", { class: "badge badge--go", text: `${store.size(key())} cards ready` }),
    btn("Ready", onReady, "btn--primary btn--xl"),
    el("span", { class: "label", text: S.motionMsg })
  ],

  countdown: () => [el("div", { class: "countdown" }, [el("span", { text: S.countLabel })])],

  round: () => [
    el("div", { class: "topbar" }, [
      el("span", { class: "eyebrow", text: `${categoryMeta().label} · ${(findDifficulty(S.difficultyId) || {}).name || ""}` }),
      el("span", { class: "title mono", "data-clock": "", style: "margin-left:auto", text: formatClock(S.remaining) })
    ]),
    el("div", { class: "bar", "data-clockbar": "" }, [el("i", { style: `width:${(S.remaining / S.timerDuration) * 100}%` })]),
    el("div", { class: "stage" }, [el("div", { class: "wordcard" }, [el("span", { text: S.card ? S.card.label : "…" })])]),
    el("div", { class: "row", style: "display:grid; grid-template-columns:1fr auto 1fr; align-items:center;" }, [
      withIcon(btn("Skip", markSkip, "btn--lg btn--block"), "x"),
      el("span", { class: "title mono", text: String(S.score) }),
      withIcon(btn("Got it", markCorrect, "btn--primary btn--lg btn--block"), "check")
    ])
  ],

  results: () => {
    const total = S.correct.length + S.skipped.length;
    return [
      el("div", {}, [
        el("span", { class: "eyebrow", text: "round over" }),
        el("div", { class: "row" }, [
          el("span", { class: "hero", text: `${S.score} got` }),
          el("span", { class: "stat", text: `${S.skipped.length} skipped` }),
          el("span", { class: "stat", text: total ? `${Math.round((S.correct.length / total) * 100)}% accuracy` : "" })
        ])
      ]),
      el("div", { class: "results-cols" }, [
        el("div", { class: "scorelist" }, [el("span", { class: "eyebrow", text: "guessed" })]
          .concat(S.correct.map((w) => el("div", { class: "scorerow scorerow--got" }, [icon("check", "icon--sm"), el("span", { text: w })])))),
        el("div", { class: "scorelist" }, [el("span", { class: "eyebrow", text: "skipped" })]
          .concat(S.skipped.map((w) => el("div", { class: "scorerow" }, [icon("x", "icon--sm"), el("span", { text: w })]))))
      ]),
      el("div", { class: "screen", style: "padding:0; gap:var(--s-3); justify-items:stretch;" }, [
        btn("Play again", prepareRound, "btn--primary btn--lg btn--block"),
        el("div", { class: "row" }, [
          btn("Change category", () => set({ screen: "category" }), "btn--sm"),
          btn("Change difficulty", () => set({ screen: "difficulty" }), "btn--sm"),
          btn("Change time", () => set({ screen: "time" }), "btn--sm"),
          btn("Main menu", toMenu, "btn--ghost")
        ])
      ])
    ];
  }
};

function render() {
  const rows = S.screen === "card" || S.screen === "round" || S.screen === "results";
  const wrap = el("div", { class: `screen${rows ? " screen--rows" : ""}${S.screen === "category" || S.screen === "difficulty" ? " screen--scroll" : ""}` },
    (screens[S.screen] || screens.boot)());
  if (S.flash) wrap.classList.add(S.flash === "correct" ? "flash-correct" : "flash-skip");
  app.replaceChildren(wrap);
  const card = wrap.querySelector(".wordcard");
  if (card) requestAnimationFrame(() => fitWord(card));
  document.body.classList.toggle("playing", S.screen === "round" || S.screen === "card" || S.screen === "countdown");
}

render();
