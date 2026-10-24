/* ============================================================
   Particle filter — the REAL math, pure TypeScript (Director §5, D6).
   Motion model · Gaussian landmark-range likelihood · low-variance
   resampling · weighted estimate. Metres, radians, y-up math
   convention (R4) — screen conversion happens ONLY at the display
   boundary (rb-kit units). No React, no DOM, no text literals.
   Deterministic: every stochastic step takes a mulberry32 stream,
   so the same seed reproduces the same run in Node, bun, SSR and
   the browser (the hydration law).
   ============================================================ */

/* ---------- types ---------- */

export interface Particle {
  /** metres, y-up world */
  x: number;
  y: number;
  /** heading, rad, CCW from +x (math convention) */
  th: number;
  /** normalised weight (Σ w = 1 after senseWeights) */
  w: number;
}

export interface Landmark {
  id: number;
  /** metres, y-up world */
  x: number;
  y: number;
}

export interface MotionDelta {
  /** forward travel along the current heading, metres */
  fwd: number;
  /** heading change, rad (CCW positive) */
  dth: number;
}

export interface MotionNoise {
  /** σ of forward travel, metres */
  sigF: number;
  /** σ of heading change, rad */
  sigT: number;
}

export interface Estimate {
  x: number;
  y: number;
  th: number;
  /** weighted covariance (m², m², m²) */
  sxx: number;
  syy: number;
  sxy: number;
}

/* ---------- seeded PRNG (mulberry32 — 32-bit, tiny, stable) ---------- */

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Box–Muller from a uniform stream (spare reused — still one stream,
   still deterministic: the spare is consumed in the same order). */
export function gaussian(rng: () => number): () => number {
  let spare: number | null = null;
  return () => {
    if (spare !== null) {
      const s = spare;
      spare = null;
      return s;
    }
    let u = 0;
    let v = 0;
    let s2 = 0;
    do {
      u = rng() * 2 - 1;
      v = rng() * 2 - 1;
      s2 = u * u + v * v;
    } while (s2 >= 1 || s2 === 0);
    const mul = Math.sqrt((-2 * Math.log(s2)) / s2);
    spare = v * mul;
    return u * mul;
  };
}

/* ---------- quantized gaussian (hydration law: every stochastic
   coordinate that reaches a render passes through q2) ---------- */
export const q2 = (v: number): number => Math.round(v * 100) / 100;

/* ---------- 1 · INIT — uniform over the free space ---------- */

export interface Bounds { minX: number; minY: number; maxX: number; maxY: number }

/** Rejection-sample n particles uniformly over the free space
 *  inside `bounds` (freeTest rejects walls/outside), headings
 *  uniform on [0, 2π). */
export function initParticles(
  n: number,
  bounds: Bounds,
  freeTest: (x: number, y: number) => boolean,
  rng: () => number
): Particle[] {
  const out: Particle[] = [];
  let guard = 0;
  while (out.length < n && guard < n * 200) {
    guard++;
    const x = bounds.minX + rng() * (bounds.maxX - bounds.minX);
    const y = bounds.minY + rng() * (bounds.maxY - bounds.minY);
    if (!freeTest(x, y)) continue;
    const th = rng() * Math.PI * 2;
    out.push({ x: q2(x), y: q2(y), th: q2(th), w: 1 / n });
  }
  if (out.length < n) throw new Error(`initParticles: free space too small (n=${n}, got ${out.length})`);
  return out;
}

/* ---------- 2 · MOVE — the same odometry + noise, per particle ---------- */

/** Every particle applies the SAME motion delta plus independent
 *  gaussian noise (the motion model). Weights carry over unchanged. */
export function motionUpdate(
  prev: Particle[],
  d: MotionDelta,
  noise: MotionNoise,
  rng: () => number,
  g: () => number = gaussian(rng)
): Particle[] {
  return prev.map((p) => {
    const thMid = p.th + d.dth / 2;
    const fwd = d.fwd + g() * noise.sigF;
    const th = p.th + d.dth + g() * noise.sigT;
    return {
      x: q2(p.x + Math.cos(thMid) * fwd),
      y: q2(p.y + Math.sin(thMid) * fwd),
      th: q2(th),
      w: p.w,
    };
  });
}

/* ---------- 3 · SENSE — Gaussian landmark-range likelihood ---------- */

/** weights *= Πᵢ N(rᵢ ; |p − lmᵢ|, σ) in log-space (stable), then
 *  normalise so Σ w = 1. Mutates the input array's weights and
 *  returns it (the caller's array is the new belief). */
export function senseWeights(
  particles: Particle[],
  landmarks: Landmark[],
  ranges: number[],
  sigma: number
): Particle[] {
  if (landmarks.length !== ranges.length) throw new Error("senseWeights: ranges/landmarks length mismatch");
  const inv2s2 = 1 / (2 * sigma * sigma);
  let maxLog = -Infinity;
  const logs = particles.map((p) => {
    let logL = 0;
    for (let i = 0; i < landmarks.length; i++) {
      const d = Math.hypot(p.x - landmarks[i].x, p.y - landmarks[i].y);
      const e = ranges[i] - d;
      logL -= e * e * inv2s2;
    }
    if (logL > maxLog) maxLog = logL;
    return logL;
  });
  let sum = 0;
  for (let i = 0; i < particles.length; i++) {
    const w = particles[i].w * Math.exp(logs[i] - maxLog);
    particles[i].w = w;
    sum += w;
  }
  if (sum <= 0) throw new Error("senseWeights: total weight collapsed to 0");
  for (const p of particles) p.w = p.w / sum;
  return particles;
}

/* ---------- 4 · RESAMPLE — low-variance (stochastic universal) ---------- */

/** Low-variance resampling: heavy particles are copied, light ones
 *  disappear; weights reset to uniform 1/n. One rng pass, O(n). */
export function resample(prev: Particle[], rng: () => number): Particle[] {
  const n = prev.length;
  const out: Particle[] = new Array(n);
  const r = rng() / n;
  let c = prev[0].w;
  let i = 0;
  for (let m = 0; m < n; m++) {
    const u = r + m / n;
    while (u > c && i < n - 1) {
      i++;
      c += prev[i].w;
    }
    const p = prev[i];
    out[m] = { x: p.x, y: p.y, th: p.th, w: 1 / n };
  }
  return out;
}

/* ---------- 4b · ROUGHEN — post-resample diversity injection ----------
   Low-variance resampling copies survivors verbatim, so the cloud's
   diversity collapses (particle starvation) and the filter cannot
   re-centre when its own bias drifts. Roughening (Gordon, Salmond &
   Smith 1993) jitters every particle by a small gaussian — the
   standard cure. XY in metres, heading in radians. */

export function roughen(
  prev: Particle[],
  rng: () => number,
  g: () => number = gaussian(rng),
  sigXY = 0.12,
  sigTh = 0.2
): Particle[] {
  return prev.map((p) => ({
    x: q2(p.x + g() * sigXY),
    y: q2(p.y + g() * sigXY),
    th: q2(p.th + g() * sigTh),
    w: p.w,
  }));
}

/* ---------- estimates and readouts ---------- */

/** Weighted mean pose + weighted covariance; circular mean heading. */
export function weightedEstimate(particles: Particle[]): Estimate {
  let wSum = 0;
  let sx = 0;
  let sy = 0;
  let cs = 0;
  let sn = 0;
  for (const p of particles) {
    wSum += p.w;
    sx += p.w * p.x;
    sy += p.w * p.y;
    cs += p.w * Math.cos(p.th);
    sn += p.w * Math.sin(p.th);
  }
  const x = sx / wSum;
  const y = sy / wSum;
  const th = Math.atan2(sn / wSum, cs / wSum);
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of particles) {
    const dx = p.x - x;
    const dy = p.y - y;
    sxx += p.w * dx * dx;
    syy += p.w * dy * dy;
    sxy += p.w * dx * dy;
  }
  return {
    x: q2(x),
    y: q2(y),
    th: q2(th),
    sxx: q2(sxx / wSum),
    syy: q2(syy / wSum),
    sxy: q2(sxy / wSum),
  };
}

/** Effective sample size — 1 / Σ w² (the "how many particles still
 *  matter" readout; resample when it drops). */
export function nEff(particles: Particle[]): number {
  let s = 0;
  for (const p of particles) s += p.w * p.w;
  return s > 0 ? Math.round(1 / s) : 0;
}

/** How many weighted particles sit within `radius` metres of the
 *  weighted mean — the "most now within 10 cm" readout. A particle
 *  counts when its weight is at least half of uniform. */
export function countWithinRadius(particles: Particle[], radius: number): number {
  const est = weightedEstimate(particles);
  let n = 0;
  for (const p of particles) {
    if (p.w >= 1 / (2 * particles.length) && Math.hypot(p.x - est.x, p.y - est.y) <= radius) n++;
  }
  return n;
}

/** The smallest radius around the weighted estimate holding `frac`
 *  of the cloud — the honest "most now within …" readout. */
export function radiusAround(particles: Particle[], frac: number): number {
  const est = weightedEstimate(particles);
  const ds = particles
    .map((p) => Math.hypot(p.x - est.x, p.y - est.y))
    .sort((a, b) => a - b);
  const idx = Math.min(particles.length - 1, Math.max(0, Math.ceil(frac * particles.length) - 1));
  return q2(ds[idx]);
}

/** Root-mean-square position error of the cloud vs the true pose. */
export function cloudRmsError(particles: Particle[], truth: { x: number; y: number }): number {
  let s = 0;
  for (const p of particles) s += (p.x - truth.x) ** 2 + (p.y - truth.y) ** 2;
  return q2(Math.sqrt(s / particles.length));
}
