'use client';

import React, { useEffect, useRef } from 'react';
import { SNEAKERS } from '@/constants';
import { toast } from 'sonner';

const CITIES = ['Lima', 'Arequipa', 'Cusco', 'Trujillo', 'Piura', 'Chiclayo', 'Iquitos', 'Huancayo', 'Tacna', 'Callao'];
const EMOJIS = ['🔥', '👟', '⚡', '🏆', '💎'];

export const ActivityToast: React.FC = () => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Start after 10 seconds, then every 25-40 seconds
    const startDelay = setTimeout(() => {
      fireToast();
      intervalRef.current = setInterval(fireToast, 25000 + Math.random() * 15000);
    }, 10000);

    return () => {
      clearTimeout(startDelay);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const fireToast = () => {
    const sneaker = SNEAKERS[Math.floor(Math.random() * SNEAKERS.length)];
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const minutes = Math.floor(Math.random() * 15) + 1;

    toast(`${emoji} Alguien en ${city} compró`, {
      description: `${sneaker.name} — hace ${minutes} min`,
      duration: 4000,
      position: 'bottom-left',
    });
  };

  return null; // No UI, just fires toasts
};
