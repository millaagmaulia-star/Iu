export interface KaraokeSong {
  id: string;
  title: string;
  artist: string;
  duration: string;
  thumbnail: string;
  youtubeId: string;
  views: string;
}

export type AppStateMode = 'browsing' | 'performance';

export type BufferLatencyMode = 'ultra-low' | 'low' | 'normal' | 'safe';

export interface BufferOption {
  id: BufferLatencyMode;
  name: string;
  frames: number;
  latencyMs: number;
  description: string;
}

export interface EffectPreset {
  id: string;
  name: string;
  icon: string;
  reverb: number; // 0 - 100
  pingPong: number; // 0 - 100
  harmony: number; // 0 - 100
  noiseGate: number; // -60 to 0 dB
  gain: number; // 0 to 20 dB
  color: string;
  description: string;
}

export interface AppSettings {
  micGain: number; // 0 to 100
  musicVolume: number; // 0 to 100
  reverb: number; // 0 to 100
  pingPong: number; // 0 to 100
  harmony: number; // 0 to 100
  noiseGate: number; // -50 to 0 dB
  bufferMode: BufferLatencyMode;
  isToneFlat: boolean;
  isMicMuted: boolean;
  isOnAirActive: boolean;
  isScreenLocked: boolean;
}
