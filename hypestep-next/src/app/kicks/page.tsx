'use client';

import React, { useState, useEffect } from 'react';
import { SNEAKERS, BRANDS, SIZES } from '@/constants';
import { SneakerCard } from '@/components/SneakerCard';
import { SkeletonCard } from '@/components/SkeletonCard';
import { Filter, ArrowUpDown, X, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

const SORT_LABELS: Record<SortOption, string> = {
  'newest':     'Más Nuevos',
  'price-asc':  'Precio ↑',
  'price-desc': 'Precio ↓',
  'name-asc':   'Nombre A→Z',
};

const prices = SNEAKERS.map(s => s.price);
const MIN_PRICE = Math.floor(Math.min(...prices));
const MAX_PRICE = Math.ceil(Math.max(...prices));

export default function KicksFeed() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([MIN_PRICE, MAX_PRICE]);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const toggleBrand = (brand: string) =>
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);

  let filtered = SNEAKERS.filter(s => {
    const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(s.brand);
    const priceMatch = s.price >= priceRange[0] && s.price <= priceRange[1];
    return brandMatch && priceMatch;
  });

  switch (sortBy) {
    case 'price-asc':  filtered.sort((a, b) => a.price - b.price); break;
    case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
    case 'name-asc':   filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  const hasActiveFilters = selectedBrands.length > 0 || priceRange[0] !== MIN_PRICE || priceRange[1] !== MAX_PRICE;

  const clearFilters = () => { setSelectedBrands([]); setPriceRange([MIN_PRICE, MAX_PRICE]); };

  const FiltersPanel = () => (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Filter size={20} className="dark:text-white" />
        <h2 className="text-2xl font-black tracking-tighter uppercase dark:text-white">Filtros</h2>
      </div>

      {/* Price */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Precio</h3>
        <div className="space-y-3">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 block">Mín</label>
              <input type="range" min={MIN_PRICE} max={MAX_PRICE} value={priceRange[0]}
                onChange={e => setPriceRange([Math.min(Number(e.target.value), priceRange[1] - 5), priceRange[1]])}
                className="w-full accent-black dark:accent-white h-1 cursor-pointer" />
            </div>
            <div className="flex-1">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 block">Máx</label>
              <input type="range" min={MIN_PRICE} max={MAX_PRICE} value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], Math.max(Number(e.target.value), priceRange[0] + 5)])}
                className="w-full accent-black dark:accent-white h-1 cursor-pointer" />
            </div>
          </div>
          <div className="flex justify-between">
            <span className="px-3 py-1 bg-gray-100 dark:bg-white/10 rounded-lg text-xs font-black dark:text-white">${priceRange[0]}</span>
            <span className="px-3 py-1 bg-gray-100 dark:bg-white/10 rounded-lg text-xs font-black dark:text-white">${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Brand */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Marca</h3>
        <div className="space-y-3">
          {BRANDS.map(brand => (
            <label key={brand} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative w-5 h-5 flex-shrink-0">
                <input type="checkbox" className="peer hidden"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)} />
                <div className="w-full h-full border-2 border-gray-200 dark:border-white/20 rounded peer-checked:bg-black dark:peer-checked:bg-white peer-checked:border-black dark:peer-checked:border-white transition-all" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity">
                  <div className="w-2 h-2 bg-white dark:bg-black rounded-full" />
                </div>
              </div>
              <span className="text-sm font-medium text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Talla</h3>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map(size => (
            <button key={size}
              className="w-10 h-10 text-[11px] font-black border-2 border-gray-200 dark:border-white/10 text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-all flex items-center justify-center rounded-sm">
              {size.replace('US ', '')}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button onClick={clearFilters} className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-600 transition-colors">
          ✕ Limpiar filtros
        </button>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none dark:text-white">Zapatillas</h1>
          <p className="text-sm text-gray-400 mt-1">{filtered.length} productos</p>
        </div>
        {/* Sort — scrollable on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-1 w-full sm:w-auto">
          {(Object.entries(SORT_LABELS) as [SortOption, string][]).map(([key, label]) => (
            <button key={key} onClick={() => setSortBy(key)}
              className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-widest border-2 transition-all rounded-full whitespace-nowrap shrink-0 ${
                sortBy === key
                  ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                  : 'border-gray-200 dark:border-white/10 text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'
              }`}>
              {key === sortBy && <ArrowUpDown size={11} />}{label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile filter button */}
      <div className="md:hidden mb-6">
        <button onClick={() => setFilterOpen(true)}
          className={`flex items-center gap-2 px-5 py-2.5 border-2 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
            hasActiveFilters
              ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
              : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400'
          }`}>
          <SlidersHorizontal size={16} />
          Filtros {hasActiveFilters && `(${selectedBrands.length > 0 ? selectedBrands.length : ''}✓)`}
        </button>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setFilterOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-[#0f0f0f] rounded-t-3xl max-h-[85vh] overflow-y-auto md:hidden"
            >
              <div className="sticky top-0 bg-white dark:bg-[#0f0f0f] px-6 pt-4 pb-3 border-b border-gray-100 dark:border-white/10 flex items-center justify-between">
                <h3 className="font-black text-lg uppercase tracking-tighter dark:text-white">Filtros</h3>
                <button onClick={() => setFilterOpen(false)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <X size={20} className="dark:text-white" />
                </button>
              </div>
              <div className="p-6">
                <FiltersPanel />
                <button onClick={() => setFilterOpen(false)}
                  className="mt-8 w-full py-4 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest rounded-2xl">
                  Ver {filtered.length} resultados
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex gap-8 md:gap-12">
        {/* Desktop sidebar */}
        <aside className="hidden md:block w-56 shrink-0 space-y-10">
          <FiltersPanel />
        </aside>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              : filtered.map(sneaker => <SneakerCard key={sneaker.id} sneaker={sneaker} />)
            }
          </div>
          {!loading && filtered.length === 0 && (
            <div className="py-20 text-center text-gray-400 font-bold uppercase tracking-widest text-sm">
              No se encontraron zapatillas con estos filtros.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
