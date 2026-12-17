import { PitchDetector } from 'pitchy';
import { createStore } from '../state/store';
import { getAudioContext, holdWake, setAudioSessionType, unlockAudio } from './context';

export interface TunerRuntime {
  status: 'off' | 'starting' | 'on' | 'error';
  error?: string;
  /** Smoothed detected frequency, or null when nothing clear is heard. */
  freq: number | null;
  /** Input loudness 0..1 for the level meter. */
  level: number;
  source: 'mic' | 'test';
}

const FFT_SIZE = 4096;
const MIN_CLARITY = 0.9;
const MIN_RMS = 0.004;
const HISTORY = 5;

function median(values: number[]) {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

class TunerEngine {
  runtime = createStore<TunerRuntime>({ status: 'off', freq: null, level: 0, source: 'mic' });

  private stream: MediaStream | null = null;
  private input: AudioNode | null = null;
  private testOsc: OscillatorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private sink: GainNode | null = null;
  private detector = PitchDetector.forFloat32Array(FFT_SIZE);
  private buf = new Float32Array(FFT_SIZE);
  private history: number[] = [];
  private lastHeard = 0;
  private raf = 0;
  /** Ignore input until this time (ms), e.g. while a reference tone plays. */
  muteUntil = 0;
  /** Bumped by stop(): a start that was still waiting (e.g. on the permission prompt) must not attach afterwards. */
  private generation = 0;

  async start() {
    if (this.runtime.get().status === 'on' && this.runtime.get().source === 'mic') return;
    this.stop();
    const gen = this.generation;
    this.runtime.set({ status: 'starting', freq: null, level: 0, source: 'mic' });
    const ctx = await unlockAudio();
    if (!navigator.mediaDevices?.getUserMedia) {
      this.fail('这个页面拿不到麦克风。请用 https 网址打开（部署后的正式网址就可以）。');
      return;
    }
    let stream: MediaStream;
    try {
      setAudioSessionType('play-and-record');
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch (e) {
      if (gen !== this.generation) return; // stopped while waiting
      setAudioSessionType('playback');
      const name = (e as DOMException)?.name;
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        this.fail('没有麦克风权限。iPad：点地址栏左边的「大小」图标 →「网站设置」→ 麦克风 → 允许；或者到「设置 → Safari → 麦克风」。然后再点一次「开始」。');
      } else if (name === 'NotFoundError') {
        this.fail('没有找到麦克风。');
      } else {
        this.fail('麦克风打开失败，请再试一次。');
      }
      return;
    }
    if (gen !== this.generation) {
      // The page was left or the tuner stopped while the permission prompt was open.
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    this.stream = stream;
    const src = ctx.createMediaStreamSource(stream);
    this.attach(src, 'mic');
  }

  /** Development check without a microphone: feed a violin-like test tone into the detector. */
  async startTest(freq: number) {
    this.stop();
    const gen = this.generation;
    const ctx = await unlockAudio();
    if (gen !== this.generation) return;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.value = 0.3;
    osc.connect(g);
    osc.start();
    this.testOsc = osc;
    this.attach(g, 'test');
  }

  /** Development check: change the running test tone's pitch without a gap (like moving a finger). */
  setTestFreq(freq: number) {
    this.testOsc?.frequency.setValueAtTime(freq, getAudioContext().currentTime);
  }

  stop() {
    this.generation++;
    cancelAnimationFrame(this.raf);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.testOsc?.stop();
    this.testOsc = null;
    this.input?.disconnect();
    this.input = null;
    this.analyser?.disconnect();
    this.analyser = null;
    this.sink?.disconnect();
    this.sink = null;
    this.history = [];
    if (this.runtime.get().status !== 'off') {
      setAudioSessionType('playback');
      this.runtime.set({ status: 'off', freq: null, level: 0, source: 'mic' });
      holdWake('tuner', false);
    }
  }

  private fail(message: string) {
    this.runtime.set({ status: 'error', error: message, freq: null, level: 0, source: 'mic' });
  }

  private attach(node: AudioNode, source: TunerRuntime['source']) {
    const ctx = getAudioContext();
    this.input = node;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = FFT_SIZE;
    node.connect(this.analyser);
    // Keep the graph pulled on every browser without making any sound.
    this.sink = ctx.createGain();
    this.sink.gain.value = 0;
    this.analyser.connect(this.sink).connect(ctx.destination);
    this.history = [];
    this.runtime.set({ status: 'on', freq: null, level: 0, source });
    holdWake('tuner', true);
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = () => {
    const ctx = getAudioContext();
    if (!this.analyser) return;
    this.analyser.getFloatTimeDomainData(this.buf);
    let sum = 0;
    for (let i = 0; i < this.buf.length; i++) sum += this.buf[i] * this.buf[i];
    const rms = Math.sqrt(sum / this.buf.length);
    const now = performance.now();

    let freq = this.runtime.get().freq;
    if (now >= this.muteUntil && rms > MIN_RMS) {
      const [pitch, clarity] = this.detector.findPitch(this.buf, ctx.sampleRate);
      if (clarity >= MIN_CLARITY && pitch > 150 && pitch < 2500) {
        this.history.push(pitch);
        if (this.history.length > HISTORY) this.history.shift();
        freq = median(this.history);
        this.lastHeard = now;
      }
    }
    if (now - this.lastHeard > 700) {
      freq = null;
      this.history = [];
    }
    const level = Math.min(1, rms * 8);
    this.runtime.set({ status: 'on', freq, level, source: this.runtime.get().source });
    this.raf = requestAnimationFrame(this.tick);
  };
}

export const tuner = new TunerEngine();

// Development check only (`?test` in the URL): lets a test drive the tuner with synthetic tones.
if (typeof location !== 'undefined' && new URLSearchParams(location.search).has('test')) {
  (window as unknown as { __tuner: TunerEngine }).__tuner = tuner;
}
