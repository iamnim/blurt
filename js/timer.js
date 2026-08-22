/* Timestamp-based countdown. Survives suspended tabs; never drifts. */
export class RoundTimer {
  constructor({ onTick, onEnd }) {
    this.onTick = onTick;
    this.onEnd = onEnd;
    this.endTime = 0;
    this.raf = null;
    this.running = false;
  }

  start(durationSeconds) {
    this.stop();
    this.endTime = performance.now() + durationSeconds * 1000;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      const remaining = Math.max(0, this.endTime - performance.now());
      this.onTick(remaining / 1000);
      if (remaining <= 0) {
        this.running = false;
        this.raf = null;
        this.onEnd();
        return;
      }
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  }

  get remaining() {
    return Math.max(0, (this.endTime - performance.now()) / 1000);
  }

  stop() {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
