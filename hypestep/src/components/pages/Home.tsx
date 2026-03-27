import React from 'react';
import { Sneaker, Page } from '../../types';
import { SNEAKERS } from '../../constants';
import { SneakerCard } from '../SneakerCard';
import { motion } from 'motion/react';

interface HomeProps {
  onNavigate: (page: Page, sneaker?: Sneaker) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const recentDrops = SNEAKERS.slice(0, 6);
  const heroSneaker = SNEAKERS[0];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 z-10"
          >
            <h1 className="text-7xl lg:text-9xl font-black tracking-tighter leading-none text-black">
              HYPESTEP - <br />
              STREET FEAR <br />
              HOME
            </h1>
            <button 
              onClick={() => onNavigate('kicks')}
              className="bg-black text-white px-12 py-5 text-xl font-black tracking-tighter uppercase hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
            >
              Drop Now
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
            animate={{ opacity: 1, scale: 1, rotate: -15 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full scale-150" />
            <img 
              src={heroSneaker.image} 
              alt="Hero Sneaker" 
              className="relative w-full h-auto object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Recent Drops */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-black tracking-tighter uppercase mb-12">Recent Drops</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentDrops.map((sneaker) => (
            <SneakerCard 
              key={sneaker.id} 
              sneaker={sneaker} 
              onClick={() => onNavigate('detail', sneaker)} 
            />
          ))}
        </div>
      </section>

      {/* Hype Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-black tracking-tighter uppercase mb-12">Hype Gallery</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-2xl group">
                <img 
                  src={`https://picsum.photos/seed/hype${i}/600/600`} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                {i === 1 && (
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Community
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="bg-white border-4 border-black p-12 flex flex-col justify-center items-center text-center space-y-8 rounded-3xl">
            <h3 className="text-6xl font-black tracking-tighter uppercase">Member Access</h3>
            <p className="text-lg font-medium text-gray-500 max-w-md">
              Be the first to reserve our seasonal, private previews, and stories from workshop.
            </p>
            <div className="w-full max-w-md space-y-4">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-black outline-none transition-all text-lg font-medium"
              />
              <button className="w-full bg-black text-white py-4 text-xl font-black tracking-tighter uppercase hover:bg-gray-800 transition-all">
                Sign Up
              </button>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                By subscribing, you agree to our privacy policy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
