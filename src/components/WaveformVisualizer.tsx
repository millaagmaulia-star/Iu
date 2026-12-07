import React, { useEffect, useRef } from 'react';
import { audioEngine } from '../utils/audioEngine';

interface WaveformVisualizerProps {
  isActive: boolean;
  noiseGateThreshold: number;
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({ isActive, noiseGateThreshold }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const dataArray = new Uint8Array(128);

    const render = () => {
      animationId = requestAnimationFrame(render);

      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);

      // Background gradient glow
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, 'rgba(212, 175, 55, 0.1)');
      grad.addColorStop(0.5, 'rgba(255, 215, 0, 0.25)');
      grad.addColorStop(1, 'rgba(212, 175, 55, 0.1)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      audioEngine.getWaveformData(dataArray);

      // Draw gold waveform bars or line
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#FFD700';
      ctx.shadowColor = '#D4AF37';
      ctx.shadowBlur = 12;

      ctx.beginPath();
      const sliceWidth = width / dataArray.length;
      let x = 0;

      for (let i = 0; i < dataArray.length; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        x += sliceWidth;
      }

      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Draw Noise Gate threshold line indicator
      const thresholdY = height * (1 - (Math.abs(noiseGateThreshold) / 60));
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, thresholdY);
      ctx.lineTo(width, thresholdY);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isActive, noiseGateThreshold]);

  return (
    <div className="relative w-full h-24 bg-[#0A0A0A] rounded-xl border border-[#D4AF37]/30 overflow-hidden shadow-[inset_0_0_15px_rgba(212,175,55,0.15)] flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-2 left-3 flex items-center gap-2 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <span className="text-[10px] tracking-wider font-mono text-amber-300/95 uppercase bg-black/60 px-2 py-0.5 rounded border border-amber-500/30">
          Live Gold Waveform {isActive ? '(Active)' : '(Standby)'}
        </span>
      </div>
      <div className="absolute bottom-2 right-3 pointer-events-none">
        <span className="text-[10px] font-mono text-amber-400/80 bg-black/60 px-2 py-0.5 rounded border border-amber-500/20">
          Threshold: {noiseGateThreshold}dB
        </span>
      </div>
    </div>
  );
};
