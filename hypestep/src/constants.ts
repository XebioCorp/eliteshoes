import { Sneaker } from './types';

export const SNEAKERS: Sneaker[] = [
  {
    id: '1',
    name: 'Air Jordan 1 High OG "Royal Blue"',
    brand: 'Nike',
    price: 880,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600',
    description: 'Premium leather and suede construction. A classic colorway for the modern collector.',
    releaseDate: 'October 26, 2023',
    materials: 'Premium leather and suede construction.'
  },
  {
    id: '2',
    name: 'Air Jordan 1 Retro High "Chicago"',
    brand: 'Nike',
    price: 580,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
    description: 'The iconic Chicago colorway returns in its original form.'
  },
  {
    id: '3',
    name: 'Air Force 1 Low "Asure"',
    brand: 'Nike',
    price: 420,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600',
    description: 'Clean and classic, the Asure edition brings a fresh look to the AF1.'
  },
  {
    id: '4',
    name: 'Dunk Low "Limited Edition"',
    brand: 'Nike',
    price: 560,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600',
    description: 'A very limited release featuring premium materials and unique color blocking.',
    isLimited: true
  },
  {
    id: '5',
    name: 'Air Max 90 "Atelier"',
    brand: 'Nike',
    price: 820,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600',
    description: 'Crafted with precision, the Atelier edition is a masterpiece of design.'
  },
  {
    id: '6',
    name: 'Yeezy Boost 350 V2 "Aorma Borah"',
    brand: 'Adidas',
    price: 420,
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600',
    description: 'The latest from the Yeezy line, featuring a unique colorway and primeknit upper.'
  },
  {
    id: '7',
    name: 'Jordan 4 Retro "Black Cat"',
    brand: 'Nike',
    price: 560,
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=600',
    description: 'All black everything. The Black Cat 4s are a staple for any collection.'
  },
  {
    id: '8',
    name: 'Air Jordan 1 "Sold Out"',
    brand: 'Nike',
    price: 580,
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=600',
    description: 'This pair is no longer available.',
    isSoldOut: true
  }
];

export const BRANDS = ['Nike', 'Adidas', 'New Balance', 'Puma', 'Reebok', 'Asics', 'Others'];
export const SIZES = ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13', 'US 14', 'US 15'];
