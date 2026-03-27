'use client';

import React from 'react';
import { SNEAKERS } from '@/constants';
import { SneakerCard } from '@/components/SneakerCard';
import { motion } from 'framer-motion';
import { Settings, LogOut, CreditCard, Package } from 'lucide-react';

export default function Vault() {
  const collection = SNEAKERS.slice(0, 8);
  const trackedDrops = SNEAKERS.slice(2, 5);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gray-50/50 pb-24"
    >
      {/* Header */}
      <section className="relative h-[40vh] flex items-center overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-orange-50/50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row justify-between items-center gap-12 relative z-10 pt-12 md:pt-0">
          <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter leading-none text-black uppercase text-center md:text-left">
            Mi Bóveda
          </h1>
          
          <div className="bg-white/80 backdrop-blur-md border border-gray-100 p-8 rounded-3xl shadow-xl flex flex-col items-center gap-4 min-w-[300px]">
            <div className="text-center space-y-1">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">Puntaje Hype</h2>
              <p className="text-5xl font-black tracking-tighter">850</p>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-blue-500"
              />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Miembro Desde: 2021</p>
            <button className="mt-4 px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-gray-800 transition-all">
              Editar Perfil
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-32">
        {/* My Collection */}
        <section className="space-y-12">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase">Mi Colección</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {collection.map((sneaker) => (
              <SneakerCard 
                key={sneaker.id} 
                sneaker={sneaker} 
                variant="vault"
              />
            ))}
          </div>
        </section>

        {/* Tracked Drops */}
        <section className="space-y-12">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase">Lanzamientos Seguidos</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {trackedDrops.map((sneaker) => (
              <div key={sneaker.id} className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-2xl p-4 cursor-pointer group hover:bg-white/60 transition-colors">
                <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
                  <img 
                    src={sneaker.image} 
                    alt={sneaker.name} 
                    className="w-4/5 h-auto object-contain transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                    FEB 2026
                  </div>
                </div>
                <h3 className="text-sm font-bold truncate">{sneaker.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Account Settings */}
        <section className="max-w-2xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 sm:p-12 shadow-xl space-y-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase">Configuración de Cuenta</h2>
            <div className="space-y-4">
              <button className="w-full py-4 flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-50 rounded-xl transition-all group">
                <Package size={18} className="text-gray-400 group-hover:text-black transition-colors" />
                Historial de Pedidos
              </button>
              <button className="w-full py-4 flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-50 rounded-xl transition-all group">
                <CreditCard size={18} className="text-gray-400 group-hover:text-black transition-colors" />
                Envío y Facturación
              </button>
              <button className="w-full py-4 flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-50 rounded-xl transition-all group">
                <Settings size={18} className="text-gray-400 group-hover:text-black transition-colors" />
                Privacidad
              </button>
              <div className="pt-8 border-t border-gray-100">
                <button className="w-full py-4 flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-xl transition-all group">
                  <LogOut size={18} />
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
