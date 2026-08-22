import { AI_CONFIG, buildCandidatePrompt } from "./config.js";
import { verifyCandidates, recallCheck } from "./verify.js";

/* WebLLM engine wrapper. Nothing else in the app talks to the model. */
let enginePromise = null;
let engine = null;

export function hasWebGPU() {
  return typeof navigator !== "undefined" && !!navigator.gpu;
}

export async function initEngine(onProgress) {
  if (engine) return engine;
  if (!hasWebGPU()) throw new Error("no-webgpu");
  if (!enginePromise) {
    enginePromise = (async () => {
      const webllm = await import(/* @vite-ignore */ AI_CONFIG.cdn);
      const create = webllm.CreateMLCEngine || webllm.CreateEngine;
      const e = await create(AI_CONFIG.modelId, {
        initProgressCallback: (r) => {
          if (typeof onProgress === "function") {
            onProgress({ progress: r.progress ?? 0, text: r.text || "" });
          }
        }
      });
      engine = e;
      return e;
    })().catch((err) => {
      enginePromise = null;
      throw err;
    });
  }
  return enginePromise;
}

export function getEngine() {
  return engine;
}

export function isReady() {
  return !!engine;
}

export function resetEngine() {
  engine = null;
  enginePromise = null;
}

/* tolerant JSON recovery: fenced blocks, leading prose, trailing commas, bare arrays */
export function parseItems(raw) {
  let text = String(raw || "").trim();
  text = text.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  const attempts = [];
  attempts.push(text);
  const obj = text.match(/\{[\s\S]*\}/);
  if (obj) attempts.push(obj[0]);
  const arr = text.match(/\[[\s\S]*\]/);
  if (arr) attempts.push(`{"items":${arr[0]}}`);
  for (let candidate of attempts) {
    candidate = candidate.replace(/,\s*([}\]])/g, "$1");
    try {
      const data = JSON.parse(candidate);
      const items = Array.isArray(data) ? data : data.items || data.candidates || data.results;
      if (Array.isArray(items) && items.length) {
        return items.map((i) => (typeof i === "string" ? { label: i } : i));
      }
    } catch (_) {
      /* try the next shape */
    }
  }
  throw new Error("unparseable");
}

const ITEMS_SCHEMA = JSON.stringify({
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: { label: { type: "string" }, qualifier: { type: "string" } },
        required: ["label"]
      }
    }
  },
  required: ["items"]
});

export async function generateCandidates({ categoryLabel, categoryPrompt, qualifier, difficulty, batchSize, examples, avoid, safeMode, mustBe, verifyMeta }) {
  if (!engine) throw new Error("engine-not-ready");
  const prompt = buildCandidatePrompt({
    categoryLabel,
    categoryPrompt,
    qualifier,
    difficulty,
    examples,
    avoid,
    safeMode,
    mustBe,
    batchSize: batchSize || AI_CONFIG.normalBatchSize
  });
  let lastError = null;
  for (let attempt = 0; attempt < AI_CONFIG.maxRetries; attempt++) {
    try {
      const request = {
        messages: [
          { role: "system", content: "You output valid JSON only. No prose, no markdown." },
          { role: "user", content: prompt }
        ],
        temperature: AI_CONFIG.temperature,
        max_tokens: AI_CONFIG.maxTokens
      };
      // grammar-constrained output on the first try; plain text + tolerant parsing after that
      if (attempt === 0) request.response_format = { type: "json_object", schema: ITEMS_SCHEMA };
      const reply = await engine.chat.completions.create(request);
      const items = parseItems(reply?.choices?.[0]?.message?.content);
      // second pass: every candidate is judged before it can become a card
      if (verifyMeta) {
        const checked = await verifyCandidates(engine, items, verifyMeta);
        return await recallCheck(engine, checked, verifyMeta);
      }
      return items;
    } catch (err) {
      lastError = err;
      if (String(err && err.message) === "engine-not-ready") break;
    }
  }
  throw lastError || new Error("generation-failed");
}
