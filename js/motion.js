import { MOTION_CONFIG } from "./config.js";

/* Tilt gestures: calibrate a neutral baseline, then fire exactly one action per movement.
   NEUTRAL -> TILTED (fire once) -> WAIT_RETURN -> NEUTRAL */
export class MotionController {
  constructor(onAction) {
    this.onAction = onAction;
    this.state = "idle";       // idle | calibrating | neutral | tilted | waitReturn
    this.neutral = null;
    this.samples = [];
    this.lastFire = 0;
    this.enabled = false;
    this.permission = "unknown"; // unknown | granted | denied | unsupported
    this.handler = (e) => this.onOrientation(e);
  }

  static supported() {
    return typeof window !== "undefined" && "DeviceOrientationEvent" in window;
  }

  async requestPermission() {
    if (!MotionController.supported()) {
      this.permission = "unsupported";
      return this.permission;
    }
    const D = window.DeviceOrientationEvent;
    if (typeof D.requestPermission === "function") {
      try {
        const res = await D.requestPermission();
        this.permission = res === "granted" ? "granted" : "denied";
      } catch (_) {
        this.permission = "denied";
      }
    } else {
      this.permission = "granted";
    }
    return this.permission;
  }

  /* resolves once a neutral baseline is captured, or rejects if no samples arrive */
  calibrate(timeoutMs = 2500) {
    return new Promise((resolve, reject) => {
      this.samples = [];
      this.state = "calibrating";
      window.addEventListener("deviceorientation", this.handler, true);
      const done = () => {
        clearTimeout(timer);
        clearInterval(poll);
        if (this.samples.length < 3) {
          this.state = "idle";
          reject(new Error("no-sensor-data"));
          return;
        }
        const sorted = [...this.samples].sort((a, b) => a - b);
        this.neutral = sorted[Math.floor(sorted.length / 2)];
        this.state = "neutral";
        this.enabled = true;
        resolve(this.neutral);
      };
      const poll = setInterval(() => {
        if (this.samples.length >= MOTION_CONFIG.calibrationSamples) done();
      }, 60);
      const timer = setTimeout(done, timeoutMs);
    });
  }

  recalibrate() {
    this.enabled = false;
    return this.calibrate();
  }

  stop() {
    this.enabled = false;
    this.state = "idle";
    window.removeEventListener("deviceorientation", this.handler, true);
  }

  onOrientation(e) {
    const beta = typeof e.beta === "number" ? e.beta : null;
    if (beta === null) return;
    if (this.state === "calibrating") {
      this.samples.push(beta);
      return;
    }
    if (!this.enabled || this.neutral === null) return;
    const delta = beta - this.neutral;
    const { tiltThreshold, neutralTolerance, cooldownMs, correctDirection, skipDirection } = MOTION_CONFIG;

    if (this.state === "neutral" && Math.abs(delta) >= tiltThreshold) {
      const now = performance.now();
      if (now - this.lastFire < cooldownMs) return;
      const direction = delta < 0 ? "up" : "down";
      this.lastFire = now;
      this.state = "waitReturn";
      if (direction === correctDirection) this.onAction("correct");
      else if (direction === skipDirection) this.onAction("skip");
      return;
    }
    if (this.state === "waitReturn" && Math.abs(delta) <= neutralTolerance) {
      this.state = "neutral";
    }
  }
}
