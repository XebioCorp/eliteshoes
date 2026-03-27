'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Camera, X, ImageIcon } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  photo?: string; // Base64 customer photo
}

interface ReviewsProps {
  sneakerId: string;
}

const AVATARS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=alpha',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=beta',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=gamma',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=delta',
];

const DEFAULT_REVIEWS: Review[] = [
  { id: 'r1', name: 'Carlos M.', rating: 5, comment: 'Increíbles, la calidad es top. Las uso todos los días y siguen perfectas.', date: '14 Mar 2026', avatar: AVATARS[0] },
  { id: 'r2', name: 'Valeria T.', rating: 4, comment: 'Llegaron rápido y bien empaquetadas. La suela es muy cómoda.', date: '2 Mar 2026', avatar: AVATARS[1] },
];

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <motion.button key={star} type="button" whileTap={{ scale: 1.3 }}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(star)}
        >
          <Star size={24}
            className={`transition-colors ${(hovered || value) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
          />
        </motion.button>
      ))}
    </div>
  );
}

export const Reviews: React.FC<ReviewsProps> = ({ sneakerId }) => {
  const key = `elite-reviews-${sneakerId}`;
  const [reviews, setReviews] = useState<Review[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_REVIEWS;
    try { return JSON.parse(localStorage.getItem(key) || 'null') ?? DEFAULT_REVIEWS; }
    catch { return DEFAULT_REVIEWS; }
  });
  const [form, setForm] = useState({ name: '', rating: 0, comment: '', photo: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(reviews));
  }, [reviews, key]);

  const avgRating = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
  const ratingDist = [5, 4, 3, 2, 1].map(n => ({
    stars: n,
    count: reviews.filter(r => r.rating === n).length,
  }));

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(p => ({ ...p, photo: reader.result as string }));
    reader.readAsDataURL(file);
  };

  const photosWithReviews = reviews.filter(r => r.photo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.rating || !form.comment) return;
    setSubmitting(true);
    setTimeout(() => {
      const newReview: Review = {
        id: Date.now().toString(),
        name: form.name,
        rating: form.rating,
        comment: form.comment,
        date: new Date().toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }),
        avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
        photo: form.photo || undefined,
      };
      setReviews(prev => [newReview, ...prev]);
      setForm({ name: '', rating: 0, comment: '', photo: '' });
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, 600);
  };

  return (
    <section className="space-y-8">
      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
          >
            <button className="absolute top-6 right-6 text-white" onClick={() => setLightboxPhoto(null)}>
              <X size={28} />
            </button>
            <img src={lightboxPhoto} alt="Foto del cliente" className="max-h-[80vh] max-w-full rounded-2xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header + average */}
      <div className="flex items-end gap-6 flex-wrap">
        <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase dark:text-white">Reseñas</h2>
        <div className="flex items-center gap-2 pb-1">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={18} className={avgRating >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
            ))}
          </div>
          <span className="text-sm font-bold text-gray-500">{avgRating.toFixed(1)} ({reviews.length} reseñas)</span>
        </div>
      </div>

      {/* Rating distribution bar */}
      <div className="space-y-1.5 max-w-xs">
        {ratingDist.map(({ stars, count }) => (
          <div key={stars} className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-500 w-4 text-right">{stars}</span>
            <Star size={12} className="fill-yellow-400 text-yellow-400 shrink-0" />
            <div className="flex-1 h-1.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: reviews.length ? `${(count / reviews.length) * 100}%` : '0%' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="h-full bg-yellow-400 rounded-full"
              />
            </div>
            <span className="text-xs text-gray-400 w-4">{count}</span>
          </div>
        ))}
      </div>

      {/* Customer photo gallery */}
      {photosWithReviews.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
            <ImageIcon size={14} /> Fotos de Clientes ({photosWithReviews.length})
          </h3>
          <div className="flex gap-3 flex-wrap">
            {photosWithReviews.map(r => (
              <motion.button
                key={r.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setLightboxPhoto(r.photo!)}
                className="w-20 h-20 rounded-xl overflow-hidden border-2 border-gray-100 dark:border-white/10 hover:border-black dark:hover:border-white transition-colors"
              >
                <img src={r.photo} alt={`Foto de ${r.name}`} className="w-full h-full object-cover" />
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Review cards */}
      <div className="space-y-4">
        <AnimatePresence>
          {reviews.map(review => (
            <motion.div key={review.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 rounded-2xl p-6 flex gap-5">
              <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full bg-gray-100 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <p className="font-black dark:text-white">{review.name}</p>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={14} className={review.rating >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{review.comment}</p>
                {review.photo && (
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    onClick={() => setLightboxPhoto(review.photo!)}
                    className="mt-2 w-24 h-24 rounded-xl overflow-hidden block border-2 border-gray-100 dark:border-white/10 hover:border-black dark:hover:border-white transition-colors"
                  >
                    <img src={review.photo} alt="Foto del cliente" className="w-full h-full object-cover" />
                  </motion.button>
                )}
                <p className="text-xs text-gray-400">{review.date}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-gray-50 dark:bg-[#111] border border-gray-100 dark:border-white/10 rounded-2xl p-6 space-y-5">
        <h3 className="font-black uppercase tracking-widest text-sm dark:text-white">Deja tu reseña</h3>
        <StarPicker value={form.rating} onChange={r => setForm(p => ({...p, rating: r}))} />
        <input type="text" placeholder="Tu nombre" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))}
          className="w-full px-5 py-3 bg-white dark:bg-black/50 border-2 border-transparent focus:border-black dark:focus:border-white outline-none text-sm font-medium dark:text-white dark:placeholder-gray-600 rounded-xl transition-colors" />
        <textarea rows={3} placeholder="¿Qué te pareció?" value={form.comment} onChange={e => setForm(p => ({...p, comment: e.target.value}))}
          className="w-full px-5 py-3 bg-white dark:bg-black/50 border-2 border-transparent focus:border-black dark:focus:border-white outline-none text-sm font-medium dark:text-white dark:placeholder-gray-600 rounded-xl transition-colors resize-none" />

        {/* Photo upload */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className={`flex items-center gap-2 px-4 py-2 border-2 border-dashed rounded-xl transition-colors text-sm font-bold ${form.photo ? 'border-green-400 text-green-600' : 'border-gray-200 dark:border-white/10 text-gray-400 group-hover:border-gray-400 dark:group-hover:border-white/30'}`}>
              <Camera size={16} />
              {form.photo ? '✓ Foto añadida' : 'Agregar foto (opcional)'}
            </div>
            <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          </label>
          {form.photo && (
            <div className="relative inline-block">
              <img src={form.photo} alt="preview" className="w-20 h-20 rounded-xl object-cover border-2 border-gray-200 dark:border-white/10" />
              <button type="button" onClick={() => setForm(p => ({ ...p, photo: '' }))}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                <X size={12} />
              </button>
            </div>
          )}
        </div>

        <motion.button type="submit" disabled={submitting || !form.name || !form.rating || !form.comment} whileTap={{ scale: 0.97 }}
          className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all disabled:opacity-40">
          {submitting ? 'Enviando...' : submitted ? '¡Gracias! ✓' : 'Publicar Reseña'}
        </motion.button>
      </form>
    </section>
  );
};
