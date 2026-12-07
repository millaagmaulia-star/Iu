import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SearchState } from './components/SearchState';
import { PerformanceState } from './components/PerformanceState';
import { KaraokeSong, AppSettings, EffectPreset, AppStateMode } from './types';
import { MOCK_KARAOKE_SONGS, DEFAULT_PRESETS } from './data/mockKaraoke';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [appStateMode, setAppStateMode] = useState<AppStateMode>('browsing');
  const [selectedSong, setSelectedSong] = useState<KaraokeSong>(MOCK_KARAOKE_SONGS[0]);
  
  const [presets, setPresets] = useState<EffectPreset[]>(DEFAULT_PRESETS);
  const [activePresetId, setActivePresetId] = useState<string>('reverb');

  const [settings, setSettings] = useState<AppSettings>({
    micGain: 75,
    musicVolume: 80,
    reverb: 75,
    pingPong: 20,
    harmony: 10,
    noiseGate: -35,
    bufferMode: 'ultra-low',
    isToneFlat: false,
    isMicMuted: false,
    isOnAirActive: true,
    isScreenLocked: false,
  });

  // Initialize Web Audio Engine on user interaction
  useEffect(() => {
    audioEngine.init(128).then(success => {
      if (success) {
        audioEngine.updateSettings({
          micGain: settings.micGain,
          reverb: settings.reverb,
          pingPong: settings.pingPong,
          harmony: settings.harmony,
          noiseGate: settings.noiseGate,
          isToneFlat: settings.isToneFlat,
          isMicMuted: settings.isMicMuted,
        });
      }
    });

    return () => {
      audioEngine.stop();
    };
  }, []);

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);

    audioEngine.updateSettings({
      micGain: updated.micGain,
      reverb: updated.reverb,
      pingPong: updated.pingPong,
      harmony: updated.harmony,
      noiseGate: updated.noiseGate,
      isToneFlat: updated.isToneFlat,
      isMicMuted: updated.isMicMuted,
    });
  };

  const handleSelectSong = (song: KaraokeSong) => {
    setSelectedSong(song);
    setAppStateMode('performance');
  };

  const handleSelectPreset = (preset: EffectPreset) => {
    setActivePresetId(preset.id);
    handleUpdateSettings({
      reverb: preset.reverb,
      pingPong: preset.pingPong,
      harmony: preset.harmony,
      noiseGate: preset.noiseGate,
      micGain: preset.gain * 10,
    });
  };

  const handleSavePreset = () => {
    const customPreset: EffectPreset = {
      id: 'custom-' + Date.now(),
      name: 'CUSTOM PAD',
      icon: 'Sliders',
      reverb: settings.reverb,
      pingPong: settings.pingPong,
      harmony: settings.harmony,
      noiseGate: settings.noiseGate,
      gain: Math.round(settings.micGain / 10),
      color: 'from-amber-400 to-yellow-600',
      description: 'Custom saved user preset'
    };

    setPresets(prev => prev.map(p => p.id === 'save-pad' ? customPreset : p));
    setActivePresetId(customPreset.id);
  };

  const handleRestartEngine = () => {
    const frames = settings.bufferMode === 'ultra-low' ? 128 :
                   settings.bufferMode === 'low' ? 256 :
                   settings.bufferMode === 'normal' ? 512 : 1024;
    audioEngine.stop();
    audioEngine.init(frames).then(() => {
      audioEngine.updateSettings({
        micGain: settings.micGain,
        reverb: settings.reverb,
        pingPong: settings.pingPong,
        harmony: settings.harmony,
        noiseGate: settings.noiseGate,
        isToneFlat: settings.isToneFlat,
        isMicMuted: settings.isMicMuted,
      });
    });
  };

  const getLatencyMs = () => {
    switch (settings.bufferMode) {
      case 'ultra-low': return 5.8;
      case 'low': return 11.6;
      case 'normal': return 23.2;
      case 'safe': return 46.4;
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col font-sans select-none">
      
      {/* Navbar */}
      <Navbar
        latencyMs={getLatencyMs()}
        isOnAir={settings.isOnAirActive}
      />

      {/* Main Content Body */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {appStateMode === 'browsing' ? (
          <SearchState
            onSelectSong={handleSelectSong}
            isOnAir={settings.isOnAirActive}
            setIsOnAir={(val) => handleUpdateSettings({ isOnAirActive: typeof val === 'function' ? val(settings.isOnAirActive) : val })}
            isToneFlat={settings.isToneFlat}
            setIsToneFlat={(val) => handleUpdateSettings({ isToneFlat: typeof val === 'function' ? val(settings.isToneFlat) : val })}
            isMicMuted={settings.isMicMuted}
            setIsMicMuted={(val) => handleUpdateSettings({ isMicMuted: typeof val === 'function' ? val(settings.isMicMuted) : val })}
          />
        ) : (
          <PerformanceState
            song={selectedSong}
            onBackToSearch={() => setAppStateMode('browsing')}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            presets={presets}
            activePresetId={activePresetId}
            onSelectPreset={handleSelectPreset}
            onSavePreset={handleSavePreset}
            onRestartEngine={handleRestartEngine}
          />
        )}
      </main>

    </div>
  );
}
