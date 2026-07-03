'use client';

import { useState, useCallback, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import HostWelcome from '@/components/HostWelcome';
import Questionnaire from '@/components/Questionnaire';
import DiscoveryGallery from '@/components/DiscoveryGallery';
import RecommendationSection from '@/components/RecommendationSection';
import { products } from '@/data/products';
import type { AppView, Category, Product } from '@/types';

export default function Home() {
  const [view, setView] = useState<AppView>('welcome');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const likedProducts = useMemo(
    () => products.filter((p) => likedIds.has(p.id)),
    [likedIds],
  );

  const toggleLike = useCallback((product: Product) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      next.has(product.id) ? next.delete(product.id) : next.add(product.id);
      return next;
    });
  }, []);

  function handleContinue(cats: Category[]) {
    setSelectedCategories(cats);
    setView('gallery');
  }

  return (
    <AnimatePresence mode="wait">
      {view === 'welcome' && (
        <HostWelcome key="welcome" onBegin={() => setView('questionnaire')} />
      )}
      {view === 'questionnaire' && (
        <Questionnaire key="questionnaire" onContinue={handleContinue} />
      )}
      {view === 'gallery' && (
        <DiscoveryGallery
          key="gallery"
          categories={selectedCategories}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          onViewRecommendations={() => setView('recommendations')}
        />
      )}
      {view === 'recommendations' && (
        <RecommendationSection
          key="recommendations"
          likedProducts={likedProducts}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          onBackToGallery={() => setView('gallery')}
        />
      )}
    </AnimatePresence>
  );
}
