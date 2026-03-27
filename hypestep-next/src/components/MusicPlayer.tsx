'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Volume2, VolumeX, Play, Pause, ChevronUp, ChevronDown } from 'lucide-react';

const TRACKS = [
  { title: 'Chill Lo-Fi Beats',    artist: 'Lo-Fi Girl',  url: 'https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&mute=0&controls=0&loop=1&playlist=jfKfPfyJRdk' },
  { title: 'Midnight Study Vibes', artist: 'Chillhop',   url: 'https://www.youtube.com/embed/5qap5aO4i9A?autoplay=1&mute=0&controls=0&loop=1&playlist=5qap5aO4i9A' },
  { title: 'Street Hype Radio',    artist: 'Trap Select', url: 'https://www.youtube.com/embed/rTjMSNYXP5g?autoplay=1&mute=0&controls=0&loop=1&playlist=rTjMSNYXP5g' },
];

export const MusicPlayer: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const track = TRACKS[trackIdx];

  const togglePlay = () => {
    setPlaying(p => !p);
    if (!expanded) setExpanded(true);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9980] flex flex-col items-end gap-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-black dark:bg-white text-white dark:text-black rounded-2xl p-5 shadow-2xl w-64 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-black text-sm uppercase tracking-tight">{track.title}</p>
                <p className="text-xs opacity-60">{track.artist}</p>
              </div>
              <button onClick={() => setExpanded(false)}>
                <ChevronDown size={18} className="opacity-60 hover:opacity-100 transition-opacity" />
              </button>
            </div>

            {/* Animated EQ bars */}
            <div className="flex items-end gap-1 h-8">
              {Array.from({length: 20}).map((_, i) => (
                <motion.div key={i}
                  animate={playing && !muted ? { height: [4, 8 + Math.random() * 24, 4] } : { height: 4 }}
                  transition={{ duration: 0.5 + Math.random() * 0.5, repeat: Infinity, delay: i * 0.05 }}
                  className="flex-1 bg-white dark:bg-black rounded-full opacity-80"
                />
              ))}
            </div>

            <div className="flex items-center justify-between gap-2">
              <button onClick={() => setTrackIdx(p => (p - 1 + TRACKS.length) % TRACKS.length)}
                className="p-2 rounded-full hover:bg-white/10 dark:hover:bg-black/10 transition-colors">
                <ChevronUp size={16} className="rotate-[-90deg]" />
              </button>

              <button onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-white dark:bg-black flex items-center justify-center hover:scale-105 transition-transform">
                {playing ? <Pause size={18} className="text-black dark:text-white" /> : <Play size={18} className="text-black dark:text-white ml-0.5" />}
              </button>

              <button onClick={() => setTrackIdx(p => (p + 1) % TRACKS.length)}
                className="p-2 rounded-full hover:bg-white/10 dark:hover:bg-black/10 transition-colors">
                <ChevronDown size={16} className="rotate-[-90deg]" />
              </button>

              <button onClick={() => setMuted(m => !m)}
                className="p-2 rounded-full hover:bg-white/10 dark:hover:bg-black/10 transition-colors">
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>

            {/* Hidden iframe for YouTube audio */}
            {playing && (
              <iframe
                ref={iframeRef}
                src={muted ? track.url.replace('mute=0', 'mute=1') : track.url}
                className="hidden"
                allow="autoplay"
                title="music"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating toggle button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        onClick={togglePlay}
        className="w-14 h-14 rounded-full bg-black dark:bg-white shadow-2xl flex items-center justify-center relative"
      >
        <Music size={22} className="text-white dark:text-black" />
        {playing && (
          <motion.div
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 rounded-full border-2 border-black dark:border-white opacity-30"
          />
        )}
      </motion.button>
    </div>
  );
};
