import React from 'react';
import { Mic, Cpu, Radio, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  latencyMs: number;
  isOnAir: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ latencyMs, isOnAir }) => {
  return (
    <header className="bg-[#0D0D0D] border-b border-[#D4AF37]/30 px-4 py-3 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* App Title & Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center justify-center">
            <div className="w-full h-full bg-[#0D0D0D] rounded-[10px] flex items-center justify-center">
              <Mic className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-mono">
                vokal-MIXrsp
              </h1>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/40 font-mono">
                v1.0.0
              </span>
            </div>
            <p className="text-xs text-zinc-400 flex items-center gap-2 font-mono">
              <span className="text-amber-500 font-semibold">com.vokalmixrsp.app</span>
              <span>•</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Ultra-Low Latency DSP
              </span>
            </p>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border transition-all ${
            isOnAir 
              ? 'bg-red-950/80 text-red-400 border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.3)] animate-pulse' 
              : 'bg-zinc-900 text-zinc-400 border-zinc-700'
          }`}>
            <Radio className="w-3.5 h-3.5" />
            <span>{isOnAir ? 'ON AIR / MIC ACTIVE' : 'STANDBY'}</span>
          </div>

          <div className="flex items-center gap-1.5 bg-[#1A1A1A] text-amber-300 border border-[#D4AF37]/30 px-3 py-1 rounded-full text-xs font-mono shadow-inner">
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
            <span>Latency: ~{latencyMs}ms</span>
          </div>
        </div>

      </div>
    </header>
  );
};
