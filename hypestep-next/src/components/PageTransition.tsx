'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

// Staggered diagonal strips — editorial magazine feel
const STRIP_COUNT = 7;

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();

  return (
    <>
      {/* Diagonal Strips Transition */}
      <AnimatePresence>
        <div key={`strips-${pathname}`} className="fixed inset-0 z-[9990] pointer-events-none flex">
          {Array.from({ length: STRIP_COUNT }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{
                duration: 0.55,
                delay: i * 0.06,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{ originY: 0, width: `${100 / STRIP_COUNT}%` }}
              className="h-full bg-black dark:bg-white"
            />
          ))}
        </div>
      </AnimatePresence>

      {/* Page content — fades in after strips retract */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35, ease: 'easeOut' }}
        className="flex-1 flex flex-col"
      >
        {children}
      </motion.div>
    </>
  );
};
