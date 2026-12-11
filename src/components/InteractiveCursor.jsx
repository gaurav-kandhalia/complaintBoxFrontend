import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const SEGMENT_COUNT = 12;

function SnakeSegment({ prevX, prevY, index, isHovering }) {
  // Each segment follows the previous one with a slightly softer spring
  const springConfig = { damping: 22, stiffness: 320, mass: 0.4 };
  const x = useSpring(prevX, springConfig);
  const y = useSpring(prevY, springConfig);

  // Taper size and opacity from head to tail
  const progress = index / SEGMENT_COUNT;
  const size = isHovering ? 18 - progress * 12 : 14 - progress * 10;
  const opacity = 1 - progress * 0.85;

  return (
    <>
      <motion.div
        style={{
          x,
          y,
          width: size,
          height: size,
          opacity,
        }}
        className={`pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-150 ${
          index === 0
            ? 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]'
            : index % 2 === 0
            ? 'bg-cyan-500/80'
            : 'bg-indigo-500/70'
        }`}
      />
      {index + 1 < SEGMENT_COUNT && (
        <SnakeSegment
          prevX={x}
          prevY={y}
          index={index + 1}
          isHovering={isHovering}
        />
      )}
    </>
  );
}

function InteractiveCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest('button') ||
        target.closest('a') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      {/* Soft Ambient Spotlight Glow */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl"
      />

      {/* Chained Snake Segments */}
      <SnakeSegment
        prevX={mouseX}
        prevY={mouseY}
        index={0}
        isHovering={isHovering}
      />
    </div>
  );
}

export default InteractiveCursor;