'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogIn } from 'lucide-react';
import { toast } from 'sonner';

export const LoginModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (provider?: string) => {
    onClose();
    toast.success(provider ? `Conectado con ${provider}` : 'Sesión iniciada', {
      description: 'Bienvenido de vuelta a EliteShoes',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
            onClick={e => e.stopPropagation()}
            className="bg-white dark:bg-[#111] rounded-3xl p-8 max-w-sm w-full shadow-2xl space-y-6 relative"
          >
            <button onClick={onClose} className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <X size={18} className="dark:text-white" />
            </button>

            <div className="text-center">
              <h2 className="text-3xl font-black uppercase tracking-tighter dark:text-white">Iniciar Sesión</h2>
              <p className="text-sm text-gray-400 mt-1">Accede a tu cuenta Elite</p>
            </div>

            {/* Social buttons */}
            <div className="space-y-3">
              <button onClick={() => handleLogin('Google')}
                className="w-full flex items-center justify-center gap-3 py-3 border-2 border-gray-200 dark:border-white/10 rounded-xl hover:border-black dark:hover:border-white transition-colors font-bold text-sm dark:text-white">
                <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Continuar con Google
              </button>
              <button onClick={() => handleLogin('Facebook')}
                className="w-full flex items-center justify-center gap-3 py-3 bg-[#1877F2] text-white rounded-xl hover:bg-[#166FE5] transition-colors font-bold text-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Continuar con Facebook
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
              <span className="text-xs text-gray-400 uppercase tracking-widest">o</span>
              <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
            </div>

            {/* Email form */}
            <div className="space-y-3">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-black/50 border-2 border-transparent focus:border-black dark:focus:border-white outline-none text-sm font-medium dark:text-white dark:placeholder-gray-600 rounded-xl transition-colors" />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Contraseña"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-black/50 border-2 border-transparent focus:border-black dark:focus:border-white outline-none text-sm font-medium dark:text-white dark:placeholder-gray-600 rounded-xl transition-colors" />
              <button onClick={() => handleLogin()}
                className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <LogIn size={16} /> Entrar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
