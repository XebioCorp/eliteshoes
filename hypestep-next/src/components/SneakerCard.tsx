'use client';

import React, { useState, useEffect } from 'react';
import { Sneaker } from '../types';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import { useWishlistStore } from '../store';
import { toast } from 'sonner';

interface SneakerCardProps {
  sneaker: Sneaker;
  variant?: 'default' | 'compact' | 'vault';
}

export const SneakerCard: React.FC<SneakerCardProps> = ({ sneaker, variant = 'default' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const toggleWishlist = useWishlistStore(state => state.toggleItem);
  const isInWishlist = useWishlistStore(state => state.isInWishlist(sneaker.id));
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHovered && sneaker.images && sneaker.images.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex(prev => (prev + 1) % sneaker.images!.length);
      }, 700);
    } else {
      setCurrentImageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, sneaker.images]);

  const currentImage = sneaker.images && sneaker.images.length > 0
    ? sneaker.images[currentImageIndex]
    : sneaker.image;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(sneaker);
    if (isInWishlist) {
      toast('Eliminado de guardados', { description: sneaker.name });
    } else {
      toast.success('Guardado en la Bóveda', {
        description: sneaker.name,
        action: { label: 'Ver', onClick: () => window.location.href = '/saved' }
      });
    }
  };

  if (variant === 'vault') {
    return (
      <Link href={`/product/${sneaker.id}`} className="block h-full">
        <motion.div
          whileHover={{ y: -4 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="bg-white/40 dark:bg-white/10 backdrop-blur-sm border border-white/20 dark:border-white/5 rounded-2xl p-4 cursor-pointer group h-full"
        >
          <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-gray-50 dark:bg-black/50 flex items-center justify-center">
            <img
              src={currentImage}
              alt={sneaker.name}
              className="w-4/5 h-auto object-contain transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-2 right-2 px-2 py-0.5 bg-blue-500 text-white text-[9px] font-bold uppercase tracking-widest rounded-full">
              Verificado
            </div>
          </div>
          <h3 className="text-sm font-bold truncate dark:text-gray-200">{sneaker.name}</h3>
          <p className="text-[11px] text-gray-500 mt-0.5">${sneaker.price.toFixed(2)}</p>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link href={`/product/${sneaker.id}`} className="block h-full">
      <motion.div
        whileHover={{ y: -4 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="bg-white dark:bg-[#141414] rounded-2xl p-3 sm:p-4 cursor-pointer group border border-gray-100 dark:border-white/5 h-full flex flex-col relative overflow-hidden transition-shadow duration-300 hover:shadow-lg"
      >
        {/* Image area */}
        <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-gray-50 dark:bg-black/30 flex items-center justify-center">
          <img
            src={currentImage}
            alt={sneaker.name}
            className="w-[85%] h-[85%] object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-sm"
            referrerPolicy="no-referrer"
          />

          {/* Wishlist — always visible on mobile via opacity-100, hover-only on desktop */}
          <button
            onClick={handleWishlist}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 dark:bg-black/70 backdrop-blur-sm shadow-sm transition-all active:scale-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            {mounted && (
              <Heart
                size={15}
                className={`transition-colors ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
              />
            )}
          </button>

          {/* Sold out overlay */}
          {sneaker.isSoldOut && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[2px] rounded-xl">
              <span className="text-lg font-black text-white tracking-tighter uppercase border-2 border-white px-3 py-1 rotate-[-12deg]">AGOTADO</span>
            </div>
          )}

          {/* Limited badge */}
          {sneaker.isLimited && !sneaker.isSoldOut && (
            <div className="absolute top-2 left-2 bg-orange-500 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
              Limitado
            </div>
          )}

          {/* Low stock */}
          {sneaker.stock !== undefined && sneaker.stock <= 3 && !sneaker.isSoldOut && (
            <div className="absolute bottom-2 left-2 bg-orange-500/90 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
              ⚠️ Últimas {sneaker.stock}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex items-end justify-between gap-2 mt-auto">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest truncate">{sneaker.brand}</p>
            <h3 className="text-sm font-black text-gray-900 dark:text-gray-100 leading-snug line-clamp-2">{sneaker.name}</h3>
            <p className="text-base font-black text-black dark:text-white mt-1">${sneaker.price.toFixed(2)}</p>
          </div>
          {/* Quick cart icon — always visible on mobile */}
          <div className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-black dark:bg-white text-white dark:text-black">
            <ShoppingCart size={16} />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
