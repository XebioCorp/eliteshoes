import React, { useState, useEffect } from 'react';
import { Sneaker, Page } from '../../types';
import { SNEAKERS } from '../../constants';
import { Minus, Plus, Trash2, ArrowRight, CreditCard, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface CheckoutProps {
  onNavigate: (page: Page) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onNavigate }) => {
  const [timeLeft, setTimeLeft] = useState(585); // 09:45 in seconds
  const [items, setItems] = useState(SNEAKERS.slice(0, 3));

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const subtotal = items.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <h1 className="text-7xl font-black tracking-tighter uppercase leading-none">Checkout - <br />Minimalist Secure Pay</h1>
        
        <div className="bg-black text-white p-8 rounded-3xl flex flex-col items-center gap-2 min-w-[240px]">
          <h2 className="text-xs font-bold uppercase tracking-widest opacity-60">Reserved Items</h2>
          <p className="text-6xl font-black tracking-tighter">{formatTime(timeLeft)}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Reserved Time</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-12">
          <div className="grid grid-cols-4 gap-4 pb-4 border-b border-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <div className="col-span-2">Item</div>
            <div className="text-center">Quantity</div>
            <div className="text-right">Price</div>
          </div>

          <div className="space-y-12">
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-4 gap-4 items-center">
                <div className="col-span-2 flex items-center gap-8">
                  <div className="w-32 aspect-square bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center p-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-black tracking-tighter uppercase">{item.name}</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Size: US 10 & M</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Price: ${item.price}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-center gap-4">
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Minus size={16} /></button>
                  <span className="text-lg font-black tracking-tighter">1</span>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Plus size={16} /></button>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-display tracking-tighter">${item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border-4 border-black p-12 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <ShieldCheck size={24} className="text-blue-500" />
                <h3 className="text-xl font-black tracking-tighter uppercase">Secure Checkout</h3>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Your information is encrypted and protected.</p>
            </div>
            
            <div className="space-y-4 w-full md:w-auto min-w-[300px]">
              <div className="flex justify-between items-center text-xl font-display tracking-tighter uppercase">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between items-center text-xl font-display tracking-tighter uppercase">
                <span>Shipping:</span>
                <span className="text-blue-500">FREE</span>
              </div>
              <div className="pt-4 border-t-4 border-black flex justify-between items-center text-4xl font-display tracking-tighter uppercase">
                <span>Total:</span>
                <span>${subtotal}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Form */}
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-5xl font-black tracking-tighter uppercase">Checkout</h2>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-1 bg-black rounded-full" />
              <div className="flex-1 h-1 bg-gray-100 rounded-full" />
              <div className="flex-1 h-1 bg-gray-100 rounded-full" />
            </div>
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
              <span className="text-black">Shipping</span>
              <span className="text-gray-400">Payment</span>
              <span className="text-gray-400">Review</span>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-black tracking-tighter uppercase">Shipping Details</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-sm font-bold uppercase tracking-widest" />
                <input type="text" placeholder="Last Name" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-sm font-bold uppercase tracking-widest" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-sm font-bold uppercase tracking-widest" />
              <input type="text" placeholder="Address Address" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-sm font-bold uppercase tracking-widest" />
              <div className="grid grid-cols-3 gap-4">
                <input type="text" placeholder="City" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-sm font-bold uppercase tracking-widest" />
                <select className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-sm font-bold uppercase tracking-widest appearance-none">
                  <option>State</option>
                  <option>NY</option>
                  <option>CA</option>
                </select>
                <input type="text" placeholder="Zip" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-sm font-bold uppercase tracking-widest" />
              </div>
            </div>

            <button className="w-full bg-black text-white py-6 text-xl font-black tracking-tighter uppercase hover:bg-gray-800 transition-all flex items-center justify-center gap-4 group">
              Continue to Payment
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
