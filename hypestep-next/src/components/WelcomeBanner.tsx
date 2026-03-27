'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, Copy, Check } from 'lucide-react';

export const WelcomeBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seen = localStorage.getItem('elite-welcome-seen');
    if (!seen) {
      // Show after 2s delay for dramatic effect
      const t = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem('elite-welcome-seen', '1');
  };

  const copyCoupon = async () => {
    await navigator.clipboard.writeText('WELCOME10');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 200, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="fixed bottom-24 left-6 z-[9970] max-w-sm w-full"
        >
          <div className="bg-gradient-to-br from-black via-gray-900 to-black dark:from-white dark:via-gray-100 dark:to-white text-white dark:text-black rounded-3xl p-6 shadow-2xl relative overflow-hidden">
            {/* Decorative glow */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl opacity-20" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-purple-500 rounded-full blur-3xl opacity-20" />

            <button onClick={dismiss} className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/10 dark:hover:bg-black/10 transition-colors">
              <X size={16} />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                <Gift size={20} className="text-black" />
              </div>
              <div>
                <p className="font-black text-sm uppercase tracking-widest">¡Bienvenido!</p>
                <p className="text-[10px] uppercase tracking-widest opacity-60">Primera visita</p>
              </div>
            </div>

            <p className="text-sm font-medium opacity-80 mb-4">
              Usa este cupón en tu primer pedido y obtén un <strong className="text-yellow-400 dark:text-yellow-600">10% de descuento</strong>.
            </p>

            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/10 dark:bg-black/10 rounded-xl px-4 py-3 font-black text-lg tracking-[0.3em] text-center">
                WELCOME10
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={copyCoupon}
                className={`p-3 rounded-xl transition-all ${copied ? 'bg-green-500' : 'bg-white/10 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/20'}`}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
