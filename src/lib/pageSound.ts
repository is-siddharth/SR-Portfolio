"use client";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesizes a very subtle, crisp paper-turn rustle using filtered noise.
 * Requires zero external audio assets.
 */
export function playPageTurnSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 0.22;
  const sampleRate = ctx.sampleRate;
  const frameCount = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, frameCount, sampleRate);
  const data = buffer.getChannelData(0);

  // Soft shaped noise approximating textured archival paper gliding
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < frameCount; i++) {
    const t = i / frameCount;
    const white = Math.random() * 2 - 1;
    // Gentle pink-ish smoothing
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    const pink = b0 + b1 + b2 + white * 0.14;
    // Smooth attack and decay envelope
    const envelope = Math.sin(Math.PI * Math.pow(t, 0.72)) * (1 - t * 0.35);
    data[i] = pink * envelope * 0.55;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.Q.value = 0.9;
  bandpass.frequency.setValueAtTime(1100, ctx.currentTime);
  bandpass.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + 0.09);
  bandpass.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.09, ctx.currentTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + duration);

  source.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(ctx.destination);

  source.start();
  source.stop(ctx.currentTime + duration);
}
