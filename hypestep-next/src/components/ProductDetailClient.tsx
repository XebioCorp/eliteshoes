'use client';

import React, { useState, useEffect } from 'react';
import { Sneaker } from '@/types';
import { SIZES, SNEAKERS } from '@/constants';
import { ChevronDown, ArrowRight, Check, ChevronLeft, ChevronRight, Share2, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore, useRecentlyViewedStore } from '@/store';
import Link from 'next/link';
import { toast } from 'sonner';
import { HypeParticles } from '@/components/HypeParticles';
import { SneakerCard } from '@/components/SneakerCard';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { Reviews } from '@/components/Reviews';

interface ProductDetailClientProps {
  sneaker: Sneaker;
}

export const ProductDetailClient: React.FC<ProductDetailClientProps> = ({ sneaker }) => {
  const [selectedSize, setSelectedSize] = useState<string>('US 10');
  const [activeTab, setActiveTab] = useState<string>('details');
  const [added, setAdded] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [hypeActive, setHypeActive] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [liveViewers, setLiveViewers] = useState(0);

  // Low stock map: seeded per product id so it's consistent
  const lowStockMap: Record<string, number | null> = React.useMemo(() => {
    const seed = sneaker.id.charCodeAt(0) + sneaker.id.charCodeAt(sneaker.id.length - 1);
    return Object.fromEntries(
      SIZES.map((size, i) => {
        const stockVal = (seed + i * 7) % 12;
        return [size, stockVal < 4 ? (stockVal + 1) : null]; // 1-3 units = low stock
      })
    );
  }, [sneaker.id]);

  const addItem = useCartStore(state => state.addItem);
  const addViewed = useRecentlyViewedStore(s => s.addViewed);

  // Track this product as recently viewed
  useEffect(() => { addViewed(sneaker); }, [sneaker, addViewed]);

  // Live viewers counter — initialised client-side only to avoid SSR mismatch
  useEffect(() => {
    setLiveViewers(Math.floor(Math.random() * 22) + 8);
    const tick = () => setLiveViewers(v => Math.max(5, Math.min(45, v + (Math.random() > 0.5 ? 1 : -1) * Math.ceil(Math.random() * 2))));
    const interval = setInterval(tick, 12000 + Math.random() * 6000);
    return () => clearInterval(interval);
  }, []);

  // Recommendations: same brand or nearby price, excluding current
  const recommendations = SNEAKERS
    .filter(s => s.id !== sneaker.id && (s.brand === sneaker.brand || Math.abs(s.price - sneaker.price) < 15))
    .slice(0, 3);

  const handleAddToCart = () => {
    addItem(sneaker, selectedSize);
    setAdded(true);
    setHypeActive(true);
    toast.success(`Añadido al Carrito`, {
      description: `${sneaker.name} - ${selectedSize}`,
      action: {
        label: 'Pagar',
        onClick: () => window.location.href = '/checkout'
      }
    });
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      toast.success('Link copiado al portapapeles');
      setTimeout(() => setShareCopied(false), 2500);
    } catch {
      toast.error('No se pudo copiar el link');
    }
  };

  const imagesList = sneaker.images && sneaker.images.length > 0 
    ? sneaker.images 
    : [sneaker.image];

  const prev = () => setCurrentIdx(i => (i - 1 + imagesList.length) % imagesList.length);
  const next = () => setCurrentIdx(i => (i + 1) % imagesList.length);

  return (
    <>
      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      <HypeParticles active={hypeActive} onComplete={() => setHypeActive(false)} />
      <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16 sm:space-y-24 pb-28 sm:pb-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Image Gallery Section */}
        <div className="space-y-4 sm:space-y-6">
          {/* Main image */}
          <div className="aspect-square bg-gray-50 dark:bg-[#111] rounded-3xl overflow-hidden flex items-center justify-center relative w-full group transition-colors">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIdx}
                src={imagesList[currentIdx]}
                alt={`${sneaker.name} vista ${currentIdx + 1}`}
                className="w-4/5 h-auto object-contain drop-shadow-2xl"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.2 }}
              />
            </AnimatePresence>

            {/* Prev / Next arrows */}
            {imagesList.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-black/80 dark:text-white backdrop-blur-md p-2 rounded-full shadow hover:bg-white dark:hover:bg-black transition-colors sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-black/80 dark:text-white backdrop-blur-md p-2 rounded-full shadow hover:bg-white dark:hover:bg-black transition-colors sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            {/* Photo counter */}
            <div className="absolute bottom-4 right-4 bg-black/60 dark:bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold tracking-widest">
              {currentIdx + 1} / {imagesList.length}
            </div>
          </div>
          
          {/* Thumbnail strip */}
          <div className="flex overflow-x-auto gap-3 pb-2 snap-x">
            {imagesList.map((img, i) => (
              <button
                key={`${img}-${i}`}
                onClick={() => setCurrentIdx(i)}
                className={`flex-shrink-0 w-16 sm:w-20 aspect-square bg-gray-50 dark:bg-[#111] rounded-xl overflow-hidden flex items-center justify-center p-2 transition-all border-2 snap-start ${currentIdx === i ? 'border-black dark:border-white scale-105 shadow-md' : 'border-transparent opacity-50 hover:opacity-80'}`}
              >
                <img 
                  src={img} 
                  alt={`Vista ${i + 1}`} 
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="space-y-8 sm:space-y-12 pt-2 lg:pt-0">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none dark:text-white">{sneaker.name}</h1>
            <div className="flex items-center gap-4">
              <p className="text-3xl font-display tracking-tighter dark:text-white">${sneaker.price.toFixed(2)}</p>
              <span className="px-3 py-1 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Verificado</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Selección de Talla</h3>
              <button onClick={() => setSizeGuideOpen(true)} className="text-xs font-bold uppercase tracking-widest text-black dark:text-white underline underline-offset-4">Guía de Tallas</button>
            </div>
            <div className="flex gap-2">
              {SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 text-xs font-black uppercase tracking-widest border-2 transition-all flex items-center justify-center rounded-sm ${selectedSize === size ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white scale-105' : 'bg-white dark:bg-transparent text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/15 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'}`}
                >
                  {size.replace('US ', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Live viewers + per-size stock urgency */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="font-bold text-black dark:text-white">{liveViewers} personas</span> viendo esto ahora
            </div>
            {lowStockMap[selectedSize] !== null && (
              <motion.p
                key={selectedSize}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs font-black text-orange-500 uppercase tracking-widest"
              >
                ⚠️ Solo {lowStockMap[selectedSize]} pares disponibles en {selectedSize}
              </motion.p>
            )}
          </div>

          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`w-full py-6 text-xl sm:text-2xl font-black tracking-tighter uppercase transition-all flex items-center justify-center gap-4 group ${
                added ? 'bg-green-500 text-white' : 'bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200'
              }`}
            >
              {added ? (
                <>
                  <Check size={24} />
                  Añadido a Bóveda
                </>
              ) : (
                <>
                  Añadir a Bóveda
                  <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>
            <div className="flex gap-3">
              <Link href="/checkout" className="flex-1 border-2 border-black dark:border-white bg-white dark:bg-transparent text-black dark:text-white py-4 text-sm font-black tracking-tighter uppercase hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center justify-center text-center">
                Ver Bóveda y Pagar
              </Link>
              <button
                onClick={handleShare}
                className={`border-2 px-5 flex items-center gap-2 transition-all font-bold text-xs uppercase tracking-widest ${
                  shareCopied
                    ? 'border-green-500 bg-green-500 text-white'
                    : 'border-black dark:border-white text-black dark:text-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black'
                }`}
              >
                {shareCopied ? <Check size={16} /> : <Share2 size={16} />}
                {shareCopied ? 'Copiado' : 'Compartir'}
              </button>
            </div>
            <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest">
              Envío gratuito en todos los pedidos mayores a $500.
            </p>
          </div>

        </div>
      </div>




      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase dark:text-white">También te puede gustar</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map(rec => (
              <SneakerCard key={rec.id} sneaker={rec} />
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      <Reviews sneakerId={sneaker.id} />

    </motion.div>

    {/* ── Sticky Mobile Add-to-Cart Bar (sm and below) ── */}
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md border-t border-gray-100 dark:border-white/10 p-3 flex items-center gap-3">
      <div className="flex-1 min-w-0">
        <p className="text-xs font-black uppercase tracking-widest truncate dark:text-white">{sneaker.name}</p>
        <p className="text-base font-black dark:text-white">${sneaker.price.toFixed(2)}</p>
      </div>
      <button
        onClick={handleAddToCart}
        disabled={added}
        className={`shrink-0 px-6 py-3 text-sm font-black uppercase tracking-widest rounded-2xl transition-all flex items-center gap-2 ${
          added ? 'bg-green-500 text-white' : 'bg-black dark:bg-white text-white dark:text-black'
        }`}
      >
        {added ? <><Check size={16} /> Añadido</> : <><ShoppingBag size={16} /> Añadir</>}
      </button>
    </div>
    </>
  );
};
