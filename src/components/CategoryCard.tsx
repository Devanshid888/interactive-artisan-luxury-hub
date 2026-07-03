'use client';

import { motion } from 'framer-motion';
import type { CategoryOption } from '@/types';

interface Props {
  option: CategoryOption;
  selected: boolean;
  onToggle: (id: CategoryOption['id']) => void;
  index: number;
}

export default function CategoryCard({ option, selected, onToggle, index }: Props) {
  return (
    <motion.button
      onClick={() => onToggle(option.id)}
      className="relative w-full text-left rounded-2xl overflow-hidden focus:outline-none"
      style={{
        boxShadow: selected
          ? '0 0 0 2px #D4AF37, 0 8px 32px rgba(184,150,12,0.25)'
          : '0 2px 16px rgba(74,55,40,0.1)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: option.gradient,
          opacity: selected ? 1 : 0.6,
        }}
      />

      {/* Overlay for unselected */}
      {!selected && (
        <div className="absolute inset-0" style={{ background: 'rgba(249,245,237,0.55)' }} />
      )}

      {/* Content */}
      <div className="relative p-6">
        {/* Selection indicator */}
        <div className="flex justify-between items-start mb-4">
          <span className="text-3xl leading-none">{option.icon}</span>
          <motion.div
            className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
            style={{
              borderColor: selected ? '#D4AF37' : 'rgba(107,76,53,0.4)',
              background: selected ? '#D4AF37' : 'transparent',
            }}
            animate={{ scale: selected ? 1.1 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            {selected && (
              <motion.svg
                className="w-3 h-3"
                fill="none"
                stroke="white"
                viewBox="0 0 24 24"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </motion.svg>
            )}
          </motion.div>
        </div>

        <h3
          className="text-xl font-light mb-1 leading-tight"
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            color: selected ? '#2F2218' : '#4A3728',
          }}
        >
          {option.label}
        </h3>
        <p
          className="text-xs leading-relaxed"
          style={{
            fontFamily: 'DM Sans, system-ui, sans-serif',
            color: selected ? '#4A3728' : '#8B6347',
          }}
        >
          {option.description}
        </p>
      </div>

      {/* Gold bottom border when selected */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 w-full"
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: selected ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
}
