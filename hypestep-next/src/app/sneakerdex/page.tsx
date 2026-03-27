'use client';

import React, { useState, useMemo } from 'react';
import { SNEAKERS } from '@/constants';
import { useWishlistStore } from '@/store';
import { motion, AnimatePresence } from 'framer-motion';
import { Sneaker } from '@/types';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Star, Lock, CheckCircle, Zap, Flame, Crown, Gem } from 'lucide-react';

/* ─── Rarity tiers by price ─── */
type Rarity = 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';

const getRarity = (price: number): Rarity => {
  if (price >= 400) return 'LEGENDARY';
  if (price >= 250) return 'EPIC';
  if (price >= 150) return 'RARE';
  return 'COMMON';
};

const RARITY_CONFIG: Record<Rarity, {
  label: string;
  color: string;
  bg: string;
  border: string;
  glow: string;
  icon: React.ReactNode;
  num: number;
}> = {
  COMMON:    { label: 'Common',    color: 'text-gray-400',   bg: 'bg-gray-100 dark:bg-gray-800',     border: 'border-gray-300 dark:border-gray-600',    glow: '',                               icon: <Star size={11} />,    num: 1 },
  RARE:      { label: 'Rare',      color: 'text-blue-500',   bg: 'bg-blue-50 dark:bg-blue-900/20',   border: 'border-blue-400',   glow: 'shadow-blue-500/30 shadow-lg',   icon: <Zap size={11} />,     num: 2 },
  EPIC:      { label: 'Epic',      color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-500', glow: 'shadow-purple-500/40 shadow-xl', icon: <Flame size={11} />,   num: 3 },
  LEGENDARY: { label: 'Legendary', color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-400', glow: 'shadow-yellow-500/50 shadow-2xl', icon: <Crown size={11} />,  num: 4 },
};

/* ─── Individual Dex Card ─── */
function DexCard({
  sneaker, isCollected, index, onClick,
}: { sneaker: Sneaker; isCollected: boolean; index: number; onClick: () => void }) {
  const rarity = getRarity(sneaker.price);
  const cfg = RARITY_CONFIG[rarity];

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02, duration: 0.3 }}
      whileHover={{ scale: isCollected ? 1.04 : 1.02, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`relative rounded-2xl border-2 p-3 text-left transition-all duration-300 ${
        isCollected
          ? `${cfg.border} ${cfg.bg} ${cfg.glow}`
          : 'border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#111]'
      }`}
    >
      {/* Rarity badge */}
      <div className={`absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${cfg.color} bg-white/80 dark:bg-black/60`}>
        {cfg.icon} {cfg.label}
      </div>

      {/* Dex number */}
      <p className="text-[10px] font-black text-gray-300 dark:text-gray-700 mb-1">#{String(index + 1).padStart(3, '0')}</p>

      {/* Image */}
      <div className="relative aspect-square flex items-center justify-center overflow-hidden rounded-xl mb-2">
        <img
          src={sneaker.image}
          alt={sneaker.name}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-contain transition-all duration-500 ${isCollected ? '' : 'grayscale opacity-30 blur-[1px]'}`}
        />
        {!isCollected && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Lock size={24} className="text-gray-400" />
          </div>
        )}
        {isCollected && rarity === 'LEGENDARY' && (
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/10 to-transparent rounded-xl pointer-events-none" />
        )}
      </div>

      {/* Info */}
      <div>
        <p className={`text-xs font-black leading-tight truncate ${isCollected ? 'dark:text-white' : 'text-gray-400 dark:text-gray-600'}`}>
          {isCollected ? sneaker.name : '???'}
        </p>
        <p className={`text-[10px] mt-0.5 ${isCollected ? 'text-gray-400' : 'text-gray-300 dark:text-gray-700'}`}>
          {isCollected ? sneaker.brand : '??????'}
        </p>
      </div>

      {/* Collected checkmark */}
      {isCollected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 left-2"
        >
          <CheckCircle size={14} className="text-green-500 fill-green-100" />
        </motion.div>
      )}
    </motion.button>
  );
}

/* ─── Stat bar ─── */
function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400 uppercase tracking-widest font-bold">{label}</span>
        <span className="font-black dark:text-white">{value}</span>
      </div>
      <div className="h-1.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(value / 100) * 100}%` }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
        />
      </div>
    </div>
  );
}

export default function SneakerDex() {
  const wishlistItems = useWishlistStore(s => s.items);
  const collectedIds = new Set(wishlistItems.map(s => s.id));

  const [selected, setSelected] = useState<Sneaker | null>(null);
  const [filterRarity, setFilterRarity] = useState<Rarity | 'ALL'>('ALL');
  const [showCollected, setShowCollected] = useState<'ALL' | 'COLLECTED' | 'LOCKED'>('ALL');

  const filteredSneakers = useMemo(() => {
    return SNEAKERS.filter(s => {
      const rarityMatch = filterRarity === 'ALL' || getRarity(s.price) === filterRarity;
      const collected = collectedIds.has(s.id);
      const collectedMatch =
        showCollected === 'ALL' ||
        (showCollected === 'COLLECTED' && collected) ||
        (showCollected === 'LOCKED' && !collected);
      return rarityMatch && collectedMatch;
    });
  }, [filterRarity, showCollected, wishlistItems]);

  const totalCollected = SNEAKERS.filter(s => collectedIds.has(s.id)).length;
  const totalSneakers = SNEAKERS.length;
  const completionPct = Math.round((totalCollected / totalSneakers) * 100);

  const selectedRarity = selected ? getRarity(selected.price) : null;
  const selectedCfg = selectedRarity ? RARITY_CONFIG[selectedRarity] : null;

  // Generate pseudo stats from price + name
  const getStats = (s: Sneaker) => {
    const base = s.price / 10;
    const nameSeed = s.name.charCodeAt(0) + s.name.charCodeAt(s.name.length - 1);
    return {
      Comodidad: Math.min(99, Math.round(base * 0.6 + (nameSeed % 30))),
      Estilo:    Math.min(99, Math.round(base * 0.8 + (nameSeed % 20) + 10)),
      Rareza:    Math.min(99, Math.round((s.price / 5) + (nameSeed % 15))),
      Durabilidad: Math.min(99, Math.round(base * 0.5 + (nameSeed % 25) + 15)),
    };
  };

  const countByRarity = (r: Rarity) => ({
    collected: SNEAKERS.filter(s => getRarity(s.price) === r && collectedIds.has(s.id)).length,
    total: SNEAKERS.filter(s => getRarity(s.price) === r).length,
  });

  return (
    <div className="min-h-screen dark:bg-[#0a0a0a]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md border-b border-gray-100 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-6 flex-wrap">
            <Link href="/profile" className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-black dark:hover:text-white transition-colors">
              <ArrowLeft size={16} /> Perfil
            </Link>
            <div className="flex items-center gap-3">
              <Gem size={28} className="text-blue-500" />
              <h1 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase dark:text-white">SneakerDex</h1>
            </div>

            {/* Completion */}
            <div className="flex items-center gap-3 ml-auto">
              <div className="text-right hidden sm:block">
                <p className="text-xs text-gray-400 uppercase tracking-widest">Coleccionados</p>
                <p className="text-xl font-black dark:text-white">{totalCollected} / {totalSneakers}</p>
              </div>
              <div className="w-32 h-3 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPct}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-yellow-400"
                />
              </div>
              <span className="text-sm font-black dark:text-white">{completionPct}%</span>
            </div>
          </div>

          {/* Rarity filter tabs — scrollable x on mobile */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
            {(['ALL', 'COMMON', 'RARE', 'EPIC', 'LEGENDARY'] as const).map(r => {
              const cfg = r !== 'ALL' ? RARITY_CONFIG[r] : null;
              const stats = r !== 'ALL' ? countByRarity(r) : null;
              return (
                <button
                  key={r}
                  onClick={() => setFilterRarity(r)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest border-2 transition-all ${
                    filterRarity === r
                      ? r === 'ALL'
                        ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                        : `${cfg!.border} ${cfg!.bg} ${cfg!.color}`
                      : 'border-gray-200 dark:border-white/10 text-gray-400 hover:border-gray-400'
                  }`}
                >
                  {cfg?.icon} {r === 'ALL' ? 'Todos' : cfg!.label}
                  {stats && <span className="opacity-60">({stats.collected}/{stats.total})</span>}
                </button>
              );
            })}
            <div className="flex gap-1 shrink-0">
              {(['ALL', 'COLLECTED', 'LOCKED'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setShowCollected(f)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 transition-all ${
                    showCollected === f
                      ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                      : 'border-gray-200 dark:border-white/10 text-gray-400'
                  }`}
                >
                  {f === 'ALL' ? '📋 Todos' : f === 'COLLECTED' ? '✅ Capturados' : '🔒 Sin Capturar'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        {/* Grid */}
        <div className="flex-1 min-w-0">
          {totalCollected === 0 && (
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-2xl text-sm text-blue-700 dark:text-blue-300 font-medium">
              💡 <strong>Tip:</strong> Agrega zapatillas a tu Bóveda (lista de deseos) para &quot;capturarlas&quot; en tu SneakerDex.
            </div>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredSneakers.map((sneaker, i) => (
              <DexCard
                key={sneaker.id}
                sneaker={sneaker}
                isCollected={collectedIds.has(sneaker.id)}
                index={SNEAKERS.indexOf(sneaker)}
                onClick={() => setSelected(sneaker)}
              />
            ))}
          </div>
          {filteredSneakers.length === 0 && (
            <div className="py-20 text-center text-gray-400 font-bold uppercase tracking-widest">
              No hay sneakers en esta categoría.
            </div>
          )}
        </div>

        {/* Desktop Detail Panel — md+ only */}
        <AnimatePresence mode="wait">
          {selected && selectedCfg && (
            <motion.aside
              key={selected.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`hidden md:block w-80 shrink-0 rounded-3xl border-2 p-6 space-y-5 sticky top-32 h-fit bg-white dark:bg-[#111] ${selectedCfg.border} ${selectedCfg.glow}`}
            >
              {/* Rarity banner */}
              <div className={`flex items-center justify-between`}>
                <span className={`flex items-center gap-1.5 text-xs font-black uppercase tracking-widest ${selectedCfg.color}`}>
                  {selectedCfg.icon} {selectedCfg.label}
                </span>
                <span className="text-xs text-gray-400 font-bold">
                  #{String(SNEAKERS.indexOf(selected) + 1).padStart(3, '0')}
                </span>
              </div>

              {/* Image */}
              <div className={`aspect-square ${selectedCfg.bg} rounded-2xl flex items-center justify-center p-4 relative overflow-hidden`}>
                {selectedRarity === 'LEGENDARY' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-transparent to-orange-400/20" />
                )}
                {collectedIds.has(selected.id) ? (
                  <img src={selected.image} alt={selected.name} referrerPolicy="no-referrer" className="w-full h-full object-contain drop-shadow-2xl" />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-gray-400">
                    <Lock size={48} className="opacity-30" />
                    <p className="text-xs font-bold uppercase tracking-widest">Sin Capturar</p>
                  </div>
                )}
              </div>

              {/* Name + Brand */}
              <div>
                {collectedIds.has(selected.id) ? (
                  <><h2 className="text-xl font-black tracking-tighter dark:text-white leading-tight">{selected.name}</h2>
                  <p className="text-sm text-gray-400 mt-1">{selected.brand}</p>
                  <p className={`text-2xl font-black mt-2 ${selectedCfg.color}`}>${selected.price.toFixed(2)}</p></>
                ) : (
                  <><h2 className="text-xl font-black tracking-tighter text-gray-400">??? ???</h2>
                  <p className="text-sm text-gray-300 dark:text-gray-700 mt-1">?????</p>
                  <p className="text-2xl font-black mt-2 text-gray-300 dark:text-gray-700">$???.??</p></>
                )}
              </div>

              {/* Stats */}
              {collectedIds.has(selected.id) ? (
                <div className="space-y-3">
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Estadísticas</h3>
                  {Object.entries(getStats(selected)).map(([k, v]) => (<StatBar key={k} label={k} value={v} />))}
                </div>
              ) : (
                <div className="space-y-3">
                  {[0,1,2,3].map(i => (<div key={i} className="space-y-1"><div className="h-3 bg-gray-100 dark:bg-white/5 rounded w-16" /><div className="h-1.5 bg-gray-100 dark:bg-white/5 rounded" /></div>))}
                </div>
              )}

              {/* Status + CTA */}
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${collectedIds.has(selected.id) ? 'bg-green-50 dark:bg-green-900/20 text-green-600' : 'bg-gray-100 dark:bg-white/5 text-gray-400'}`}>
                {collectedIds.has(selected.id)
                  ? <><CheckCircle size={16} /> <span className="text-xs font-black uppercase tracking-widest">Capturado ✓</span></>
                  : <><Lock size={16} /> <span className="text-xs font-black uppercase tracking-widest">Sin capturar</span></>
                }
              </div>
              <div className="flex gap-2">
                <Link href={`/product/${selected.id}`}
                  className="flex-1 py-3 text-xs font-black uppercase tracking-widest text-center bg-black dark:bg-white text-white dark:text-black rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center gap-1">
                  Ver Producto <ExternalLink size={12} />
                </Link>
                <button onClick={() => setSelected(null)}
                  className="px-4 py-3 text-xs font-black border-2 border-gray-200 dark:border-white/10 rounded-xl text-gray-400 hover:border-gray-400 transition-colors">
                  ✕
                </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Bottom Sheet — visible on < md */}
      <AnimatePresence>
        {selected && selectedCfg && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.div
              key={`sheet-${selected.id}`}
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-[#111] rounded-t-3xl border-t-2 max-h-[88vh] overflow-y-auto md:hidden ${selectedCfg.border}`}
            >
              {/* Grab handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-gray-300 dark:bg-white/20 rounded-full" />
              </div>
              <div className="px-6 pb-8 space-y-4">
                {/* Header row */}
                <div className="flex items-center justify-between">
                  <span className={`flex items-center gap-1.5 text-xs font-black uppercase tracking-widest ${selectedCfg.color}`}>
                    {selectedCfg.icon} {selectedCfg.label}
                  </span>
                  <button onClick={() => setSelected(null)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10">
                    <span className="text-gray-400 text-lg leading-none">✕</span>
                  </button>
                </div>
                {/* Horizontal layout: image + info */}
                <div className="flex gap-4 items-start">
                  <div className={`w-28 h-28 shrink-0 ${selectedCfg.bg} rounded-2xl flex items-center justify-center p-2`}>
                    {collectedIds.has(selected.id)
                      ? <img src={selected.image} alt={selected.name} referrerPolicy="no-referrer" className="w-full h-full object-contain" />
                      : <Lock size={32} className="text-gray-400 opacity-30" />
                    }
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-black tracking-tighter dark:text-white leading-tight">
                      {collectedIds.has(selected.id) ? selected.name : '??? ???'}
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">{collectedIds.has(selected.id) ? selected.brand : '?????'}</p>
                    <p className={`text-xl font-black mt-1 ${selectedCfg.color}`}>
                      {collectedIds.has(selected.id) ? `$${selected.price.toFixed(2)}` : '$???.??'}
                    </p>
                    <div className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${collectedIds.has(selected.id) ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 dark:bg-white/5 text-gray-400'}`}>
                      {collectedIds.has(selected.id) ? <><CheckCircle size={12} /> Capturado</> : <><Lock size={12} /> Sin capturar</>}
                    </div>
                  </div>
                </div>
                {/* Stats */}
                {collectedIds.has(selected.id) && (
                  <div className="space-y-2.5">
                    {Object.entries(getStats(selected)).map(([k, v]) => (<StatBar key={k} label={k} value={v} />))}
                  </div>
                )}
                {/* CTA */}
                <Link href={`/product/${selected.id}`}
                  className="block w-full py-4 text-sm font-black uppercase tracking-widest text-center bg-black dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center gap-2">
                  Ver Producto <ExternalLink size={14} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
