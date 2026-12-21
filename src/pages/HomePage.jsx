import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function SnowOverlay() {
  const snowflakes = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}vw`,
        size: Math.random() * 6 + 3,
        duration: Math.random() * 3 + 3,
        delay: Math.random() * 2,
        drift: (Math.random() - 0.5) * 80,
        opacity: Math.random() * 0.6 + 0.4,
      })),
    []
  );

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          initial={{ y: '-5vh', x: 0, opacity: 0 }}
          animate={{
            y: '105vh',
            x: [0, flake.drift, -flake.drift * 0.5, flake.drift * 0.5],
            opacity: [0, flake.opacity, flake.opacity, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
          }}
          className="absolute top-0 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"
        />
      ))}
    </motion.div>,
    document.body
  );
}

function HomePage() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [isSnowing, setIsSnowing] = useState(false);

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
      {/* Full-viewport Snow Overlay rendered into document.body */}
      <AnimatePresence>{isSnowing && <SnowOverlay />}</AnimatePresence>

      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl shadow-2xl">
        {/* Ambient Animated Background Blobs */}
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
          {/* Live Network Status Badge */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Local Network Online • Ready for Client PCs
          </motion.div>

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
                onMouseEnter={() => setIsSnowing(true)}
                onMouseLeave={() => setIsSnowing(false)}
                whileHover={{ scale: 1.06 }}
                className="inline-block cursor-pointer rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-semibold text-cyan-300 transition-shadow hover:border-cyan-400/60 hover:shadow-[0_0_12px_rgba(34,211,238,0.35)]"
              >
                Gaurav Kandhalia
              </motion.span>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;