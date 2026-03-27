'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, ShoppingBag, Heart, Moon, Sun, LogIn, Menu, X, Home, Footprints, Gamepad2 } from 'lucide-react';
import { useCartStore, useWishlistStore } from '@/store';
import { useTheme } from 'next-themes';
import { SearchModal } from './SearchModal';
import { LoginModal } from './LoginModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Syne } from 'next/font/google';

const syne = Syne({ subsets: ['latin'], weight: ['700', '800'] });

const NAV_LINKS = [
  { href: '/',            label: 'Inicio',        icon: <Home size={18} /> },
  { href: '/kicks',       label: 'Zapatillas',    icon: <Footprints size={18} /> },
  { href: '/sneakerdex',  label: '🎮 SneakerDex', icon: <Gamepad2 size={18} /> },
  { href: '/saved',       label: 'Bóveda',        icon: <Heart size={18} /> },
  { href: '/profile',     label: 'Mi Perfil',     icon: <User size={18} /> },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const totalItems = useCartStore(state => state.getTotalItems());
  const wishlistItems = useWishlistStore(state => state.items);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  React.useEffect(() => { setMounted(true); }, []);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md border-b border-gray-100 dark:border-white/10 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">

            {/* Logo */}
            <Link href="/" className={`${syne.className} text-2xl sm:text-3xl font-extrabold tracking-tighter uppercase flex items-center gap-1 shrink-0`}>
              Elite <span className="text-blue-500">Shoes</span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-5 lg:gap-7">
              {NAV_LINKS.slice(0, 3).map(l => (
                <Link key={l.href} href={l.href}
                  className={`text-sm font-semibold hover:text-black dark:hover:text-white transition-colors ${pathname === l.href ? 'text-black dark:text-white underline underline-offset-4' : 'text-gray-500 dark:text-gray-400'}`}>
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <SearchModal />

              {mounted && (
                <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Toggle Dark Mode">
                  {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              )}

              {/* Login — hidden on smallest screens */}
              <button onClick={() => setLoginOpen(true)}
                className="hidden sm:flex p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                title="Iniciar Sesión">
                <LogIn size={20} />
              </button>

              {/* Wishlist */}
              <Link href="/saved" className="hidden sm:flex p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors relative">
                <Heart size={20} />
                {mounted && wishlistItems.length > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Profile — hidden on mobile */}
              <Link href="/profile" className="hidden sm:flex p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors">
                <User size={20} />
              </Link>

              {/* Cart — always visible */}
              <Link href="/checkout" className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors relative">
                <ShoppingBag size={20} />
                {mounted && totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Hamburger — mobile only */}
              <button onClick={() => setMobileOpen(v => !v)}
                className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            />
            {/* Slide panel */}
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white dark:bg-[#0f0f0f] border-l border-gray-100 dark:border-white/10 flex flex-col md:hidden"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/10">
                <span className={`${syne.className} text-2xl font-extrabold tracking-tighter uppercase`}>
                  Elite<span className="text-blue-500">Shoes</span>
                </span>
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10">
                  <X size={20} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto p-6 space-y-2">
                {NAV_LINKS.map((l, i) => (
                  <motion.div key={l.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <Link href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                        pathname === l.href
                          ? 'bg-black dark:bg-white text-white dark:text-black'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}>
                      {l.icon}
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Drawer footer */}
              <div className="p-6 border-t border-gray-100 dark:border-white/10 space-y-3">
                <button onClick={() => { setLoginOpen(true); setMobileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-black dark:bg-white text-white dark:text-black rounded-2xl text-sm font-black uppercase tracking-widest">
                  <LogIn size={16} /> Iniciar Sesión
                </button>
                {mounted && (
                  <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="w-full flex items-center gap-3 px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-2xl text-sm font-black uppercase tracking-widest text-gray-600 dark:text-gray-400">
                    {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                    {theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
};
