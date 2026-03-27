'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Bell, BellOff } from 'lucide-react';
import { toast } from 'sonner';

const UPCOMING_DROPS = [
  { name: 'Nike Air Max 97 "Silver Bullet"', brand: 'Nike', date: new Date('2026-04-05T10:00:00'), image: '🥈' },
  { name: 'Adidas Yeezy 700 V3 "Azael"', brand: 'Adidas', date: new Date('2026-04-12T12:00:00'), image: '🌊' },
  { name: 'New Balance 2002R "Rain Cloud"', brand: 'New Balance', date: new Date('2026-04-20T09:00:00'), image: '🌧️' },
];

function Countdown({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState(Math.max(0, targetDate.getTime() - Date.now()));

  useEffect(() => {
    const i = setInterval(() => setTimeLeft(Math.max(0, targetDate.getTime() - Date.now())), 1000);
    return () => clearInterval(i);
  }, [targetDate]);

  const d = Math.floor(timeLeft / 86_400_000);
  const h = Math.floor((timeLeft % 86_400_000) / 3_600_000);
  const m = Math.floor((timeLeft % 3_600_000) / 60_000);
  const s = Math.floor((timeLeft % 60_000) / 1000);

  return (
    <div className="flex gap-2">
      {[
        { v: d, l: 'D' }, { v: h, l: 'H' }, { v: m, l: 'M' }, { v: s, l: 'S' },
      ].map(({ v, l }) => (
        <div key={l} className="bg-black dark:bg-white text-white dark:text-black w-11 h-11 rounded-lg flex flex-col items-center justify-center">
          <span className="text-sm font-black leading-none">{String(v).padStart(2, '0')}</span>
          <span className="text-[8px] opacity-60">{l}</span>
        </div>
      ))}
    </div>
  );
}

export const DropsCountdown: React.FC = () => {
  const [notified, setNotified] = useState<Set<string>>(new Set());

  const toggleNotify = (name: string) => {
    const next = new Set(notified);
    if (next.has(name)) {
      next.delete(name);
      toast('Alerta desactivada', { description: name });
    } else {
      next.add(name);
      toast.success('¡Te avisaremos!', { description: `Recibirás una alerta para ${name}` });
    }
    setNotified(next);
  };

  return (
    <section className="space-y-8">
      <div className="flex items-center gap-4">
        <Clock size={28} className="dark:text-white" />
        <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase dark:text-white">Próximos Drops</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {UPCOMING_DROPS.map(drop => (
          <motion.div
            key={drop.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 rounded-3xl p-6 space-y-4 hover:shadow-lg transition-shadow"
          >
            <div className="text-5xl text-center py-4">{drop.image}</div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest">{drop.brand}</p>
              <p className="font-black text-lg tracking-tighter dark:text-white">{drop.name}</p>
              <p className="text-xs text-gray-400 mt-1">
                {drop.date.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
            <Countdown targetDate={drop.date} />
            <button
              onClick={() => toggleNotify(drop.name)}
              className={`w-full py-3 text-xs font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all ${
                notified.has(drop.name)
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 dark:bg-white/10 text-black dark:text-white hover:bg-gray-200 dark:hover:bg-white/20'
              }`}
            >
              {notified.has(drop.name) ? <><BellOff size={14} /> Alerta Activa</> : <><Bell size={14} /> Notifícame</>}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
