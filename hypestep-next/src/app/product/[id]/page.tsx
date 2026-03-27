import { SNEAKERS } from '@/constants';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sneaker = SNEAKERS.find(s => s.id === params.id);
  if (!sneaker) return { title: 'Producto no encontrado - EliteShoes' };

  const ogImage = sneaker.image.startsWith('/')
    ? `https://eliteshoes.vercel.app${sneaker.image}`
    : sneaker.image;

  return {
    title: `${sneaker.name} - EliteShoes`,
    description: sneaker.description,
    openGraph: {
      title: `${sneaker.name} | EliteShoes`,
      description: `${sneaker.description} — $${sneaker.price.toFixed(2)}`,
      images: [
        {
          url: ogImage,
          width: 800,
          height: 800,
          alt: sneaker.name,
        },
      ],
      siteName: 'EliteShoes',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${sneaker.name} | EliteShoes`,
      description: sneaker.description,
      images: [ogImage],
    },
  };
}

export default function ProductDetailPage({ params }: Props) {
  const sneaker = SNEAKERS.find(s => s.id === params.id);

  if (!sneaker) {
    notFound();
  }

  return <ProductDetailClient sneaker={sneaker} />;
}
