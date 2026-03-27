'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store';
import Link from 'next/link';

export const AbandonedCartPopup: React.FC = () => {
  const [show, setShow] = useState(false);
  const items = useCartStore(s => s.items);
  const getSubtotal = useCartStore(s => s.getSubtotal);

  useEffect(() => {
    if (items.length === 0) return;
    const shown = sessionStorage.getItem('elite-abandoned-shown');
    if (shown) return;

    // Show after 60 seconds of having items in cart
    const timer = setTimeout(() => {
      setShow(true);
      sessionStorage.setItem('elite-abandoned-shown', '1');
    }, 60000);

    return () => clearTimeout(timer);
  }, [items]);

  if (items.length === 0) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 30 }}
            className="bg-white dark:bg-[#111] rounded-3xl p-8 max-w-md w-full shadow-2xl text-center space-y-6 relative"
          >
            <button onClick={() => setShow(false)} className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <X size={18} className="dark:text-white" />
            </button>

            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag size={28} className="text-orange-500" />
            </div>

            <div>
              <h2 className="text-2xl font-black uppercase tracking-tighter dark:text-white">¿Te vas sin comprar?</h2>
              <p className="text-sm text-gray-500 mt-2">
                Tienes <strong className="text-black dark:text-white">{items.length} artículo(s)</strong> por un total de{' '}
                <strong className="text-black dark:text-white">${getSubtotal().toFixed(2)}</strong> esperándote.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-black/50 rounded-2xl p-4">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Usa este código ahora:</p>
              <p className="text-2xl font-black tracking-[0.3em] dark:text-white">VUELVE5</p>
              <p className="text-xs text-green-500 font-bold mt-1">5% extra de descuento</p>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShow(false)} className="flex-1 py-3 border-2 border-gray-200 dark:border-white/10 text-sm font-bold uppercase tracking-widest rounded-xl hover:border-black dark:hover:border-white transition-colors dark:text-white">
                Seguir viendo
              </button>
              <Link href="/checkout" onClick={() => setShow(false)}
                className="flex-1 py-3 bg-black dark:bg-white text-white dark:text-black text-sm font-bold uppercase tracking-widest rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                Pagar <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
