'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import ProgressBar from './ProgressBar';
import { productsByCategory } from '@/data/products';
import type { Category, Product } from '@/types';

interface Props {
  categories: Category[];
  likedIds: Set<string>;
  onToggleLike: (product: Product) => void;
  onViewRecommendations: () => void;
}

export default function DiscoveryGallery({ categories, likedIds, onToggleLike, onViewRecommendations }: Props) {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const pool = useMemo(() => productsByCategory(categories), [categories]);

  const displayed = useMemo(
    () => activeCategory === 'All' ? pool : pool.filter((p) => p.category === activeCategory),
    [pool, activeCategory],
  );

  const tabs: Array<Category | 'All'> = ['All', ...categories];

  return (
    <motion.div
      className="min-h-dvh flex flex-col"
      style={{ background: 'linear-gradient(160deg, #FDFBF7 0%, #F2EBD9 100%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      {/* Sticky header */}
      <div
        className="sticky top-0 z-20 px-6 py-5"
        style={{
          background: 'rgba(253,251,247,0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(212,175,55,0.15)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2
                className="text-3xl font-light"
                style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#2F2218' }}
              >
                Your Curated Collection
              </h2>
              <p className="text-xs font-sans mt-0.5" style={{ color: '#8B6347' }}>
                {displayed.length} pieces · {likedIds.size} hearted
              </p>
            </div>
            {likedIds.size >= 3 && (
              <motion.button
                onClick={onViewRecommendations}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-sans font-medium"
                style={{
                  background: 'linear-gradient(135deg, #4A3728, #2F2218)',
                  color: '#E8C97A',
                  boxShadow: '0 4px 16px rgba(74,55,40,0.3)',
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3l14 9-14 9V3z" />
                </svg>
                See Recommendations
              </motion.button>
            )}
          </div>
          {likedIds.size < 3 && (
            <ProgressBar
              current={likedIds.size}
              total={3}
              label={`Heart ${3 - likedIds.size} more to unlock recommendations`}
            />
          )}

          {/* Category filter tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCategory(tab)}
                className="shrink-0 px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all"
                style={{
                  background: activeCategory === tab
                    ? 'linear-gradient(135deg, #4A3728, #2F2218)'
                    : 'rgba(212,175,55,0.12)',
                  color: activeCategory === tab ? '#E8C97A' : '#6B4C35',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-lg font-cormorant" style={{ color: '#8B6347' }}>No pieces in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {displayed.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                liked={likedIds.has(product.id)}
                onToggleLike={onToggleLike}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
