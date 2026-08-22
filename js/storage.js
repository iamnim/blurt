/* sessionStorage only, and only for session preferences. No cookies, no tracking. */
const KEY = "blurt.session";

function read() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch (_) {
    return {};
  }
}

export function getPref(name, fallback) {
  const v = read()[name];
  return v === undefined ? fallback : v;
}

export function setPref(name, value) {
  try {
    const all = read();
    all[name] = value;
    sessionStorage.setItem(KEY, JSON.stringify(all));
  } catch (_) {
    /* private mode — preferences just don't persist */
  }
}
