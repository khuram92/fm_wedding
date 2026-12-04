import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MapPin,
    Calendar,
    Clock,
    Volume2,
    VolumeX,
    Sparkles,
    Navigation,
    ChevronDown,
    RotateCcw,
    Eye,
    Disc
} from 'lucide-react';

// ============================================================================
// 1. GOOGLE FONTS & BARBIE PINK - NAVY BLUE - GOLDEN STYLES
// ============================================================================
const BridalNavyGoldStyles = () => (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');

    :root {
      --bg-navy-deep: #071124;
      --bg-navy-royal: #102142;
      --pink-blush: #fbcfe8;
      --pink-barbie: #ec4899;
      --gold-light: #fef08a;
      --gold-mid: #f5c76b;
      --gold-deep: #b8832a;
      --pearl-ivory: #fffaf8;
      --ink-navy: #091429;
    }

    body {
      background-color: #071124;
      color: #fffaf8;
      font-family: 'Plus Jakarta Sans', sans-serif;
      overflow-x: hidden;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    .font-cinzel {
      font-family: 'Cinzel Decorative', serif;
    }

    .font-cormorant {
      font-family: 'Cormorant Garamond', serif;
    }

    .font-calligraphy {
      font-family: 'Great Vibes', cursive;
    }

    .barbie-gold-text {
      background: linear-gradient(
        125deg,
        #f5c76b 0%,
        #ffe4f1 25%,
        #fef08a 50%,
        #fbcfe8 75%,
        #eab308 100%
      );
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-size: 220% auto;
      animation: barbieGoldSweep 6.5s linear infinite;
    }

    .gold-foil-bg {
      background: linear-gradient(
        135deg,
        #c58b2b 0%,
        #ffe4f1 35%,
        #f5c76b 68%,
        #a8711c 100%
      );
    }

    .pink-navy-gold-bg {
      background:
        radial-gradient(ellipse at 50% 0%, rgba(236, 72, 153, 0.25) 0%, rgba(7, 17, 36, 0) 60%),
        radial-gradient(circle at 12% 35%, rgba(251, 207, 232, 0.16) 0%, rgba(7, 17, 36, 0) 50%),
        radial-gradient(circle at 88% 68%, rgba(245, 199, 107, 0.2) 0%, rgba(7, 17, 36, 0) 52%),
        linear-gradient(180deg, #0e1f3f 0%, #071124 52%, #122447 100%);
    }

    .pearl-parchment-sheet {
      background:
        radial-gradient(circle at 18% 14%, rgba(244, 114, 182, 0.16), transparent 46%),
        radial-gradient(circle at 85% 82%, rgba(245, 199, 107, 0.22), transparent 50%),
        linear-gradient(180deg, #fffdfb 0%, #fff2f7 58%, #fce4ee 100%);
    }

    @keyframes barbieGoldSweep {
      0% { background-position: 0% center; }
      100% { background-position: 220% center; }
    }

    @keyframes lanternSway {
      0%, 100% { transform: rotate(-3.5deg); }
      50% { transform: rotate(3.5deg); }
    }

    .animate-lantern-sway {
      transform-origin: top center;
      animation: lanternSway 5s ease-in-out infinite;
    }

    ::-webkit-scrollbar {
      width: 6px;
    }
    ::-webkit-scrollbar-track {
      background: #071124;
    }
    ::-webkit-scrollbar-thumb {
      background: linear-gradient(#eab308, #ec4899);
      border-radius: 9999px;
    }
  `}</style>
);

// ============================================================================
// 2. RAAG BHOPALI INSTRUMENTAL AUDIO SYNTHESIZER (WEB AUDIO API)
// ============================================================================
class BhopaliWeddingAudioEngine {
    ctx: AudioContext | null = null;
    isPlaying = false;
    masterGain: GainNode | null = null;
    droneNodes: Array<{ osc: OscillatorNode; gain: GainNode }> = [];
    melodyTimeout: ReturnType<typeof setTimeout> | null = null;
    stepIndex = 0;

    ensureContext() {
        try {
            if (this.ctx) return;
            const AudioCtx =
                window.AudioContext ||
                (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            this.ctx = new AudioCtx();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
            this.masterGain.connect(this.ctx.destination);
        } catch {
            // AudioContext unavailable in restricted browser environment
        }
    }

    startDrone() {
        if (!this.ctx || !this.masterGain || this.droneNodes.length > 0) return;
        const droneFreqs = [146.83, 220.0, 293.66];
        droneFreqs.forEach((freq, i) => {
            if (!this.ctx || !this.masterGain) return;
            const osc = this.ctx.createOscillator();
            const filter = this.ctx.createBiquadFilter();
            const gain = this.ctx.createGain();

            osc.type = i === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(380, this.ctx.currentTime);

            gain.gain.setValueAtTime(i === 0 ? 0.075 : 0.038, this.ctx.currentTime);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.masterGain);
            osc.start();
            this.droneNodes.push({ osc, gain });
        });
    }

    playStringNote(freq: number, duration = 2.5) {
        if (!this.ctx || !this.masterGain || !this.isPlaying) return;
        const now = this.ctx.currentTime;

        const oscA = this.ctx.createOscillator();
        const oscB = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const env = this.ctx.createGain();

        oscA.type = 'triangle';
        oscB.type = 'sine';
        oscA.frequency.setValueAtTime(freq, now);
        oscB.frequency.setValueAtTime(freq * 1.0025, now);
        oscA.frequency.exponentialRampToValueAtTime(freq * 0.997, now + duration);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1650, now);
        filter.frequency.exponentialRampToValueAtTime(420, now + duration);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.11, now + 0.035);
        env.gain.exponentialRampToValueAtTime(0.0006, now + duration);

        oscA.connect(filter);
        oscB.connect(filter);
        filter.connect(env);
        env.connect(this.masterGain);

        oscA.start(now);
        oscB.start(now);
        oscA.stop(now + duration + 0.05);
        oscB.stop(now + duration + 0.05);
    }

    playGateChime() {
        try {
            this.ensureContext();
            if (!this.ctx) return;
            if (this.ctx.state === 'suspended') {
                void this.ctx.resume();
            }
            const notes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
            notes.forEach((freq, idx) => {
                setTimeout(() => {
                    if (!this.ctx) return;
                    const now = this.ctx.currentTime;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, now);
                    gain.gain.setValueAtTime(0.0001, now);
                    gain.gain.linearRampToValueAtTime(0.085, now + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.5);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now);
                    osc.stop(now + 1.55);
                }, idx * 115);
            });
        } catch {
            // Ignore audio errors on restricted devices
        }
    }

    start() {
        try {
            this.ensureContext();
            if (!this.ctx || !this.masterGain) return;
            if (this.ctx.state === 'suspended') {
                void this.ctx.resume();
            }
            if (this.isPlaying) return;
            this.isPlaying = true;

            this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
            this.masterGain.gain.linearRampToValueAtTime(0.65, this.ctx.currentTime + 1.1);

            this.startDrone();

            const bhopaliNotes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99];
            const motif = [0, 1, 2, 4, 5, 4, 2, 1, 0, 2, 3, 5, 7, 5, 4, 3];

            const scheduleStep = () => {
                if (!this.isPlaying) return;
                const note = bhopaliNotes[motif[this.stepIndex % motif.length]];
                this.playStringNote(note, 2.7);
                this.stepIndex += 1;
                const delay = this.stepIndex % 4 === 0 ? 1180 : 700;
                this.melodyTimeout = setTimeout(scheduleStep, delay);
            };

            scheduleStep();
        } catch {
            // Ignore audio errors
        }
    }

    stop() {
        this.isPlaying = false;
        if (this.melodyTimeout) {
            clearTimeout(this.melodyTimeout);
            this.melodyTimeout = null;
        }
        if (this.ctx && this.masterGain) {
            this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
            this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
        }
    }
}

const bhopaliAudio = new BhopaliWeddingAudioEngine();

// ============================================================================
// 3. FADED SMALL BARBIE CHARACTERS & HUSTLE-BUSTLE BACKGROUND
// ============================================================================
const FadedBarbieCharactersBackground = () => {
    const barbieVariants = [
        // Barbie Silhouette & Tiara Doll 1 (classic side-curl silhouette + festive gown)
        (key: string) => (
            <g key={key}>
                {/* Classic Barbie-inspired swept hair silhouette */}
                <path
                    d="M36 18 C46 12, 58 16, 56 26 C55 32, 48 34, 48 38 C53 40, 56 46, 50 49 C44 51, 36 45, 34 36 C32 28, 29 22, 36 18 Z"
                    fill="#fbcfe8"
                />
                {/* Tiny crown/tiara */}
                <path d="M38 14 L41 9 L44 13 L47 9 L50 14" stroke="#f5c76b" strokeWidth="1.4" fill="none" />
                {/* Barbie gown & bustle */}
                <path
                    d="M42 49 L26 98 C38 103, 54 103, 64 98 L47 49 Z"
                    fill="#f472b6"
                    fillOpacity="0.45"
                    stroke="#fbcfe8"
                    strokeWidth="1.5"
                />
                <path d="M32 62 C20 68, 22 84, 34 86" stroke="#f5c76b" strokeWidth="1.4" fill="none" />
                <circle cx="68" cy="30" r="2.2" fill="#f5c76b" />
                <path d="M20 38 L22 42 L26 44 L22 46 L20 50 L18 46 L14 44 L18 42 Z" fill="#fbcfe8" />
            </g>
        ),
        // Barbie Doll 2 (bridesmaid rushing with shopping bag & sparkles)
        (key: string) => (
            <g key={key}>
                <circle cx="46" cy="24" r="8" fill="#fbcfe8" />
                <path d="M38 22 C39 13, 54 13, 54 22" fill="#f5c76b" />
                <circle cx="44" cy="24" r="1.1" fill="#071124" />
                <circle cx="48" cy="24" r="1.1" fill="#071124" />
                <path d="M46 32 L30 88 H62 Z" fill="#ec4899" fillOpacity="0.4" stroke="#f5c76b" strokeWidth="1.5" />
                <path d="M37 44 L24 56 M55 44 L68 34" stroke="#fbcfe8" strokeWidth="2" strokeLinecap="round" />
                {/* Mini shopping bag */}
                <rect x="16" y="56" width="12" height="14" rx="2" fill="#f5c76b" fillOpacity="0.35" stroke="#fef08a" strokeWidth="1.3" />
                <path d="M68 20 C68 17, 73 17, 73 20 C73 23, 68 26, 68 26 C68 26, 63 23, 63 20 C63 17, 68 17, 68 20 Z" fill="#f472b6" />
            </g>
        ),
        // Barbie Doll 3 (festive twirling doll with golden stars)
        (key: string) => (
            <g key={key}>
                <circle cx="46" cy="23" r="8.5" fill="#fbcfe8" />
                <circle cx="54" cy="18" r="5.5" fill="#f472b6" />
                <path d="M46 31 L25 90 C38 96, 56 96, 68 90 Z" fill="#f9a8d4" fillOpacity="0.42" stroke="#f5c76b" strokeWidth="1.5" />
                <path d="M33 50 C16 44, 16 70, 30 74" stroke="#fef08a" strokeWidth="1.6" fill="none" />
                <path d="M68 46 L70 51 L75 53 L70 55 L68 60 L66 55 L61 53 L66 51 Z" fill="#f5c76b" />
                <circle cx="22" cy="24" r="2.2" fill="#fef08a" />
            </g>
        )
    ];

    const items = Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx % 4) * 24.5 + (idx % 2 === 1 ? 3 : 1)}%`,
        top: `${Math.floor(idx / 4) * 16 + 2}%`,
        variant: idx % 3,
        rotate: (idx % 5 - 2) * 7,
        scale: idx % 3 === 0 ? 1.02 : 0.86
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
            {items.map((item) => (
                <svg
                    key={item.id}
                    viewBox="0 0 92 112"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        left: item.left,
                        top: item.top,
                        transform: `rotate(${item.rotate}deg) scale(${item.scale})`
                    }}
                    className="absolute w-24 h-28 sm:w-28 sm:h-32 opacity-[0.14]"
                >
                    {barbieVariants[item.variant](`barbie-bg-${item.id}`)}
                </svg>
            ))}
        </div>
    );
};

// ============================================================================
// 4. BARBIE-INSPIRED CROWN & ARCH MOTIFS
// ============================================================================
const BarbieTiaraCrest = ({ className = '' }) => (
    <svg viewBox="0 0 140 52" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path
            d="M16 40 Q 70 24, 124 40"
            stroke="#f5c76b"
            strokeWidth="2"
            strokeLinecap="round"
        />
        <path
            d="M28 36 L34 20 L48 31 L70 11 L92 31 L106 20 L112 36"
            stroke="#fef08a"
            strokeWidth="2.2"
            strokeLinejoin="round"
            fill="#ec4899"
            fillOpacity="0.22"
        />
        <circle cx="70" cy="9" r="3.5" fill="#fbcfe8" stroke="#f5c76b" strokeWidth="1.2" />
        <circle cx="34" cy="18" r="2.5" fill="#fef08a" />
        <circle cx="106" cy="18" r="2.5" fill="#fef08a" />
    </svg>
);

const MehrabArchFrameSVG = ({ className = '', strokeColor = '#f5c76b' }) => (
    <svg
        viewBox="0 0 420 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        preserveAspectRatio="none"
    >
        <path
            d="M22 544 V210 C22 142 68 102 118 82 C158 66 188 42 210 16 C232 42 262 66 302 82 C352 102 398 142 398 210 V544 H22 Z"
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeOpacity="0.9"
        />
        <path
            d="M35 531 V214 C35 152 76 116 122 98 C160 83 189 60 210 36 C231 60 260 83 298 98 C344 116 385 152 385 214 V531 H35 Z"
            stroke="#fbcfe8"
            strokeWidth="1.2"
            strokeDasharray="5 4"
            strokeOpacity="0.7"
        />
        <circle cx="210" cy="12" r="4.5" fill={strokeColor} />
        <path d="M200 24 L210 8 L220 24" stroke={strokeColor} strokeWidth="1.6" />
    </svg>
);

const RosegoldCornerFiligree = ({
                                    className = '',
                                    flipX = false,
                                    flipY = false
                                }: {
    className?: string;
    flipX?: boolean;
    flipY?: boolean;
}) => (
    <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        style={{
            transform: `${flipX ? 'scaleX(-1)' : ''} ${flipY ? 'scaleY(-1)' : ''}`
        }}
    >
        <defs>
            <linearGradient id="barbieFiligree" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff5f7" />
                <stop offset="0.5" stopColor="#f472b6" />
                <stop offset="1" stopColor="#f5c76b" />
            </linearGradient>
        </defs>
        <path d="M10 110 C10 54 38 24 110 10" stroke="url(#barbieFiligree)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M20 110 C22 66 48 40 110 22" stroke="url(#barbieFiligree)" strokeWidth="1" strokeDasharray="3 3" />
        <g transform="translate(28, 28)">
            <circle cx="0" cy="0" r="5.5" fill="#f5c76b" />
            <ellipse cx="0" cy="-11" rx="4" ry="8.5" fill="#fbcfe8" fillOpacity="0.9" />
            <ellipse cx="0" cy="11" rx="4" ry="8.5" fill="#fbcfe8" fillOpacity="0.9" />
            <ellipse cx="-11" cy="0" rx="8.5" ry="4" fill="#fbcfe8" fillOpacity="0.9" />
            <ellipse cx="11" cy="0" rx="8.5" ry="4" fill="#fbcfe8" fillOpacity="0.9" />
        </g>
    </svg>
);

const GlowingMughalLantern = ({ className = '' }) => (
    <svg viewBox="0 0 64 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <line x1="32" y1="0" x2="32" y2="20" stroke="#f5c76b" strokeWidth="1.5" />
        <circle cx="32" cy="22" r="3" fill="#fbcfe8" />
        <path d="M18 34 L32 24 L46 34 Z" fill="#db2777" stroke="#f5c76b" strokeWidth="1.2" />
        <rect x="20" y="34" width="24" height="44" rx="10" fill="#0d1d3b" stroke="#f5c76b" strokeWidth="1.5" />
        <ellipse cx="32" cy="56" rx="6" ry="12" fill="#fef08a" fillOpacity="0.85" />
        <path d="M22 78 L32 92 L42 78 Z" fill="#db2777" stroke="#f5c76b" strokeWidth="1.2" />
        <circle cx="32" cy="96" r="2.5" fill="#fbcfe8" />
    </svg>
);

// ============================================================================
// 5. FLOATING PINK PETALS & GOLDEN SPARKLES
// ============================================================================
const EditorialAmbientOverlay = () => {
    const motes = Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 4.7) % 100}%`,
        size: i % 3 === 0 ? 8 : i % 2 === 0 ? 5 : 3.5,
        duration: 10 + (i % 6) * 1.9,
        delay: (i % 5) * 1.3,
        isPinkPetal: i % 4 === 0
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
            {motes.map((m) => (
                <motion.div
                    key={m.id}
                    initial={{ y: -36, opacity: 0, rotate: 0, x: 0 }}
                    animate={{
                        y: ['0vh', '105vh'],
                        opacity: [0, 0.85, 0.85, 0],
                        rotate: m.isPinkPetal ? [0, 160, 320] : [0, 90],
                        x: [0, m.id % 2 === 0 ? 24 : -24, 0]
                    }}
                    transition={{
                        duration: m.duration,
                        delay: m.delay,
                        repeat: Infinity,
                        ease: 'linear'
                    }}
                    style={{ left: m.left }}
                    className="absolute top-0"
                >
                    {m.isPinkPetal ? (
                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                            <path
                                d="M10 2 C15 5, 18 11, 10 18 C2 11, 5 5, 10 2 Z"
                                fill="#f472b6"
                                fillOpacity="0.72"
                            />
                        </svg>
                    ) : (
                        <div
                            style={{ width: m.size, height: m.size }}
                            className="rounded-full bg-gradient-to-tr from-[#eab308] to-[#fbcfe8] shadow-[0_0_9px_rgba(245,199,107,0.85)]"
                        />
                    )}
                </motion.div>
            ))}
        </div>
    );
};

// ============================================================================
// 6. PALACE GATEFOLD ENTRANCE (PINK, NAVY BLUE & GOLDEN)
// ============================================================================
const PalaceGatefoldIntro = ({ onEntered }: { onEntered: () => void }) => {
    const [parting, setParting] = useState(false);

    const handleBreakSealAndOpen = () => {
        if (parting) return;
        setParting(true);
        bhopaliAudio.playGateChime();
        setTimeout(() => {
            onEntered();
        }, 1350);
    };

    return (
        <motion.div
            key="gatefold-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#071124]"
            style={{ perspective: '1600px' }}
        >
            <FadedBarbieCharactersBackground />

            <div className="absolute inset-0 pink-navy-gold-bg flex flex-col items-center justify-center text-center px-6 pointer-events-none">
                <BarbieTiaraCrest className="w-28 h-10 mb-1" />
                <p className="font-calligraphy text-5xl sm:text-6xl barbie-gold-text">
                    Fatima Mushtaq
                </p>
                <p className="font-cinzel text-sm tracking-[0.28em] text-[#fbcfe8] uppercase mt-2">
                    D/O Mushtaq Ahmad
                </p>
            </div>

            {/* LEFT DOOR */}
            <motion.div
                onClick={handleBreakSealAndOpen}
                animate={parting ? { rotateY: -102, x: '-18%' } : { rotateY: 0, x: '0%' }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                className="relative w-1/2 h-full bg-gradient-to-br from-[#1b2f5c] via-[#101e3d] to-[#071124] border-r border-[#f5c76b]/70 flex flex-col justify-between p-4 sm:p-8 cursor-pointer select-none shadow-[inset_-20px_0_50px_rgba(0,0,0,0.75)]"
            >
                <div className="border border-[#fbcfe8]/35 w-full h-full rounded-tl-[110px] sm:rounded-tl-[190px] p-4 flex flex-col justify-between pointer-events-none">
                    <RosegoldCornerFiligree className="w-14 h-14 sm:w-20 sm:h-20 opacity-85" />
                    <div className="text-right pr-2 sm:pr-6">
            <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.35em] text-[#fbcfe8]/80 uppercase">
              Babar Town
            </span>
                    </div>
                    <RosegoldCornerFiligree className="w-14 h-14 sm:w-20 sm:h-20 opacity-85" flipY />
                </div>
            </motion.div>

            {/* RIGHT DOOR */}
            <motion.div
                onClick={handleBreakSealAndOpen}
                animate={parting ? { rotateY: 102, x: '18%' } : { rotateY: 0, x: '0%' }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
                className="relative w-1/2 h-full bg-gradient-to-bl from-[#1b2f5c] via-[#101e3d] to-[#071124] border-l border-[#f5c76b]/70 flex flex-col justify-between p-4 sm:p-8 cursor-pointer select-none shadow-[inset_20px_0_50px_rgba(0,0,0,0.75)]"
            >
                <div className="border border-[#fbcfe8]/35 w-full h-full rounded-tr-[110px] sm:rounded-tr-[190px] p-4 flex flex-col justify-between items-end pointer-events-none">
                    <RosegoldCornerFiligree className="w-14 h-14 sm:w-20 sm:h-20 opacity-85" flipX />
                    <div className="text-left pl-2 sm:pl-6">
            <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.35em] text-[#fbcfe8]/80 uppercase">
              Samundri
            </span>
                    </div>
                    <RosegoldCornerFiligree className="w-14 h-14 sm:w-20 sm:h-20 opacity-85" flipX flipY />
                </div>
            </motion.div>

            {/* CENTER SASH & BARBIE FM SEAL */}
            <motion.div
                animate={parting ? { opacity: 0, scale: 1.15 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-4 text-center"
            >
                <p className="font-cormorant text-center text-xl sm:text-2xl text-[#fbcfe8] tracking-widest mb-3 drop-shadow">
                    بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                </p>

                <div className="w-full max-w-xl h-12 sm:h-14 bg-gradient-to-r from-[#162952] via-[#be185d] to-[#162952] border-y border-[#f5c76b]/75 shadow-2xl flex items-center justify-center">
          <span className="font-calligraphy text-3xl sm:text-4xl barbie-gold-text px-4">
            You Are Invited
          </span>
                </div>

                <motion.button
                    type="button"
                    onClick={handleBreakSealAndOpen}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    animate={{
                        boxShadow: [
                            '0 0 24px rgba(245, 199, 107, 0.35)',
                            '0 0 44px rgba(236, 72, 153, 0.75)',
                            '0 0 24px rgba(245, 199, 107, 0.35)'
                        ]
                    }}
                    transition={{ duration: 2.8, repeat: Infinity }}
                    aria-label="Open wedding invitation palace gates"
                    className="pointer-events-auto -mt-3 w-24 h-24 sm:w-28 sm:h-28 rounded-full gold-foil-bg p-[3px] shadow-2xl cursor-pointer focus:outline-none"
                >
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-[#172b54] to-[#071124] border border-[#fbcfe8]/60 flex flex-col items-center justify-center text-[#fffaf8]">
            <span className="font-cinzel font-black text-2xl sm:text-3xl tracking-wider text-[#fef08a]">
              FM
            </span>
                        <span className="text-[9px] uppercase tracking-[0.24em] text-[#fbcfe8] mt-0.5">
              Tap to Enter
            </span>
                    </div>
                </motion.button>
            </motion.div>
        </motion.div>
    );
};

// ============================================================================
// 7. GOLDEN FOIL SCRATCH-TO-REVEAL INVITATION CARD
// ============================================================================
const RosegoldScratchCard = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const drawingRef = useRef(false);
    const prevPtRef = useRef<{ x: number; y: number } | null>(null);
    const moveCountRef = useRef(0);

    const [revealed, setRevealed] = useState(false);
    const [percent, setPercent] = useState(0);
    const [sparks, setSparks] = useState<
        Array<{ id: string; x: number; y: number; dx: number; dy: number }>
    >([]);

    const paintFoil = useCallback(() => {
        const canvas = canvasRef.current;
        const wrap = containerRef.current;
        if (!canvas || !wrap) return;

        const rect = wrap.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = rect.height;

        const foilGrad = ctx.createLinearGradient(0, 0, w, h);
        foilGrad.addColorStop(0, '#c58b2b');
        foilGrad.addColorStop(0.28, '#ffe4f1');
        foilGrad.addColorStop(0.52, '#fef08a');
        foilGrad.addColorStop(0.76, '#f5c76b');
        foilGrad.addColorStop(1, '#9e6b1b');
        ctx.fillStyle = foilGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        for (let y = 0; y < h; y += 5) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(9, 20, 41, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, w - 32, h - 32);

        ctx.beginPath();
        ctx.arc(w / 2, h / 2 - 26, 34, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(9, 20, 41, 0.45)';
        ctx.stroke();

        ctx.fillStyle = '#091429';
        ctx.font = 'bold 18px "Cinzel Decorative", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✦ FM ✦', w / 2, h / 2 - 26);

        ctx.fillStyle = '#091429';
        ctx.font = 'bold 17px "Cinzel Decorative", serif';
        ctx.fillText('Scratch to Reveal', w / 2, h / 2 + 30);

        ctx.font = '600 16px "Cormorant Garamond", serif';
        ctx.fillText('the Wedding Invitation', w / 2, h / 2 + 54);

        ctx.fillStyle = 'rgba(9, 20, 41, 0.78)';
        ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Swipe finger or drag cursor across the golden foil', w / 2, h / 2 + 82);
    }, []);

    useEffect(() => {
        if (!revealed) {
            paintFoil();
        }
        const onResize = () => {
            if (!revealed) paintFoil();
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [revealed, paintFoil]);

    const computeClearedPercent = () => {
        const canvas = canvasRef.current;
        if (!canvas) return 0;
        const ctx = canvas.getContext('2d');
        if (!ctx) return 0;
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        let total = 0;
        const stride = 128;
        for (let i = 3; i < data.length; i += stride) {
            total++;
            if (data[i] < 128) cleared++;
        }
        return total > 0 ? Math.round((cleared / total) * 100) : 0;
    };

    const eraseAtPoint = (clientX: number, clientY: number) => {
        if (revealed) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        const dpr = window.devicePixelRatio || 1;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 48;

        ctx.beginPath();
        if (prevPtRef.current) {
            ctx.moveTo(prevPtRef.current.x, prevPtRef.current.y);
        } else {
            ctx.moveTo(x, y);
        }
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.restore();

        prevPtRef.current = { x, y };

        const sparkId = `${Date.now()}-${Math.random()}`;
        setSparks((prev) => [
            ...prev.slice(-14),
            {
                id: sparkId,
                x,
                y,
                dx: (Math.random() - 0.5) * 46,
                dy: (Math.random() - 0.5) * 46 - 10
            }
        ]);

        moveCountRef.current += 1;
        if (moveCountRef.current % 6 === 0) {
            const pct = computeClearedPercent();
            setPercent(pct);
            if (pct >= 40) {
                setRevealed(true);
                bhopaliAudio.playGateChime();
            }
        }
    };

    const handlePointerDown = (
        e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
    ) => {
        drawingRef.current = true;
        prevPtRef.current = null;
        const pt = 'touches' in e ? e.touches[0] : e;
        if (pt) eraseAtPoint(pt.clientX, pt.clientY);
    };

    const handlePointerMove = (
        e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
    ) => {
        if (!drawingRef.current) return;
        if (e.cancelable) e.preventDefault();
        const pt = 'touches' in e ? e.touches[0] : e;
        if (pt) eraseAtPoint(pt.clientX, pt.clientY);
    };

    const handlePointerUp = () => {
        drawingRef.current = false;
        prevPtRef.current = null;
    };

    const handleReplayFoil = () => {
        setRevealed(false);
        setPercent(0);
        moveCountRef.current = 0;
        setTimeout(() => paintFoil(), 40);
    };

    return (
        <section className="relative py-5 px-4 max-w-3xl mx-auto z-20">
            <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-8"
            >
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-[#fbcfe8] mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#f5c76b]" />
          Interactive Foil Scroll
          <Sparkles className="w-3.5 h-3.5 text-[#f5c76b]" />
        </span>
                <h2 className="font-cinzel text-2xl sm:text-4xl barbie-gold-text font-bold">
                    The Wedding Invitation
                </h2>
            </motion.div>

            <motion.div
                ref={containerRef}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85 }}
                className="relative mx-auto w-full max-w-[540px] min-h-[540px] sm:min-h-[580px] rounded-t-[190px] sm:rounded-t-[240px] rounded-b-3xl pearl-parchment-sheet text-[#091429] border-2 border-[#f5c76b] shadow-[0_28px_80px_rgba(0,0,0,0.7),0_0_45px_rgba(245,199,107,0.25)] overflow-hidden select-none"
            >
                <MehrabArchFrameSVG className="absolute inset-0 w-full h-full z-10" strokeColor="#c58b2b" />
                <RosegoldCornerFiligree className="absolute bottom-2 left-2 w-20 h-20 z-10" flipY />
                <RosegoldCornerFiligree className="absolute bottom-2 right-2 w-20 h-20 z-10" flipX flipY />

                <div className="relative z-0 flex flex-col items-center justify-center text-center px-6 sm:px-12 pt-24 pb-14 min-h-[540px] sm:min-h-[580px]">
                    <BarbieTiaraCrest className="w-24 h-8 mb-1" />
                    <p className="font-cormorant text-xl sm:text-2xl text-[#be185d] font-semibold">
                        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                    </p>

                    <p className="font-cormorant text-center italic text-base sm:text-lg text-[#172b54] max-w-sm mt-2 leading-relaxed">
                        With hearts full of joy and gratitude, we invite you to grace the wedding festivities of
                    </p>

                    <div className="flex items-center gap-3 my-4">
                        <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#c58b2b]" />
                        <span className="text-[#db2777] text-sm">❖</span>
                        <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#c58b2b]" />
                    </div>

                    <motion.div
                        animate={revealed ? { scale: [0.94, 1.04, 1] } : { scale: 1 }}
                        transition={{ duration: 0.85 }}
                    >
                        <h3 className="font-calligraphy text-center text-5xl sm:text-6xl text-[#091429] leading-tight">
                            Fatima Mushtaq
                        </h3>
                        <p className="font-cinzel text-center text-sm sm:text-base font-bold tracking-[0.24em] text-[#be185d] uppercase mt-2">
                            D/O Mushtaq Ahmad
                        </p>
                    </motion.div>

                    <div className="flex items-center gap-3 my-4">
                        <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#c58b2b]" />
                        <span className="text-[#172b54] text-xs tracking-widest uppercase font-semibold">
              2026
            </span>
                        <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#c58b2b]" />
                    </div>
                </div>

                <AnimatePresence>
                    {!revealed && (
                        <motion.div
                            exit={{ opacity: 0, scale: 1.07, filter: 'blur(7px)' }}
                            transition={{ duration: 0.8 }}
                            className="absolute inset-0 z-20 touch-none cursor-crosshair"
                        >
                            <canvas
                                ref={canvasRef}
                                onMouseDown={handlePointerDown}
                                onMouseMove={handlePointerMove}
                                onMouseUp={handlePointerUp}
                                onMouseLeave={handlePointerUp}
                                onTouchStart={handlePointerDown}
                                onTouchMove={handlePointerMove}
                                onTouchEnd={handlePointerUp}
                                className="w-full h-full block"
                                aria-label="Scratch to Reveal the Wedding Invitation"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
                    {sparks.map((s) => (
                        <motion.span
                            key={s.id}
                            initial={{ opacity: 1, scale: 1, x: s.x, y: s.y }}
                            animate={{ opacity: 0, scale: 0, x: s.x + s.dx, y: s.y + s.dy }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="absolute w-2.5 h-2.5 rounded-full bg-[#fef08a] shadow-[0_0_10px_#ec4899]"
                        />
                    ))}
                </div>
            </motion.div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#fbcfe8]/90">
                {!revealed ? (
                    <>
            <span className="px-3.5 py-1.5 rounded-full bg-[#102142] border border-[#f5c76b]/45">
              Revealed: <strong className="text-[#fef08a]">{percent}%</strong> (auto-reveals at 40%)
            </span>
                        <button
                            type="button"
                            onClick={() => {
                                setRevealed(true);
                                bhopaliAudio.playGateChime();
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ec4899]/20 hover:bg-[#ec4899]/30 border border-[#f5c76b]/60 text-[#fffaf8] transition cursor-pointer"
                        >
                            <Eye className="w-3.5 h-3.5" />
                            Reveal Now
                        </button>
                    </>
                ) : (
                    <button
                        type="button"
                        onClick={handleReplayFoil}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#102142] hover:bg-[#193263] border border-[#f5c76b]/50 text-[#fbcfe8] transition cursor-pointer"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset Golden Foil
                    </button>
                )}
            </div>
        </section>
    );
};

// ============================================================================
// 8. COUNTDOWN TO MEHNDI (25 DECEMBER 2026)
// ============================================================================
const AstrolabeCountdown = () => {
    const getRemaining = () => {
        const target = new Date('2026-12-25T19:00:00+05:00').getTime();
        const delta = Math.max(0, target - Date.now());
        return {
            days: Math.floor(delta / (1000 * 60 * 60 * 24)),
            hours: Math.floor((delta / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((delta / (1000 * 60)) % 60),
            seconds: Math.floor((delta / 1000) % 60)
        };
    };

    const [remain, setRemain] = useState(getRemaining);

    useEffect(() => {
        const id = setInterval(() => setRemain(getRemaining()), 1000);
        return () => clearInterval(id);
    }, []);

    const dials = [
        { label: 'Days', val: remain.days },
        { label: 'Hours', val: remain.hours },
        { label: 'Minutes', val: remain.minutes },
        { label: 'Seconds', val: remain.seconds }
    ];

    return (
        <section className="relative py-5 px-4 max-w-4xl mx-auto z-20">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-3xl bg-gradient-to-b from-[#13264a]/95 to-[#091429]/95 border border-[#f5c76b]/55 p-7 sm:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.75)] text-center relative overflow-hidden"
            >
                <p className="text-xs uppercase tracking-[0.36em] text-[#fbcfe8] mb-2">
                    Auspicious Countdown
                </p>
                <h2 className="font-cinzel text-2xl sm:text-4xl barbie-gold-text font-bold mb-1">
                    Mehndi Night Countdown
                </h2>
                <p className="font-cormorant italic text-base sm:text-lg text-[#fbcfe8]/85 mb-8">
                    Saturday, 26 December 2026
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
                    {dials.map((d) => (
                        <div key={d.label} className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full p-[2px] gold-foil-bg shadow-[0_0_25px_rgba(245,199,107,0.25)]">
                                <div className="w-full h-full rounded-full bg-[#071124] border border-[#fbcfe8]/30 flex items-center justify-center">
                  <span className="font-cinzel text-2xl sm:text-4xl font-bold barbie-gold-text tabular-nums">
                    {String(d.val).padStart(2, '0')}
                  </span>
                                </div>
                            </div>
                            <span className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[#fbcfe8]/85">
                {d.label}
              </span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

// ============================================================================
// 9. MEHNDI & BARAT CARDS WITH CUSTOM ILLUSTRATED BACKGROUNDS + BARBIE LOOK
// ============================================================================
const RoyalEventsShowcase = () => {
    const weddingEvents = [
        {
            id: 'mehndi',
            name: 'MEHNDI',
            urduTitle: 'رسمِ حنا',
            day: 'Friday',
            date: '26 December 2026',
            time: '7:00 PM',
            venueLabel: 'Venue',
            venue: 'Babar Town, Garh Road Samundri',
            mapsUrl:
                'https://www.google.com/maps/place/31%C2%B002\'59.8%22N+72%C2%B057\'52.6%22E/@31.0499351,72.9639683,237m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d31.049934!4d72.964612?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
            bgImage: '/mehndi-bg.jpg', // image_8fe8e1.jpg
            fallbackBg: 'linear-gradient(160deg, #9d174d 0%, #c2410c 55%, #172554 100%)',
            overlayGradient:
                'linear-gradient(180deg, rgba(15, 23, 42, 0.42) 0%, rgba(131, 24, 67, 0.72) 55%, rgba(9, 20, 41, 0.92) 100%)',
            badgeClass: 'bg-[#091429]/90 text-[#fef08a] border border-[#f5c76b]/70',
            timeHighlightClass:
                'bg-[#091429]/85 border border-[#f5c76b]/70 text-[#fef08a] shadow-[0_0_24px_rgba(245,199,107,0.25)]',
            accentColor: '#fef08a',
            subTextColor: '#fbcfe8',
            dividerColor: '#f5c76b'
        },
        {
            id: 'barat',
            name: 'BARAT',
            urduTitle: 'بارات',
            day: 'Saturday',
            date: '27 December 2026',
            time: '5:00 PM',
            venueLabel: 'Marriage Hall',
            venue: 'Zam Zam Marriage Hall, Samundri',
            mapsUrl: null,
            bgImage: '/barat-bg.jpg', // image_8febc3.jpg
            fallbackBg: 'linear-gradient(160deg, #172b54 0%, #831843 55%, #091429 100%)',
            overlayGradient:
                'linear-gradient(180deg, rgba(15, 23, 42, 0.36) 0%, rgba(30, 27, 75, 0.68) 55%, rgba(9, 20, 41, 0.92) 100%)',
            badgeClass: 'bg-gradient-to-r from-[#f5c76b] via-[#fbcfe8] to-[#fef08a] text-[#091429]',
            timeHighlightClass:
                'bg-[#091429]/85 border border-[#f5c76b]/70 text-[#fef08a] shadow-[0_0_26px_rgba(245,199,107,0.28)]',
            accentColor: '#f5c76b',
            subTextColor: '#fbcfe8',
            dividerColor: '#f5c76b',
            featured: true
        }
    ];

    return (
        <section className="relative py-5 px-4 max-w-5xl mx-auto z-20">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-14"
            >
                <p className="text-xs uppercase tracking-[0.36em] text-[#fbcfe8] mb-2">
                    Itinerary
                </p>
                <h2 className="font-cinzel text-3xl sm:text-5xl barbie-gold-text font-bold">
                    Wedding Celebrations
                </h2>
                <div className="w-28 h-[1px] bg-gradient-to-r from-transparent via-[#f5c76b] to-transparent mx-auto mt-4" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
                {weddingEvents.map((ev, idx) => (
                    <motion.article
                        key={ev.id}
                        initial={{ opacity: 0, y: 36 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: idx * 0.16 }}
                        whileHover={{ y: -10, scale: 1.02 }}
                        style={{ background: ev.fallbackBg }}
                        className={`relative mb-8 rounded-t-[175px] rounded-b-3xl border-[2.5px] border-[#f5c76b] p-7 sm:p-8 pt-14 text-[#fffaf8] shadow-[0_26px_65px_rgba(0,0,0,0.72)] flex flex-col justify-between overflow-hidden transition-shadow duration-300 hover:shadow-[0_34px_82px_rgba(236,72,153,0.32)] ${
                            ev.featured ? 'md:-translate-y-2 ring-2 ring-[#fbcfe8]/50' : ''
                        }`}
                    >
                        {/* Illustrated Artwork Background Layer */}
                        <div
                            aria-hidden="true"
                            style={{
                                backgroundImage: `url('${ev.bgImage}')`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center top'
                            }}
                            className="absolute inset-0 bg-no-repeat scale-105 opacity-75 pointer-events-none"
                        />
                        <div
                            aria-hidden="true"
                            style={{ background: ev.overlayGradient }}
                            className="absolute inset-0 pointer-events-none"
                        />

                        {/* Barbie Arch & Corner Filigree */}
                        <MehrabArchFrameSVG className="absolute inset-0 w-full h-full z-10" strokeColor="#f5c76b" />
                        <RosegoldCornerFiligree className="absolute bottom-2 left-2 w-16 h-16 z-10" flipY />
                        <RosegoldCornerFiligree className="absolute bottom-2 right-2 w-16 h-16 z-10" flipX flipY />

                        <div className="relative z-20 text-center mt-2">
                            <BarbieTiaraCrest className="w-24 h-7 mx-auto mb-1" />
                            <span
                                className={`inline-block px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.25em] shadow-sm mb-3 ${ev.badgeClass}`}
                            >
                {ev.day}
              </span>

                            <h3 className="font-cinzel text-3xl sm:text-4xl font-extrabold tracking-wider drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)]">
                                {ev.name}
                            </h3>
                            <p
                                className="font-cormorant text-lg font-semibold mt-0.5 drop-shadow"
                                style={{ color: ev.subTextColor }}
                            >
                                {ev.urduTitle}
                            </p>

                            <div
                                className="w-16 h-[1.5px] mx-auto my-5 opacity-85"
                                style={{ backgroundColor: ev.dividerColor }}
                            />

                            <div className="space-y-3 font-cormorant">
                                <div className="flex items-center justify-center gap-2 text-xl sm:text-2xl font-bold drop-shadow">
                                    <Calendar className="w-5 h-5 shrink-0" style={{ color: ev.accentColor }} />
                                    <span>{ev.date}</span>
                                </div>

                                <div
                                    className={`inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full text-lg sm:text-xl font-bold tracking-wide ${ev.timeHighlightClass}`}
                                >
                                    <Clock className="w-4 h-4 shrink-0" style={{ color: ev.accentColor }} />
                                    <span>{ev.time}</span>
                                </div>
                            </div>
                        </div>

                        <div
                            className="relative z-20 mt-7 pt-4 border-t text-center"
                            style={{ borderColor: `${ev.dividerColor}66` }}
                        >
                            <p
                                className="text-[11px] uppercase tracking-[0.22em] mb-1"
                                style={{ color: ev.subTextColor }}
                            >
                                {ev.venueLabel}
                            </p>
                            <p className="font-cormorant font-bold text-lg leading-snug drop-shadow">
                                {ev.venue}
                            </p>
                            {ev.mapsUrl && (
                                <a
                                    href={ev.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] bg-[#091429]/90 hover:bg-[#091429] border border-[#f5c76b]/70 text-[#fef08a] transition"
                                >
                                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                                    Google Location
                                </a>
                            )}
                        </div>
                    </motion.article>
                ))}
            </div>
        </section>
    );
};

// ============================================================================
// 10. VENUE PLAQUE & GOOGLE MAPS DIRECTIONS
// ============================================================================
const ArchitecturalVenuePlaque = () => {
    const directionsUrl =
        'https://www.google.com/maps/search/?api=1&query=Zam+Zam+Marriage+Hall+Babar+Town+Garh+Road+Samundri';

    return (
        <section className="relative py-5 px-4 max-w-4xl mx-auto z-20">
            <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85 }}
                className="relative rounded-3xl bg-gradient-to-br from-[#172b54] via-[#0f1d3b] to-[#071124] border-2 border-[#f5c76b]/70 p-8 sm:p-12 shadow-[0_28px_80px_rgba(0,0,0,0.8)] text-center overflow-hidden"
            >
                <RosegoldCornerFiligree className="absolute top-2 left-2 w-16 h-16 opacity-85" />
                <RosegoldCornerFiligree className="absolute top-2 right-2 w-16 h-16 opacity-85" flipX />
                <RosegoldCornerFiligree className="absolute bottom-2 left-2 w-16 h-16 opacity-85" flipY />
                <RosegoldCornerFiligree className="absolute bottom-2 right-2 w-16 h-16 opacity-85" flipX flipY />

                <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 mx-auto mb-5 rounded-full gold-foil-bg p-[2px] shadow-[0_0_28px_rgba(245,199,107,0.4)]"
                >
                    <div className="w-full h-full rounded-full bg-[#0f1d3b] flex items-center justify-center">
                        <MapPin className="w-7 h-7 text-[#fbcfe8]" />
                    </div>
                </motion.div>

                <p className="text-xs uppercase tracking-[0.36em] text-[#fbcfe8] mb-2">
                    Venue & Location
                </p>

                <h2 className="font-cinzel text-2xl sm:text-4xl barbie-gold-text font-bold mb-2">
                    BARAT
                </h2>
                <h3 className="font-cinzel text-xl sm:text-3xl barbie-gold-text font-bold mb-2">
                    Zam Zam Marriage Hall, Samundri
                </h3>

                <p className="font-cormorant text-xl sm:text-2xl text-[#fffaf8]/95 font-medium">
                    Babar Town, Garh Road, Samundri
                </p>

                <div className="w-24 h-[1px] bg-[#f5c76b]/55 mx-auto my-6" />

                <p className="text-sm text-[#fbcfe8]/80 max-w-md mx-auto mb-8 leading-relaxed">
                    Open Google Maps for direct navigation to Zam Zam Marriage Hall for the wedding celebration.
                </p>

                <motion.a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full gold-foil-bg text-[#091429] font-bold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-[0_14px_36px_rgba(245,199,107,0.35)] hover:shadow-[0_18px_46px_rgba(236,72,153,0.45)] transition"
                >
                    <Navigation className="w-4 h-4" />
                    Open in Google Maps
                </motion.a>
            </motion.div>
        </section>
    );
};

// ============================================================================
// 11. CLOSING FINALE WITH AWAITING TO WELCOME CARD (image_8fec41.jpg)
// ============================================================================
const EditorialFinale = () => (
    <footer className="relative pt-16 pb-24 px-4 text-center overflow-hidden z-20">
        <div className="hidden sm:flex justify-between max-w-4xl mx-auto px-8 -mb-10 pointer-events-none">
            <div className="animate-lantern-sway">
                <GlowingMughalLantern className="w-14 h-24 opacity-85" />
            </div>
            <div className="animate-lantern-sway" style={{ animationDelay: '-2.2s' }}>
                <GlowingMughalLantern className="w-14 h-24 opacity-85" />
            </div>
        </div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95 }}
            className="max-w-2xl mx-auto"
        >
            <div className="flex items-center justify-center gap-3 mb-6">
                <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-[#f5c76b]" />
                <Sparkles className="w-5 h-5 text-[#fbcfe8]" />
                <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-[#f5c76b]" />
            </div>

            <h2 className="font-calligraphy text-4xl sm:text-6xl barbie-gold-text leading-snug mb-4 px-2">
                We Await Your Presence and Blessings
            </h2>

            <p className="font-cormorant italic text-lg sm:text-xl text-[#fbcfe8]/85 mb-8">
                Warmest regards from the family of Mushtaq Ahmad
            </p>

            {/* Awaiting To Welcome Card with Mughal Arch & Pink Bougainvillea Background (image_8fec41.jpg) */}
            <div
                style={{
                    backgroundImage: `linear-gradient(180deg, rgba(255, 252, 250, 0.84) 0%, rgba(255, 241, 247, 0.88) 60%, rgba(252, 231, 243, 0.94) 100%), url('/awaiting-bg.jpg')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
                className="relative max-w-md mx-auto mb-8 rounded-t-[130px] rounded-b-3xl text-[#091429] border-2 border-[#f5c76b] px-5 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.68)] overflow-hidden"
            >
                <div className="relative z-10">
                    <BarbieTiaraCrest className="w-24 h-7 mx-auto mb-1" />
                    <p className="font-cormorant text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#be185d] mb-4">
                        Awaiting To Welcome
                    </p>
                    <div className="space-y-2.5 font-cormorant text-lg sm:text-xl font-semibold tracking-[0.18em] uppercase text-[#091429]">
                        <p>
                            <a href="tel:03017112416" className="hover:text-[#be185d] transition">
                                MUSHTAQ AHMAD 0301-7112416
                            </a>
                        </p>
                        <p>
                            <a href="tel:03026134397" className="hover:text-[#be185d] transition">
                                IRFAN 0302-6134397
                            </a>
                        </p>
                        <p>
                            <a href="tel:03128335437" className="hover:text-[#be185d] transition">
                                ZAIN 0312-8335437
                            </a>
                        </p>
                    </div>
                </div>
            </div>

            <div className="inline-flex flex-col items-center justify-center px-8 py-4 rounded-2xl border border-[#f5c76b]/50 bg-[#0e1f3f]/90">
        <span className="font-cinzel text-2xl font-bold barbie-gold-text tracking-widest">
          FM
        </span>
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#fbcfe8]/85 mt-1">
          Fatima Mushtaq • December 2026
        </span>
            </div>
        </motion.div>
    </footer>
);

// ============================================================================
// 12. FLOATING VINYL AUDIO TOGGLE
// ============================================================================
const VinylMusicToggle = ({ playing, onToggle }: { playing: boolean; onToggle: () => void }) => (
    <motion.button
        type="button"
        onClick={onToggle}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={playing ? 'Mute instrumental wedding music' : 'Play instrumental wedding music'}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#102142]/95 border border-[#f5c76b]/75 text-[#fffaf8] shadow-[0_12px_32px_rgba(0,0,0,0.75)] backdrop-blur-md cursor-pointer"
    >
        <motion.div
            animate={playing ? { rotate: 360 } : { rotate: 0 }}
            transition={playing ? { duration: 4, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }}
        >
            <Disc className="w-4 h-4 text-[#f5c76b]" />
        </motion.div>
        {playing ? (
            <>
                <Volume2 className="w-3.5 h-3.5 text-[#fbcfe8]" />
                <span className="text-xs font-medium tracking-wider uppercase hidden sm:inline">
          Sound On
        </span>
            </>
        ) : (
            <>
                <VolumeX className="w-3.5 h-3.5 text-[#fbcfe8]/80" />
                <span className="text-xs font-medium tracking-wider uppercase text-[#fbcfe8]">
          Play Sound
        </span>
            </>
        )}
    </motion.button>
);

// ============================================================================
// 13. MAIN APPLICATION ENTRY
// ============================================================================
export default function App() {
    const [gatesOpen, setGatesOpen] = useState(false);
    const [soundOn, setSoundOn] = useState(false);

    const handleToggleSound = () => {
        if (soundOn) {
            bhopaliAudio.stop();
            setSoundOn(false);
        } else {
            bhopaliAudio.start();
            setSoundOn(true);
        }
    };

    useEffect(() => {
        return () => {
            bhopaliAudio.stop();
        };
    }, []);

    return (
        <div className="min-h-screen pink-navy-gold-bg text-[#fffaf8] relative selection:bg-[#ec4899] selection:text-[#091429]">
            <BridalNavyGoldStyles />
            <FadedBarbieCharactersBackground />
            <EditorialAmbientOverlay />
            <VinylMusicToggle playing={soundOn} onToggle={handleToggleSound} />

            <AnimatePresence>
                {!gatesOpen && <PalaceGatefoldIntro onEntered={() => setGatesOpen(true)} />}
            </AnimatePresence>

            {gatesOpen && (
                <motion.main
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="relative z-20"
                >
                    <header className="relative pt-14 sm:pt-20 pb-8 px-4 text-center max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: -14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.85, delay: 0.15 }}
                        >
                            <p className="font-cormorant text-center text-2xl sm:text-3xl text-[#fbcfe8] mb-1.5">
                                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                            </p>
                            <p className="text-[11px] text-center sm:text-xs uppercase tracking-[0.38em] text-[#f5c76b]/85">
                                In The Name of Allah, The Most Beneficent, The Most Merciful
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.95, delay: 0.3 }}
                            className="mt-8 sm:mt-10 py-8 px-4"
                        >
                            <BarbieTiaraCrest className="w-28 h-9 mx-auto mb-2" />

                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f5c76b]/55 bg-[#102142]/85 text-[11px] uppercase tracking-[0.3em] text-[#fbcfe8] mb-5">
                                Wedding Invitation
                            </div>

                            <h1 className="font-calligraphy text-6xl sm:text-7xl md:text-8xl barbie-gold-text drop-shadow-[0_8px_28px_rgba(0,0,0,0.75)] py-2">
                                Fatima Mushtaq
                            </h1>

                            <p className="font-cinzel text-base sm:text-xl md:text-2xl tracking-[0.26em] text-[#fffaf8] font-bold uppercase mt-2">
                                D/O Mushtaq Ahmad
                            </p>

                            <div className="flex items-center justify-center gap-4 mt-6">
                                <span className="w-16 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-[#f5c76b]" />
                                <span className="font-cormorant italic text-lg sm:text-xl text-[#fbcfe8]">
                  26 • 27 December 2026
                </span>
                                <span className="w-16 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-[#f5c76b]" />
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 7, 0] }}
                            transition={{ duration: 2.1, repeat: Infinity }}
                            className="mt-2 inline-flex flex-col items-center text-[#f5c76b]/85"
                        >
              <span className="text-[10px] uppercase tracking-[0.32em] mb-1">
                Scroll & Scratch
              </span>
                            <ChevronDown className="w-5 h-5" />
                        </motion.div>
                    </header>

                    <RosegoldScratchCard />
                    <AstrolabeCountdown />
                    <RoyalEventsShowcase />
                    <ArchitecturalVenuePlaque />
                    <EditorialFinale />
                </motion.main>
            )}
        </div>
    );
}