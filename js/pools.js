import { AI_CONFIG, UI } from "./config.js";
import { secureRandomIndex } from "./random.js";
import { isAllowed } from "./safety.js";

export const poolKey = (categoryId, difficultyId, custom) =>
  `${categoryId === "custom" ? `custom:${(custom || "").toLowerCase()}` : categoryId}:${difficultyId}`;

/* case/diacritic/whitespace-insensitive identity for dedupe */
export function normalizeKey(label) {
  return String(label)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function cleanLabel(raw) {
  return String(raw || "")
    .normalize("NFC")
    .replace(/^["'`*\-\s]+|["'`*\s]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* Small models like to write "Robin Hood from Robin Hood (film)". Keep the name,
   move the source into the qualifier, drop the noise. */
export function splitSource(label) {
  let name = label.replace(/\s*\((?:film|movie|tv series|tv show|series|show|cartoon|character|animated)[^)]*\)\s*$/i, "").trim();
  let source = "";
  const m = name.match(/^(.{2,}?)\s+(?:from|in|of the movie|of the film|of the show)\s+(.{2,})$/i);
  if (m) { name = m[1].trim(); source = m[2].trim(); }
  const paren = name.match(/^(.{2,}?)\s*\((.{2,})\)$/);
  if (paren) { name = paren[1].trim(); source = source || paren[2].trim(); }
  const dash = name.match(/^(.{2,}?)\s+[—–]\s+(.{2,})$/);
  if (dash) { name = dash[1].trim(); source = source || dash[2].trim(); }
  if (normalizeKey(source) === normalizeKey(name)) source = "";
  return { name, source };
}

/* Structural sanity, before any model is asked. Kills the shapes small models
   invent: descriptive phrases, possessive objects, aliases, quoted names. */
export function looksLikeAName(label) {
  const words = label.split(/\s+/);
  if (words.length > 5) return false;
  if (/\b(also known as|aka|a\.k\.a|the one|who is|which is|version of|style)\b/i.test(label)) return false;
  if (/['"‘’“”]/.test(label)) return false;
  if (/'s\s+\S+/i.test(label)) return false; // "Bugs Bunny's green flying motorcycle"
  if (/\b(and|with|wearing|holding|riding|flying|green|blue|red)\b/i.test(label) && words.length > 3) return false;
  return true;
}

/* Character categories want one character, not the cast. "The Smurfs", "The Looney
   Tunes gang", "The Simpsons" are groups or titles; "The Joker", "The Grinch" are not. */
const GROUP_WORDS = /\b(gang|crew|team|squad|family|bunch|friends|group|cast|characters|brothers|sisters|kids|boys|girls)\b/i;

export function isSingularCharacter(label) {
  if (GROUP_WORDS.test(label)) return false;
  if (/^the\s+.*s$/i.test(label.trim())) return false;
  return true;
}

export function validateItem(raw, opts) {
  if (!raw || typeof raw !== "object") return null;
  const split = splitSource(cleanLabel(raw.label ?? raw.name ?? raw.answer));
  const label = split.name;
  if (!label) return null;
  if (label.length < 2 || label.length > UI.maxLabelLength) return null;
  if (!/\p{L}/u.test(label)) return null;
  if (/^(unknown|n\/a|none|item \d+|example)$/i.test(label)) return null;
  // a source the model smuggled into the label is stripped, not shown: it is often invented
  const qualifier = cleanLabel(raw.qualifier ?? raw.by ?? raw.source);
  const out = { label, key: normalizeKey(label) };
  if (!isAllowed(out.key)) return null;
  if (!looksLikeAName(label)) return null;
  if (opts && opts.singular && !isSingularCharacter(label)) return null;
  if (qualifier && qualifier.length <= UI.maxLabelLength) out.qualifier = qualifier;
  return out.key ? out : null;
}

/* One store for both game modes: pools per category:difficulty + a tiny recent window. */
export class PoolStore {
  constructor() {
    this.pools = new Map();
    this.recent = new Map();
  }

  pool(key) {
    if (!this.pools.has(key)) this.pools.set(key, []);
    return this.pools.get(key);
  }

  size(key) {
    return this.pool(key).length;
  }

  /* returns number of genuinely new candidates merged */
  merge(key, rawItems, opts) {
    const pool = this.pool(key);
    const seen = new Set(pool.map((i) => i.key));
    let added = 0;
    for (const raw of Array.isArray(rawItems) ? rawItems : []) {
      const item = validateItem(raw, opts);
      if (!item || seen.has(item.key)) continue;
      seen.add(item.key);
      pool.push(item);
      added++;
    }
    return added;
  }

  recentFor(key) {
    if (!this.recent.has(key)) this.recent.set(key, []);
    return this.recent.get(key);
  }

  noteRecent(key, item) {
    const list = this.recentFor(key);
    list.push(item.key);
    while (list.length > AI_CONFIG.recentWindowSize) list.shift();
  }

  /* single-card draw: avoids the recent window, falls back to the whole pool */
  draw(key) {
    const pool = this.pool(key);
    if (!pool.length) return null;
    const recent = new Set(this.recentFor(key));
    let eligible = pool.filter((i) => !recent.has(i.key));
    if (!eligible.length) eligible = pool;
    const item = eligible[secureRandomIndex(eligible.length)];
    this.noteRecent(key, item);
    return item;
  }

  /* round draw: unique within the round, tracked by the caller's used set */
  drawUnused(key, usedKeys) {
    const eligible = this.pool(key).filter((i) => !usedKeys.has(i.key));
    if (!eligible.length) return null;
    return eligible[secureRandomIndex(eligible.length)];
  }
}
