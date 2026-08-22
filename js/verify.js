import { AI_CONFIG } from "./config.js";
import { isSafeMode } from "./safety.js";
import { normalizeKey } from "./pools.js";

/* Second pass. Candidates are generated, then judged one batch at a time against every
   rule that matters — category membership, the specific sub-type, difficulty band, and
   family-friendliness. Only unanimous passes reach a card. */

const CHUNK = 5;

const VERDICT_SCHEMA = JSON.stringify({
  type: "object",
  properties: {
    verdicts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          n: { type: "integer" },
          source: { type: "string" },
          inCategory: { type: "boolean" },
          rightType: { type: "boolean" },
          rightDifficulty: { type: "boolean" },
          familyFriendly: { type: "boolean" },
          real: { type: "boolean" }
        },
        required: ["n", "source", "inCategory", "rightType", "rightDifficulty", "familyFriendly", "real"]
      }
    }
  },
  required: ["verdicts"]
});

export function buildVerifyPrompt({ categoryLabel, categoryPrompt, avoid, mustBe, difficultyName, difficultyDefinition, safeMode, items }) {
  const list = items.map((it, i) => `${i + 1}. ${it.label}`).join("\n");
  return [
    "You are checking candidate answers for a party guessing game. Be strict. When unsure, fail the item.",
    "",
    `CATEGORY: ${categoryLabel}${categoryPrompt ? ` — ${categoryPrompt}` : ""}`,
    mustBe ? `TO BELONG, AN ITEM MUST BE: ${mustBe}. Anything else fails, however famous it is.` : "",
    avoid ? `NOT ALLOWED IN THIS CATEGORY: ${avoid}` : "",
    `DIFFICULTY: ${difficultyName} — ${difficultyDefinition}`,
    "",
    "CANDIDATES:",
    list,
    "",
    `Return exactly ${items.length} verdict objects, numbered 1 to ${items.length}. Judge every candidate.`,
    "",
    "For each numbered candidate, first name its source, then answer five checks:",
    '- source: the specific real work, group, era or field it comes from. If you cannot name one confidently, write "unknown".',
    mustBe
      ? `- inCategory: is it ${mustBe}? A brand, company, product, place or title is not a person. Answer false if it is not exactly this.`
      : `- inCategory: is it genuinely a member of "${categoryLabel}"?`,
    "- rightType: is it the exact kind of thing the category asks for, not a related thing? A film title is not a character. An actor is not a character. A band is not a solo artist. An album is not a song.",
    `- rightDifficulty: does its fame level actually match "${difficultyName}"?`,
    safeMode
      ? "- familyFriendly: is it suitable to read aloud to a room including children — nothing sexual, adult-only, graphic or disturbing?"
      : "- familyFriendly: answer true unless the item is illegal content.",
    "- real: does it actually exist, not invented or misremembered?",
    "",
    "Return JSON only:",
    '{"verdicts":[{"n":1,"source":"Looney Tunes","inCategory":true,"rightType":true,"rightDifficulty":true,"familyFriendly":true,"real":true}]}'
  ].filter(Boolean).join("\n");
}

function parseVerdicts(raw) {
  let text = String(raw || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  const obj = text.match(/\{[\s\S]*\}/);
  const candidates = [text, obj ? obj[0] : null].filter(Boolean);
  for (let c of candidates) {
    try {
      const data = JSON.parse(c.replace(/,\s*([}\]])/g, "$1"));
      const v = data.verdicts || data.results || data.items;
      if (Array.isArray(v)) return v;
    } catch (_) { /* next */ }
  }
  return null;
}

/* An item passes only if every check is true AND the model could name where it comes from.
   "unknown" is the tell for something it invented. */
const passed = (v, label) => {
  if (!v) return false;
  const src = String(v.source || "").trim().toLowerCase();
  if (!src || src === "unknown" || src === "n/a" || src === "none") return false;
  if (label && selfReferential(src, label)) return false;
  return v.inCategory === true && v.rightType === true && v.rightDifficulty === true &&
    v.familyFriendly === true && v.real === true;
};

/* Returns the candidates that passed every check the model was able to make.
   A judged failure is dropped; a check that did not run leaves the item alone. */
export async function verifyCandidates(engine, items, meta) {
  if (!engine || !items.length) return items;
  const chunks = [];
  for (let i = 0; i < items.length; i += CHUNK) chunks.push(items.slice(i, i + CHUNK));
  const kept = [];
  for (const chunk of chunks) {
    const prompt = buildVerifyPrompt({ ...meta, safeMode: isSafeMode(), items: chunk });
    let verdicts = null;
    try {
      const reply = await engine.chat.completions.create({
        messages: [
          { role: "system", content: "You are a strict validator. Output JSON only." },
          { role: "user", content: prompt }
        ],
        temperature: 0,
        max_tokens: 500,
        response_format: { type: "json_object", schema: VERDICT_SCHEMA }
      });
      verdicts = parseVerdicts(reply?.choices?.[0]?.message?.content);
    } catch (_) { verdicts = null; }
    // a check that could not run is not a rejection: keep the chunk and let the
    // other gates do their work, rather than silently emptying the pool
    if (!verdicts) { kept.push(...chunk); continue; }
    const byIndex = new Map(verdicts.map((v) => [Number(v.n), v]));
    chunk.forEach((item, i) => {
      const verdict = byIndex.get(i + 1);
      // small models stop enumerating early; an item it never reached is left alone
      if (verdict === undefined || passed(verdict, item.label)) kept.push(item);
    });
  }
  return kept;
}

/* Second opinion, asked as an open question instead of a yes/no.
   A model will happily tick "inCategory: true" for Papa Roach, but asked outright which
   cartoon it appears in, it answers NONE. Anything that cannot be placed is dropped. */
const RECALL_SCHEMA = JSON.stringify({
  type: "object",
  properties: {
    answers: {
      type: "array",
      items: {
        type: "object",
        properties: { n: { type: "integer" }, answer: { type: "string" } },
        required: ["n", "answer"]
      }
    }
  },
  required: ["answers"]
});

function buildRecallPrompt({ recall, mustBe, items }) {
  return [
    "Answer a factual question about each item. Do not guess.",
    mustBe ? `Each item is supposed to be ${mustBe}.` : "",
    "",
    "ITEMS:",
    items.map((it, i) => `${i + 1}. ${it.label}`).join("\n"),
    "",
    `Return exactly ${items.length} answers, numbered 1 to ${items.length}.`,
    `For each item: ${recall}?`,
    'If the item is not what it is supposed to be, or you are not certain of the answer, reply exactly "NONE".',
    "",
    'Return JSON only: {"answers":[{"n":1,"answer":"..."}]}'
  ].filter(Boolean).join("\n");
}

function parseAnswers(raw) {
  let text = String(raw || "").trim().replace(/^\`\`\`(?:json)?/i, "").replace(/\`\`\`$/i, "").trim();
  const obj = text.match(/\{[\s\S]*\}/);
  for (const c of [text, obj ? obj[0] : null].filter(Boolean)) {
    try {
      const data = JSON.parse(c.replace(/,\s*([}\]])/g, "$1"));
      const a = data.answers || data.results || data.items;
      if (Array.isArray(a)) return a;
    } catch (_) { /* next */ }
  }
  return null;
}

const BAD_ANSWER = /^(none|unknown|n\/a|not sure|unsure|nothing|na|-)$/i;

function selfReferential(answer, label) {
  const a = normalizeKey(answer);
  const l = normalizeKey(label);
  if (!a || !l) return false;
  if (a === l) return true;
  const strip = (s) => s.replace(/^the /, "");
  return strip(a) === strip(l);
}

export async function recallCheck(engine, items, meta) {
  if (!engine || !items.length || !meta.recall) return items;
  const kept = [];
  for (let i = 0; i < items.length; i += CHUNK) {
    const chunk = items.slice(i, i + CHUNK);
    let answers = null;
    try {
      const reply = await engine.chat.completions.create({
        messages: [
          { role: "system", content: "You answer factual questions precisely. Output JSON only." },
          { role: "user", content: buildRecallPrompt({ recall: meta.recall, mustBe: meta.mustBe, items: chunk }) }
        ],
        temperature: 0,
        max_tokens: 400,
        response_format: { type: "json_object", schema: RECALL_SCHEMA }
      });
      answers = parseAnswers(reply?.choices?.[0]?.message?.content);
    } catch (_) { answers = null; }
    if (!answers) { kept.push(...chunk); continue; }
    const byIndex = new Map(answers.map((a) => [Number(a.n), String(a.answer || "").trim()]));
    chunk.forEach((item, idx) => {
      const a = byIndex.get(idx + 1);
      if (a === undefined) { kept.push(item); return; } // unanswered, not rejected
      if (!a || BAD_ANSWER.test(a)) return;
      // "Which cartoon does Tangled appear in?" -> "Tangled". A thing that is its own
      // source is the title, not a character in it.
      if (selfReferential(a, item.label)) return;
      kept.push(item);
    });
  }
  return kept;
}

export const VERIFY_MAX_TOKENS = AI_CONFIG.maxTokens;
