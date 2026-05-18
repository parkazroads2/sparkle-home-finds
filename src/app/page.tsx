'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface Product {
  id: string;
  title: string;
  description: string;
  emoji: string;
  href: string;
}

const products: Product[] = [
  {
    id: 'robot-vacuum',
    title: 'Robot Vacuum',
    description: 'Smart cleaning for busy homes and pet owners.',
    emoji: '✨',
    href: '/products/robot-vacuum',
  },
  {
    id: 'carpet-cleaner',
    title: 'Carpet Cleaner',
    description: 'Deep cleaning for carpets and stains.',
    emoji: '🧼',
    href: '/products/carpet-cleaner',
  },
  {
    id: 'cleaning-gadgets',
    title: 'Cleaning Gadgets',
    description: 'Viral cleaning tools people love online.',
    emoji: '🧽',
    href: '/products/cleaning-gadgets',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-sky-600 to-cyan-500 text-white py-12 sm:py-24 px-4 sm:px-6">
        <div className="container-max">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Sparkle Home Finds
          </h1>

          <p className="text-lg sm:text-xl max-w-2xl mb-8">
            Discover the best cleaning products, gadgets, and home cleaning tips.
          </p>

          <Link
            href="/products"
            className="inline-block bg-white text-sky-700 hover:bg-slate-100 active:scale-95 px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2"
            aria-label="Explore all cleaning products"
          >
            Explore Products
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="container-max">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            Featured Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card flex flex-col">
      <div
        className="text-5xl sm:text-6xl mb-4 sm:mb-6"
        aria-hidden="true"
        role="img"
      >
        {product.emoji}
      </div>

      <h3 className="text-xl sm:text-2xl font-bold mb-4">{product.title}</h3>

      <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">
        {product.description}
      </p>

      <Link
        href={product.href}
        className="btn-primary"
        aria-label={`View ${product.title} product details`}
      >
        View Product
      </Link>
    </article>
  );
}
