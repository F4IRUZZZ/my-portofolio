export type SfxType = 'whoosh' | 'tick' | 'switch' | 'inspect' | 'copy' | 'transmit' | 'shatter' | 'shatterSoft';

interface Tone {
  wave: OscillatorType;
  freqs: number[];
  step: number;
  volume: number;
  length: number;
}

const TONES: Record<Exclude<SfxType, 'tick' | 'whoosh' | 'shatter' | 'shatterSoft'>, Tone> = {
  switch: { wave: 'sine', freqs: [560, 840], step: 0.035, volume: 0.075, length: 0.07 },
  inspect: { wave: 'sine', freqs: [440, 660, 990], step: 0.032, volume: 0.07, length: 0.12 },
  copy: { wave: 'sine', freqs: [880, 1320], step: 0.045, volume: 0.07, length: 0.1 },
  transmit: { wave: 'triangle', freqs: [523.25, 659.25, 783.99, 1046.5], step: 0.05, volume: 0.065, length: 0.18 },
};

const LOUDNESS = 2.6; // naikkan/turunkan angka ini untuk mengatur keras semua efek
const outputs = new WeakMap<AudioContext, AudioNode>();

/** Penguat bersama + limiter supaya suara keras tidak pecah. */
function output(ctx: AudioContext): AudioNode {
  let node = outputs.get(ctx);
  if (!node) {
    const gain = ctx.createGain();
    gain.gain.value = LOUDNESS;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8;
    gain.connect(limiter);
    limiter.connect(ctx.destination);
    outputs.set(ctx, (node = gain));
  }
  return node;
}

function playTone(
  ctx: AudioContext,
  wave: OscillatorType,
  from: number,
  to: number,
  start: number,
  volume: number,
  length: number,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(from, start);
  if (to !== from) osc.frequency.exponentialRampToValueAtTime(to, start + length);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  osc.connect(gain);
  gain.connect(output(ctx));
  osc.start(start);
  osc.stop(start + length + 0.01);
}

function playShatter(ctx: AudioContext, soft: boolean) {
  const now = ctx.currentTime;
  const duration = soft ? 0.09 : 0.14;
  const size = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < size; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (size * 0.24));

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(soft ? 2800 : 2200, now);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(soft ? 0.09 : 0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(output(ctx));
  noise.start(now);

  (soft ? [2900, 3950] : [2450, 3380, 4210]).forEach((freq, i) => {
    playTone(ctx, 'sine', freq, freq * 0.88, now + i * 0.012, soft ? 0.032 : 0.05, soft ? 0.11 : 0.17);
  });
}

function playWhoosh(ctx: AudioContext) {
  const now = ctx.currentTime;
  const duration = 0.55;
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 1.4;
  filter.frequency.setValueAtTime(300, now);
  filter.frequency.exponentialRampToValueAtTime(2600, now + duration * 0.55);
  filter.frequency.exponentialRampToValueAtTime(500, now + duration);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.16, now + duration * 0.45);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(output(ctx));
  noise.start(now);
  playTone(ctx, 'sine', 180, 520, now, 0.07, 0.3);
}

export function playSound(ctx: AudioContext, type: SfxType) {
  if (type === 'whoosh') {
    playWhoosh(ctx);
  } else if (type === 'shatter' || type === 'shatterSoft') {
    playShatter(ctx, type === 'shatterSoft');
  } else if (type === 'tick') {
    playTone(ctx, 'triangle', 1050, 380, ctx.currentTime, 0.08, 0.045);
  } else {
    const tone = TONES[type];
    tone.freqs.forEach((freq, i) => {
      playTone(ctx, tone.wave, freq, freq, ctx.currentTime + i * tone.step, tone.volume, tone.length);
    });
  }
}
