let context: AudioContext | null = null;

/** Two-tone bus horn. Must be called from a user gesture. */
export function playHonk() {
  context ??= new AudioContext();
  const ctx = context;
  void ctx.resume();
  [0, 0.24].forEach((offset, i) => {
    const start = ctx.currentTime + offset;
    const length = i === 0 ? 0.15 : 0.42;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.07, start + 0.02);
    gain.gain.setValueAtTime(0.07, start + length - 0.05);
    gain.gain.linearRampToValueAtTime(0, start + length);
    gain.connect(ctx.destination);
    [311, 392].forEach((frequency) => {
      const tone = ctx.createOscillator();
      tone.type = "sawtooth";
      tone.frequency.value = frequency;
      tone.connect(gain);
      tone.start(start);
      tone.stop(start + length);
    });
  });
}
