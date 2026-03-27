export interface Sneaker {
  id: string;
  modelId?: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  images?: string[];
  description: string;
  isLimited?: boolean;
  isSoldOut?: boolean;
  releaseDate?: string;
  materials?: string;
  stock?: number;  // undefined = unlimited, low stock when <= 3
}
