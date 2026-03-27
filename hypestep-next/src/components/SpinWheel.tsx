'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift } from 'lucide-react';
import { toast } from 'sonner';

const PRIZES = [
  { label: '5% OFF',      color: '#1a1a1a', text: '#fff', coupon: 'HYPE5',    discount: 5  },
  { label: '🚚 GRATIS',   color: '#2c2c2c', text: '#fff', coupon: 'FREESHIP', discount: 0  },
  { label: '10% OFF',     color: '#3d3d3d', text: '#fff', coupon: 'HYPE10',   discount: 10 },
  { label: '¡Nada! 😢',  color: '#555',    text: '#fff', coupon: null,        discount: 0  },
  { label: '15% OFF',     color: '#1a1a1a', text: '#fff', coupon: 'HYPE15',   discount: 15 },
  { label: '25% OFF',     color: '#2c2c2c', text: '#fff', coupon: 'DROPS25',  discount: 25 },
];

const SEGMENT_ANGLE = 360 / PRIZES.length;

export const SpinWheel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<typeof PRIZES[0] | null>(null);
  const [canSpin, setCanSpin] = useState(() => {
    if (typeof window === 'undefined') return true;
    const last = localStorage.getItem('elite-last-spin');
    if (!last) return true;
    return Date.now() - Number(last) > 86_400_000; // 24h
  });
  const rotRef = useRef(rotation);
  rotRef.current = rotation;

  const spin = () => {
    if (!canSpin || spinning) return;
    setSpinning(true);
    setResult(null);

    const winIndex = Math.floor(Math.random() * PRIZES.length);
    const baseAngle = 360 * 6; // 6 full rotations
    const targetAngle = baseAngle + (360 - winIndex * SEGMENT_ANGLE - SEGMENT_ANGLE / 2);
    const newRot = rotRef.current + targetAngle;
    setRotation(newRot);

    setTimeout(() => {
      setSpinning(false);
      setResult(PRIZES[winIndex]);
      setCanSpin(false);
      localStorage.setItem('elite-last-spin', String(Date.now()));
      if (PRIZES[winIndex].coupon) {
        localStorage.setItem('elite-spin-coupon', PRIZES[winIndex].coupon!);
        toast.success(`¡Ganaste ${PRIZES[winIndex].label}!`, { description: `Código: ${PRIZES[winIndex].coupon}` });
      }
    }, 4200);
  };

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xs font-black uppercase tracking-widest rounded-full shadow-lg hover:scale-105 transition-transform"
      >
        <Gift size={14} /> Ruleta
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 40 }}
              className="bg-white dark:bg-[#111] rounded-3xl p-8 shadow-2xl max-w-md w-full text-center relative space-y-8"
            >
              <button onClick={() => setIsOpen(false)} className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                <X size={20} className="dark:text-white" />
              </button>

              <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter dark:text-white">Ruleta Diaria</h2>
                <p className="text-gray-400 text-sm mt-1">
                  {canSpin ? '¡Haz girar para ganar un descuento!' : 'Ya giraste hoy. Vuelve mañana.'}
                </p>
              </div>

              {/* Wheel */}
              <div className="relative w-64 h-64 mx-auto">
                {/* Pointer */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10 w-0 h-0"
                  style={{ borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: '24px solid #000' }} />

                <motion.div
                  style={{ rotate: rotation }}
                  transition={{ duration: 4, ease: [0.2, 0, 0.1, 1] }}
                  className="w-full h-full rounded-full overflow-hidden border-8 border-black dark:border-white shadow-2xl"
                >
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    {PRIZES.map((prize, i) => {
                      const startDeg = i * SEGMENT_ANGLE - 90;
                      const endDeg = startDeg + SEGMENT_ANGLE;
                      const toRad = (d: number) => (d * Math.PI) / 180;
                      const x1 = 100 + 100 * Math.cos(toRad(startDeg));
                      const y1 = 100 + 100 * Math.sin(toRad(startDeg));
                      const x2 = 100 + 100 * Math.cos(toRad(endDeg));
                      const y2 = 100 + 100 * Math.sin(toRad(endDeg));
                      const midDeg = startDeg + SEGMENT_ANGLE / 2;
                      const tx = 100 + 60 * Math.cos(toRad(midDeg));
                      const ty = 100 + 60 * Math.sin(toRad(midDeg));
                      return (
                        <g key={i}>
                          <path d={`M100,100 L${x1},${y1} A100,100 0 0,1 ${x2},${y2} Z`} fill={prize.color} stroke="#000" strokeWidth="1" />
                          <text x={tx} y={ty} fill={prize.text} fontSize="9" fontWeight="900" textAnchor="middle" dominantBaseline="middle"
                            transform={`rotate(${midDeg + 90}, ${tx}, ${ty})`}>
                            {prize.label}
                          </text>
                        </g>
                      );
                    })}
                    <circle cx="100" cy="100" r="12" fill="#000" />
                  </svg>
                </motion.div>
              </div>

              <AnimatePresence>
                {result && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 dark:bg-black/50 rounded-2xl p-6 space-y-2">
                    <p className="text-2xl font-black dark:text-white">{result.label}</p>
                    {result.coupon && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Usa el código <strong className="text-black dark:text-white font-black">{result.coupon}</strong> en tu próximo pedido
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                onClick={spin}
                disabled={!canSpin || spinning}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {spinning ? '¡Girando...!' : canSpin ? '¡Girar Ruleta!' : 'Vuelve mañana'}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
