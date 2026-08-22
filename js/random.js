/* Cryptographically secure random index, rejection-sampled so there is no modulo bias. */
export function secureRandomIndex(max) {
  if (!Number.isInteger(max) || max <= 0) throw new RangeError("max must be a positive integer");
  if (max === 1) return 0;
  const limit = Math.floor(0xffffffff / max) * max; // largest multiple of max that fits
  const buf = new Uint32Array(1);
  let v;
  do {
    crypto.getRandomValues(buf);
    v = buf[0];
  } while (v >= limit);
  return v % max;
}

export function securePick(list) {
  if (!Array.isArray(list) || list.length === 0) return null;
  return list[secureRandomIndex(list.length)];
}
