import React, { useState } from 'react';
import { Sneaker, Page } from '../../types';
import { SNEAKERS, BRANDS, SIZES } from '../../constants';
import { SneakerCard } from '../SneakerCard';
import { ChevronDown, Filter } from 'lucide-react';

interface KicksFeedProps {
  onNavigate: (page: Page, sneaker?: Sneaker) => void;
}

export const KicksFeed: React.FC<KicksFeedProps> = ({ onNavigate }) => {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const filteredSneakers = SNEAKERS.filter(s => {
    const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(s.brand);
    // Size match logic would go here if sneakers had size data
    return brandMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
        <h1 className="text-7xl font-black tracking-tighter uppercase leading-none">Kicks Feed</h1>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer group">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">Sort by: Newest</span>
            <ChevronDown size={16} className="text-gray-400 group-hover:text-black transition-colors" />
          </div>
          <div className="flex items-center gap-2 cursor-pointer group">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">Price: Low to High</span>
            <ChevronDown size={16} className="text-gray-400 group-hover:text-black transition-colors" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <aside className="space-y-12">
          <div className="flex items-center gap-2 mb-8">
            <Filter size={20} />
            <h2 className="text-2xl font-black tracking-tighter uppercase">Filters</h2>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Size</h3>
            <div className="grid grid-cols-3 gap-2">
              {SIZES.map(size => (
                <button 
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`py-3 text-xs font-bold uppercase tracking-widest border-2 transition-all ${selectedSizes.includes(size) ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'}`}
                >
                  {size.replace('US ', '')}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Brand</h3>
            <div className="space-y-3">
              {BRANDS.map(brand => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative w-5 h-5">
                    <input 
                      type="checkbox" 
                      className="peer hidden" 
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                    />
                    <div className="w-full h-full border-2 border-gray-200 rounded peer-checked:bg-black peer-checked:border-black transition-all" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-500 group-hover:text-black transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Price Range</h3>
            <div className="space-y-8">
              <div className="relative h-1 bg-gray-100 rounded-full">
                <div className="absolute left-1/4 right-1/4 h-full bg-black rounded-full" />
                <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-black rounded-full cursor-pointer" />
                <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-black rounded-full cursor-pointer" />
              </div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                <span>$100</span>
                <span>$1000</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSneakers.map((sneaker) => (
              <SneakerCard 
                key={sneaker.id} 
                sneaker={sneaker} 
                onClick={() => onNavigate('detail', sneaker)} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
