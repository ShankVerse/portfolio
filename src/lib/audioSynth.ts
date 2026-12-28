/**
 * Procedural Web Audio API sound synthesizer.
 * Muted by default — unlocks strictly on explicit user gesture.
 * Every oscillator disconnects itself cleanly on completion.
 */

class TacticalAudio {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.ensureContext();
      this.playClick();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    volume: number,
    type: OscillatorType = "sine",
    delay = 0
  ): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  }

  public playTick(): void {
    this.tone(920, 680, 0.045, 0.022, "triangle");
  }

  public playClick(): void {
    this.tone(540, 210, 0.085, 0.048, "square");
  }

  public playSlide(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Subtle filtered noise whoosh
    const bufferSize = Math.floor(ctx.sampleRate * 0.16);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1900, now + 0.14);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.onended = () => {
      noise.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
  }

  public playAchievement(): void {
    this.tone(523.25, 523.25, 0.14, 0.045, "triangle", 0);
    this.tone(659.25, 659.25, 0.16, 0.045, "triangle", 0.08);
    this.tone(783.99, 783.99, 0.22, 0.05, "triangle", 0.16);
    this.tone(1046.5, 1046.5, 0.36, 0.055, "sine", 0.24);
  }

  public playOverdrive(): void {
    this.tone(110, 440, 0.35, 0.06, "sawtooth", 0);
    this.tone(220, 880, 0.42, 0.045, "triangle", 0.12);
    this.tone(587.33, 1174.66, 0.5, 0.05, "sine", 0.22);
  }

  public playTransmit(): void {
    this.tone(620, 980, 0.09, 0.04, "sine", 0);
    this.tone(980, 1280, 0.14, 0.045, "triangle", 0.08);
  }
}

export const tacticalAudio = new TacticalAudio();
