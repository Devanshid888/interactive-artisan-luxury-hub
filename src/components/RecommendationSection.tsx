'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products, getRecommendations } from '@/data/products';
import type { Product } from '@/types';

interface Props {
  likedProducts: Product[];
  likedIds: Set<string>;
  onToggleLike: (product: Product) => void;
  onBackToGallery: () => void;
}

export default function RecommendationSection({ likedProducts, likedIds, onToggleLike, onBackToGallery }: Props) {
  const recommendations = useMemo(
    () => getRecommendations(likedProducts, products),
    [likedProducts],
  );

  const categoryGroups = useMemo(() => {
    const map = new Map<string, Product[]>();
    recommendations.forEach((p) => {
      const list = map.get(p.category) ?? [];
      list.push(p);
      map.set(p.category, list);
    });
    return Array.from(map.entries());
  }, [recommendations]);

  return (
    <motion.div
      className="min-h-dvh"
      style={{ background: 'linear-gradient(160deg, #2F2218 0%, #4A3728 50%, #6B4C35 100%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      {/* Hero section */}
      <div className="px-6 pt-16 pb-12 max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            onClick={onBackToGallery}
            className="inline-flex items-center gap-2 mb-8 text-sm font-sans transition-opacity hover:opacity-70"
            style={{ color: '#C9B483' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Gallery
          </button>

          <p className="text-xs uppercase tracking-[0.3em] mb-3 font-sans font-medium" style={{ color: '#D4AF37' }}>
            Curated For You
          </p>
          <h1
            className="text-5xl md:text-6xl font-light leading-tight mb-4"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#F9F5ED' }}
          >
            Based on what you loved
          </h1>
          <p className="text-base font-light font-sans" style={{ color: '#C9B483' }}>
            {recommendations.length} pieces selected from our artisan network, matched to your taste.
          </p>

          <div className="w-16 h-px my-8" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }} />

          {/* Liked items preview */}
          <div className="flex items-center gap-3 mb-4">
            <p className="text-xs font-sans" style={{ color: '#B8956A' }}>You hearted</p>
            <div className="flex -space-x-2">
              {likedProducts.slice(0, 6).map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={p.id}
                  src={p.image}
                  alt={p.title}
                  className="w-8 h-8 rounded-full object-cover"
                  style={{ outline: '2px solid #D4AF37', outlineOffset: '-1px' }}
                />
              ))}
              {likedProducts.length > 6 && (
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-sans ring-2"
                  style={{ background: '#4A3728', color: '#D4AF37', outline: '2px solid #D4AF37', outlineOffset: '-1px' }}
                >
                  +{likedProducts.length - 6}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recommendations by category */}
      <div className="max-w-6xl mx-auto px-6 pb-16 space-y-14">
        {categoryGroups.map(([category, items], groupIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 + 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <h2
                className="text-3xl font-light"
                style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#F2EBD9' }}
              >
                {category}
              </h2>
              <div className="flex-1 h-px" style={{ background: 'rgba(212,175,55,0.2)' }} />
              <span className="text-xs font-sans" style={{ color: '#B8956A' }}>
                {items.length} pieces
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {items.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  liked={likedIds.has(product.id)}
                  onToggleLike={onToggleLike}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        ))}

        {recommendations.length === 0 && (
          <div className="text-center py-24">
            <p className="text-2xl font-cormorant" style={{ color: '#C9B483' }}>
              Heart more pieces to unlock personalised recommendations.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
