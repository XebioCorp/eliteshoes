export interface Sneaker {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  description: string;
  isLimited?: boolean;
  isSoldOut?: boolean;
  releaseDate?: string;
  materials?: string;
}

export type Page = 'home' | 'kicks' | 'detail' | 'vault' | 'checkout';
