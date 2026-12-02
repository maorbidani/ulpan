import { AudioTrack } from '../data/studioData';

export interface AudioState {
  currentTrackId: string | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
}

type Listener = (state: AudioState) => void;

class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayGain: GainNode | null = null;

  private activeTrack: AudioTrack | null = null;
  private isPlaying = false;
  private elapsedAtStart = 0;
  private startCtxTime = 0;
  private lastScheduledStep = -1;
  private rafId: number | null = null;
  private listeners = new Set<Listener>();

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;
      this.masterGain.connect(this.ctx.destination);

      // Subtle warm studio reverb/delay bus
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.26;
      this.delayGain = this.ctx.createGain();
      this.delayGain.gain.value = 0.18;

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1800;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayGain);
      this.delayGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getState(): AudioState {
    return {
      currentTrackId: this.activeTrack?.id ?? null,
      isPlaying: this.isPlaying,
      currentTime: this.getCurrentTime(),
      duration: this.activeTrack?.durationSec ?? 0,
    };
  }

  private getCurrentTime(): number {
    if (!this.activeTrack) return 0;
    if (!this.isPlaying || !this.ctx) {
      return Math.min(this.elapsedAtStart, this.activeTrack.durationSec);
    }
    const elapsed = this.elapsedAtStart + (this.ctx.currentTime - this.startCtxTime);
    return Math.min(elapsed, this.activeTrack.durationSec);
  }

  private emit(): void {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  public toggleTrack(track: AudioTrack): void {
    if (this.activeTrack?.id === track.id) {
      if (this.isPlaying) {
        this.pause();
      } else {
        if (this.elapsedAtStart >= track.durationSec - 0.15) {
          this.elapsedAtStart = 0;
        }
        this.resume();
      }
      return;
    }

    this.playTrack(track, 0);
  }

  public playTrack(track: AudioTrack, startAtSec = 0): void {
    const ctx = this.ensureContext();
    this.stopLoop();

    this.activeTrack = track;
    this.elapsedAtStart = Math.max(0, Math.min(startAtSec, track.durationSec));
    this.startCtxTime = ctx.currentTime;
    this.isPlaying = true;

    const stepDur = 60 / track.bpm / 2; // eighth-note step
    this.lastScheduledStep = Math.floor(this.elapsedAtStart / stepDur) - 1;

    this.emit();
    this.tick();
  }

  public pause(): void {
    if (!this.isPlaying || !this.activeTrack) return;
    this.elapsedAtStart = this.getCurrentTime();
    this.isPlaying = false;
    this.stopLoop();
    this.emit();
  }

  public resume(): void {
    if (!this.activeTrack || this.isPlaying) return;
    const ctx = this.ensureContext();
    this.startCtxTime = ctx.currentTime;
    this.isPlaying = true;
    const stepDur = 60 / this.activeTrack.bpm / 2;
    this.lastScheduledStep = Math.floor(this.elapsedAtStart / stepDur) - 1;
    this.emit();
    this.tick();
  }

  public seek(track: AudioTrack, targetSec: number): void {
    const clamped = Math.max(0, Math.min(targetSec, track.durationSec));
    if (this.activeTrack?.id !== track.id) {
      this.playTrack(track, clamped);
      return;
    }

    const ctx = this.ensureContext();
    this.elapsedAtStart = clamped;
    this.startCtxTime = ctx.currentTime;
    const stepDur = 60 / track.bpm / 2;
    this.lastScheduledStep = Math.floor(clamped / stepDur) - 1;
    this.emit();
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick = (): void => {
    if (!this.isPlaying || !this.activeTrack || !this.ctx) return;

    const nowTime = this.getCurrentTime();
    if (nowTime >= this.activeTrack.durationSec) {
      this.isPlaying = false;
      this.elapsedAtStart = 0;
      this.stopLoop();
      this.emit();
      return;
    }

    const stepDur = 60 / this.activeTrack.bpm / 2; // 8th note duration
    const currentStep = Math.floor(nowTime / stepDur);

    // Schedule upcoming step cleanly slightly ahead
    if (currentStep > this.lastScheduledStep) {
      this.lastScheduledStep = currentStep;
      this.triggerMusicalStep(this.activeTrack, currentStep, stepDur);
    }

    this.emit();
    this.rafId = requestAnimationFrame(this.tick);
  };

  private triggerMusicalStep(track: AudioTrack, absoluteStep: number, stepDur: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const patternStep = absoluteStep % 32;

    // 1. Chord Pad + Bass every 8 eighth-notes (1 bar)
    if (patternStep % 8 === 0) {
      const chordIdx = Math.floor(patternStep / 8) % track.chords.length;
      const chord = track.chords[chordIdx];
      this.playWarmChord(chord, now, stepDur * 7.5, track.mood);
      this.playBassNote(chord[0] / 2, now, stepDur * 7.2);
    }

    // 2. Gentle arpeggio pluck on off-beats for warm richness
    if (track.mood !== 'playful' && patternStep % 4 === 2) {
      const chordIdx = Math.floor(patternStep / 8) % track.chords.length;
      const chord = track.chords[chordIdx];
      const arpFreq = chord[(patternStep / 2) % chord.length];
      this.playPluck(arpFreq, now, stepDur * 2.2, 0.06);
    }

    // 3. Lead Melody
    for (const note of track.melody) {
      if (note.step === patternStep) {
        this.playLeadNote(note.freq, now, note.len * stepDur * 0.92, track.mood);
      }
    }

    // 4. Soft studio rhythm pulse if enabled
    if (track.hasBeat) {
      if (patternStep % 4 === 0) {
        this.playSoftKick(now);
      } else if (patternStep % 2 === 1) {
        this.playSoftShaker(now, track.mood === 'playful' ? 0.045 : 0.025);
      }
    }
  }

  private playWarmChord(freqs: number[], start: number, dur: number, mood: AudioTrack['mood']): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(mood === 'playful' ? 1900 : 1250, start);
    filter.frequency.exponentialRampToValueAtTime(750, start + dur);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.075, start + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    filter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.delayNode);

    freqs.forEach((f) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = mood === 'playful' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, start);
      osc.connect(filter);
      osc.start(start);
      osc.stop(start + dur + 0.05);
    });
  }

  private playBassNote(freq: number, start: number, dur: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(Math.max(55, freq), start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  private playPluck(freq: number, start: number, dur: number, vol: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    osc.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.delayNode);
    osc.start(start);
    osc.stop(start + dur + 0.04);
  }

  private playLeadNote(freq: number, start: number, dur: number, mood: AudioTrack['mood']): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const oscMain = this.ctx.createOscillator();
    const oscHarmonic = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    oscMain.type = mood === 'playful' ? 'triangle' : 'sine';
    oscMain.frequency.setValueAtTime(freq, start);

    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(freq * 2, start);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.22;

    filter.type = 'lowpass';
    filter.frequency.value = mood === 'playful' ? 2800 : 2100;

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    oscMain.connect(filter);
    oscHarmonic.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.delayNode);

    oscMain.start(start);
    oscHarmonic.start(start);
    oscMain.stop(start + dur + 0.06);
    oscHarmonic.stop(start + dur + 0.06);
  }

  private playSoftKick(start: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, start);
    osc.frequency.exponentialRampToValueAtTime(42, start + 0.11);

    gain.gain.setValueAtTime(0.18, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + 0.15);
  }

  private playSoftShaker(start: number, volume: number): void {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 5200;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(start);
  }
}

export const audioEngine = new StudioAudioEngine();

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
