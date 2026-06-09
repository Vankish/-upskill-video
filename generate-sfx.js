// generate-sfx.js — Synthesizes all UI sound effects from scratch
// Run: node generate-sfx.js
const fs = require('fs');
const path = require('path');

const SR = 22050;
const OUT = path.join(__dirname, 'public', 'sfx');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

function writeWav(name, samples) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, samples[i])) * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(OUT, name), buf);
  console.log(`✓ ${name}  (${(n / SR * 1000).toFixed(0)} ms)`);
}

const rng = (() => {
  let s = 0x9e3779b9;
  return () => { s ^= s << 13; s ^= s >> 17; s ^= s << 5; return (s >>> 0) / 0xffffffff; };
})();

function noise(n) { return Array.from({ length: n }, () => rng() * 2 - 1); }

function lpf(samples, cutoff) {
  const alpha = 1 / (1 + SR / (2 * Math.PI * cutoff));
  let y = 0;
  return samples.map(x => { y += alpha * (x - y); return y; });
}

// ── 1. Mouse click (18ms) ─────────────────────────────────────────────────────
{
  const dur = 0.018, n = Math.ceil(SR * dur);
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const e = Math.exp(-t * 220);
    return (rng() * 2 - 1) * e * 0.55 + Math.sin(2 * Math.PI * 75 * t) * e * 0.45;
  });
  writeWav('sfx-click.wav', s);
}

// ── 2. Keyboard key (28ms) ────────────────────────────────────────────────────
{
  const dur = 0.028, n = Math.ceil(SR * dur);
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const e = Math.exp(-t * 170);
    return (rng() * 2 - 1) * e * 0.45 + Math.sin(2 * Math.PI * 220 * t) * e * 0.25;
  });
  writeWav('sfx-key.wav', s);
}

// ── 3. Cursor whoosh (200ms) ──────────────────────────────────────────────────
{
  const dur = 0.2, n = Math.ceil(SR * dur);
  const raw = noise(n);
  let y = 0;
  const s = raw.map((x, i) => {
    const t = i / SR;
    const progress = t / dur;
    const cutoff = 4000 - progress * 3200;
    const alpha = 1 / (1 + SR / (2 * Math.PI * cutoff));
    y += alpha * (x - y);
    const e = Math.sin(Math.PI * progress) * 0.75;
    return y * e;
  });
  writeWav('sfx-whoosh.wav', s);
}

// ── 4. Node ping (280ms, 880Hz + harmonic) ────────────────────────────────────
{
  const dur = 0.28, n = Math.ceil(SR * dur);
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const e = t < 0.005 ? t / 0.005 : Math.exp(-(t - 0.005) * 9);
    return Math.sin(2 * Math.PI * 880 * t) * e * 0.55
         + Math.sin(2 * Math.PI * 1760 * t) * e * 0.18;
  });
  writeWav('sfx-ping.wav', s);
}

// ── 5. Data pulse (80ms, freq glide 800→1600Hz) ───────────────────────────────
{
  const dur = 0.08, n = Math.ceil(SR * dur);
  let phase = 0;
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    phase += 2 * Math.PI * (800 + (t / dur) * 800) / SR;
    return Math.sin(phase) * Math.sin(Math.PI * t / dur) * 0.45;
  });
  writeWav('sfx-pulse.wav', s);
}

// ── 6. Counter tick (12ms) ────────────────────────────────────────────────────
{
  const dur = 0.012, n = Math.ceil(SR * dur);
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    return (rng() * 2 - 1) * Math.exp(-t * 380) * 0.65;
  });
  writeWav('sfx-tick.wav', s);
}

// ── 7. Flash / transition (320ms) ─────────────────────────────────────────────
{
  const dur = 0.32, n = Math.ceil(SR * dur);
  const raw = noise(n);
  const filtered = lpf(raw, 900);
  const s = filtered.map((x, i) => {
    const t = i / SR;
    const e = t < 0.008 ? t / 0.008 : Math.exp(-(t - 0.008) * 7);
    return x * e * 0.85;
  });
  writeWav('sfx-flash.wav', s);
}

// ── 8. Message sent (120ms, two ascending tones) ──────────────────────────────
{
  const dur = 0.12, n = Math.ceil(SR * dur);
  const seg = Math.floor(n / 2);
  const s = Array.from({ length: n }, (_, i) => {
    const isSecond = i >= seg;
    const tLocal = isSecond ? (i - seg) / SR : i / SR;
    const freq = isSecond ? 1100 : 880;
    const e = tLocal < 0.004 ? tLocal / 0.004 : Math.exp(-(tLocal - 0.004) * 20);
    return Math.sin(2 * Math.PI * freq * tLocal) * Math.max(0, e) * 0.5;
  });
  writeWav('sfx-msg-out.wav', s);
}

// ── 9. Message received (180ms, softer two tones) ─────────────────────────────
{
  const dur = 0.18, n = Math.ceil(SR * dur);
  const seg = Math.floor(n / 2);
  const s = Array.from({ length: n }, (_, i) => {
    const isSecond = i >= seg;
    const tLocal = isSecond ? (i - seg) / SR : i / SR;
    const freq = isSecond ? 880 : 660;
    const e = tLocal < 0.005 ? tLocal / 0.005 : Math.exp(-(tLocal - 0.005) * 16);
    return Math.sin(2 * Math.PI * freq * tLocal) * Math.max(0, e) * 0.38;
  });
  writeWav('sfx-msg-in.wav', s);
}

// ── 10. Success chime (500ms, C→E→G) ─────────────────────────────────────────
{
  const dur = 0.5, n = Math.ceil(SR * dur);
  const freqs = [523, 659, 784];
  const segLen = Math.floor(n / 3);
  const s = Array.from({ length: n }, (_, i) => {
    const seg = Math.min(2, Math.floor(i / segLen));
    const tLocal = (i - seg * segLen) / SR;
    const e = tLocal < 0.005 ? tLocal / 0.005 : Math.exp(-(tLocal - 0.005) * 11);
    return (Math.sin(2 * Math.PI * freqs[seg] * tLocal) * 0.5
           + Math.sin(2 * Math.PI * freqs[seg] * 2 * tLocal) * 0.1) * Math.max(0, e);
  });
  writeWav('sfx-success.wav', s);
}

// ── 11. Impact reveal (380ms) ─────────────────────────────────────────────────
{
  const dur = 0.38, n = Math.ceil(SR * dur);
  const shimmerRaw = noise(n);
  const shimmer = lpf(shimmerRaw, 5000);
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const boom = Math.sin(2 * Math.PI * 52 * t) * Math.exp(-t * 13) * 0.65;
    const sh = shimmer[i] * Math.exp(-t * 9) * 0.28;
    return boom + sh;
  });
  writeWav('sfx-impact.wav', s);
}

// ── 12. Ring expand (480ms, descending sine sweep) ────────────────────────────
{
  const dur = 0.48, n = Math.ceil(SR * dur);
  let phase = 0;
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    phase += 2 * Math.PI * (1100 * Math.exp(-t * 3.2)) / SR;
    const e = t < 0.012 ? t / 0.012 : Math.exp(-(t - 0.012) * 4.5);
    return Math.sin(phase) * e * 0.38;
  });
  writeWav('sfx-ring.wav', s);
}

// ── 13. Panel slide in (200ms, ascending noise sweep) ─────────────────────────
{
  const dur = 0.2, n = Math.ceil(SR * dur);
  const raw = noise(n);
  let y = 0;
  const s = raw.map((x, i) => {
    const t = i / SR;
    const progress = t / dur;
    const cutoff = 400 + progress * 3200;
    const alpha = 1 / (1 + SR / (2 * Math.PI * cutoff));
    y += alpha * (x - y);
    return y * Math.sin(Math.PI * progress) * 0.55;
  });
  writeWav('sfx-panel.wav', s);
}

// ── 14. Card pop (75ms) ───────────────────────────────────────────────────────
{
  const dur = 0.075, n = Math.ceil(SR * dur);
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const e = t < 0.003 ? t / 0.003 : Math.exp(-(t - 0.003) * 55);
    return Math.sin(2 * Math.PI * 620 * t) * e * 0.48
         + (rng() * 2 - 1) * Math.exp(-t * 110) * 0.18;
  });
  writeWav('sfx-card.wav', s);
}

// ── 15. Tension riser (700ms) ─────────────────────────────────────────────────
{
  const dur = 0.7, n = Math.ceil(SR * dur);
  let phase = 0;
  const s = Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const progress = t / dur;
    const freq = 90 + progress * 380;
    phase += 2 * Math.PI * freq / SR;
    const noiseAmt = (rng() * 2 - 1) * progress * 0.14;
    return (Math.sin(phase) * 0.48 + noiseAmt) * progress * 0.65;
  });
  writeWav('sfx-tension.wav', s);
}

// ── 16. Achievement (600ms, C→E→G→C octave) ──────────────────────────────────
{
  const dur = 0.6, n = Math.ceil(SR * dur);
  const freqs = [523, 659, 784, 1047];
  const segLen = Math.floor(n / 4);
  const s = Array.from({ length: n }, (_, i) => {
    const seg = Math.min(3, Math.floor(i / segLen));
    const tLocal = (i - seg * segLen) / SR;
    const e = tLocal < 0.005 ? tLocal / 0.005 : Math.exp(-(tLocal - 0.005) * 10);
    return (Math.sin(2 * Math.PI * freqs[seg] * tLocal) * 0.5
           + Math.sin(2 * Math.PI * freqs[seg] * 2 * tLocal) * 0.12) * Math.max(0, e);
  });
  writeWav('sfx-achieve.wav', s);
}

// ── 17. Typing track (4.5s — pre-baked, replaces 34 individual components) ────
{
  const dur = 4.5, n = Math.ceil(SR * dur);
  // Key intervals: ~53 chars in 4.5s → one key every ~0.085s, with variation
  const keyTimes = [];
  const QUERY_LEN = 53;
  for (let i = 0; i < QUERY_LEN; i++) {
    const base = (i / QUERY_LEN) * dur;
    const jitter = (rng() - 0.5) * 0.04;
    keyTimes.push(base + jitter);
  }
  const samples = new Float32Array(n);
  for (const kt of keyTimes) {
    const start = Math.floor(kt * SR);
    const keyDur = 0.028;
    const keyN = Math.ceil(SR * keyDur);
    for (let i = 0; i < keyN; i++) {
      const idx = start + i;
      if (idx >= n) break;
      const t = i / SR;
      const e = Math.exp(-t * 170);
      const pitch = 160 + rng() * 100;
      samples[idx] += (rng() * 2 - 1) * e * 0.38 + Math.sin(2 * Math.PI * pitch * t) * e * 0.22;
    }
  }
  // Normalize
  let peak = 0;
  for (let i = 0; i < n; i++) if (Math.abs(samples[i]) > peak) peak = Math.abs(samples[i]);
  const norm = peak > 0 ? 0.85 / peak : 1;
  writeWav('sfx-typing.wav', Array.from(samples).map(s => s * norm));
}

console.log('\n✅  All sound effects generated in public/sfx/');
