import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Sneaker } from './types';

/* ────────────── Cart Store ────────────── */
export interface CartItem {
  sneaker: Sneaker;
  size: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (sneaker: Sneaker, size: string) => void;
  removeItem: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (sneaker, size) => set((state) => {
        const existingItem = state.items.find(item => item.sneaker.id === sneaker.id && item.size === size);
        if (existingItem) {
          return {
            items: state.items.map(item =>
              item.sneaker.id === sneaker.id && item.size === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          };
        }
        return { items: [...state.items, { sneaker, size, quantity: 1 }] };
      }),
      removeItem: (id, size) => set((state) => ({
        items: state.items.filter(item => !(item.sneaker.id === id && item.size === size))
      })),
      updateQuantity: (id, size, quantity) => set((state) => ({
        items: quantity <= 0
          ? state.items.filter(item => !(item.sneaker.id === id && item.size === size))
          : state.items.map(item =>
              item.sneaker.id === id && item.size === size
                ? { ...item, quantity }
                : item
            )
      })),
      clearCart: () => set({ items: [] }),
      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      getSubtotal: () => get().items.reduce((total, item) => total + (item.sneaker.price * item.quantity), 0),
    }),
    { name: 'elite-shoes-cart' }
  )
);



/* ────────────── Wishlist Store ────────────── */
interface WishlistStore {
  items: Sneaker[];
  toggleItem: (sneaker: Sneaker) => void;
  isInWishlist: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (sneaker) => {
        const { items } = get();
        const exists = items.some((item) => item.id === sneaker.id);
        if (exists) {
          set({ items: items.filter((item) => item.id !== sneaker.id) });
        } else {
          set({ items: [...items, sneaker] });
        }
      },
      isInWishlist: (id) => get().items.some((item) => item.id === id)
    }),
    { name: 'elite-shoes-wishlist' }
  )
);


/* ────────────── Hype Points Store ────────────── */
interface HypePointsStore {
  points: number;
  totalEarned: number;
  addPoints: (pts: number) => void;
  redeemPoints: () => boolean; // returns true if redeemed ($5 discount)
}

export const useHypePointsStore = create<HypePointsStore>()(
  persist(
    (set, get) => ({
      points: 0,
      totalEarned: 0,
      addPoints: (pts) => set(s => ({
        points: s.points + pts,
        totalEarned: s.totalEarned + pts,
      })),
      redeemPoints: () => {
        const { points } = get();
        if (points >= 100) {
          set(s => ({ points: s.points - 100 }));
          return true;
        }
        return false;
      },
    }),
    { name: 'elite-shoes-hype-points' }
  )
);


/* ────────────── Recently Viewed Store ────────────── */
interface RecentlyViewedStore {
  items: Sneaker[];
  addViewed: (sneaker: Sneaker) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set, get) => ({
      items: [],
      addViewed: (sneaker) => {
        const filtered = get().items.filter(s => s.id !== sneaker.id);
        set({ items: [sneaker, ...filtered].slice(0, 6) });
      },
    }),
    { name: 'elite-shoes-recently-viewed' }
  )
);
