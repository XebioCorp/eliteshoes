import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-xl font-black tracking-tighter">HypeStep</h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Redefining the exclusive lifestyle through curated collections. Every pair is a testament to quality and design.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Collections</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="hover:text-black transition-colors">Men's Oxford</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Women's Lowers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Atelier Sneakers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Care Products</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Information</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="hover:text-black transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Store Locator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Contact</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="mailto:contact@hypestep.com" className="hover:text-black transition-colors">contact@hypestep.com</a></li>
              <li><a href="tel:+15551234567" className="hover:text-black transition-colors">+1 (555) 123-4567</a></li>
              <li className="flex gap-4 pt-2">
                <a href="#" className="hover:text-black transition-colors"><Instagram size={18} /></a>
                <a href="#" className="hover:text-black transition-colors"><Facebook size={18} /></a>
                <a href="#" className="hover:text-black transition-colors"><Youtube size={18} /></a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">© 2026 HypeStep. All rights reserved.</p>
          <p className="text-xs text-gray-400 font-mono">366A ELITE SINCE, THE ORIGINAL HYPER.</p>
        </div>
      </div>
    </footer>
  );
};
