import React from 'react';
import { Sliders, X, Cpu, Volume2, Sparkles, RefreshCw, Mic, ShieldAlert, GripHorizontal } from 'lucide-react';
import { AppSettings, BufferLatencyMode } from '../types';
import { MOCK_BUFFER_OPTIONS } from '../data/mockKaraoke';

interface EffectSlidersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onRestartEngine: () => void;
}

export const EffectSlidersDrawer: React.FC<EffectSlidersDrawerProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onRestartEngine,
}) => {
  if (!isOpen) return null;

  return (
    <div className="w-full bg-[#121212] border-t-2 border-[#D4AF37] rounded-t-2xl shadow-[0_-10px_30px_rgba(212,175,55,0.25)] flex flex-col my-3 transition-all duration-300">
      
      {/* Draggable Divider Handle */}
      <div className="w-full flex items-center justify-center py-1.5 bg-[#1A1A1A] border-b border-[#D4AF37]/30 cursor-row-resize">
        <GripHorizontal className="w-5 h-5 text-amber-400 animate-pulse" />
        <span className="text-[10px] font-mono text-amber-300 ml-2 tracking-wider">
          SPLIT-SCREEN SETTINGS PANEL (Tarik/Slide untuk Mengatur)
        </span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#D4AF37]/20 bg-[#161616]">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs sm:text-sm font-bold text-amber-300 font-mono tracking-wide">
            Pengaturan DSP, Efek Vokal & Latency
          </h3>
        </div>
        <button
          onClick={onClose}
          className="flex items-center gap-1 px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-mono rounded-lg border border-amber-500/40 transition-all"
        >
          <X className="w-4 h-4" />
          <span>Tutup Panel</span>
        </button>
      </div>

      {/* Body - Scrollable Sliders */}
      <div className="p-4 overflow-y-auto space-y-4 max-h-[50vh] scrollbar-thin scrollbar-thumb-amber-500/30">
        
        {/* Buffer Latency Selector */}
        <div className="bg-[#1A1A1A] p-3 rounded-xl border border-amber-500/30">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-amber-400" /> Buffer Size & Latency Mode
            </label>
            <button
              onClick={onRestartEngine}
              className="text-[10px] bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-2.5 py-1 rounded border border-amber-500/40 font-mono transition-all"
            >
              Restart Engine
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {MOCK_BUFFER_OPTIONS.map((buf) => {
              const isSelected = settings.bufferMode === buf.id;
              return (
                <button
                  key={buf.id}
                  onClick={() => onUpdateSettings({ bufferMode: buf.id })}
                  className={`flex flex-col items-start p-2 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                      : 'bg-black/40 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <span className="text-xs font-bold font-mono">{buf.name}</span>
                  <span className="text-[10px] font-mono text-amber-400 mt-0.5">~{buf.latencyMs}ms ({buf.frames}f)</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          {/* Reverb Slider */}
          <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#D4AF37]/20">
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Reverb Room Size
              </span>
              <span className="text-amber-400 font-bold">{settings.reverb}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.reverb}
              onChange={(e) => onUpdateSettings({ reverb: Number(e.target.value) })}
              className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Ping-Pong Delay Slider */}
          <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#D4AF37]/20">
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" /> Ping-Pong Delay / Echo
              </span>
              <span className="text-amber-400 font-bold">{settings.pingPong}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.pingPong}
              onChange={(e) => onUpdateSettings({ pingPong: Number(e.target.value) })}
              className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Harmony Pitch Slider */}
          <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#D4AF37]/20">
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-amber-400" /> Vocal Harmony Layer
              </span>
              <span className="text-amber-400 font-bold">{settings.harmony}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.harmony}
              onChange={(e) => onUpdateSettings({ harmony: Number(e.target.value) })}
              className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Noise Gate Threshold */}
          <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#D4AF37]/20">
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Noise Gate Threshold
              </span>
              <span className="text-amber-400 font-bold">{settings.noiseGate} dB</span>
            </div>
            <input
              type="range"
              min="-50"
              max="0"
              value={settings.noiseGate}
              onChange={(e) => onUpdateSettings({ noiseGate: Number(e.target.value) })}
              className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Mic Gain */}
          <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#D4AF37]/20">
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-amber-400" /> Mic Input Gain
              </span>
              <span className="text-amber-400 font-bold">{settings.micGain}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.micGain}
              onChange={(e) => onUpdateSettings({ micGain: Number(e.target.value) })}
              className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Music Volume */}
          <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#D4AF37]/20">
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-amber-400" /> YouTube Music Volume
              </span>
              <span className="text-amber-400 font-bold">{settings.musicVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.musicVolume}
              onChange={(e) => onUpdateSettings({ musicVolume: Number(e.target.value) })}
              className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

        </div>

      </div>

    </div>
  );
};
