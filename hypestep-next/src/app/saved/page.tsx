'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlistStore } from '@/store';
import { SneakerCard } from '@/components/SneakerCard';
import Link from 'next/link';

export default function SavedVault() {
  const { items } = useWishlistStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-gray-100 dark:border-white/10 pb-8">
        <div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-none">Guardados</h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest mt-4">TUS SELECCIONES PERSONALES</p>
        </div>
        <div className="text-lg font-display tracking-widest uppercase">
          {items.length} {items.length === 1 ? 'PAR' : 'PARES'}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {items.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[40vh] text-center space-y-6"
          >
            <div className="w-24 h-24 border-4 border-dashed border-gray-200 dark:border-white/10 rounded-full flex items-center justify-center opacity-50">
              <span className="text-2xl">💔</span>
            </div>
            <div>
              <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">Bóveda Vacía</h2>
              <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Aún no has guardado nada para más tarde.</p>
            </div>
            <Link 
              href="/kicks"
              className="px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors inline-block"
            >
              Explorar Catálogo
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {items.map((sneaker) => (
              <motion.div 
                key={sneaker.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              >
                <SneakerCard sneaker={sneaker} variant="default" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
