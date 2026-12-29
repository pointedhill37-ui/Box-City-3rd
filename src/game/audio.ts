// MIDI note helper for exact 8-bit pitch frequencies
function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export type BgmTrackId =
  | 'beast_mode_8bit'
  | 'classic_arcade_8bit'
  | 'street_conga_8bit';

const BGM_SAMPLE_URLS: Partial<Record<BgmTrackId, string>> = {};
const TITLE_MENU_MUSIC_URL = '/assets/aistudio/Box_City__1__34fabe6f.mp3';
export const PROMO_VOICEOVER_URL = '/assets/audio/box_city_promo_voiceover.mp3';
// Balanced to sit clearly in the background behind menu browsing & gameplay audio levels
// (source MP3 measures -19.3 dB mean / -6.2 dB peak -> ~-29.5 dB mean / -16.4 dB peak at 0.31 gain)
const TITLE_MENU_TARGET_GAIN = 0.31;
// Overall fight BGM bus gain (~30% softer than previous 0.9 so punches and ring SFX stay crisp up front)
const BGM_TARGET_GAIN = 0.62;

// Available pure NES 8-bit WebAudio chiptune tracks
const BGM_PLAYLIST: BgmTrackId[] = [
  'beast_mode_8bit',
  'classic_arcade_8bit',
  'street_conga_8bit',
];

export function getBgmTrackForRound(
  roundNumber: number,
  isChampionFight = false
): BgmTrackId {
  // Champion fights ALWAYS play the new 80s 8-bit Beast Mode beat (drums, snares, perc, horn & clap)
  if (isChampionFight) {
    return 'beast_mode_8bit';
  }
  // Story Mode street & sub-boss fights mix in the other 8-bit beats across the rounds
  if (
    roundNumber === 2 ||
    roundNumber === 4 ||
    roundNumber === 6 ||
    roundNumber === 8
  ) {
    return 'street_conga_8bit';
  }
  return 'classic_arcade_8bit';
}

// 120 BPM half-time 80s 8-bit Beast Mode stomp-clap beat (16th note = 0.125s, 16 bars = 256 steps)
// Modeled directly on the track's drum pattern, snares, percussion pocket, brass horn stabs, and clap
// Key: A Phrygian / D Minor (A1=33, Bb1=34, G1=31, F2=41, C2=36, A3=57, Bb3=58, C4=60, D4=62, E4=64)
const STEP_DUR = 0.125;
const TOTAL_STEPS = 256;

// Signature bar-level bass roots: menacing A1 -> Bb1 half-step stomp with clean 4-bar turnarounds
const BAR_BASS_DOWNBEAT = [
  // Bars 0-3: Raw Drum, Clap & Horn Intro Groove
  33, 33, 33, 33,
  // Bars 4-7: Horn Call & Syncopated Percussion Pocket
  33, 33, 33, 33,
  // Bars 8-11: Driving Verse Stomp & Snare Pocket
  33, 33, 36, 33,
  // Bars 12-15: Heavy Brass Horn Hook & Bar-16 Fill
  33, 33, 34, 33,
];

const BAR_BASS_SYNCOPATED = [
  34, 34, 34, 31,
  34, 34, 34, 31,
  34, 34, 34, 31,
  34, 34, 36, 31,
];

// Simple, punchy 80s 8-bit brass horn stabs per bar (dyad pairs: [root, harmony] in MIDI)
const BAR_HORN_DOWNBEAT: Array<[number, number]> = [
  [57, 64], [57, 60], [57, 64], [57, 60], // A3+E4 -> A3+C4
  [57, 64], [58, 65], [57, 64], [57, 60], // A3+E4 -> Bb3+F4 -> A3+E4 -> A3+C4
  [57, 64], [57, 60], [60, 67], [57, 64], // A3+E4 -> A3+C4 -> C4+G4 -> A3+E4
  [57, 64], [58, 65], [60, 67], [57, 64], // A3+E4 -> Bb3+F4 -> C4+G4 -> A3+E4
];

// Simple 2-bar (32-step) 8-bit horn call-and-response riffs (0 = rest — lots of room for drums & clap!)
const HORN_MOTIF_A_32 = [
  // Bar 1: bold Beat-1 stab -> short Beat-1-a tension -> clean space for clap
  57, 0, 0, 58, 0, 0, 0, 0, 0, 0, 60, 0, 57, 0, 0, 0,
  // Bar 2: Beat-1 stab -> Beat-1-a stab -> simple 2-note answer after the clap
  57, 0, 0, 58, 0, 0, 0, 0, 0, 0, 0, 0, 60, 0, 57, 0,
];

const HORN_MOTIF_B_32 = [
  // Bar 1: heavier brass hook hit + crisp answering stab
  57, 0, 0, 58, 0, 0, 57, 0, 0, 0, 60, 0, 57, 0, 0, 0,
  // Bar 2: climbing D4 -> C4 -> A3 classic 80s boxing horn turnaround
  57, 0, 0, 58, 0, 0, 0, 0, 0, 0, 62, 0, 60, 0, 57, 0,
];

// --- Track 2: Classic Arcade 8-Bit Street-Boxing Beat (F# Phrygian, 120 BPM) ---
// Mixed into Story Mode street & sub-boss fights alongside the 8-bit conga street groove
const CLASSIC_BASS_PRIMARY = [
  31, 30, 31, 30,
  31, 30, 33, 30,
  31, 30, 38, 37,
  31, 30, 33, 37,
];
const CLASSIC_BASS_SECOND_HALF = [
  30, 30, 30, 28,
  30, 30, 31, 37,
  30, 30, 37, 30,
  30, 38, 37, 37,
];
const CLASSIC_CHORDS: Array<[number, number]> = [
  [55, 62], [54, 61], [55, 62], [54, 61],
  [55, 62], [54, 61], [57, 64], [54, 61],
  [55, 62], [54, 61], [62, 69], [61, 68],
  [55, 62], [54, 61], [57, 64], [61, 68],
];
const CLASSIC_HOOK_A_32 = [
  73, 0, 0, 66, 0, 0, 0, 0, 74, 0, 66, 0, 73, 0, 67, 66,
  73, 0, 0, 66, 0, 0, 67, 0, 74, 0, 73, 0, 67, 0, 66, 0,
];
const CLASSIC_CHIME_B_32 = [
  85, 0, 0, 86, 0, 0, 81, 0, 85, 0, 79, 0, 78, 0, 0, 0,
  85, 0, 86, 0, 88, 0, 86, 0, 85, 0, 81, 0, 79, 78, 73, 0,
];
const CLASSIC_VERSE_32 = [
  66, 0, 67, 66, 0, 0, 73, 0, 67, 0, 66, 0, 64, 0, 66, 0,
  66, 0, 69, 67, 0, 66, 74, 0, 73, 0, 69, 0, 67, 66, 61, 0,
];
const CLASSIC_CLIMAX_32 = [
  78, 0, 0, 79, 78, 0, 73, 0, 81, 0, 79, 0, 78, 0, 74, 73,
  78, 0, 79, 0, 81, 0, 85, 0, 86, 85, 81, 79, 78, 74, 73, 0,
];

// --- Track 2: Simple 8-Bit Conga Street Groove (E Minor / Phrygian, ~116 BPM) ---
// Plays only during the beat 'em up street phase on Rounds 2, 5, and 8
const CONGA_STEP_DUR = 0.129;
const CONGA_BASS_BARS = [
  // Section 0: Smooth Conga & Bass Walk (Em -> Em -> C -> B)
  28, 28, 36, 35,
  // Section 1: Street Pocket Hook (Em -> Em -> F -> E)
  28, 28, 29, 28,
  // Section 2: Cool Block Groove (Em -> G -> C -> B)
  28, 31, 36, 35,
  // Section 3: Easy Turnaround Back to Bar 1 (Em -> F -> G -> B)
  28, 29, 31, 35,
];
// Soft warm 8-bit background chords (MIDI pairs) on bar downbeats
const CONGA_CHORDS: Array<[number, number]> = [
  [52, 59], [52, 59], [48, 55], [47, 54],
  [52, 59], [52, 59], [53, 60], [52, 59],
  [52, 59], [55, 62], [48, 55], [47, 54],
  [52, 59], [53, 60], [55, 62], [47, 54],
];
// Simple, spacious 2-bar street motifs (0 = rest — lots of breathing room for the conga pocket!)
const CONGA_INTRO_CALL_32 = [
  0, 0, 0, 0, 0, 0, 0, 0, 71, 0, 0, 0, 76, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 72, 0, 71, 0, 67, 0, 0, 0,
];
const CONGA_WALK_HOOK_32 = [
  64, 0, 0, 67, 0, 0, 71, 0, 0, 0, 67, 0, 64, 0, 0, 0,
  64, 0, 0, 67, 0, 0, 72, 0, 71, 0, 0, 0, 67, 0, 64, 0,
];
const CONGA_GROOVE_RESP_32 = [
  76, 0, 0, 74, 0, 0, 71, 0, 0, 0, 72, 0, 71, 0, 67, 0,
  71, 0, 0, 67, 0, 0, 64, 0, 0, 0, 67, 0, 71, 0, 0, 0,
];
const CONGA_TURNAROUND_32 = [
  76, 0, 0, 72, 0, 0, 71, 0, 76, 0, 0, 74, 71, 0, 0, 0,
  72, 0, 0, 71, 0, 0, 67, 0, 66, 0, 67, 0, 71, 0, 0, 0,
];

class ArcadeAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private recordDest: MediaStreamAudioDestinationNode | null = null;
  private muted = false;
  private bgmTimer: number | null = null;
  private bgmRotateTimer: number | null = null;
  private sampleSource: AudioBufferSourceNode | null = null;
  private sampleGain: GainNode | null = null;
  private rawSampleCache = new Map<BgmTrackId, ArrayBuffer>();
  private rawSamplePromises = new Map<BgmTrackId, Promise<ArrayBuffer | null>>();
  private decodedSampleCache = new Map<BgmTrackId, AudioBuffer>();
  private currentTrackId: BgmTrackId | null = null;
  private lastTrackIndex = -1;
  private playSessionId = 0;
  private step = 0;
  private nextNoteTime = 0;
  private bgmPlaying = false;
  private titleMusicWanted = false;
  private titleMusicSessionId = 0;
  private titleMusicSource: AudioBufferSourceNode | null = null;
  private titleMusicGain: GainNode | null = null;
  private titleMusicRawBytes: ArrayBuffer | null = null;
  private titleMusicRawPromise: Promise<ArrayBuffer | null> | null = null;
  private titleMusicDecoded: AudioBuffer | null = null;
  private titleUnlockHandler: (() => void) | null = null;
  private titleStateListeners = new Set<() => void>();
  private promoVoiceRawBytes: ArrayBuffer | null = null;
  private promoVoiceRawPromise: Promise<ArrayBuffer | null> | null = null;
  private promoVoiceDecoded: AudioBuffer | null = null;
  private promoVoiceSource: AudioBufferSourceNode | null = null;
  private promoVoiceGain: GainNode | null = null;
  private promoThemeSource: AudioBufferSourceNode | null = null;
  private promoThemeGain: GainNode | null = null;

  constructor() {
    // Pre-fetch lightweight 8-bit sample beats and title menu track into memory
    if (typeof window !== 'undefined') {
      this.prefetchAllSampleBytes();
      void this.fetchTitleMusicBytes();
    }
  }

  private notifyTitleMusicState(): void {
    this.titleStateListeners.forEach((listener) => {
      try {
        listener();
      } catch {
        // Ignore subscriber errors
      }
    });
  }

  public subscribeTitleMusicState(listener: () => void): () => void {
    this.titleStateListeners.add(listener);
    return () => {
      this.titleStateListeners.delete(listener);
    };
  }

  public isTitleMusicAwaitingUnlock(): boolean {
    if (!this.titleMusicWanted || this.muted || this.bgmPlaying) return false;
    if (this.titleMusicSource && this.ctx?.state === 'running') return false;
    return !this.ctx || this.ctx.state !== 'running';
  }

  private fetchTitleMusicBytes(): Promise<ArrayBuffer | null> {
    if (this.titleMusicRawBytes) return Promise.resolve(this.titleMusicRawBytes);
    if (this.titleMusicRawPromise) return this.titleMusicRawPromise;
    if (typeof fetch === 'undefined') return Promise.resolve(null);
    const promise = fetch(TITLE_MENU_MUSIC_URL)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) {
          this.titleMusicRawBytes = buf;
        } else {
          this.titleMusicRawPromise = null;
        }
        return buf;
      })
      .catch(() => {
        this.titleMusicRawPromise = null;
        return null;
      });
    this.titleMusicRawPromise = promise;
    return promise;
  }

  private async getDecodedTitleMusic(
    ctx: AudioContext
  ): Promise<AudioBuffer | null> {
    if (
      this.titleMusicDecoded &&
      this.titleMusicDecoded.sampleRate === ctx.sampleRate
    ) {
      return this.titleMusicDecoded;
    }
    const raw = await this.fetchTitleMusicBytes();
    if (!raw) return null;
    try {
      const decoded = await ctx.decodeAudioData(raw.slice(0));
      this.titleMusicDecoded = decoded;
      return decoded;
    } catch {
      return null;
    }
  }

  private removeTitleUnlockListeners(): void {
    if (!this.titleUnlockHandler || typeof window === 'undefined') return;
    const handler = this.titleUnlockHandler;
    this.titleUnlockHandler = null;
    window.removeEventListener('pointerdown', handler, true);
    window.removeEventListener('pointerup', handler, true);
    window.removeEventListener('touchstart', handler, true);
    window.removeEventListener('touchend', handler, true);
    window.removeEventListener('keydown', handler, true);
    window.removeEventListener('click', handler, true);
  }

  private primeSilentGestureUnlock(ctx: AudioContext): void {
    try {
      const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Ignore silent unlock failures
    }
  }

  private bindTitleUnlockListeners(): void {
    if (this.titleUnlockHandler || typeof window === 'undefined') return;
    const handler = () => {
      if (!this.titleMusicWanted || this.muted) {
        this.removeTitleUnlockListeners();
        this.notifyTitleMusicState();
        return;
      }
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.primeSilentGestureUnlock(ctx);
      if (ctx.state === 'running') {
        this.removeTitleUnlockListeners();
        this.startTitleMusic();
        return;
      }
      ctx
        .resume()
        .then(() => {
          if (this.titleMusicWanted && !this.muted && ctx.state === 'running') {
            this.removeTitleUnlockListeners();
            this.startTitleMusic();
          }
          this.notifyTitleMusicState();
        })
        .catch(() => {
          // Keep listeners attached until a browser-accepted gesture unlocks audio
        });
    };
    this.titleUnlockHandler = handler;
    window.addEventListener('pointerdown', handler, { capture: true, passive: true });
    window.addEventListener('pointerup', handler, { capture: true, passive: true });
    window.addEventListener('touchstart', handler, { capture: true, passive: true });
    window.addEventListener('touchend', handler, { capture: true, passive: true });
    window.addEventListener('keydown', handler, { capture: true, passive: true });
    window.addEventListener('click', handler, { capture: true, passive: true });
  }

  public startTitleMusic(): void {
    try {
      if (this.muted) return;
      this.titleMusicWanted = true;
      if (this.titleMusicSource) {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.bindTitleUnlockListeners();
          this.ctx
            .resume()
            .then(() => {
              if (this.ctx?.state === 'running') {
                this.removeTitleUnlockListeners();
              } else {
                this.bindTitleUnlockListeners();
              }
              this.notifyTitleMusicState();
            })
            .catch(() => {
              this.bindTitleUnlockListeners();
              this.notifyTitleMusicState();
            });
        }
        this.notifyTitleMusicState();
        return;
      }

      const ctx = this.ensureContext();
      if (!ctx) return;

      // Pre-decode the title theme right away so playback starts with zero lag once unlocked
      void this.getDecodedTitleMusic(ctx);

      if (ctx.state !== 'running') {
        this.bindTitleUnlockListeners();
        this.notifyTitleMusicState();
        ctx
          .resume()
          .then(() => {
            if (this.titleMusicWanted && !this.muted && ctx.state === 'running') {
              this.removeTitleUnlockListeners();
              if (!this.titleMusicSource) {
                this.startTitleMusic();
              }
            }
            this.notifyTitleMusicState();
          })
          .catch(() => {
            // Wait for first user interaction to unlock autoplay
            this.notifyTitleMusicState();
          });
        return;
      }

      this.removeTitleUnlockListeners();
      this.titleMusicSessionId += 1;
      const sessionId = this.titleMusicSessionId;

      const launchBuffer = (buffer: AudioBuffer) => {
        if (
          !this.titleMusicWanted ||
          this.muted ||
          this.bgmPlaying ||
          sessionId !== this.titleMusicSessionId
        ) {
          return;
        }
        if (this.titleMusicSource) return;

        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0005, now);
        gain.gain.linearRampToValueAtTime(TITLE_MENU_TARGET_GAIN, now + 0.65);

        src.connect(gain);
        gain.connect(this.getOutput(ctx));
        src.start(now);

        this.titleMusicSource = src;
        this.titleMusicGain = gain;
        this.notifyTitleMusicState();
      };

      if (
        this.titleMusicDecoded &&
        this.titleMusicDecoded.sampleRate === ctx.sampleRate
      ) {
        launchBuffer(this.titleMusicDecoded);
        return;
      }

      void this.getDecodedTitleMusic(ctx).then((decoded) => {
        if (decoded) {
          launchBuffer(decoded);
        }
      });
    } catch {
      // Ignore WebAudio failures on restricted environments
    }
  }

  public stopTitleMusic(fadeSec = 0.28): void {
    this.titleMusicWanted = false;
    this.titleMusicSessionId += 1;
    this.removeTitleUnlockListeners();
    this.notifyTitleMusicState();

    const src = this.titleMusicSource;
    const gain = this.titleMusicGain;
    this.titleMusicSource = null;
    this.titleMusicGain = null;

    if (!src) return;

    const stopNow = () => {
      try {
        src.onended = null;
        src.stop();
        src.disconnect();
      } catch {
        // ignore if already stopped
      }
      if (gain) {
        try {
          gain.disconnect();
        } catch {
          // ignore
        }
      }
    };

    if (fadeSec > 0 && gain && this.ctx && this.ctx.state === 'running') {
      try {
        const now = this.ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(0.0005, gain.gain.value), now);
        gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        window.setTimeout(stopNow, Math.round(fadeSec * 1000) + 40);
        return;
      } catch {
        // Fallback to immediate stop
      }
    }
    stopNow();
  }

  private fetchPromoVoiceBytes(): Promise<ArrayBuffer | null> {
    if (this.promoVoiceRawBytes) return Promise.resolve(this.promoVoiceRawBytes);
    if (this.promoVoiceRawPromise) return this.promoVoiceRawPromise;
    if (typeof fetch === 'undefined') return Promise.resolve(null);
    const promise = fetch(PROMO_VOICEOVER_URL)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) {
          this.promoVoiceRawBytes = buf;
        }
        return buf;
      })
      .catch(() => null);
    this.promoVoiceRawPromise = promise;
    return promise;
  }

  private async getDecodedPromoVoice(
    ctx: AudioContext
  ): Promise<AudioBuffer | null> {
    if (
      this.promoVoiceDecoded &&
      this.promoVoiceDecoded.sampleRate === ctx.sampleRate
    ) {
      return this.promoVoiceDecoded;
    }
    const raw = await this.fetchPromoVoiceBytes();
    if (!raw) return null;
    try {
      const decoded = await ctx.decodeAudioData(raw.slice(0));
      this.promoVoiceDecoded = decoded;
      return decoded;
    } catch {
      return null;
    }
  }

  public async preparePromoAudio(): Promise<void> {
    const prevMuted = this.muted;
    this.muted = false;
    const ctx = this.ensureContext();
    this.muted = prevMuted;
    if (!ctx) return;
    await Promise.all([
      this.getDecodedTitleMusic(ctx),
      this.getDecodedPromoVoice(ctx),
    ]);
  }

  public startPromoSoundtrack(): void {
    try {
      this.stopPromoSoundtrack();
      this.stopMusic();
      this.stopTitleMusic(0);

      const prevMuted = this.muted;
      this.muted = false;
      const ctx = this.ensureContext();
      this.muted = prevMuted;
      if (!ctx) return;
      if (this.masterGain) {
        this.masterGain.gain.value = this.muted ? 0 : 1;
      }

      const now = ctx.currentTime + 0.02;
      const out = this.getOutput(ctx);

      const launchTheme = (buffer: AudioBuffer) => {
        if (this.promoThemeSource) return;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const gain = ctx.createGain();
        // Start punchy, duck smoothly under dramatic commentary, swell on action break & final sting
        gain.gain.setValueAtTime(0.42, now);
        gain.gain.linearRampToValueAtTime(0.24, now + 0.45);
        gain.gain.setValueAtTime(0.24, now + 25.5);
        gain.gain.linearRampToValueAtTime(0.4, now + 26.2);
        gain.gain.setValueAtTime(0.4, now + 31.1);
        gain.gain.linearRampToValueAtTime(0.24, now + 31.6);
        gain.gain.setValueAtTime(0.24, now + 51.9);
        gain.gain.linearRampToValueAtTime(0.38, now + 52.45);
        gain.gain.linearRampToValueAtTime(0.005, now + 52.8);

        src.connect(gain);
        gain.connect(out);
        src.start(now);

        this.promoThemeSource = src;
        this.promoThemeGain = gain;
      };

      const launchVoice = (buffer: AudioBuffer) => {
        if (this.promoVoiceSource) return;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = false;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(1.08, now);

        src.connect(gain);
        gain.connect(out);
        src.start(now);

        this.promoVoiceSource = src;
        this.promoVoiceGain = gain;
      };

      if (
        this.titleMusicDecoded &&
        this.titleMusicDecoded.sampleRate === ctx.sampleRate
      ) {
        launchTheme(this.titleMusicDecoded);
      } else {
        void this.getDecodedTitleMusic(ctx).then((decoded) => {
          if (decoded) launchTheme(decoded);
        });
      }

      if (
        this.promoVoiceDecoded &&
        this.promoVoiceDecoded.sampleRate === ctx.sampleRate
      ) {
        launchVoice(this.promoVoiceDecoded);
      } else {
        void this.getDecodedPromoVoice(ctx).then((decoded) => {
          if (decoded) launchVoice(decoded);
        });
      }
    } catch {
      // Ignore WebAudio failures
    }
  }

  public stopPromoSoundtrack(): void {
    const nodes: Array<{
      src: AudioBufferSourceNode | null;
      gain: GainNode | null;
    }> = [
      { src: this.promoThemeSource, gain: this.promoThemeGain },
      { src: this.promoVoiceSource, gain: this.promoVoiceGain },
    ];
    this.promoThemeSource = null;
    this.promoThemeGain = null;
    this.promoVoiceSource = null;
    this.promoVoiceGain = null;

    for (const item of nodes) {
      if (item.src) {
        try {
          item.src.stop();
          item.src.disconnect();
        } catch {
          // ignore
        }
      }
      if (item.gain) {
        try {
          item.gain.disconnect();
        } catch {
          // ignore
        }
      }
    }
  }

  private prefetchAllSampleBytes(): void {
    (Object.keys(BGM_SAMPLE_URLS) as BgmTrackId[]).forEach((trackId) => {
      void this.fetchSampleBytes(trackId);
    });
  }

  private fetchSampleBytes(trackId: BgmTrackId): Promise<ArrayBuffer | null> {
    const cached = this.rawSampleCache.get(trackId);
    if (cached) return Promise.resolve(cached);
    const existing = this.rawSamplePromises.get(trackId);
    if (existing) return existing;
    const url = BGM_SAMPLE_URLS[trackId];
    if (!url || typeof fetch === 'undefined') return Promise.resolve(null);
    const promise = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) {
          this.rawSampleCache.set(trackId, buf);
        }
        return buf;
      })
      .catch(() => null);
    this.rawSamplePromises.set(trackId, promise);
    return promise;
  }

  private async getDecodedSample(
    ctx: AudioContext,
    trackId: BgmTrackId
  ): Promise<AudioBuffer | null> {
    const existing = this.decodedSampleCache.get(trackId);
    if (existing && existing.sampleRate === ctx.sampleRate) {
      return existing;
    }
    const raw = await this.fetchSampleBytes(trackId);
    if (!raw) return null;
    try {
      // Slice so decodeAudioData never detaches our cached ArrayBuffer
      const decoded = await ctx.decodeAudioData(raw.slice(0));
      this.decodedSampleCache.set(trackId, decoded);
      return decoded;
    } catch {
      return null;
    }
  }

  private pickNextTrack(): BgmTrackId {
    if (BGM_PLAYLIST.length <= 1) {
      this.lastTrackIndex = 0;
      return BGM_PLAYLIST[0];
    }
    // On first start, play the newest custom 8-bit beat; afterwards rotate cleanly without immediate repeats
    if (this.lastTrackIndex < 0) {
      this.lastTrackIndex = 0;
      return BGM_PLAYLIST[0];
    }
    if (BGM_PLAYLIST.length === 2) {
      this.lastTrackIndex = (this.lastTrackIndex + 1) % 2;
      return BGM_PLAYLIST[this.lastTrackIndex];
    }
    // When 3+ beats are in the pool, pick randomly from any track other than the last played one
    const candidates: number[] = [];
    for (let i = 0; i < BGM_PLAYLIST.length; i++) {
      if (i !== this.lastTrackIndex) candidates.push(i);
    }
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    this.lastTrackIndex = chosen;
    return BGM_PLAYLIST[chosen];
  }

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx && typeof window !== 'undefined') {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.ctx.onstatechange = () => {
            if (
              this.ctx?.state === 'running' &&
              this.titleMusicWanted &&
              !this.muted &&
              !this.bgmPlaying &&
              !this.titleMusicSource
            ) {
              this.removeTitleUnlockListeners();
              this.startTitleMusic();
            }
            this.notifyTitleMusicState();
          };
        }
      }
      if (this.ctx && !this.masterGain) {
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 1;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.muted ? null : this.ctx;
    } catch {
      return null;
    }
  }

  private getOutput(ctx: AudioContext): AudioNode {
    if (!this.masterGain) {
      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 1;
      this.masterGain.connect(ctx.destination);
    }
    return this.masterGain;
  }

  private getBgmBus(ctx: AudioContext): GainNode {
    if (!this.bgmGain) {
      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.value = BGM_TARGET_GAIN;
      this.bgmGain.connect(this.getOutput(ctx));
    }
    return this.bgmGain;
  }

  // Generate authentic 8-bit NES-style LFSR stepped noise buffer once
  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.5);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lfsr = 0x7fff;
    let hold = 0;
    // Step LFSR every 4 samples for crisp retro 8-bit crunch
    for (let i = 0; i < length; i++) {
      if (i % 4 === 0) {
        const bit = ((lfsr >> 0) ^ (lfsr >> 1)) & 1;
        lfsr = (lfsr >> 1) | (bit << 14);
        hold = (lfsr & 1) ? 1 : -1;
      }
      data[i] = hold;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  public getRecordingStream(): MediaStream | null {
    const prevMuted = this.muted;
    this.muted = false;
    const ctx = this.ensureContext();
    this.muted = prevMuted;
    if (!ctx || !this.masterGain) return null;
    if (!this.recordDest && typeof ctx.createMediaStreamDestination === 'function') {
      this.recordDest = ctx.createMediaStreamDestination();
      this.masterGain.connect(this.recordDest);
    }
    return this.recordDest?.stream ?? null;
  }

  public stopRecordingStream(): void {
    if (this.recordDest && this.masterGain) {
      try {
        this.masterGain.disconnect(this.recordDest);
      } catch {
        // ignore if already disconnected
      }
      this.recordDest = null;
    }
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    this.prefetchAllSampleBytes();
    if (ctx) {
      (Object.keys(BGM_SAMPLE_URLS) as BgmTrackId[]).forEach((trackId) => {
        void this.getDecodedSample(ctx, trackId);
      });
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(muted ? 0 : 1, this.ctx.currentTime);
      } catch {
        // Ignore AudioContext state errors
      }
    }
    if (muted) {
      this.stopMusic();
      this.stopTitleMusic(0);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playBell(): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [880, 1318.5, 1760, 2489];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.12 / (idx + 1), now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc.connect(gain);
        gain.connect(this.getOutput(ctx));
        osc.start(now);
        osc.stop(now + 0.68);
      });
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playWhoosh(): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(this.getOutput(ctx));
      osc.start(now);
      osc.stop(now + 0.095);
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playJabSnap(isFinalSetup = false): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isFinalSetup ? 540 : 420, now);
      osc.frequency.exponentialRampToValueAtTime(isFinalSetup ? 190 : 145, now + 0.065);
      gain.gain.setValueAtTime(isFinalSetup ? 0.11 : 0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(this.getOutput(ctx));
      osc.start(now);
      osc.stop(now + 0.075);

      if (isFinalSetup) {
        // Subtle crisp telegraph ping right before the big payoff shot!
        const ping = ctx.createOscillator();
        const pGain = ctx.createGain();
        ping.type = 'sine';
        ping.frequency.setValueAtTime(980, now + 0.01);
        ping.frequency.exponentialRampToValueAtTime(1320, now + 0.075);
        pGain.gain.setValueAtTime(0.055, now + 0.01);
        pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        ping.connect(pGain);
        pGain.connect(this.getOutput(ctx));
        ping.start(now + 0.01);
        ping.stop(now + 0.09);
      }
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playPowerReady(): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [330, 495, 660];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.045;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.085, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        osc.connect(gain);
        gain.connect(this.getOutput(ctx));
        osc.start(t);
        osc.stop(t + 0.15);
      });
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playHit(heavy = false): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Punch body thud
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = heavy ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(heavy ? 185 : 240, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + (heavy ? 0.16 : 0.1));
      gain.gain.setValueAtTime(heavy ? 0.2 : 0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.18 : 0.11));
      osc.connect(gain);
      gain.connect(this.getOutput(ctx));
      osc.start(now);
      osc.stop(now + (heavy ? 0.19 : 0.12));

      // Crisp noise crack
      const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * (heavy ? 0.12 : 0.06)));
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(heavy ? 950 : 1400, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(heavy ? 0.22 : 0.14, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.12 : 0.06));
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.getOutput(ctx));
      noise.start(now);
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playBlock(): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.07);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(this.getOutput(ctx));
      osc.start(now);
      osc.stop(now + 0.085);
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playKnockdown(): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.35);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(this.getOutput(ctx));
      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playPickup(): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((n, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(n, now + i * 0.055);
        gain.gain.setValueAtTime(0.08, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.09);
        osc.connect(gain);
        gain.connect(this.getOutput(ctx));
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.1);
      });
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  public playSpecial(): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [220, 330, 440, 660, 880];
      notes.forEach((n, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(n, now + i * 0.04);
        gain.gain.setValueAtTime(0.11, now + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.14);
        osc.connect(gain);
        gain.connect(this.getOutput(ctx));
        osc.start(now + i * 0.04);
        osc.stop(now + i * 0.04 + 0.15);
      });
    } catch {
      // Ignore mobile WebAudio failures
    }
  }

  // --- 8-Bit "Beast Mode" Instrumental Voices ---

  private trigger8BitKick(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    bassMidi: number,
    sustainSec: number,
    accent = 1
  ): void {
    // 1) Punchy triangle 808 stomp with rapid pitch drop into the sub note
    const targetFreq = midiToFreq(bassMidi + 12); // F#2 / G2 audible on mobile + deep punch
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(165, time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(48, targetFreq), time + 0.045);
    gain.gain.setValueAtTime(0.18 * accent, time);
    gain.gain.setValueAtTime(0.14 * accent, time + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, time + sustainSec);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + sustainSec + 0.01);

    // 2) Subtle gritty square sub-harmonic click for 8-bit NES punch
    const click = ctx.createOscillator();
    const cGain = ctx.createGain();
    click.type = 'square';
    click.frequency.setValueAtTime(120, time);
    click.frequency.exponentialRampToValueAtTime(46, time + 0.032);
    cGain.gain.setValueAtTime(0.055 * accent, time);
    cGain.gain.exponentialRampToValueAtTime(0.001, time + 0.038);
    click.connect(cGain);
    cGain.connect(dest);
    click.start(time);
    click.stop(time + 0.042);
  }

  private trigger8BitClap(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    accent = 1
  ): void {
    const noiseBuf = this.getNoiseBuffer(ctx);
    // Triple-layered stadium clap bursts + reverb-like 8-bit noise tail
    const offsets = [0, 0.013, 0.026];
    offsets.forEach((off, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(idx === 2 ? 1250 : 1650, time + off);
      filter.Q.setValueAtTime(1.1, time + off);

      const gain = ctx.createGain();
      const dur = idx === 2 ? 0.24 : 0.045;
      gain.gain.setValueAtTime((idx === 2 ? 0.12 : 0.09) * accent, time + off);
      gain.gain.exponentialRampToValueAtTime(0.001, time + off + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      src.start(time + off);
      src.stop(time + off + dur + 0.01);
    });

    // Snappy square body crack underneath clap
    const body = ctx.createOscillator();
    const bGain = ctx.createGain();
    body.type = 'square';
    body.frequency.setValueAtTime(220, time);
    body.frequency.exponentialRampToValueAtTime(115, time + 0.055);
    bGain.gain.setValueAtTime(0.045 * accent, time);
    bGain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
    body.connect(bGain);
    bGain.connect(dest);
    body.start(time);
    body.stop(time + 0.065);
  }

  private trigger8BitHat(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    open = false,
    vol = 0.035
  ): void {
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(open ? 5200 : 6800, time);
    const gain = ctx.createGain();
    const dur = open ? 0.11 : 0.032;
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(dest);
    src.start(time);
    src.stop(time + dur + 0.008);
  }

  private trigger8BitPulse(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    midi: number,
    dur: number,
    vol: number,
    wave: OscillatorType = 'square',
    detuneCents = 0
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(midiToFreq(midi), time);
    if (detuneCents !== 0) {
      osc.detune.setValueAtTime(detuneCents, time);
    }
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.015);
  }

  private trigger8BitSnare(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    accent = 1
  ): void {
    // Classic 1980s NES snare: punchy downward triangle drum shell + crunchy noise wire crack
    const body = ctx.createOscillator();
    const bGain = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(245, time);
    body.frequency.exponentialRampToValueAtTime(118, time + 0.048);
    bGain.gain.setValueAtTime(0.11 * accent, time);
    bGain.gain.exponentialRampToValueAtTime(0.001, time + 0.085);
    body.connect(bGain);
    bGain.connect(dest);
    body.start(time);
    body.stop(time + 0.092);

    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1950, time);
    bp.Q.setValueAtTime(0.9, time);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.115 * accent, time);
    nGain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(dest);
    noise.start(time);
    noise.stop(time + 0.13);
  }

  private trigger8BitPerc(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    tone: 'rim' | 'tick' | 'tom',
    accent = 1
  ): void {
    // Classic 80s 8-bit video game percussion: rim-click, metallic tick, or low 8-bit tom hit
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (tone === 'tom') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(185, time);
      osc.frequency.exponentialRampToValueAtTime(98, time + 0.065);
      gain.gain.setValueAtTime(0.105 * accent, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + 0.11);
      return;
    }

    osc.type = 'square';
    const startF = tone === 'rim' ? 840 : 1280;
    const endF = tone === 'rim' ? 520 : 880;
    const dur = tone === 'rim' ? 0.028 : 0.02;
    osc.frequency.setValueAtTime(startF, time);
    osc.frequency.exponentialRampToValueAtTime(endF, time + dur);
    gain.gain.setValueAtTime((tone === 'rim' ? 0.042 : 0.026) * accent, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.008);
  }

  private trigger8BitHorn(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    midi: number,
    dur: number,
    vol: number
  ): void {
    // Authentic 1980s 8-bit brass horn stab: detuned dual square + warm low-passed sawtooth bite
    const freq = midiToFreq(midi);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1750, time);
    filter.frequency.exponentialRampToValueAtTime(920, time + dur);
    filter.Q.setValueAtTime(1.4, time);

    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.001, time);
    bus.gain.linearRampToValueAtTime(vol, time + 0.014);
    bus.gain.setValueAtTime(vol * 0.86, time + Math.min(dur * 0.6, 0.12));
    bus.gain.exponentialRampToValueAtTime(0.001, time + dur);
    filter.connect(bus);
    bus.connect(dest);

    const oscA = ctx.createOscillator();
    oscA.type = 'square';
    oscA.frequency.setValueAtTime(freq, time);
    oscA.detune.setValueAtTime(-6, time);
    oscA.connect(filter);
    oscA.start(time);
    oscA.stop(time + dur + 0.015);

    const oscB = ctx.createOscillator();
    oscB.type = 'sawtooth';
    oscB.frequency.setValueAtTime(freq, time);
    oscB.detune.setValueAtTime(6, time);
    const bGain = ctx.createGain();
    bGain.gain.setValueAtTime(0.55, time);
    oscB.connect(bGain);
    bGain.connect(filter);
    oscB.start(time);
    oscB.stop(time + dur + 0.015);
  }

  private scheduleStep(ctx: AudioContext, stepIdx: number, time: number): void {
    const dest = this.getBgmBus(ctx);
    const stepInBar = stepIdx % 16;
    const bar = Math.floor(stepIdx / 16) % 16;
    const section = Math.floor(bar / 4); // 0=Raw Beat+Horn, 1=Horn+Perc Pocket, 2=Full Groove, 3=Heavy Hook
    const stepInTwoBars = stepIdx % 32;
    const isPhraseEnd = bar % 4 === 3;

    const downbeatRoot = BAR_BASS_DOWNBEAT[bar];
    const syncRoot = BAR_BASS_SYNCOPATED[bar];

    // 1) Exact Beast Mode Drum Pattern: BOOM (0) ... BOOM (3) ... [space] ... CLAP+SNARE (8) ... BOOM (12) BOOM (14)
    if (stepInBar === 0) {
      this.trigger8BitKick(ctx, dest, time, downbeatRoot, 0.34, 1.0);
    } else if (stepInBar === 3) {
      this.trigger8BitKick(ctx, dest, time, syncRoot, 0.3, 0.94);
    } else if (stepInBar === 12) {
      this.trigger8BitKick(ctx, dest, time, downbeatRoot, 0.22, 0.95);
    } else if (stepInBar === 14) {
      this.trigger8BitKick(ctx, dest, time, downbeatRoot, 0.2, 0.9);
    }

    // 2) Crisp 8-Bit Snare + Layered Arena Handclap on Beat 3 (step 8) + tight ghost snares & bar-end fills
    if (stepInBar === 8) {
      this.trigger8BitSnare(ctx, dest, time, 1.0);
      this.trigger8BitClap(ctx, dest, time, 1.0);
    } else if (stepInBar === 6 && (section >= 1 || bar % 2 === 1)) {
      // Subtle syncopated ghost snare leading into the big beat-3 crack
      this.trigger8BitSnare(ctx, dest, time, 0.36);
    } else if (stepInBar === 10 && section >= 2 && bar % 2 === 1) {
      // Light bounce snare answer in the open pocket after the clap
      this.trigger8BitSnare(ctx, dest, time, 0.34);
    }

    // Classic 80s video game snare + clap turnaround at the end of every 4-bar phrase
    if (isPhraseEnd) {
      if (stepInBar === 11) {
        this.trigger8BitClap(ctx, dest, time, 0.68);
      } else if (stepInBar === 13) {
        this.trigger8BitSnare(ctx, dest, time, 0.65);
      } else if (stepInBar === 15) {
        this.trigger8BitSnare(ctx, dest, time, 0.82);
        if (bar === 15) {
          this.trigger8BitSnare(ctx, dest, time + STEP_DUR * 0.5, 0.72);
        }
      }
    }

    // 3) Clean 80s 8-Bit Percussion Pattern (crisp hats + rim-clicks + occasional low tom)
    // Rides the pocket cleanly between kicks and the beat-3 clap without cluttering the mix
    if (stepInBar === 2 || stepInBar === 5 || stepInBar === 10) {
      this.trigger8BitPerc(ctx, dest, time, 'rim', stepInBar === 5 ? 0.85 : 0.72);
    } else if (stepInBar === 7 || (section >= 1 && stepInBar === 13)) {
      this.trigger8BitPerc(ctx, dest, time, 'tick', 0.78);
    } else if (stepInBar === 11 && !isPhraseEnd && bar % 2 === 1) {
      this.trigger8BitPerc(ctx, dest, time, 'tom', 0.8);
    }

    // Crisp 8-bit hi-hat pattern (simple 8th-note pocket + open hat lift on step 15 into Beat 1)
    if (stepInBar % 2 === 0) {
      this.trigger8BitHat(ctx, dest, time, false, stepInBar === 8 ? 0.024 : 0.03);
    } else if (stepInBar === 15) {
      this.trigger8BitHat(ctx, dest, time, !isPhraseEnd, 0.038);
    } else if (section >= 2 && (stepInBar === 3 || stepInBar === 11)) {
      this.trigger8BitHat(ctx, dest, time, false, 0.02);
    }

    // 4) Iconic 8-Bit Brass Horn Stabs (simple, menacing 80s game horn hits with lots of space)
    const [hornRoot, hornHarm] = BAR_HORN_DOWNBEAT[bar];
    const hornNote =
      section === 0 || section === 2
        ? HORN_MOTIF_A_32[stepInTwoBars]
        : HORN_MOTIF_B_32[stepInTwoBars];

    if (stepInBar === 0) {
      // Big Beat-1 brass horn blast (two-note power horn)
      this.trigger8BitHorn(ctx, dest, time, hornRoot, 0.3, 0.044);
      this.trigger8BitHorn(ctx, dest, time, hornHarm, 0.26, 0.028);
    } else if (hornNote > 0) {
      const isShortPunch = stepInBar === 3 || stepInBar === 6;
      const dur = isShortPunch ? 0.16 : 0.22;
      const vol = isShortPunch ? 0.038 : 0.042;
      this.trigger8BitHorn(ctx, dest, time, hornNote, dur, vol);
      if (section === 3 && (stepInBar === 10 || stepInBar === 12)) {
        // Subtle octave reinforcement on the final 4-bar brass hook
        this.trigger8BitHorn(ctx, dest, time, hornNote - 12, dur, 0.022);
      }
    }
  }

  // --- Track 2 Scheduler: Classic Arcade 8-Bit Beat (Story Mode Street & Sub-Boss Mix) ---
  private scheduleClassicArcadeStep(
    ctx: AudioContext,
    stepIdx: number,
    time: number
  ): void {
    const dest = this.getBgmBus(ctx);
    const stepInBar = stepIdx % 16;
    const bar = Math.floor(stepIdx / 16) % 16;
    const section = Math.floor(bar / 4);
    const stepInTwoBars = stepIdx % 32;

    const bassRoot =
      stepInBar < 8 ? CLASSIC_BASS_PRIMARY[bar] : CLASSIC_BASS_SECOND_HALF[bar];

    if (stepInBar === 0) {
      this.trigger8BitKick(ctx, dest, time, bassRoot, 0.34, 1.0);
    } else if (stepInBar === 3) {
      this.trigger8BitKick(ctx, dest, time, bassRoot, 0.14, 0.78);
    } else if (stepInBar === 4) {
      this.trigger8BitKick(ctx, dest, time, bassRoot - 1, 0.38, 0.94);
    } else if (stepInBar === 12) {
      this.trigger8BitKick(ctx, dest, time, bassRoot, 0.24, 0.92);
    } else if (stepInBar === 14) {
      this.trigger8BitKick(ctx, dest, time, bassRoot, 0.22, 0.85);
    }

    if ((section === 2 || section === 3) && (stepInBar === 6 || stepInBar === 10)) {
      this.trigger8BitPulse(ctx, dest, time, bassRoot + 24, 0.1, 0.04, 'triangle');
    }

    if (stepInBar === 8) {
      this.trigger8BitClap(ctx, dest, time, 1.0);
    }
    if (bar === 15 && stepInBar >= 12) {
      this.trigger8BitClap(ctx, dest, time, 0.62 + (stepInBar - 12) * 0.12);
      if (stepInBar >= 14) {
        this.trigger8BitClap(ctx, dest, time + STEP_DUR * 0.5, 0.72);
      }
    }

    if (section === 0) {
      if (stepInBar === 15) {
        this.trigger8BitHat(ctx, dest, time, true, 0.042);
      } else if (stepInBar === 2 || stepInBar === 6 || stepInBar === 10) {
        this.trigger8BitHat(ctx, dest, time, false, 0.022);
      }
    } else if (section === 1) {
      if (stepInBar % 2 === 0) {
        this.trigger8BitHat(ctx, dest, time, stepInBar === 14, 0.032);
      }
      if (stepInBar === 15) {
        this.trigger8BitHat(ctx, dest, time, false, 0.028);
      }
    } else {
      const accentHat = stepInBar % 2 === 0 ? 0.034 : 0.02;
      this.trigger8BitHat(ctx, dest, time, stepInBar === 14, accentHat);
      if (stepInBar === 11 || (bar % 2 === 1 && stepInBar === 15)) {
        this.trigger8BitHat(ctx, dest, time + STEP_DUR * 0.5, false, 0.024);
      }
    }

    const [chordA, chordB] = CLASSIC_CHORDS[bar];
    if (stepInBar === 0 || (stepInBar === 4 && bar % 2 === 1)) {
      const stabDur = stepInBar === 0 ? 0.28 : 0.18;
      this.trigger8BitPulse(ctx, dest, time, chordA, stabDur, 0.036, 'sawtooth', -5);
      this.trigger8BitPulse(ctx, dest, time, chordB, stabDur, 0.028, 'square', 5);
    }

    if (section === 0) {
      const note = CLASSIC_HOOK_A_32[stepInTwoBars];
      if (note > 0) {
        const isPunchStab = stepInBar === 0 || stepInBar === 8 || stepInBar === 12;
        const dur = isPunchStab ? 0.22 : 0.14;
        this.trigger8BitPulse(ctx, dest, time, note, dur, 0.044, 'square');
        if (isPunchStab) {
          this.trigger8BitPulse(ctx, dest, time + STEP_DUR * 3, note, 0.14, 0.015, 'square');
        }
      }
    } else if (section === 1) {
      const chime = CLASSIC_CHIME_B_32[stepInTwoBars];
      if (chime > 0) {
        this.trigger8BitPulse(ctx, dest, time, chime, 0.2, 0.032, 'square', 4);
        this.trigger8BitPulse(ctx, dest, time + STEP_DUR * 2, chime, 0.14, 0.012, 'triangle');
      }
      if (stepInBar === 0 || stepInBar === 8) {
        this.trigger8BitPulse(
          ctx,
          dest,
          time,
          stepInBar === 0 ? 61 : 62,
          0.18,
          0.03,
          'square'
        );
      }
    } else if (section === 2) {
      const note = CLASSIC_VERSE_32[stepInTwoBars];
      if (note > 0) {
        this.trigger8BitPulse(ctx, dest, time, note, 0.13, 0.038, 'square');
        if (stepInBar === 6 || stepInBar === 12) {
          this.trigger8BitPulse(ctx, dest, time, note + 12, 0.11, 0.018, 'square', -4);
        }
      }
    } else {
      const note = CLASSIC_CLIMAX_32[stepInTwoBars];
      if (note > 0) {
        this.trigger8BitPulse(ctx, dest, time, note, 0.18, 0.044, 'square');
        this.trigger8BitPulse(ctx, dest, time, note - 12, 0.16, 0.022, 'sawtooth', 6);
        if (stepInBar === 0 || stepInBar === 8) {
          this.trigger8BitPulse(ctx, dest, time + STEP_DUR * 2, note, 0.13, 0.014, 'square');
        }
      }
    }
  }

  // --- Pure NES 8-Bit Conga Hand-Drum Voice (Low Tumba / Mid Conga / High Slap) ---

  private trigger8BitConga(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    tone: 'low' | 'mid' | 'slap',
    accent = 1
  ): void {
    // Classic retro beat-'em-up 8-bit conga: resonant triangle pitch-bend body + subtle skin tap
    const startFreq = tone === 'low' ? 192 : tone === 'mid' ? 268 : 372;
    const endFreq = tone === 'low' ? 132 : tone === 'mid' ? 196 : 276;
    const dur = tone === 'low' ? 0.15 : tone === 'mid' ? 0.12 : 0.082;
    const vol = (tone === 'low' ? 0.115 : tone === 'mid' ? 0.095 : 0.082) * accent;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(endFreq, time + 0.032);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.012);

    // Subtle crisp skin-slap transient on slap & mid hits
    if (tone === 'slap' || tone === 'mid') {
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(tone === 'slap' ? 1900 : 1250, time);
      bp.Q.setValueAtTime(2.2, time);
      const nGain = ctx.createGain();
      const nDur = tone === 'slap' ? 0.028 : 0.018;
      nGain.gain.setValueAtTime((tone === 'slap' ? 0.048 : 0.022) * accent, time);
      nGain.gain.exponentialRampToValueAtTime(0.001, time + nDur);
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(dest);
      noise.start(time);
      noise.stop(time + nDur + 0.008);
    }
  }

  // --- Track 2 Scheduler: Simple 8-Bit Conga Street Groove (Beat 'Em Up Rounds 2, 5, 8) ---
  private scheduleStreetCongaStep(
    ctx: AudioContext,
    stepIdx: number,
    time: number
  ): void {
    const dest = this.getBgmBus(ctx);
    const stepInBar = stepIdx % 16;
    const bar = Math.floor(stepIdx / 16) % 16;
    const section = Math.floor(bar / 4); // 0=Conga Walk, 1=Street Hook, 2=Block Groove, 3=Turnaround
    const stepInTwoBars = stepIdx % 32;
    const bassRoot = CONGA_BASS_BARS[bar];
    const isFillBar = bar % 4 === 3;

    // 1) Simple, warm half-time kick & bass pocket (same laid-back feel as original beat, never heavy)
    if (stepInBar === 0) {
      this.trigger8BitKick(ctx, dest, time, bassRoot, 0.3, 0.9);
    } else if (stepInBar === 6) {
      this.trigger8BitKick(ctx, dest, time, bassRoot, 0.2, 0.72);
    } else if (stepInBar === 10) {
      this.trigger8BitKick(ctx, dest, time, bassRoot + (bar % 2 === 1 ? 2 : 0), 0.24, 0.84);
    } else if (stepInBar === 14 && section >= 2) {
      this.trigger8BitKick(ctx, dest, time, bassRoot, 0.16, 0.68);
    }

    // Gentle walking triangle bass notes between kicks for an easy street bounce
    if (stepInBar === 4 || stepInBar === 12) {
      this.trigger8BitPulse(
        ctx,
        dest,
        time,
        bassRoot + (stepInBar === 12 ? 19 : 12),
        0.13,
        0.042,
        'triangle'
      );
    }

    // 2) Crisp relaxed beat-3 handclap (half-time pocket matching original beat's cool feel)
    if (stepInBar === 8) {
      this.trigger8BitClap(ctx, dest, time, 0.85);
    }

    // 3) Signature 8-Bit Conga Tumbao Percussion Pocket + Bar-4 Conga Fill!
    if (isFillBar && stepInBar >= 12) {
      if (stepInBar === 12) {
        this.trigger8BitConga(ctx, dest, time, 'slap', 1.0);
      } else if (stepInBar === 13) {
        this.trigger8BitConga(ctx, dest, time, 'mid', 0.95);
      } else if (stepInBar === 14) {
        this.trigger8BitConga(ctx, dest, time, 'low', 1.0);
      } else if (stepInBar === 15) {
        this.trigger8BitConga(ctx, dest, time, 'low', 0.88);
      }
    } else if (stepInBar === 2) {
      this.trigger8BitConga(ctx, dest, time, 'slap', 0.78);
    } else if (stepInBar === 3) {
      this.trigger8BitConga(ctx, dest, time, 'mid', 0.88);
    } else if (stepInBar === 6) {
      this.trigger8BitConga(ctx, dest, time, 'low', 0.92);
    } else if (stepInBar === 10) {
      this.trigger8BitConga(ctx, dest, time, 'slap', 0.92);
    } else if (stepInBar === 11) {
      this.trigger8BitConga(ctx, dest, time, 'mid', 0.84);
    } else if (stepInBar === 14) {
      this.trigger8BitConga(ctx, dest, time, 'low', 0.94);
    } else if (stepInBar === 15 && bar % 2 === 1) {
      this.trigger8BitConga(ctx, dest, time, 'mid', 0.76);
    }

    // 4) Soft steady 8th-note shaker hi-hat in background
    if (stepInBar % 2 === 0) {
      this.trigger8BitHat(ctx, dest, time, stepInBar === 14 && section >= 1, 0.018);
    }

    // 5) Soft background 8-bit chord pad on bar downbeat (no harsh sawtooth)
    const [chordA, chordB] = CONGA_CHORDS[bar];
    if (stepInBar === 0) {
      this.trigger8BitPulse(ctx, dest, time, chordA, 0.28, 0.024, 'triangle');
      this.trigger8BitPulse(ctx, dest, time, chordB, 0.24, 0.018, 'square', 3);
    }

    // 6) Simple, spacious background 8-bit melody (plenty of rests so it never crowds gameplay)
    const motif =
      section === 0
        ? CONGA_INTRO_CALL_32
        : section === 1
        ? CONGA_WALK_HOOK_32
        : section === 2
        ? CONGA_GROOVE_RESP_32
        : CONGA_TURNAROUND_32;
    const note = motif[stepInTwoBars];
    if (note > 0) {
      const wave: OscillatorType = section === 0 ? 'triangle' : 'square';
      const vol = section === 0 ? 0.036 : 0.028;
      this.trigger8BitPulse(ctx, dest, time, note, 0.17, vol, wave);
      if (section >= 2 && (stepInBar === 0 || stepInBar === 8)) {
        this.trigger8BitPulse(
          ctx,
          dest,
          time + CONGA_STEP_DUR * 2,
          note,
          0.12,
          0.011,
          'triangle'
        );
      }
    }
  }

  private clearActiveTrackPlayback(): void {
    if (this.bgmTimer !== null) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.bgmRotateTimer !== null) {
      clearTimeout(this.bgmRotateTimer);
      this.bgmRotateTimer = null;
    }
    if (this.sampleSource) {
      try {
        this.sampleSource.onended = null;
        this.sampleSource.stop();
        this.sampleSource.disconnect();
      } catch {
        // ignore if already stopped
      }
      this.sampleSource = null;
    }
    if (this.sampleGain) {
      try {
        this.sampleGain.disconnect();
      } catch {
        // ignore
      }
      this.sampleGain = null;
    }
  }

  private launchTrack(
    ctx: AudioContext,
    trackId: BgmTrackId,
    sessionId: number
  ): void {
    if (!this.bgmPlaying || this.muted || sessionId !== this.playSessionId) {
      return;
    }
    this.clearActiveTrackPlayback();
    this.currentTrackId = trackId;

    const bus = this.getBgmBus(ctx);
    bus.gain.cancelScheduledValues(ctx.currentTime);
    bus.gain.setValueAtTime(BGM_TARGET_GAIN, ctx.currentTime);

    if (BGM_SAMPLE_URLS[trackId]) {
      const startDecoded = (buffer: AudioBuffer) => {
        if (!this.bgmPlaying || this.muted || sessionId !== this.playSessionId) {
          return;
        }
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const gain = ctx.createGain();
        // Balanced against the procedural 8-bit chiptune beat and punch SFX (8-bit crushed tracks average -8.6 dB)
        const targetVol = 0.15;
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(targetVol, now + 0.08);

        src.connect(gain);
        gain.connect(bus);
        src.start(now);

        this.sampleSource = src;
        this.sampleGain = gain;

        // Rotate cleanly after 1 full cycle for ~60s beats or 2 loops for shorter ~24s beats
        const rotateDelayMs =
          buffer.duration >= 40
            ? Math.round(buffer.duration * 1000)
            : Math.max(16000, Math.round(buffer.duration * 2 * 1000));
        this.bgmRotateTimer = window.setTimeout(() => {
          if (!this.bgmPlaying || this.muted || sessionId !== this.playSessionId) {
            return;
          }
          if (this.sampleGain && this.ctx) {
            try {
              const t = this.ctx.currentTime;
              this.sampleGain.gain.cancelScheduledValues(t);
              this.sampleGain.gain.setValueAtTime(this.sampleGain.gain.value, t);
              this.sampleGain.gain.linearRampToValueAtTime(0.001, t + 0.16);
            } catch {
              // ignore
            }
          }
          this.bgmRotateTimer = window.setTimeout(() => {
            if (!this.bgmPlaying || this.muted || sessionId !== this.playSessionId || !this.ctx) {
              return;
            }
            const nextId = this.pickNextTrack();
            this.launchTrack(this.ctx, nextId, sessionId);
          }, 180);
        }, rotateDelayMs);
      };

      const cached = this.decodedSampleCache.get(trackId);
      if (cached && cached.sampleRate === ctx.sampleRate) {
        startDecoded(cached);
        return;
      }

      void this.getDecodedSample(ctx, trackId).then((decoded) => {
        if (!this.bgmPlaying || this.muted || sessionId !== this.playSessionId) {
          return;
        }
        if (decoded) {
          startDecoded(decoded);
        } else {
          // Graceful fallback if sample fails to load
          this.launchTrack(ctx, 'beast_mode_8bit', sessionId);
        }
      });
      return;
    }

    // Pure NES 8-bit procedural synthesizer tracks (loop seamlessly throughout the phase)
    const activeStepDur =
      trackId === 'street_conga_8bit' ? CONGA_STEP_DUR : STEP_DUR;
    this.step = 0;
    this.nextNoteTime = ctx.currentTime + 0.05;
    const scheduleAheadTime = 0.14;
    const scheduler = () => {
      if (!this.bgmPlaying || this.muted || !this.ctx || sessionId !== this.playSessionId) {
        return;
      }
      try {
        if (this.ctx.state === 'running') {
          const now = this.ctx.currentTime;
          // Clamp clock jump after tab backgrounding so we never burst-schedule hundreds of nodes
          if (now - this.nextNoteTime > 0.4) {
            this.nextNoteTime = now + 0.05;
          }
          let guard = 0;
          while (
            this.nextNoteTime < now + scheduleAheadTime &&
            guard < 8
          ) {
            const noteTime = Math.max(now, this.nextNoteTime);
            if (trackId === 'street_conga_8bit') {
              this.scheduleStreetCongaStep(this.ctx, this.step, noteTime);
            } else if (trackId === 'classic_arcade_8bit') {
              this.scheduleClassicArcadeStep(this.ctx, this.step, noteTime);
            } else {
              this.scheduleStep(this.ctx, this.step, noteTime);
            }
            this.nextNoteTime += activeStepDur;
            this.step++;
            if (this.step >= TOTAL_STEPS) {
              this.step = 0;
            }
            guard++;
          }
        }
      } catch {
        // Ignore transient mobile WebAudio scheduling errors
      }
      if (this.bgmPlaying && !this.muted && sessionId === this.playSessionId) {
        this.bgmTimer = window.setTimeout(scheduler, 25);
      }
    };

    scheduler();
  }

  public startMusic(trackId?: BgmTrackId): void {
    try {
      this.stopTitleMusic(0.18);
      if (this.muted || this.bgmPlaying) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      this.bgmPlaying = true;
      this.playSessionId += 1;
      const sessionId = this.playSessionId;

      let chosen: BgmTrackId;
      if (trackId) {
        chosen = trackId;
        const idx = BGM_PLAYLIST.indexOf(trackId);
        if (idx >= 0) this.lastTrackIndex = idx;
      } else {
        chosen = this.pickNextTrack();
      }

      this.launchTrack(ctx, chosen, sessionId);
    } catch {
      this.bgmPlaying = false;
    }
  }

  public switchToNextTrack(trackId?: BgmTrackId): void {
    if (this.muted) return;
    if (!this.bgmPlaying) {
      this.startMusic(trackId);
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playSessionId += 1;
    const sessionId = this.playSessionId;
    const chosen = trackId ?? this.pickNextTrack();
    if (trackId) {
      const idx = BGM_PLAYLIST.indexOf(trackId);
      if (idx >= 0) this.lastTrackIndex = idx;
    }
    this.launchTrack(ctx, chosen, sessionId);
  }

  public getCurrentTrackId(): BgmTrackId | null {
    return this.currentTrackId;
  }

  public isMusicPlaying(): boolean {
    return this.bgmPlaying;
  }

  public stopMusic(): void {
    this.bgmPlaying = false;
    this.playSessionId += 1;
    this.currentTrackId = null;
    this.clearActiveTrackPlayback();
    if (this.bgmGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.bgmGain.gain.cancelScheduledValues(now);
        this.bgmGain.gain.setTargetAtTime(0.0001, now, 0.02);
      } catch {
        // ignore if context closed
      }
    }
  }
}

export const arcadeAudio = new ArcadeAudio();
