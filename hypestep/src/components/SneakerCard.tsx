import React from 'react';
import { Sneaker } from '../types';
import { motion } from 'motion/react';

interface SneakerCardProps {
  sneaker: Sneaker;
  onClick: (sneaker: Sneaker) => void;
  variant?: 'default' | 'compact' | 'vault';
}

export const SneakerCard: React.FC<SneakerCardProps> = ({ sneaker, onClick, variant = 'default' }) => {
  if (variant === 'vault') {
    return (
      <motion.div 
        whileHover={{ y: -4 }}
        onClick={() => onClick(sneaker)}
        className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-2xl p-4 cursor-pointer group"
      >
        <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
          <img 
            src={sneaker.image} 
            alt={sneaker.name} 
            className="w-4/5 h-auto object-contain transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-2 right-2 px-2 py-1 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
            Verified
          </div>
        </div>
        <h3 className="text-sm font-bold truncate">{sneaker.name}</h3>
        <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">Purchased: MM/DD/YY</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      onClick={() => onClick(sneaker)}
      className="bg-white rounded-3xl p-6 cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-50"
    >
      <div className="relative aspect-square mb-6 overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center">
        <img 
          src={sneaker.image} 
          alt={sneaker.name} 
          className="w-4/5 h-auto object-contain transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {sneaker.isLimited && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/5 backdrop-blur-[2px]">
            <span className="text-4xl font-black text-black tracking-tighter opacity-80 rotate-[-12deg]">LIMITED</span>
          </div>
        )}
        {sneaker.isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <span className="text-2xl font-black text-white tracking-tighter uppercase border-4 border-white px-4 py-2 rotate-[-12deg]">SOLD OUT</span>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-lg font-display tracking-tight">${sneaker.price}</p>
        <h3 className="text-sm font-medium text-gray-900 group-hover:text-black transition-colors">{sneaker.name}</h3>
        <p className="text-xs text-gray-400 font-medium">{sneaker.brand} Exclusive</p>
      </div>
    </motion.div>
  );
};
