'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ruler } from 'lucide-react';

const SIZE_TABLE = [
  { us: '6',    eu: '38.5', uk: '5.5',  cm: '23.5' },
  { us: '6.5',  eu: '39',   uk: '6',    cm: '24'   },
  { us: '7',    eu: '40',   uk: '6.5',  cm: '24.5' },
  { us: '7.5',  eu: '40.5', uk: '7',    cm: '25'   },
  { us: '8',    eu: '41',   uk: '7.5',  cm: '25.5' },
  { us: '8.5',  eu: '42',   uk: '8',    cm: '26'   },
  { us: '9',    eu: '42.5', uk: '8.5',  cm: '26.5' },
  { us: '9.5',  eu: '43',   uk: '9',    cm: '27'   },
  { us: '10',   eu: '44',   uk: '9.5',  cm: '27.5' },
  { us: '10.5', eu: '44.5', uk: '10',   cm: '28'   },
  { us: '11',   eu: '45',   uk: '10.5', cm: '28.5' },
  { us: '11.5', eu: '45.5', uk: '11',   cm: '29'   },
  { us: '12',   eu: '46',   uk: '11.5', cm: '29.5' },
];

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center p-4"
      >
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white dark:bg-[#111] rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6"
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Ruler size={24} className="dark:text-white" />
              <h2 className="text-2xl font-black uppercase tracking-tighter dark:text-white">Guía de Tallas</h2>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <X size={20} className="dark:text-white" />
            </button>
          </div>

          {/* Visual ruler */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Mide tu pie (acostado contra una pared)</p>
            <div className="relative h-8 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
              <div className="absolute inset-y-0 left-0 flex items-center">
                {SIZE_TABLE.map((_, i) => (
                  <div key={i} className="flex-1 border-r border-gray-300 dark:border-white/20 h-full flex items-center justify-center">
                    <span className="text-[8px] text-gray-400">{SIZE_TABLE[i].cm}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-gray-400 px-1">
              <span>23.5 cm</span>
              <span className="font-bold text-black dark:text-white">← tamaño en CM →</span>
              <span>29.5 cm</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-100 dark:border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-black dark:bg-white text-white dark:text-black">
                  {['US', 'EU', 'UK', 'CM'].map(h => (
                    <th key={h} className="px-4 py-3 font-black uppercase tracking-widest text-center">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIZE_TABLE.map((row, i) => (
                  <tr key={i} className={`${i % 2 === 0 ? 'bg-gray-50 dark:bg-white/5' : 'bg-white dark:bg-transparent'} hover:bg-blue-50 dark:hover:bg-white/10 transition-colors`}>
                    <td className="px-4 py-3 text-center font-black dark:text-white">{row.us}</td>
                    <td className="px-4 py-3 text-center text-gray-600 dark:text-gray-300">{row.eu}</td>
                    <td className="px-4 py-3 text-center text-gray-600 dark:text-gray-300">{row.uk}</td>
                    <td className="px-4 py-3 text-center font-medium dark:text-gray-200">{row.cm} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-400 text-center">Las tallas pueden variar ligeramente según el modelo. Ante la duda, sube media talla.</p>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
