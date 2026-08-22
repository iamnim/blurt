/* Family-friendly gate. On by default; the player can turn it off in the menu.
   Two layers: a prompt instruction (in config.js) and this local filter on every
   candidate the model returns, so nothing unsuitable reaches a card. */

let safeMode = true;

export function setSafeMode(on) { safeMode = !!on; }
export function isSafeMode() { return safeMode; }

/* Matched against the normalized (lowercased, de-accented) label. Kept terse on purpose. */
const BLOCKED = [
  "porn", "pornographic", "hentai", "loli", "lolicon", "shota", "shotacon", "ecchi",
  "nsfw", "xxx", "erotic", "erotica", "fetish", "bdsm", "bondage", "orgy", "orgasm",
  "sex", "sexual", "sexy", "nude", "nudity", "naked", "topless", "stripper", "strip club",
  "escort", "prostitute", "prostitution", "brothel", "hooker", "onlyfans", "camgirl",
  "penis", "vagina", "boobs", "breasts", "tits", "genital", "masturbat", "incest",
  "rape", "molest", "pedophile", "paedophile", "child porn", "grooming",
  "torture", "mutilat", "beheading", "snuff", "gore", "necrophil", "bestiality",
  "heroin", "meth", "cocaine", "crack pipe",
  "nazi", "hitler", "isis", "al-qaeda", "school shooter", "serial killer", "suicide"
];

const WORD_BLOCKED = ["cum", "dick", "cock", "anal", "slut", "whore", "milf", "bbw", "ass"];

export function isAllowed(normalizedLabel) {
  if (!safeMode) return true;
  const l = " " + String(normalizedLabel || "") + " ";
  for (const term of BLOCKED) if (l.includes(term)) return false;
  for (const w of WORD_BLOCKED) if (l.includes(" " + w + " ")) return false;
  return true;
}
