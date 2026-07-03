'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import CategoryCard from './CategoryCard';
import type { Category, CategoryOption } from '@/types';

const OPTIONS: CategoryOption[] = [
  {
    id: 'Clothing',
    label: 'Clothing & Textiles',
    icon: '🥻',
    description: 'Sarees, sherwanis, handwoven fabrics, shawls, and block-printed garments from every region.',
    gradient: 'linear-gradient(135deg, #F2EBD9 0%, #E8DCC3 100%)',
  },
  {
    id: 'Furniture',
    label: 'Furniture',
    icon: '🪑',
    description: 'Hand-carved teak, Rajasthani bone inlay, Kerala rosewood, and reclaimed heritage wood pieces.',
    gradient: 'linear-gradient(135deg, #EDE0C8 0%, #D9C9A3 100%)',
  },
  {
    id: 'Art',
    label: 'Art & Paintings',
    icon: '🎨',
    description: 'Madhubani, Pichwai, Tanjore, miniature paintings, bronzes, and contemporary Indian art.',
    gradient: 'linear-gradient(135deg, #F9F5ED 0%, #F2EBD9 100%)',
  },
  {
    id: 'Jewelry',
    label: 'Jewelry',
    icon: '💎',
    description: 'Kundan, polki diamonds, temple jewelry, silver filigree, and contemporary luxury pieces.',
    gradient: 'linear-gradient(135deg, #FBF3E0 0%, #E8DCC3 100%)',
  },
  {
    id: 'Home Decor',
    label: 'Home Décor',
    icon: '🏺',
    description: 'Brass lamps, dhurrie rugs, hand-thrown pottery, carved mirrors, and silk carpets.',
    gradient: 'linear-gradient(135deg, #EDE0C8 0%, #C9B483 100%)',
  },
];

interface Props {
  onContinue: (selected: Category[]) => void;
}

export default function Questionnaire({ onContinue }: Props) {
  const [selected, setSelected] = useState<Set<Category>>(new Set());

  function toggleCategory(id: Category) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <motion.div
      className="min-h-dvh flex flex-col items-center justify-center py-16 px-6"
      style={{ background: 'linear-gradient(160deg, #FDFBF7 0%, #F2EBD9 100%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <motion.div
        className="w-full max-w-3xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <p
            className="text-xs uppercase tracking-[0.3em] mb-3 font-sans font-medium"
            style={{ color: '#9A7B0A' }}
          >
            Step 1 of 2
          </p>
          <h1
            className="text-5xl font-light mb-4 leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#2F2218' }}
          >
            What are you interested in today?
          </h1>
          <p
            className="text-base font-light"
            style={{ fontFamily: 'DM Sans, system-ui, sans-serif', color: '#8B6347' }}
          >
            Select one or more — we&apos;ll curate a collection just for you.
          </p>
          <div className="gold-divider" />
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {OPTIONS.map((opt, i) => (
            <CategoryCard
              key={opt.id}
              option={opt}
              selected={selected.has(opt.id)}
              onToggle={toggleCategory}
              index={i}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <motion.button
            onClick={() => selected.size > 0 && onContinue(Array.from(selected))}
            disabled={selected.size === 0}
            className="relative inline-flex items-center gap-3 px-12 py-4 rounded-full font-sans font-medium text-sm tracking-widest uppercase transition-opacity"
            style={{
              background: selected.size > 0
                ? 'linear-gradient(135deg, #4A3728, #2F2218)'
                : 'rgba(74,55,40,0.2)',
              color: selected.size > 0 ? '#E8C97A' : '#8B6347',
              boxShadow: selected.size > 0 ? '0 4px 24px rgba(74,55,40,0.3)' : 'none',
              cursor: selected.size === 0 ? 'not-allowed' : 'pointer',
            }}
            whileHover={selected.size > 0 ? { scale: 1.02 } : {}}
            whileTap={selected.size > 0 ? { scale: 0.98 } : {}}
          >
            {selected.size === 0
              ? 'Select at least one category'
              : `Explore ${selected.size === 1 ? OPTIONS.find(o => selected.has(o.id))?.label : `${selected.size} categories`}`}
            {selected.size > 0 && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
