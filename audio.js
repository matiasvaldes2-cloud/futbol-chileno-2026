// Motor de Audio Sintetizado de Estadio (Web Audio API - 100% sin dependencias externas)
class StadiumAudio {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('fq_muted') === 'true';
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('fq_muted', String(this.muted));
    if (!this.muted) this.click();
    return this.muted;
  }

  tone(freq, type, duration, vol = 0.15, delay = 0, slideTo = null) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.tone(560, 'sine', 0.06, 0.08, 0, 740);
  }

  whistle() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    // Silbato de árbitro con trino
    for (let i = 0; i < 7; i++) {
      const f = i % 2 === 0 ? 2850 : 3120;
      this.tone(f, 'sine', 0.055, 0.11, i * 0.045);
    }
  }

  goal() {
    // Fanfarria de GOL estilo estadio / transmisión
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, 'triangle', 0.22, 0.16, idx * 0.075);
      this.tone(n * 0.5, 'sine', 0.25, 0.1, idx * 0.075);
    });
    this.tone(1318.5, 'sine', 0.45, 0.12, 0.3);
  }

  miss() {
    // Tarjeta roja / fallo al palo
    this.tone(240, 'sawtooth', 0.18, 0.14, 0, 150);
    this.tone(165, 'sawtooth', 0.28, 0.14, 0.15, 95);
  }

  varScan() {
    // Efecto electrónico de revisión VAR
    this.tone(880, 'sine', 0.08, 0.1, 0);
    this.tone(1174, 'sine', 0.08, 0.1, 0.09);
    this.tone(1567, 'sine', 0.14, 0.12, 0.18);
  }

  tick(urgent = false) {
    this.tone(urgent ? 980 : 640, 'sine', 0.04, urgent ? 0.09 : 0.04);
  }

  champion() {
    // Himno de campeón
    const melody = [
      [523.25, 0, 0.18],
      [659.25, 0.16, 0.18],
      [783.99, 0.32, 0.18],
      [1046.5, 0.48, 0.38],
      [783.99, 0.88, 0.16],
      [1046.5, 1.05, 0.55]
    ];
    melody.forEach(([f, d, dur]) => {
      this.tone(f, 'triangle', dur, 0.18, d);
      this.tone(f / 2, 'sine', dur, 0.12, d);
    });
  }
}

window.stadiumAudio = new StadiumAudio();
