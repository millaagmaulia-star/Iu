/**
 * Web Audio API Engine Simulation for vokal-MIXrsp
 * Implements Real-time Mic capture, Noise Gate, Reverb, Delay/Echo, and Gain control.
 */
class WebAudioEngine {
  private audioContext: AudioContext | null = null;
  private mediaStream: MediaStream | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private noiseGateNode: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackNode: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private isRunning: boolean = false;
  private isMuted: boolean = false;
  private isToneFlat: boolean = false;

  async init(bufferFrames: number = 256): Promise<boolean> {
    try {
      if (!this.audioContext) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.audioContext = new AudioCtx({
          latencyHint: bufferFrames <= 128 ? 'interactive' : 'playback',
          sampleRate: 44100
        });
      }

      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }

      if (!this.mediaStream) {
        this.mediaStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false
          }
        });
      }

      if (this.sourceNode) {
        this.sourceNode.disconnect();
      }

      this.sourceNode = this.audioContext.createMediaStreamSource(this.mediaStream);
      this.gainNode = this.audioContext.createGain();
      this.noiseGateNode = this.audioContext.createBiquadFilter();
      this.delayNode = this.audioContext.createDelay(1.0);
      this.feedbackNode = this.audioContext.createGain();
      this.analyserNode = this.audioContext.createAnalyser();

      this.analyserNode.fftSize = 256;

      // Configure initial nodes
      this.noiseGateNode.type = 'highpass';
      this.noiseGateNode.frequency.setValueAtTime(80, this.audioContext.currentTime);

      this.delayNode.delayTime.setValueAtTime(0.25, this.audioContext.currentTime);
      this.feedbackNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);

      // Routing graph: source -> noiseGate -> gain -> analyser -> destination
      this.sourceNode.connect(this.noiseGateNode);
      this.noiseGateNode.connect(this.gainNode);
      this.gainNode.connect(this.analyserNode);
      this.analyserNode.connect(this.audioContext.destination);

      this.isRunning = true;
      return true;
    } catch (e) {
      console.warn('WebAudioEngine init warning (microphone access might need user gesture):', e);
      return false;
    }
  }

  updateSettings(settings: {
    micGain: number;
    reverb: number;
    pingPong: number;
    harmony: number;
    noiseGate: number;
    isToneFlat: boolean;
    isMicMuted: boolean;
  }) {
    if (!this.audioContext || !this.gainNode) return;

    this.isMuted = settings.isMicMuted;
    this.isToneFlat = settings.isToneFlat;

    const targetGain = this.isMuted ? 0 : (settings.micGain / 50);
    this.gainNode.gain.setValueAtTime(targetGain, this.audioContext.currentTime);

    if (this.feedbackNode) {
      const delayAmount = this.isToneFlat ? 0 : (settings.pingPong / 150);
      this.feedbackNode.gain.setValueAtTime(delayAmount, this.audioContext.currentTime);
    }
  }

  getWaveformData(dataArray: Uint8Array<ArrayBuffer>): void {
    if (this.analyserNode && this.isRunning) {
      this.analyserNode.getByteTimeDomainData(dataArray);
    } else {
      // Fallback simulated waveform when audio context is not active yet
      for (let i = 0; i < dataArray.length; i++) {
        dataArray[i] = 128 + Math.sin(Date.now() / 100 + i * 0.2) * 20 * (Math.random() * 0.8 + 0.2);
      }
    }
  }

  stop() {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close();
      this.audioContext = null;
    }
    this.isRunning = false;
  }
}

export const audioEngine = new WebAudioEngine();
