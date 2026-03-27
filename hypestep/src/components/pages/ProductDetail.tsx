import React, { useState } from 'react';
import { Sneaker, Page } from '../../types';
import { SIZES } from '../../constants';
import { ChevronDown, Plus, Minus, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductDetailProps {
  sneaker: Sneaker;
  onNavigate: (page: Page) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ sneaker, onNavigate }) => {
  const [selectedSize, setSelectedSize] = useState<string>('US 10');
  const [activeTab, setActiveTab] = useState<string>('details');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Image Section */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square bg-gray-50 rounded-3xl overflow-hidden flex items-center justify-center p-12"
          >
            <img 
              src={sneaker.image} 
              alt={sneaker.name} 
              className="w-full h-auto object-contain drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center p-4 cursor-pointer hover:bg-gray-100 transition-colors">
                <img 
                  src={sneaker.image} 
                  alt={`${sneaker.name} view ${i}`} 
                  className="w-full h-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-7xl font-black tracking-tighter uppercase leading-none">{sneaker.name}</h1>
            <div className="flex items-center gap-4">
              <p className="text-3xl font-display tracking-tighter">${sneaker.price}</p>
              <span className="px-3 py-1 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Verified</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Size Selection</h3>
              <button className="text-xs font-bold uppercase tracking-widest text-black underline underline-offset-4">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {SIZES.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-4 text-sm font-bold uppercase tracking-widest border-2 transition-all ${selectedSize === size ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'}`}
                >
                  {size.replace('US ', '')}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => onNavigate('checkout')}
              className="w-full bg-black text-white py-6 text-2xl font-black tracking-tighter uppercase hover:bg-gray-800 transition-all flex items-center justify-center gap-4 group"
            >
              Add to Vault
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
            <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest">
              Free shipping & returns on all orders over $500.
            </p>
          </div>

          <div className="divide-y divide-gray-100 border-y border-gray-100">
            <button 
              onClick={() => setActiveTab(activeTab === 'details' ? '' : 'details')}
              className="w-full py-6 flex justify-between items-center group"
            >
              <span className="text-sm font-bold uppercase tracking-widest group-hover:text-black transition-colors">Product Details</span>
              <ChevronDown size={20} className={`transition-transform ${activeTab === 'details' ? 'rotate-180' : ''}`} />
            </button>
            {activeTab === 'details' && (
              <div className="pb-6 text-sm text-gray-500 leading-relaxed font-medium">
                {sneaker.description}
                <br /><br />
                Materials: {sneaker.materials || 'Premium leather and suede construction.'}
              </div>
            )}

            <button className="w-full py-6 flex justify-between items-center group">
              <span className="text-sm font-bold uppercase tracking-widest group-hover:text-black transition-colors">Shipping & Returns</span>
              <ChevronDown size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Styling Guide */}
      <section className="space-y-12">
        <h2 className="text-5xl font-black tracking-tighter uppercase">Styling Guide</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[3/4] overflow-hidden rounded-3xl group relative">
              <img 
                src={`https://picsum.photos/seed/style${i}/600/800`} 
                alt={`Style ${i}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white text-xs font-bold uppercase tracking-widest">View Outfit</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
