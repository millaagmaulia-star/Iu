import { KaraokeSong, EffectPreset, BufferOption } from '../types';

export const MOCK_BUFFER_OPTIONS: BufferOption[] = [
  { id: 'ultra-low', name: 'Ultra-Low', frames: 128, latencyMs: 5.8, description: 'Direct HAL pipeline (Best for modern devices)' },
  { id: 'low', name: 'Low', frames: 256, latencyMs: 11.6, description: 'Balanced real-time performance' },
  { id: 'normal', name: 'Normal', frames: 512, latencyMs: 23.2, description: 'Standard stable audio buffer' },
  { id: 'safe', name: 'Safe / Anti-Krek', frames: 1024, latencyMs: 46.4, description: 'Prevents buffer underruns on older hardware' },
];

export const DEFAULT_PRESETS: EffectPreset[] = [
  { id: 'reverb', name: 'REVERB', icon: 'Sparkles', reverb: 75, pingPong: 20, harmony: 10, noiseGate: -35, gain: 6, color: 'from-amber-500 to-yellow-600', description: 'Wide cathedral acoustic space' },
  { id: 'ping-pong', name: 'PING-PONG', icon: 'RefreshCw', reverb: 40, pingPong: 85, harmony: 15, noiseGate: -38, gain: 5, color: 'from-yellow-500 to-amber-400', description: 'Stereo alternating delay effect' },
  { id: 'harmony', name: 'HARMONY', icon: 'Mic2', reverb: 50, pingPong: 30, harmony: 90, noiseGate: -35, gain: 7, color: 'from-amber-400 to-orange-500', description: 'Dual voice pitch-shifted layer' },
  { id: 'echo-max', name: 'ECHO MAX', icon: 'Volume2', reverb: 60, pingPong: 95, harmony: 30, noiseGate: -40, gain: 6, color: 'from-yellow-400 to-amber-600', description: 'Deep stadium slapback echo' },
  { id: 'konser', name: 'KONSER', icon: 'Music', reverb: 90, pingPong: 50, harmony: 40, noiseGate: -32, gain: 8, color: 'from-amber-600 to-yellow-500', description: 'Massive live arena atmosphere' },
  { id: 'studio', name: 'STUDIO', icon: 'Sliders', reverb: 25, pingPong: 10, harmony: 5, noiseGate: -42, gain: 5, color: 'from-yellow-600 to-amber-500', description: 'Clean professional vocal chain' },
  { id: 'deep', name: 'DEEP', icon: 'Radio', reverb: 45, pingPong: 40, harmony: 20, noiseGate: -30, gain: 9, color: 'from-amber-500 to-yellow-700', description: 'Rich deep cinematic broadcast' },
  { id: 'save-pad', name: 'SAVE PAD', icon: 'Save', reverb: 50, pingPong: 30, harmony: 20, noiseGate: -35, gain: 5, color: 'from-gray-700 to-zinc-800', description: 'Tap to save current custom settings' },
];

export const MOCK_KARAOKE_SONGS: KaraokeSong[] = [
  {
    id: '1',
    title: 'Sempurna - Andra & The BackBone (Acoustic Karaoke)',
    artist: 'Andra & The BackBone',
    duration: '4:25',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    youtubeId: 'dQw4w9WgXcQ',
    views: '12.4J+ ditonton'
  },
  {
    id: '2',
    title: 'Hati-Hati di Jalan - Tulus (Official Karaoke HD)',
    artist: 'Tulus',
    duration: '4:02',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&auto=format&fit=crop&q=80',
    youtubeId: 'L_LUpnjgPso',
    views: '45.8J+ ditonton'
  },
  {
    id: '3',
    title: 'Kisah Kasih di Sekolah - Chrisye (Karaoke No Vocal)',
    artist: 'Chrisye',
    duration: '4:18',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    youtubeId: 'kJQP7kiw5Fk',
    views: '8.9J+ ditonton'
  },
  {
    id: '4',
    title: 'Menghitung Hari - Krisdayanti (Karaoke High Quality)',
    artist: 'Krisdayanti',
    duration: '4:10',
    thumbnail: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&auto=format&fit=crop&q=80',
    youtubeId: '5qap5aO4i9A',
    views: '19.2J+ ditonton'
  },
  {
    id: '5',
    title: 'Akad - Payung Teduh (Karaoke Akustik)',
    artist: 'Payung Teduh',
    duration: '3:45',
    thumbnail: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80',
    youtubeId: '3JZ_D3ELwOQ',
    views: '32.1J+ ditonton'
  },
  {
    id: '6',
    title: 'Zona Nyaman - Fourtwnty (Karaoke Version)',
    artist: 'Fourtwnty',
    duration: '4:05',
    thumbnail: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop&q=80',
    youtubeId: 'YQHsXMglC9A',
    views: '21.5J+ ditonton'
  },
  {
    id: '7',
    title: 'Cintaku - Chrisye (Karaoke Klasik)',
    artist: 'Chrisye',
    duration: '4:30',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
    youtubeId: '2Vv-BfVoq4g',
    views: '15.7J+ ditonton'
  },
  {
    id: '8',
    title: 'Separuh Nafas - Dewa 19 (Rock Karaoke Live)',
    artist: 'Dewa 19',
    duration: '5:01',
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    youtubeId: '9bZkp7q19f0',
    views: '55.3J+ ditonton'
  }
];
