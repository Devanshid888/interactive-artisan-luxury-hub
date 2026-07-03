'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import type { Product } from '@/types';

interface Props {
  product: Product;
  liked: boolean;
  onToggleLike: (product: Product) => void;
  index?: number;
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

export default function ProductCard({ product, liked, onToggleLike, index = 0 }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="group relative flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: '#FDFBF7',
        boxShadow: hovered
          ? '0 8px 32px rgba(74,55,40,0.2)'
          : '0 2px 16px rgba(74,55,40,0.08)',
        transition: 'box-shadow 0.3s ease',
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.6), duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-200">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Category badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-sans font-medium"
          style={{
            background: 'rgba(249,245,237,0.92)',
            color: '#6B4C35',
            border: '1px solid rgba(212,175,55,0.3)',
          }}
        >
          {product.subCategory}
        </div>

        {/* Like button */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleLike(product); }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-transform active:scale-90"
          style={{
            background: liked ? '#D4AF37' : 'rgba(249,245,237,0.9)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          }}
          aria-label={liked ? 'Unlike' : 'Like'}
        >
          <AnimatePresence mode="wait">
            <motion.svg
              key={liked ? 'filled' : 'outline'}
              className="w-4 h-4"
              fill={liked ? 'white' : 'none'}
              stroke={liked ? 'white' : '#6B4C35'}
              viewBox="0 0 24 24"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </motion.svg>
          </AnimatePresence>
        </button>

        {/* Region ribbon on hover */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 px-3 py-2"
          style={{ background: 'linear-gradient(to top, rgba(47,34,24,0.7), transparent)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-xs font-sans text-cream-200">{product.region}</p>
        </motion.div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4">
        <h3
          className="text-lg font-light leading-snug mb-1 line-clamp-2"
          style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#2F2218' }}
        >
          {product.title}
        </h3>
        <p
          className="text-xs leading-relaxed line-clamp-2 mb-3 flex-1"
          style={{ fontFamily: 'DM Sans, system-ui, sans-serif', color: '#8B6347' }}
        >
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span
            className="text-sm font-medium"
            style={{ fontFamily: 'DM Sans, system-ui, sans-serif', color: '#4A3728' }}
          >
            {formatPrice(product.price)}
          </span>
          <div className="flex gap-1">
            {product.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full text-[10px] font-sans"
                style={{ background: 'rgba(212,175,55,0.12)', color: '#9A7B0A' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
