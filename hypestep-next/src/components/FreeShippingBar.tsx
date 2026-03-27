'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Package, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store';
import Link from 'next/link';

const FREE_SHIPPING_THRESHOLD = 100;

export const FreeShippingBar: React.FC = () => {
  // Use mounted pattern to avoid SSR/persist hydration mismatch
  const [mounted, setMounted] = useState(false);
  const subtotal = useCartStore(s => s.getSubtotal());
  const items = useCartStore(s => s.items);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted || items.length === 0) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const achieved = remaining === 0;

  return (
    <div className={`px-4 py-2.5 transition-all duration-500 ${achieved ? 'bg-green-50 dark:bg-green-900/20 border-b border-green-200 dark:border-green-800' : 'bg-amber-50 dark:bg-amber-900/10 border-b border-amber-100 dark:border-amber-900/20'}`}>
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        {achieved
          ? <Package size={14} className="text-green-600 shrink-0" />
          : <ShoppingBag size={14} className="text-amber-600 shrink-0" />
        }
        <span className={`text-[11px] font-black uppercase tracking-wider shrink-0 ${achieved ? 'text-green-700 dark:text-green-400' : 'text-amber-700 dark:text-amber-400'}`}>
          {achieved ? '🎉 Envío Gratis' : `+$${remaining.toFixed(0)} para envío gratis`}
        </span>
        <div className="flex-1 h-1.5 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`h-full rounded-full ${achieved ? 'bg-green-500' : 'bg-gradient-to-r from-amber-400 to-orange-500'}`}
          />
        </div>
        {!achieved && (
          <Link href="/kicks" className="text-[10px] font-black uppercase tracking-widest flex items-center gap-0.5 text-amber-600 shrink-0">
            + <ArrowRight size={10} />
          </Link>
        )}
      </div>
    </div>
  );
};
