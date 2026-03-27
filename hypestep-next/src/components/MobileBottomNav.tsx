'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, BookMarked, User, ShoppingBag } from 'lucide-react';
import { useCartStore, useWishlistStore } from '@/store';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/',         icon: Home,        label: 'Inicio'    },
  { href: '/kicks',    icon: Search,       label: 'Tienda'    },
  { href: '/saved',    icon: BookMarked,   label: 'Bóveda'   },
  { href: '/profile',  icon: User,         label: 'Perfil'    },
];

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore(s => s.getTotalItems());
  const wishlistCount = useWishlistStore(s => s.items.length);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-gray-100 dark:border-white/10 safe-area-inset-bottom">
      <div className="grid grid-cols-5 h-16">
        {NAV_LINKS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center justify-center gap-0.5 relative"
            >
              <motion.div
                animate={{ scale: active ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={`flex flex-col items-center gap-0.5 ${active ? 'text-black dark:text-white' : 'text-gray-400 dark:text-gray-600'}`}
              >
                {active && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -top-0 w-8 h-0.5 rounded-b-full bg-black dark:bg-white"
                  />
                )}
                <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
                <span className={`text-[9px] font-bold uppercase tracking-wider leading-none ${active ? 'text-black dark:text-white' : 'text-gray-400 dark:text-gray-600'}`}>
                  {label}
                </span>
              </motion.div>

              {/* Wishlist badge */}
              {href === '/saved' && wishlistCount > 0 && (
                <span className="absolute top-2 right-4 bg-red-500 text-white text-[8px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
          );
        })}

        {/* Cart button - center prominent */}
        <Link
          href="/checkout"
          className="flex flex-col items-center justify-center gap-0.5 relative"
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center -mt-4 shadow-xl relative ${
            pathname === '/checkout' ? 'bg-black dark:bg-white' : 'bg-black dark:bg-white'
          }`}>
            <ShoppingBag size={20} className="text-white dark:text-black" strokeWidth={2} />
            {totalItems > 0 && (
              <AnimatePresence>
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border-2 border-white dark:border-[#0a0a0a]"
                >
                  {totalItems}
                </motion.span>
              </AnimatePresence>
            )}
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-600 leading-none">
            Carrito
          </span>
        </Link>
      </div>
    </nav>
  );
};
