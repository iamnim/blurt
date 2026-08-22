/* Preview-only stub words, used when WebGPU/WebLLM is unavailable so the UI can still be
   played and reviewed. Deliberately tiny — the real game gets its candidates from the model. */
const SETS = {
  celebrity: ["Adele", "Keanu Reeves", "Zendaya", "David Attenborough", "Tilda Swinton", "Shaquille O'Neal", "Björk", "Steve Buscemi", "Rihanna", "Werner Herzog", "Dolly Parton", "Idris Elba"],
  animal: ["Elephant", "Capybara", "Axolotl", "Pangolin", "Narwhal", "Komodo dragon", "Puffin", "Okapi", "Tapir", "Manatee", "Fennec fox", "Kakapo"],
  "movie-character": ["Darth Vader", "Hermione Granger", "Gollum", "Jack Sparrow", "Anton Chigurh", "Marty McFly", "Ripley", "Shrek", "Benoit Blanc", "Tyler Durden", "Indiana Jones", "Furiosa"],
  food: ["Pizza", "Sushi", "Poutine", "Baklava", "Kimchi", "Churros", "Pad thai", "Feijoada", "Bibimbap", "Halloumi", "Pierogi", "Tiramisu"],
  generic: ["Sputnik", "Trombone", "Machu Picchu", "Typewriter", "Bagpipes", "Chessboard", "Lighthouse", "Zeppelin", "Kaleidoscope", "Metronome", "Snowplough", "Periscope"]
};

let cursor = 0;

/* Each call returns a fresh slice so repeated batches keep growing the pool. */
export function demoItems(categoryId, count) {
  const base = SETS[categoryId] || SETS.generic;
  const items = [];
  for (let i = 0; i < count; i++) {
    const label = base[(cursor + i) % base.length];
    const lap = Math.floor((cursor + i) / base.length);
    items.push({ label: lap ? `${label} (${lap + 1})` : label });
  }
  cursor += count;
  return items;
}
