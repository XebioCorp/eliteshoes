'use client';

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  delay: number;
  size: number;
  emoji: string;
  duration: number;
}

interface HypeParticlesProps {
  active: boolean;
  onComplete: () => void;
}

const EMOJIS = ['👟', '👟', '✨', '⭐', '💥', '🔥', '👟'];

export const HypeParticles: React.FC<HypeParticlesProps> = ({ active, onComplete }) => {
  const particles: Particle[] = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.4,
    size: 20 + Math.random() * 24,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    duration: 0.8 + Math.random() * 0.6,
  }));

  useEffect(() => {
    if (active) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 1800);
      return () => clearTimeout(timeout);
    }
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: '-10vh', x: `${p.x}vw`, opacity: 1, rotate: 0, scale: 1 }}
              animate={{
                y: '110vh',
                opacity: [1, 1, 0],
                rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
                scale: [1, 1.3, 0.8],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeIn',
              }}
              style={{ position: 'absolute', fontSize: p.size, top: 0, left: 0 }}
            >
              {p.emoji}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
};
