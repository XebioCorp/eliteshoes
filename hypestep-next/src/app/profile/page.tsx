'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, LogOut, ExternalLink, Trophy, Star, Zap, Copy, Check, Users, Gem } from 'lucide-react';
import { useHypePointsStore, useWishlistStore } from '@/store';
import { SNEAKERS } from '@/constants';
import Link from 'next/link';

const LEVELS = [
  { name: 'Rookie',  min: 0,   icon: '👟', color: 'from-gray-500 to-gray-600' },
  { name: 'Pro',     min: 100, icon: '🔥', color: 'from-orange-500 to-red-500' },
  { name: 'Elite',   min: 300, icon: '💎', color: 'from-blue-500 to-purple-500' },
  { name: 'Legend',  min: 600, icon: '👑', color: 'from-yellow-400 to-amber-500' },
];

function getLevel(pts: number) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (pts >= LEVELS[i].min) return { current: LEVELS[i], next: LEVELS[i + 1] || null, index: i };
  }
  return { current: LEVELS[0], next: LEVELS[1], index: 0 };
}

export default function Profile() {
  const { points, totalEarned } = useHypePointsStore();
  const wishlistItems = useWishlistStore(s => s.items);
  const { current, next } = getLevel(totalEarned);
  const progress = next ? ((totalEarned - current.min) / (next.min - current.min)) * 100 : 100;
  const [refCopied, setRefCopied] = useState(false);
  const referralCode = 'ELITE-' + (typeof window !== 'undefined' ? btoa(Date.now().toString()).slice(0, 6).toUpperCase() : 'ABC123');

  const copyReferral = async () => {
    const link = `https://eliteshoes.com/?ref=${referralCode}`;
    await navigator.clipboard.writeText(link);
    setRefCopied(true);
    setTimeout(() => setRefCopied(false), 2000);
  };

  const dummyOrders = [
    { id: '#ORD-0019', date: '25 Mar 2026', total: 69.50, status: 'En Tránsito', items: 1 },
    { id: '#ORD-0012', date: '10 Feb 2026', total: 139.90, status: 'Entregado', items: 2 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-gray-100 dark:border-white/10 pb-8">
        <div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-none dark:text-white">Mi Bóveda</h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest mt-4">miembro ELITE DESDE 2024</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-red-500 hover:text-red-600 transition-colors">
          <LogOut size={16} />
          Cerrar Sesión
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Personal Details */}
          <div className="bg-gray-50 dark:bg-[#111] rounded-3xl p-6 border border-gray-100 dark:border-white/10 transition-colors">
            <h3 className="font-black text-xl tracking-tighter uppercase mb-4 dark:text-white">Detalles Personales</h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p><strong className="text-black dark:text-white">Nombre:</strong> Usuario Tester</p>
              <p><strong className="text-black dark:text-white">Email:</strong> admin@eliteshoes.com</p>
              <p><strong className="text-black dark:text-white">Celular:</strong> +51 987 654 321</p>
            </div>
            <button className="text-blue-500 text-xs font-bold uppercase tracking-widest mt-4 hover:underline">Editar Información</button>
          </div>

          {/* SneakerDex */}
          <Link href="/sneakerdex" className="block">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-6 border border-blue-500/30 text-white cursor-pointer relative overflow-hidden"
            >
              <div className="absolute -top-6 -right-6 text-white/10 text-9xl select-none">🎮</div>
              <div className="flex items-center gap-2 mb-4">
                <Gem size={20} />
                <h3 className="font-black text-lg tracking-tighter uppercase">SneakerDex</h3>
              </div>
              <p className="text-3xl font-black">
                {wishlistItems.length} <span className="text-sm font-bold text-white/70">/ {SNEAKERS.length}</span>
              </p>
              <p className="text-xs text-white/70 mt-1 uppercase tracking-widest">Sneakers Capturados</p>
              <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all"
                  style={{ width: `${Math.min((wishlistItems.length / SNEAKERS.length) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-white/60 mt-2">Ver Colección →</p>
            </motion.div>
          </Link>

          {/* Hype Points Panel */}
          <div className={`bg-gradient-to-br ${current.color} text-white rounded-3xl p-6 relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl opacity-10 -mr-16 -mt-16" />
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{current.icon}</span>
              <div>
                <h3 className="font-black text-xl tracking-tighter uppercase">Nivel {current.name}</h3>
                <p className="text-[10px] uppercase tracking-widest opacity-70">
                  {next ? `${next.min - totalEarned} pts para ${next.name}` : '¡Nivel máximo alcanzado!'}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full bg-white rounded-full"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-black/20 rounded-2xl p-3 text-center">
                <p className="text-2xl font-black">{points}</p>
                <p className="text-[9px] uppercase tracking-widest opacity-70">Pts Disponibles</p>
              </div>
              <div className="bg-black/20 rounded-2xl p-3 text-center">
                <p className="text-2xl font-black">{totalEarned}</p>
                <p className="text-[9px] uppercase tracking-widest opacity-70">Pts Totales</p>
              </div>
            </div>

            {points >= 100 && (
              <p className="text-xs mt-3 text-center font-bold bg-white/20 rounded-full py-1">
                ✨ ¡Tienes $5 de descuento disponible!
              </p>
            )}
          </div>

          {/* Referral Card */}
          <div className="bg-black dark:bg-white text-white dark:text-black rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-purple-500 rounded-full blur-3xl opacity-30" />
            <div className="flex items-center gap-2 mb-3">
              <Users size={18} />
              <h3 className="font-black tracking-tighter uppercase">Invita y Gana</h3>
            </div>
            <p className="text-xs opacity-70 mb-4">Comparte tu link. Cuando tu amigo compre, ambos ganan 50 pts.</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/10 dark:bg-black/10 rounded-lg px-3 py-2 text-xs font-mono font-bold truncate">
                {referralCode}
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={copyReferral}
                className={`p-2 rounded-lg transition-all ${refCopied ? 'bg-green-500 text-white' : 'bg-white/10 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/20'}`}
              >
                {refCopied ? <Check size={16} /> : <Copy size={16} />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="lg:col-span-3 space-y-8">
          <h2 className="text-3xl font-black tracking-tighter uppercase flex items-center gap-4 dark:text-white">
            <Package /> Mis Pedidos
          </h2>

          <div className="space-y-4">
            {dummyOrders.map((order) => (
              <div key={order.id} className="bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 p-6 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:shadow-lg transition-all duration-300">
                <div className="space-y-1">
                  <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-white/10 text-[10px] font-bold uppercase tracking-widest rounded-full mb-2 dark:text-white">
                    {order.status}
                  </span>
                  <h4 className="font-black text-xl tracking-tighter uppercase dark:text-white">{order.id}</h4>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{order.date} • {order.items} artículo(s)</p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Pagado</p>
                    <p className="font-display text-2xl tracking-tighter dark:text-white">${order.total.toFixed(2)}</p>
                  </div>
                  <button className="p-4 bg-gray-50 dark:bg-white/10 rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors dark:text-white">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Points History */}
          <div className="space-y-4">
            <h2 className="text-3xl font-black tracking-tighter uppercase flex items-center gap-4 dark:text-white">
              <Zap /> Historial de Puntos
            </h2>
            <div className="bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 rounded-3xl overflow-hidden">
              {[
                { action: 'Compra #ORD-0019', pts: '+70', date: '25 Mar 2026', icon: '🛒' },
                { action: 'Compra #ORD-0012', pts: '+140', date: '10 Feb 2026', icon: '🛒' },
                { action: 'Bono de Bienvenida', pts: '+25', date: '01 Ene 2026', icon: '🎁' },
              ].map((h, i) => (
                <div key={i} className={`flex items-center justify-between px-6 py-4 ${i > 0 ? 'border-t border-gray-100 dark:border-white/10' : ''}`}>
                  <div className="flex items-center gap-4">
                    <span className="text-xl">{h.icon}</span>
                    <div>
                      <p className="font-bold text-sm dark:text-white">{h.action}</p>
                      <p className="text-xs text-gray-400">{h.date}</p>
                    </div>
                  </div>
                  <span className="font-black text-green-500">{h.pts}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
