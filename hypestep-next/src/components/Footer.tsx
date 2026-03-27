'use client';

import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const Footer: React.FC = () => {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={stagger}
      className="bg-white dark:bg-[#0a0a0a] border-t border-gray-100 dark:border-white/10 py-16 mt-24 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <motion.div variants={fadeUp} className="space-y-4">
            <h3 className="text-xl font-black tracking-tighter dark:text-white">EliteShoes</h3>
            <p className="text-gray-400 text-sm mt-4">
              Elevando la cultura streetwear paso a paso. Autenticidad garantizada en cada par.
            </p>
          </motion.div>

          <motion.div variants={stagger}>
            <motion.h4 variants={fadeUp} className="font-bold mb-4 uppercase tracking-widest text-sm dark:text-white">Comprar</motion.h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                { label: 'Últimos Lanzamientos', href: '/kicks' },
                { label: 'Jordan', href: '#' },
                { label: 'Yeezy', href: '#' },
                { label: 'Dunk', href: '#' },
              ].map(link => (
                <motion.li key={link.label} variants={fadeUp}>
                  <Link href={link.href} className="hover:text-black dark:hover:text-white transition-colors">{link.label}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={stagger}>
            <motion.h4 variants={fadeUp} className="font-bold mb-4 uppercase tracking-widest text-sm dark:text-white">Ayuda</motion.h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Envíos y Devoluciones', 'Tallas', 'FAQ', 'Contacto'].map(link => (
                <motion.li key={link} variants={fadeUp}>
                  <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">{link}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={stagger}>
            <motion.h4 variants={fadeUp} className="font-bold mb-4 uppercase tracking-widest text-sm dark:text-white">Contacto</motion.h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <motion.li variants={fadeUp}>
                <a href="mailto:contacto@eliteshoes.com" className="hover:text-black dark:hover:text-white transition-colors">contacto@eliteshoes.com</a>
              </motion.li>
              <motion.li variants={fadeUp} className="flex gap-4 pt-2">
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors"><Instagram size={18} /></a>
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors"><Facebook size={18} /></a>
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors"><Youtube size={18} /></a>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-16 pt-8 border-t border-gray-50 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-gray-400">© 2026 EliteShoes. Todos los derechos reservados.</p>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-gray-400">
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacidad</a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};
