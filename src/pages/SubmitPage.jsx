import { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ComplaintForm from '../components/ComplaintForm';

function BouncingBallsOverlay() {
  const balls = useMemo(() => {
    const colors = [
      'from-cyan-300 to-cyan-500 shadow-cyan-400/60',
      'from-sky-300 to-blue-500 shadow-blue-400/60',
      'from-emerald-300 to-emerald-500 shadow-emerald-400/60',
      'from-indigo-300 to-indigo-500 shadow-indigo-400/60',
      'from-amber-300 to-orange-500 shadow-amber-400/60',
    ];

    return Array.from({ length: 42 }, (_, i) => {
      const size = Math.random() * 14 + 10; // 10px to 24px
      const floorY = `calc(100vh - ${size + 6}px)`;
      const bounce1 = `calc(100vh - ${size + 95 + Math.random() * 80}px)`;
      const bounce2 = `calc(100vh - ${size + 35 + Math.random() * 40}px)`;

      return {
        id: i,
        left: `${Math.random() * 94 + 2}vw`,
        size,
        delay: Math.random() * 0.45,
        duration: Math.random() * 0.6 + 1.4,
        drift: (Math.random() - 0.5) * 90,
        floorY,
        bounce1,
        bounce2,
        color: colors[i % colors.length],
      };
    });
  }, []);

  return createPortal(
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {balls.map((ball) => (
        <motion.div
          key={ball.id}
          initial={{ y: -40, x: 0, scale: 0.85 }}
          animate={{
            y: [-40, ball.floorY, ball.bounce1, ball.floorY, ball.bounce2, ball.floorY],
            x: [0, ball.drift * 0.4, ball.drift * 0.7, ball.drift * 0.9, ball.drift, ball.drift * 1.05],
            scale: [0.9, 1, 1, 1, 1, 1],
          }}
          transition={{
            duration: ball.duration,
            delay: ball.delay,
            times: [0, 0.45, 0.65, 0.82, 0.92, 1],
            ease: ['easeIn', 'easeOut', 'easeIn', 'easeOut', 'easeIn'],
          }}
          style={{
            left: ball.left,
            width: ball.size,
            height: ball.size,
          }}
          className={`absolute top-0 rounded-full bg-gradient-to-br ${ball.color} shadow-lg`}
        />
      ))}
    </motion.div>,
    document.body
  );
}

function SubmitPage() {
  const [showBalls, setShowBalls] = useState(false);

  useEffect(() => {
    if (!showBalls) return;
    const timer = setTimeout(() => setShowBalls(false), 3200);
    return () => clearTimeout(timer);
  }, [showBalls]);

  return (
    <>
      <AnimatePresence>{showBalls && <BouncingBallsOverlay />}</AnimatePresence>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
        <h3 className="mb-5 text-lg font-semibold text-white">
          Submit a Classroom Complaint
        </h3>
        <ComplaintForm onSuccess={() => setShowBalls(true)} />
      </div>
    </>
  );
}

export default SubmitPage;