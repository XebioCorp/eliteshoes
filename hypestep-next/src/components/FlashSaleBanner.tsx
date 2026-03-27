'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame } from 'lucide-react';

interface FlashSaleBannerProps {
  durationHours?: number;
}

export const FlashSaleBanner: React.FC<FlashSaleBannerProps> = ({ durationHours = 3 }) => {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    // All localStorage access on client only
    const stored = localStorage.getItem('elite-flash-end');
    let target: number;
    if (stored && Number(stored) > Date.now()) {
      target = Number(stored);
    } else {
      target = Date.now() + durationHours * 3600 * 1000;
      localStorage.setItem('elite-flash-end', String(target));
    }
    setTimeLeft(Math.max(0, target - Date.now()));

    const i = setInterval(() => {
      const remaining = Math.max(0, target - Date.now());
      setTimeLeft(remaining);
      if (remaining === 0) clearInterval(i);
    }, 1000);
    return () => clearInterval(i);
  }, [durationHours]);

  // Show nothing on SSR and before effect runs (avoids hydration mismatch)
  if (timeLeft === null || timeLeft <= 0) return null;

  const hrs = Math.floor(timeLeft / 3_600_000);
  const mins = Math.floor((timeLeft % 3_600_000) / 60_000);
  const secs = Math.floor((timeLeft % 60_000) / 1000);
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-red-600 text-white px-3 py-2.5 text-center relative overflow-hidden"
    >
      <motion.div
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div className="flex items-center justify-center gap-2 sm:gap-3 relative z-10 flex-wrap">
        <Flame size={15} className="animate-pulse shrink-0" />
        <span className="text-[11px] sm:text-sm font-black uppercase tracking-widest">
          Flash Sale — 30% OFF
        </span>
        <div className="flex items-center gap-1 bg-black/30 px-2.5 py-1 rounded-full">
          <Clock size={12} />
          <span className="font-mono font-black text-xs tracking-wider">
            {pad(hrs)}:{pad(mins)}:{pad(secs)}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
