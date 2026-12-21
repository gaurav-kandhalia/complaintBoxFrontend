import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function useRainAudio(isRaining, isMuted) {
  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const sourceNodeRef = useRef(null);
  const [needsGesture, setNeedsGesture] = useState(false);

  const stopAudio = useCallback(() => {
    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;
    audioCtxRef.current = null;
    gainNodeRef.current = null;
    sourceNodeRef.current = null;

    if (!ctx) return;
    try {
      if (gain && ctx.state === 'running') {
        gain.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      }
      setTimeout(() => {
        try {
          ctx.close();
        } catch {
          // Ignore
        }
      }, 450);
    } catch {
      // Ignore
    }
  }, []);

  const unlockAndPlay = useCallback(() => {
    if (!isRaining || isMuted) return;

    try {
      let ctx = audioCtxRef.current;
      if (!ctx || ctx.state === 'closed') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        ctx = new AudioCtx();

        // 4 seconds of rich pink noise + light raindrop texture
        const bufferSize = ctx.sampleRate * 4;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = buffer.getChannelData(0);

        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.14;
          const droplet = Math.random() > 0.997 ? (Math.random() * 2 - 1) * 0.25 : 0;
          output[i] = Math.max(-1, Math.min(1, pink + droplet));
          b6 = white * 0.115926;
        }

        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = buffer;
        noiseSource.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1600;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.45, ctx.currentTime);

        noiseSource.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        noiseSource.start(0);

        audioCtxRef.current = ctx;
        gainNodeRef.current = gainNode;
        sourceNodeRef.current = noiseSource;
      }

      if (ctx.state === 'suspended') {
        ctx.resume().then(() => {
          setNeedsGesture(ctx.state !== 'running');
        });
      }

      setNeedsGesture(ctx.state !== 'running');
    } catch {
      setNeedsGesture(true);
    }
  }, [isRaining, isMuted]);

  useEffect(() => {
    if (!isRaining || isMuted) {
      setNeedsGesture(false);
      stopAudio();
      return;
    }

    // Attempt immediate playback on mount/trigger
    unlockAndPlay();

    // If Chrome blocks initial autoplay, unlock on the very first click/tap/key
    const handleGesture = () => {
      unlockAndPlay();
    };

    window.addEventListener('pointerdown', handleGesture);
    window.addEventListener('keydown', handleGesture);

    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, [isRaining, isMuted, unlockAndPlay, stopAudio]);

  useEffect(() => stopAudio, [stopAudio]);

  return { needsGesture, unlockAndPlay };
}

function RainAndUmbrellaOverlay({ onComplete }) {
  const raindrops = useMemo(
    () =>
      Array.from({ length: 85 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 105}vw`,
        height: Math.random() * 16 + 12,
        duration: Math.random() * 0.45 + 0.55,
        delay: Math.random() * 1.2,
        opacity: Math.random() * 0.45 + 0.25,
      })),
    []
  );

  const puddles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${(i + 0.5) * 8}vw`,
        delay: Math.random() * 1.5,
      })),
    []
  );

  const strideDuration = 1.1;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Falling Raindrops */}
      {raindrops.map((drop) => (
        <motion.div
          key={drop.id}
          initial={{ y: '-10vh', x: 0 }}
          animate={{ y: '108vh', x: -35 }}
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: drop.left,
            height: drop.height,
            opacity: drop.opacity,
          }}
          className="absolute top-0 w-[1.5px] rotate-[12deg] rounded-full bg-gradient-to-b from-transparent via-cyan-300 to-sky-400"
        />
      ))}

      {/* Subtle Ground Ripple Rings */}
      {puddles.map((puddle) => (
        <motion.div
          key={puddle.id}
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: [0.2, 1.4], opacity: [0.6, 0] }}
          transition={{
            duration: 1.3,
            delay: puddle.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          style={{ left: puddle.left }}
          className="absolute bottom-2 h-2 w-8 -translate-x-1/2 rounded-full border border-cyan-400/40"
        />
      ))}

      {/* Smooth Horizontal Walk: Right -> Left */}
      <motion.div
        initial={{ x: '105vw' }}
        animate={{ x: '-150px' }}
        transition={{ duration: 10, ease: 'linear' }}
        onAnimationComplete={onComplete}
        style={{ willChange: 'transform' }}
        className="absolute bottom-2 left-0"
      >
        <motion.div
          animate={{ y: [0, -3.5, 0, -3.5, 0] }}
          transition={{
            duration: strideDuration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ willChange: 'transform' }}
          className="relative"
        >
          <div className="absolute -top-2 left-3 h-16 w-24 rounded-full bg-cyan-400/20 blur-xl" />

          <svg
            width="120"
            height="140"
            viewBox="0 0 120 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
          >
            <motion.g
              animate={{ rotate: [-1.5, 1.5, -1.5] }}
              transition={{
                duration: strideDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '65px 95px' }}
            >
              <g transform="rotate(-8 56 38)">
                <path
                  d="M12 42 C18 14, 94 14, 100 42 Q78 36, 56 42 Q34 36, 12 42 Z"
                  fill="url(#umbrellaGrad)"
                  stroke="#67e8f9"
                  strokeWidth="1.5"
                />
                <path
                  d="M56 17 C45 25, 38 33, 34 40"
                  stroke="#cffafe"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path
                  d="M56 17 C67 25, 74 33, 78 40"
                  stroke="#cffafe"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <line
                  x1="56"
                  y1="11"
                  x2="56"
                  y2="17"
                  stroke="#67e8f9"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M56 40 L56 80 C56 85, 62 85, 62 80"
                  stroke="#cbd5e1"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>

              <circle
                cx="66"
                cy="56"
                r="8.5"
                fill="#e2e8f0"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <circle cx="62" cy="55" r="1.3" fill="#0f172a" />

              <path
                d="M59 66 L74 66 L78 96 L56 96 Z"
                fill="#0284c7"
                stroke="#38bdf8"
                strokeWidth="1.4"
              />

              <path
                d="M64 71 L53 76 L56 68"
                stroke="#e2e8f0"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Back Leg */}
            <motion.g
              animate={{ rotate: [-20, 20, -20] }}
              transition={{
                duration: strideDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '68px 95px' }}
            >
              <path
                d="M68 95 L69 111 L72 126"
                stroke="#64748b"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M72 126 L65 126"
                stroke="#475569"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Front Leg */}
            <motion.g
              animate={{ rotate: [20, -20, 20] }}
              transition={{
                duration: strideDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '64px 95px' }}
            >
              <path
                d="M64 95 L63 111 L61 126"
                stroke="#cbd5e1"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M61 126 L54 126"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </motion.g>

            <defs>
              <linearGradient
                id="umbrellaGrad"
                x1="12"
                y1="14"
                x2="100"
                y2="42"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

function HomePage() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [isRaining, setIsRaining] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // Synthesized rain sound synced with isRaining
  useRainAudio(isRaining, isMuted);

  const steps = [
    {
      title: '1. Select Class & Floor',
      desc: 'Pick your exact class (Nursery–10th), section, and floor in seconds.',
      icon: '🏫',
    },
    {
      title: '2. Describe the Issue',
      desc: 'Write a quick note about sound, projector, or classroom hardware.',
      icon: '✍️',
    },
    {
      title: '3. Instant Admin Delivery',
      desc: 'Sent directly over the local network to the central admin PC.',
      icon: '⚡',
    },
  ];

  return (
    <>
      <AnimatePresence>
        {isRaining && (
          <RainAndUmbrellaOverlay onComplete={() => setIsRaining(false)} />
        )}
      </AnimatePresence>

      {/* Outer Glow Wrapper */}
      <div className="group/box relative">
        <motion.div
          animate={{
            opacity: isRaining ? [0.65, 0.9, 0.65] : [0.35, 0.6, 0.35],
            scale: isRaining ? [1, 1.02, 1] : [0.99, 1.01, 0.99],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500/40 via-blue-500/35 to-indigo-500/40 blur-2xl transition-opacity duration-500 group-hover/box:opacity-80"
        />

        <div
          className={`relative overflow-hidden rounded-2xl border bg-slate-900/75 backdrop-blur-xl transition-all duration-500 ${
            isRaining
              ? 'border-cyan-400/60 shadow-[0_0_65px_-10px_rgba(34,211,238,0.45)]'
              : 'border-cyan-500/30 shadow-[0_0_50px_-12px_rgba(34,211,238,0.28)] hover:border-cyan-400/50 hover:shadow-[0_0_60px_-10px_rgba(34,211,238,0.38)]'
          }`}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
          />

          <div className="relative z-10 p-8 sm:p-10">
            {/* Top Status & Rain Sound Control Row */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Local Network Online • Ready for Client PCs
              </motion.div>

              {isRaining && (
                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-500/20 cursor-pointer"
                >
                  <span>{isMuted ? '🔇' : '🌧️'}</span>
                  <span>{isMuted ? 'Unmute Rain' : 'Rain Sound On'}</span>
                </button>
              )}
            </div>

            {/* Hero Title & Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Classroom Issue?{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Report it in seconds.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
            >
              A fast, zero-hassle complaint desk connecting every classroom PC directly
              to the central administration desk.
            </motion.p>

            {/* Primary Interactive CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/submit')}
                className="group relative inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-cyan-500/25 transition-shadow hover:shadow-cyan-500/40 cursor-pointer"
              >
                <span>Put a Complaint</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </motion.button>
            </motion.div>

            {/* Interactive 3-Step Workflow Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                    whileHover={{ y: -4 }}
                    onMouseEnter={() => setActiveStep(index)}
                    onClick={() => setActiveStep(index)}
                    className={`cursor-pointer rounded-xl border p-4 transition-colors duration-200 ${
                      isActive
                        ? 'border-cyan-500/50 bg-cyan-500/10 shadow-lg shadow-cyan-500/5'
                        : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="mb-2 text-2xl">{step.icon}</div>
                    <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Personal Reference / Footer */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-5 text-xs text-slate-500">
              <span>Classroom Complaint Management • v1.0</span>
              <span className="font-medium text-slate-400">
                Designed &amp; Built by{' '}
                <motion.span
                  onClick={() => setIsRaining(true)}
                  whileHover={{ scale: 1.06 }}
                  title="Replay rain walk"
                  className="inline-block cursor-pointer rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-semibold text-cyan-300 transition-shadow hover:border-cyan-400/60 hover:shadow-[0_0_12px_rgba(34,211,238,0.35)]"
                >
                  Gaurav Kandhalia
                </motion.span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;