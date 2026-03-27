'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { SNEAKERS } from '@/constants';
import Link from 'next/link';

export const SearchModal: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim().length > 0
    ? SNEAKERS.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.brand.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  const toggle = useCallback(() => setOpen(p => !p), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); toggle(); }
      if (e.key === '/' && !open && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); setOpen(true); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, toggle]);

  useEffect(() => {
    if (open) { setQuery(''); setTimeout(() => inputRef.current?.focus(), 100); }
  }, [open]);

  return (
    <>
      {/* Trigger button for Navbar */}
      <button onClick={toggle}
        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
        title="Buscar (Ctrl+K)">
        <Search size={20} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-start justify-center pt-[15vh] px-4"
          >
            <motion.div
              initial={{ y: -30, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.97 }}
              onClick={e => e.stopPropagation()}
              className="bg-white dark:bg-[#111] rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              {/* Input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 dark:border-white/10">
                <Search size={20} className="text-gray-400 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Buscar zapatillas, marcas..."
                  className="flex-1 bg-transparent outline-none text-sm font-medium dark:text-white placeholder-gray-400"
                />
                <kbd className="hidden sm:block text-[10px] font-bold text-gray-400 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded">ESC</kbd>
                <button onClick={() => setOpen(false)}><X size={18} className="text-gray-400" /></button>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto">
                {query.trim() && results.length === 0 && (
                  <div className="px-5 py-8 text-center text-gray-400 text-sm">No se encontraron resultados para &quot;{query}&quot;</div>
                )}
                {results.map(s => (
                  <Link
                    key={s.id}
                    href={`/product/${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <div className="w-12 h-12 bg-gray-50 dark:bg-black/50 rounded-lg overflow-hidden flex items-center justify-center p-1 shrink-0">
                      <img src={s.image} alt={s.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold dark:text-white truncate">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.brand}</p>
                    </div>
                    <p className="text-sm font-black dark:text-white shrink-0">${s.price.toFixed(2)}</p>
                  </Link>
                ))}
              </div>

              {!query.trim() && (
                <div className="px-5 py-6 text-center text-gray-400 text-xs uppercase tracking-widest">
                  Escribe para buscar • <kbd className="bg-gray-100 dark:bg-white/10 px-1.5 py-0.5 rounded">Ctrl+K</kbd>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
