import React from 'react';
import { Search, User, ShoppingBag } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => onNavigate('home')}
              className="text-2xl font-black tracking-tighter cursor-pointer"
            >
              HypeStep
            </button>
            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => onNavigate('home')}
                className={`text-sm font-semibold hover:text-black transition-colors ${currentPage === 'home' ? 'text-black underline underline-offset-4' : 'text-gray-500'}`}
              >
                Latest Drops
              </button>
              <button 
                onClick={() => onNavigate('kicks')}
                className={`text-sm font-semibold hover:text-black transition-colors ${currentPage === 'kicks' ? 'text-black underline underline-offset-4' : 'text-gray-500'}`}
              >
                Kicks
              </button>
              <button className="text-sm font-semibold text-gray-500 hover:text-black transition-colors">Apparel</button>
              <button className="text-sm font-semibold text-gray-500 hover:text-black transition-colors">Community</button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search size={20} />
            </button>
            <button 
              onClick={() => onNavigate('vault')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <User size={20} />
            </button>
            <button 
              onClick={() => onNavigate('checkout')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingBag size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
