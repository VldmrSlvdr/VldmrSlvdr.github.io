import { state } from './state.js';

let audioCtx = null;

function getCtx() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playTone(freq, { type = 'triangle', duration = 0.08, gain = 0.06, slideTo = null, delay = 0 } = {}) {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
}

const PENTATONIC = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

export const sfx = {
    step() {
        const freq = 140 + Math.random() * 45;
        playTone(freq, { type: 'sine', duration: 0.035, gain: 0.022, slideTo: 85 });
    },
    splash() {
        const freq = 280 + Math.random() * 90;
        playTone(freq, { type: 'sine', duration: 0.07, gain: 0.03, slideTo: 150 });
        playTone(freq * 1.4, { type: 'triangle', duration: 0.045, gain: 0.018, delay: 0.02, slideTo: 200 });
    },
    click() {
        playTone(660, { type: 'triangle', duration: 0.055, gain: 0.05, slideTo: 880 });
    },
    open() {
        playTone(440, { type: 'triangle', duration: 0.08, gain: 0.055 });
        playTone(587.33, { type: 'triangle', duration: 0.09, gain: 0.055, delay: 0.055 });
        playTone(880, { type: 'sine', duration: 0.14, gain: 0.05, delay: 0.11 });
    },
    close() {
        playTone(587.33, { type: 'triangle', duration: 0.07, gain: 0.045 });
        playTone(392, { type: 'sine', duration: 0.1, gain: 0.04, delay: 0.05 });
    },
    bounce() {
        const note = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
        playTone(note, { type: 'triangle', duration: 0.12, gain: 0.055, slideTo: note * 1.12 });
    },
    coffee() {
        [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
            playTone(n, { type: 'triangle', duration: 0.11, gain: 0.055, delay: i * 0.06 });
        });
    },
    chime() {
        [587.33, 739.99, 880, 1174.66].forEach((n, i) => {
            playTone(n, { type: 'sine', duration: 0.22, gain: 0.045, delay: i * 0.07 });
        });
    },
    purr() {
        playTone(220, { type: 'sine', duration: 0.12, gain: 0.04, slideTo: 280 });
        playTone(330, { type: 'sine', duration: 0.14, gain: 0.035, delay: 0.09, slideTo: 360 });
    },
    signal() {
        playTone(880, { type: 'sine', duration: 0.18, gain: 0.045, slideTo: 1320 });
        playTone(1320, { type: 'triangle', duration: 0.22, gain: 0.035, delay: 0.14, slideTo: 1760 });
    },
    copy() {
        playTone(784, { type: 'triangle', duration: 0.06, gain: 0.05 });
        playTone(1046.5, { type: 'sine', duration: 0.1, gain: 0.05, delay: 0.055 });
    },
    cast() {
        playTone(260, { type: 'sine', duration: 0.14, gain: 0.045, slideTo: 520 });
        playTone(180, { type: 'triangle', duration: 0.09, gain: 0.05, delay: 0.14, slideTo: 110 });
    },
    bite() {
        playTone(987.77, { type: 'square', duration: 0.07, gain: 0.04 });
        playTone(1318.5, { type: 'square', duration: 0.11, gain: 0.045, delay: 0.07 });
    },
    catchFish() {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
            playTone(n, { type: 'triangle', duration: 0.13, gain: 0.055, delay: i * 0.06 });
        });
    },
    honk() {
        playTone(311.13, { type: 'sawtooth', duration: 0.16, gain: 0.045 });
        playTone(392.0, { type: 'sawtooth', duration: 0.18, gain: 0.04, delay: 0.02 });
    },
    disco() {
        [440, 554.37, 659.25, 880, 1108.73].forEach((n, i) => {
            playTone(n, { type: 'triangle', duration: 0.12, gain: 0.045, delay: i * 0.05 });
        });
    },
    dice() {
        playTone(540, { type: 'triangle', duration: 0.04, gain: 0.04 });
        playTone(680, { type: 'triangle', duration: 0.04, gain: 0.04, delay: 0.05 });
        playTone(820, { type: 'sine', duration: 0.08, gain: 0.045, delay: 0.11 });
    },
    eldritchGlitch() {
        // Deep eerie sub-drone + glitchy chromatic stutters + tiny cute squeak!
        playTone(65.4, { type: 'sawtooth', duration: 2.2, gain: 0.055, slideTo: 48 });
        playTone(69.3, { type: 'triangle', duration: 2.4, gain: 0.05, delay: 0.15, slideTo: 55 });
        [0.4, 0.9, 1.5, 2.2, 3.0, 3.8, 4.6, 5.2].forEach((d, i) => {
            const f = [190, 880, 120, 1320, 95, 1140, 160, 720][i % 8];
            playTone(f, { type: i % 2 === 0 ? 'square' : 'sawtooth', duration: 0.11, gain: 0.032, delay: d, slideTo: f * 0.72 });
        });
        playTone(58, { type: 'sine', duration: 2.6, gain: 0.05, delay: 2.6, slideTo: 82 });
        // Cute tiny Cthulhu squeak right as the 6s glitch resolves
        playTone(740, { type: 'sine', duration: 0.12, gain: 0.05, delay: 5.75, slideTo: 1080 });
    },
    dtmf(digit) {
        const rows = { '1': 697, '2': 697, '3': 697, '4': 770, '5': 770, '6': 770, '7': 852, '8': 852, '9': 852, '*': 941, '0': 941, '#': 941 };
        const cols = { '1': 1209, '4': 1209, '7': 1209, '*': 1209, '2': 1336, '5': 1336, '8': 1336, '0': 1336, '3': 1477, '6': 1477, '9': 1477, '#': 1477 };
        const r = rows[String(digit)] || 697;
        const c = cols[String(digit)] || 1209;
        playTone(r, { type: 'sine', duration: 0.09, gain: 0.045 });
        playTone(c, { type: 'sine', duration: 0.09, gain: 0.045 });
    },
    phoneRing() {
        // Classic coastal payphone twin ringback cadence (440Hz + 480Hz)
        [0, 0.24].forEach((d) => {
            playTone(440, { type: 'sine', duration: 0.16, gain: 0.036, delay: d });
            playTone(480, { type: 'sine', duration: 0.16, gain: 0.034, delay: d });
        });
    },
    goddessChime() {
        // Zelda Great-Fairy / Celestial Goddess luminous harp cascade
        const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1318.51, 1567.98, 2093.0];
        notes.forEach((n, i) => {
            playTone(n, { type: 'sine', duration: 0.42, gain: 0.048, delay: i * 0.085 });
            playTone(n * 0.5, { type: 'triangle', duration: 0.36, gain: 0.022, delay: i * 0.085 + 0.02 });
        });
    },
};
