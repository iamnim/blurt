/* Blurt — central configuration. Change things here, not in the game code. */

export const AI_CONFIG = {
  // Any id from WebLLM's prebuiltAppConfig model list.
  // 3B holds category discipline much better than 1.5B; ~1.9GB download.
  modelId: "Qwen2.5-3B-Instruct-q4f16_1-MLC",
  cdn: "https://esm.run/@mlc-ai/web-llm",
  normalBatchSize: 16,
  timedTargetPoolSize: 32,
  refillThreshold: 6,
  recentWindowSize: 6,
  maxRetries: 3,
  temperature: 0.8,
  maxTokens: 1200
};

export const MOTION_CONFIG = {
  correctDirection: "up",
  skipDirection: "down",
  tiltThreshold: 25,
  neutralTolerance: 10,
  cooldownMs: 400,
  calibrationSamples: 12
};

export const TIMER_OPTIONS = [60, 90, 120, 180];

export const CATEGORIES = [
  { id: "celebrity", name: "Celebrity", icon: "users", prompt: "famous people (actors, presenters, public figures)", examples: ["Keanu Reeves", "Oprah Winfrey", "Lionel Messi"], avoid: "fictional characters", mustBe: "a living or recent real human being who is famous", recall: "what is this person famous for, in three words or fewer" },
  { id: "music-artist", name: "Music artist", icon: "music", prompt: "solo music artists", examples: ["Rihanna", "Freddie Mercury", "Bad Bunny"], avoid: "bands and groups — solo artists only", mustBe: "a real individual musician or singer, one person", recall: "what kind of music does this solo artist make" },
  { id: "band", name: "Band", icon: "music", prompt: "bands and musical groups", examples: ["Queen", "Daft Punk", "Fleetwood Mac"], avoid: "solo artists", mustBe: "a real named musical group of two or more people", recall: "what genre is this band" },
  { id: "song", name: "Song", icon: "volume-2", prompt: "songs", qualifier: "the performing artist", examples: ["Take On Me", "Billie Jean", "Zombie"], avoid: "albums or artist names as the label", mustBe: "a real released song title", recall: "who performs this song" },
  { id: "movie-character", name: "Movie character", icon: "clapperboard", prompt: "characters from films", examples: ["Darth Vader", "Hermione Granger", "Anton Chigurh"], avoid: "the actors who played them, and real people; never a film title", mustBe: "a named fictional character who appears in a film", recall: "in which film does this character appear", singular: true },
  { id: "tv-character", name: "TV character", icon: "clapperboard", prompt: "characters from television series", examples: ["Tony Soprano", "Eleven", "Omar Little"], avoid: "the actors who played them, and real people; never a series title", mustBe: "a named fictional character who appears in a television series", recall: "in which television series does this character appear", singular: true },
  { id: "game-character", name: "Game character", icon: "play", prompt: "characters from video games", examples: ["Kratos", "Samus Aran", "Sephiroth"], avoid: "the games themselves and real people; never a game title", mustBe: "a named fictional character who appears in a video game", recall: "in which video game does this character appear", singular: true },
  { id: "cartoon-character", name: "Cartoon character", icon: "rabbit", prompt: "characters from cartoons and animated shows or films", examples: ["Bugs Bunny", "Lisa Simpson", "Totoro"], avoid: "voice actors, live-action actors and any real person; never a show or film title, and never a meme or catchphrase", mustBe: "a named fictional character who appears in a cartoon or animated show or film", recall: "in which cartoon or animated show or film does this character appear", singular: true },
  { id: "athlete", name: "Athlete", icon: "person-standing", prompt: "athletes and sportspeople", examples: ["Serena Williams", "Luka Modrić", "Eliud Kipchoge"], avoid: "teams, clubs and fictional athletes", mustBe: "a real individual human sportsperson", recall: "which sport does this person play" },
  { id: "animal", name: "Animal", icon: "rabbit", prompt: "real animal species", examples: ["Elephant", "Capybara", "Komodo dragon"], avoid: "fictional animals and pet names", mustBe: "a real biological animal species or type of animal", recall: "which animal family or group does this belong to" },
  { id: "food", name: "Food", icon: "utensils", prompt: "foods and dishes", examples: ["Pizza", "Kimchi", "Baklava"], avoid: "restaurants and brands", mustBe: "a real dish, ingredient or food item people eat", recall: "which cuisine or country is this dish from" },
  { id: "historical-figure", name: "Historical figure", icon: "users", prompt: "historical figures", examples: ["Cleopatra", "Isaac Newton", "Genghis Khan"], avoid: "living people and fictional characters", mustBe: "a real human being who lived in the past", recall: "which century did this person live in" },
  { id: "place", name: "Place", icon: "map-pin", prompt: "real places (cities, landmarks, regions, natural features)", examples: ["Machu Picchu", "Reykjavík", "Great Barrier Reef"], avoid: "fictional places", mustBe: "a real geographic place that exists on Earth", recall: "which country is this place in" },
  { id: "object", name: "Object", icon: "settings", prompt: "everyday and unusual physical objects" }
];

export const DIFFICULTIES = [
  {
    id: "everyone",
    name: "Everyone knows",
    hint: "Your grandma probably knows it.",
    definition: "almost universally recognizable within general culture. Prioritize recognition over novelty."
  },
  {
    id: "niche",
    name: "Niche",
    hint: "You've probably heard of it.",
    definition: "recognizable to people somewhat familiar with this category, but not universally known."
  },
  {
    id: "obscure",
    name: "Obscure",
    hint: "Now we're getting difficult.",
    definition: "mostly known by enthusiasts or people with strong knowledge of this category, but still legitimate and identifiable."
  },
  {
    id: "wtf",
    name: "WTF",
    hint: "Good luck.",
    definition: "extremely difficult, surprising, unusual or genuinely obscure — but still real, established or canonical, and identifiable. Difficulty must come from real obscurity, never from invention."
  }
];

export const UI = {
  correctFlashMs: 320,
  countdownFrom: 3,
  urgentAtSeconds: 10,
  maxLabelLength: 48
};

export function findCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || null;
}

export function findDifficulty(id) {
  return DIFFICULTIES.find((d) => d.id === id) || null;
}

/* Custom category text is user input that ends up in a prompt — constrain it hard. */
export function sanitizeCustomCategory(raw) {
  return String(raw || "")
    .normalize("NFC")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[<>{}[\]`$\\|"']/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40);
}

/* THE one prompt builder. */
export function buildCandidatePrompt({ categoryLabel, categoryPrompt, qualifier, difficulty, batchSize, examples, avoid, safeMode, mustBe }) {
  const d = findDifficulty(difficulty) || DIFFICULTIES[0];
  const qualifierLine = qualifier
    ? `Each item may also include "qualifier": ${qualifier}.`
    : `Do not include a qualifier field.`;
  return [
    "You are generating candidate answers for a real-life party guessing game.",
    "",
    `CATEGORY: ${categoryLabel}${categoryPrompt ? ` (${categoryPrompt})` : ""}`,
    `DIFFICULTY: ${d.name.toUpperCase()} = ${d.definition}`,
    "",
    `Generate ${batchSize} candidates.`,
    "",
    "Requirements:",
    "- Every candidate must genuinely belong to the category.",
    "- Every candidate must be real, established or canonical. Never invent anything.",
    "- Match the difficulty carefully.",
    "- Maximize variety: vary decades, countries, cultures, franchises, genres, subcategories.",
    "- Avoid stereotypical answers a language model always gives first.",
    "- Do not fill the batch with members of one franchise, team, band, family or universe.",
    "- No duplicates and no near-duplicates.",
    "- Keep each label short: a name or title, not a description.",
    examples && examples.length
      ? `- Items in this category look like this: ${examples.join(", ")}. Match that shape, but do not return these three.`
      : "",
    avoid ? `- Never return ${avoid}.` : "",
    mustBe ? `- Every candidate must be ${mustBe}. Nothing else qualifies, however famous it is.` : "",
    "- If an item is not itself a member of the category, leave it out.",
    safeMode
      ? "- Keep every candidate family friendly: nothing sexual, adult-only, graphic or disturbing. It will be read out at a party with all ages present."
      : "",
    "",
    qualifierLine,
    '"label" holds the name only. Never append a source: no "from X", no "(film)", no dashes, no explanations.',
    "",
    'Return machine-readable JSON only, no markdown, no explanation, in this exact shape:',
    '{"items":[{"label":"..."},{"label":"..."}]}'
  ].join("\n");
}
