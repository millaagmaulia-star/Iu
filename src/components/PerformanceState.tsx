import React, { useState } from 'react';
import { ArrowLeft, Sparkles, VolumeX, Radio, Lock, Unlock, Sliders, Play, Pause, Music, Mic, RefreshCw } from 'lucide-react';
import { KaraokeSong, AppSettings, EffectPreset } from '../types';
import { WaveformVisualizer } from './WaveformVisualizer';
import { PresetPads } from './PresetPads';
import { EffectSlidersDrawer } from './EffectSlidersDrawer';

interface PerformanceStateProps {
  song: KaraokeSong;
  onBackToSearch: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  presets: EffectPreset[];
  activePresetId: string;
  onSelectPreset: (preset: EffectPreset) => void;
  onSavePreset: () => void;
  onRestartEngine: () => void;
}

export const PerformanceState: React.FC<PerformanceStateProps> = ({
  song,
  onBackToSearch,
  settings,
  onUpdateSettings,
  presets,
  activePresetId,
  onSelectPreset,
  onSavePreset,
  onRestartEngine,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(true);

  return (
    <div className="flex flex-col h-full bg-[#0D0D0D] text-white max-w-6xl mx-auto w-full relative overflow-y-auto">
      
      {/* Screen Lock Overlay Warning if Locked */}
      {settings.isScreenLocked && (
        <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mb-4 text-amber-400">
            <Lock className="w-8 h-8 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-amber-300 font-mono mb-2">Layar Dikunci (Screen Lock Active)</h3>
          <p className="text-xs text-zinc-400 max-w-xs mb-6">
            Sentuhan layar dinonaktifkan untuk mencegah kesalahan saat memegang HP di panggung live.
          </p>
          <button
            onClick={() => onUpdateSettings({ isScreenLocked: false })}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold rounded-xl text-sm shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            <Unlock className="w-4 h-4" /> Buka Kunci Layar (Tekan 2 Detik)
          </button>
        </div>
      )}

      {/* Top Part: YouTube Video Player & Back Button (Permanent Split-Screen Top Half) */}
      <div className="bg-[#141414] border-b border-[#D4AF37]/30 p-3 sm:p-4 sticky top-0 z-20 shadow-md">
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          
          <div className="flex items-center justify-between">
            <button
              onClick={onBackToSearch}
              className="flex items-center gap-2 bg-[#1A1A1A] hover:bg-zinc-800 text-amber-300 px-3 py-1.5 rounded-xl text-xs font-mono border border-amber-500/30 transition-all shadow-md"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cari Lagu Lain</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span className="text-xs font-mono text-zinc-300 bg-black/50 px-3 py-1 rounded-full border border-zinc-800">
                Live Karaoke Session
              </span>
            </div>
          </div>

          {/* Video Player Box / Simulated YouTube Player */}
          <div className="relative w-full aspect-video sm:aspect-[21/8] bg-black rounded-xl overflow-hidden border border-[#D4AF37]/40 shadow-[0_0_25px_rgba(212,175,55,0.2)]">
            <div className="absolute inset-0">
              <img src={song.thumbnail} alt={song.title} className="w-full h-full object-cover opacity-60 filter blur-[1px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            {/* Mock Embedded YouTube Iframe / Visual Simulator */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                {isPlayingVideo ? (
                  <Music className="w-6 h-6 text-amber-400 animate-pulse" />
                ) : (
                  <Play className="w-6 h-6 text-amber-400 ml-1" />
                )}
              </div>
              <h3 className="text-xs sm:text-base font-bold text-amber-200 line-clamp-1 font-mono">
                {song.title}
              </h3>
              <p className="text-[11px] text-zinc-400 font-mono mt-0.5">{song.artist} • YouTube Karaoke HD</p>

              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-lg shadow transition-all"
                >
                  {isPlayingVideo ? <Pause className="w-3.5 h-3.5 fill-black" /> : <Play className="w-3.5 h-3.5 fill-black" />}
                  <span>{isPlayingVideo ? 'Jeda Musik' : 'Putar Musik'}</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Part (Stage Focus): Controls, Split-Screen Settings Panel, Waveform & Preset Pads */}
      <div className="flex-1 p-4 max-w-4xl mx-auto w-full flex flex-col gap-4">
        
        {/* Quick Stage Control Bar */}
        <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-3 shadow-inner">
          
          <div className="flex items-center gap-2 flex-wrap">
            {/* ON AIR Button */}
            <button
              onClick={() => onUpdateSettings({ isOnAirActive: !settings.isOnAirActive })}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-bold transition-all ${
                settings.isOnAirActive
                  ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse'
                  : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
              }`}
            >
              <Radio className="w-4 h-4" />
              <span>{settings.isOnAirActive ? 'ON AIR' : 'OFF AIR'}</span>
            </button>

            {/* TONE FLAT (SPEAK) Button */}
            <button
              onClick={() => onUpdateSettings({ isToneFlat: !settings.isToneFlat })}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-bold transition-all border ${
                settings.isToneFlat
                  ? 'bg-amber-500 text-black border-amber-400 shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                  : 'bg-[#121212] text-amber-300 border-[#D4AF37]/30'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{settings.isToneFlat ? 'TONE FLAT (SPEAK)' : 'EFFECTS ON'}</span>
            </button>

            {/* MUTE MIC Button */}
            <button
              onClick={() => onUpdateSettings({ isMicMuted: !settings.isMicMuted })}
              className={`p-2 rounded-lg border transition-all ${
                settings.isMicMuted
                  ? 'bg-red-900/60 text-red-400 border-red-500/50'
                  : 'bg-[#121212] text-amber-300 border-[#D4AF37]/30 hover:border-amber-400'
              }`}
              title={settings.isMicMuted ? 'Unmute Mic' : 'Mute Mic'}
            >
              {settings.isMicMuted ? <VolumeX className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Screen Lock Button */}
            <button
              onClick={() => onUpdateSettings({ isScreenLocked: true })}
              className="p-2 bg-[#121212] text-zinc-400 hover:text-amber-300 border border-zinc-700 rounded-lg transition-colors"
              title="Screen Lock"
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Toggle Split-Screen Effect Sliders */}
            <button
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              className={`flex items-center gap-1.5 px-3.5 py-2 font-bold text-xs rounded-lg transition-all border ${
                isDrawerOpen
                  ? 'bg-amber-500 text-black border-amber-400 shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                  : 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black border-amber-400 shadow'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>{isDrawerOpen ? 'Tutup Setting' : 'Atur Efek & Latency'}</span>
            </button>
          </div>

        </div>

        {/* Inline Split-Screen Effect Sliders Panel (Video stays visible at top) */}
        <EffectSlidersDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          settings={settings}
          onUpdateSettings={onUpdateSettings}
          onRestartEngine={onRestartEngine}
        />

        {/* Live Gold Waveform Visualizer */}
        <WaveformVisualizer isActive={settings.isOnAirActive && !settings.isMicMuted} noiseGateThreshold={settings.noiseGate} />

        {/* 8 Smart Preset Pads Grid */}
        <div className="flex-1 flex flex-col pb-6">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-mono text-zinc-400">Smart Preset Pads (One-Tap Recall & Config)</span>
            <span className="text-xs font-mono text-amber-400">Active: {presets.find(p => p.id === activePresetId)?.name || 'Custom'}</span>
          </div>

          <PresetPads
            presets={presets}
            activePresetId={activePresetId}
            onSelectPreset={onSelectPreset}
            onSavePreset={onSavePreset}
            onConfigurePreset={(preset) => {
              onSelectPreset(preset);
              setIsDrawerOpen(true);
            }}
          />
        </div>

      </div>

    </div>
  );
};
