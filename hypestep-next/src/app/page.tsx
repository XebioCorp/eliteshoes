'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SNEAKERS } from '@/constants';
import { SneakerCard } from '@/components/SneakerCard';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { SpinWheel } from '@/components/SpinWheel';
import { useRecentlyViewedStore } from '@/store';
import { DropsCountdown } from '@/components/DropsCountdown';

export default function Home() {
  const recentDrops = SNEAKERS.slice(0, 6);
  const [currentIndex, setCurrentIndex] = useState(0);
  const recentlyViewed = useRecentlyViewedStore(s => s.items);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 5); // Cycle through top 5
    }, 6000); // Dar más tiempo (6s) para apreciar el zapato
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-16 sm:space-y-24 pb-20"
    >
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative min-h-[70vh] sm:h-[85vh] flex items-center overflow-hidden bg-gray-50 dark:bg-[#0a0a0a] transition-colors duration-500">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-0 w-full flex flex-col-reverse lg:grid lg:grid-cols-2 lg:items-center gap-8 lg:gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 z-10 text-center lg:text-left pt-12 lg:pt-0"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-none text-black dark:text-white">
              ELITESHOES<br />
              STREET FEAR
            </h1>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start items-center">
              <Link
                href="/kicks"
                className="inline-block bg-black dark:bg-white text-white dark:text-black px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-xl font-black tracking-tighter uppercase hover:bg-gray-800 dark:hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 rounded-sm"
              >
                Comprar Ahora
              </Link>
              <SpinWheel />
            </div>
          </motion.div>
          
          <motion.div 
            style={{ perspective: 1500, transformStyle: "preserve-3d" }}
            animate={{ 
              rotateX: [15, -15, 15], 
              rotateY: [35, -35, 35], 
              rotate: [-10, 10, -10],
              y: [-25, 15, -25],
              z: [0, 80, 0]
            }}
            transition={{ 
              duration: 14, 
              repeat: Infinity, 
              ease: "easeInOut"
            }}
            className="relative flex justify-center items-center w-full h-[350px] sm:h-[450px] lg:h-[600px] z-20"
          >
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full scale-150 z-0" />
            
            {/* Contenedor 3D interno */}
            <div className="relative w-full h-full flex justify-center items-center" style={{ transformStyle: "preserve-3d" }}>
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentIndex}
                  // Espiral pronunciado: 2 vueltas completas (720 grados) formándose y desarmándose en el centro
                  initial={{ scale: 0, rotate: 720, z: -1000 }}
                  animate={{ scale: 1, rotate: 0, z: 0 }}
                  exit={{ scale: 0, rotate: -720, z: -1000 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute z-10 w-[90%] sm:w-[85%] max-w-xl lg:max-w-2xl aspect-square flex justify-center items-center"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Sombra al fondo de la "caja" a -200px */}
                  <div 
                    className="absolute inset-0 bg-black/50 rounded-[3rem] blur-3xl"
                    style={{ transform: "translateZ(-200px) scale(0.9)" }}
                  />
                  
                  {/* CSS Extrusion: Grueso de la caja y caras laterales */}
                  {Array.from({ length: 15 }).map((_, layer) => (
                    <div 
                      key={layer}
                      className="absolute inset-0 rounded-[3rem] bg-zinc-900 border-4 border-zinc-800"
                      style={{ transform: `translateZ(${-(layer + 1) * 10}px)` }}
                    />
                  ))}

                  {/* Detalle naranja (estilo caja de Nike) en la base posterior de la caja */}
                  <div 
                    className="absolute inset-0 rounded-[3rem] bg-orange-600"
                    style={{ transform: "translateZ(-145px)" }}
                  />
                  
                  {/* Cara Principal (Tapa de la caja) con la foto */}
                  <img 
                    src={SNEAKERS[currentIndex].image} 
                    alt="Hero Sneaker" 
                    className="absolute inset-0 w-full h-full object-cover rounded-[3rem] border-8 border-white bg-white"
                    style={{ transform: "translateZ(0px)" }}
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Lanzamientos Recientes */}
      <motion.section 
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase mb-6 sm:mb-10 dark:text-white">Lanzamientos Recientes</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {recentDrops.map((sneaker) => (
            <SneakerCard 
              key={sneaker.id} 
              sneaker={sneaker} 
            />
          ))}
        </div>
      </motion.section>


      {/* Próximos Drops */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <DropsCountdown />
      </motion.section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase mb-8 dark:text-white">Visto Recientemente</h2>
          <div className="flex overflow-x-auto gap-6 pb-4 snap-x scrollbar-hide">
            {recentlyViewed.map(sneaker => (
              <div key={sneaker.id} className="min-w-[260px] snap-start">
                <SneakerCard sneaker={sneaker} />
              </div>
            ))}
          </div>
        </motion.section>
      )}
    </motion.div>
  );
}
