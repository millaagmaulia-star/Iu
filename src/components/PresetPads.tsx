import React from 'react';
import { Sparkles, RefreshCw, Mic2, Volume2, Music, Sliders, Radio, Save, Settings } from 'lucide-react';
import { EffectPreset } from '../types';

interface PresetPadsProps {
  presets: EffectPreset[];
  activePresetId: string;
  onSelectPreset: (preset: EffectPreset) => void;
  onSavePreset: () => void;
  onConfigurePreset: (preset: EffectPreset) => void;
}

export const PresetPads: React.FC<PresetPadsProps> = ({
  presets,
  activePresetId,
  onSelectPreset,
  onSavePreset,
  onConfigurePreset,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-300" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-amber-300" />;
      case 'Mic2': return <Mic2 className="w-5 h-5 text-amber-300" />;
      case 'Volume2': return <Volume2 className="w-5 h-5 text-amber-300" />;
      case 'Music': return <Music className="w-5 h-5 text-amber-300" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-amber-300" />;
      case 'Radio': return <Radio className="w-5 h-5 text-amber-300" />;
      case 'Save': return <Save className="w-5 h-5 text-amber-300" />;
      default: return <Sparkles className="w-5 h-5 text-amber-300" />;
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {presets.map((preset) => {
        const isActive = activePresetId === preset.id;
        const isSaveButton = preset.id === 'save-pad';

        return (
          <div
            key={preset.id}
            className={`relative group flex flex-col items-center justify-between p-3.5 rounded-xl border transition-all duration-200 ${
              isActive
                ? 'bg-gradient-to-br from-amber-500/30 via-yellow-600/20 to-amber-900/40 border-amber-400 shadow-[0_0_20px_rgba(212,175,55,0.4)] ring-2 ring-amber-400/50'
                : isSaveButton
                ? 'bg-zinc-900/90 hover:bg-zinc-800 border-zinc-700 hover:border-amber-500/50'
                : 'bg-[#1A1A1A] hover:bg-[#222222] border-[#D4AF37]/30 hover:border-amber-400/70 shadow-md'
            }`}
          >
            {/* Top row: Settings button on each pad */}
            <div className="w-full flex items-center justify-between mb-1">
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                isActive ? 'bg-amber-500 text-black font-bold' : 'bg-black/50 text-zinc-400'
              }`}>
                Pad
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onConfigurePreset(preset);
                  if (navigator.vibrate) navigator.vibrate(30);
                }}
                className="p-1.5 rounded-lg bg-black/60 hover:bg-amber-500 hover:text-black text-amber-400 border border-amber-500/30 transition-all shadow-sm"
                title={`Atur & Ubah Preset ${preset.name}`}
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Main Pad Clickable Area */}
            <div
              onClick={() => {
                if (isSaveButton) {
                  onSavePreset();
                } else {
                  onSelectPreset(preset);
                }
                if (navigator.vibrate) {
                  navigator.vibrate(40);
                }
              }}
              className="w-full flex flex-col items-center cursor-pointer py-1"
            >
              <div className={`p-2.5 rounded-lg mb-2 transition-transform group-hover:scale-110 ${
                isActive ? 'bg-amber-500/30 text-amber-300 shadow-[0_0_10px_rgba(212,175,55,0.5)]' : 'bg-black/40 text-amber-400'
              }`}>
                {getIcon(preset.icon)}
              </div>

              <span className={`text-xs font-bold font-mono tracking-wider ${
                isActive ? 'text-amber-200' : 'text-zinc-200'
              }`}>
                {preset.name}
              </span>

              <span className="text-[10px] text-zinc-400 mt-0.5 line-clamp-1 text-center font-mono">
                {preset.description}
              </span>
            </div>

            {isActive && (
              <span className="absolute top-2 left-2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(255,215,0,0.8)] animate-pulse" />
            )}
          </div>
        );
      })}
    </div>
  );
};
