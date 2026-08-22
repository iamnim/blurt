# Blurt

A charades-style party game for one phone. A small language model runs in the browser
via WebGPU and writes the cards; nothing is sent to a server and there is no build step.

Two modes:

- **Who am I?** — one card at a time, your team answers yes or no.
- **Describe & guess** — a timed round; tilt the phone up for a correct guess, down to skip.

## Run it locally

ES modules need to be served over HTTP, not opened as a file:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a repository and push these files to `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) publishes the repository root on
   every push to `main`. No build, no dependencies.

The site is fully static, so any static host works the same way.

## Requirements

WebGPU: Chrome or Edge 113+, Safari 18+, or a recent Android Chrome. The first run
downloads the model (~1.9 GB for the default) and the browser caches it afterwards.
Devices without WebGPU get a compatibility screen.

## How a card is chosen

Candidates are generated, then filtered before any of them can appear:

1. **Structural checks** (`js/pools.js`) — no descriptive phrases, possessives, aliases or
   quoted names; character categories reject groups and casts.
2. **Verification pass** (`js/verify.js`) — the model judges each candidate on category
   membership, whether it is the right *kind* of thing, difficulty match, family
   friendliness and whether it is real, and must name the item's source.
3. **Open-recall pass** — the model is asked an open question ("in which cartoon does this
   appear?"); anything it cannot place, or that names itself as its own source, is dropped.
4. **Safety filter** (`js/safety.js`) — runs regardless of what the model says.

Draws use `crypto.getRandomValues` with rejection sampling, and a recent-cards window
stops immediate repeats.

## Configuration

Everything tunable lives in `js/config.js`:

| Setting | Purpose |
| --- | --- |
| `AI_CONFIG.modelId` | Any WebLLM prebuilt model id. Smaller = faster start, weaker category discipline. |
| `AI_CONFIG.normalBatchSize` | Candidates requested per generation call. |
| `AI_CONFIG.timedTargetPoolSize` | Cards prepared before a timed round starts. |
| `MOTION_CONFIG.tiltThreshold` | Degrees of tilt needed to register a gesture. |
| `TIMER_OPTIONS` | Round lengths offered. |
| `CATEGORIES` | Category list, with per-category prompt rules, examples and checks. |
| `DIFFICULTIES` | Difficulty bands and their definitions. |

Model quality is the main lever on card quality. The default is
`Qwen2.5-3B-Instruct-q4f16_1-MLC`; `Llama-3.1-8B-Instruct-q4f32_1-MLC` (~4.6 GB) is more
reliable at the harder difficulties, at the cost of a bigger download.

## Files

```
index.html          markup shell
css/app.css         app styles; imports the design tokens
css/tokens/         colour, type, spacing, radius, shadow, motion tokens
js/ui.js            screens and app flow
js/config.js        all configuration and the prompt builders
js/ai.js            WebLLM engine wrapper
js/verify.js        the verification and recall passes
js/pools.js         candidate validation, dedupe, pools, draws
js/safety.js        family-friendly filter
js/motion.js        tilt calibration and gesture detection
js/timer.js         timestamp-based countdown
js/random.js        crypto-backed random selection
js/storage.js       session preferences
js/demo-words.js    small offline word set for UI testing
```

## Privacy

The model runs locally. No analytics, no cookies, no network calls beyond fetching the
model weights and the fonts. Preferences are kept in `sessionStorage`.
