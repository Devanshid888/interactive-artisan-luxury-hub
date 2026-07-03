'use client';

import { motion } from 'framer-motion';

interface Props {
  onBegin: () => void;
}

export default function HostWelcome({ onBegin }: Props) {
  return (
    <motion.div
      className="relative min-h-dvh flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #F9F5ED 0%, #EDE0C8 40%, #D9C9A3 100%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
    >
      {/* Decorative background circles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #B8956A, transparent)' }}
        />
      </div>

      {/* Host portrait placeholder */}
      <motion.div
        className="relative mb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="w-36 h-36 rounded-full overflow-hidden ring-4"
          style={{ boxShadow: '0 0 0 4px #D4AF37, 0 8px 32px rgba(184,150,12,0.3)' }}
        >
          {/* Portrait — warm illustrated host silhouette */}
          <div
            className="w-full h-full flex items-end justify-center"
            style={{ background: 'linear-gradient(170deg, #D4B896 0%, #8B6347 60%, #4A3728 100%)' }}
          >
            {/* Simplified saree-draped figure */}
            <svg viewBox="0 0 144 144" className="w-full h-full" aria-hidden="true">
              {/* Body */}
              <ellipse cx="72" cy="110" rx="28" ry="36" fill="#C9956A" />
              {/* Saree drape */}
              <path d="M44 118 Q56 90 72 88 Q88 90 100 118" fill="#D4AF37" opacity="0.7" />
              {/* Head */}
              <circle cx="72" cy="58" r="22" fill="#C9956A" />
              {/* Hair */}
              <path d="M50 50 Q72 32 94 50 Q90 40 72 36 Q54 40 50 50Z" fill="#2F2218" />
              {/* Bindi */}
              <circle cx="72" cy="51" r="2.5" fill="#D4AF37" />
              {/* Eyes */}
              <ellipse cx="64" cy="58" rx="3" ry="2.5" fill="#2F2218" />
              <ellipse cx="80" cy="58" rx="3" ry="2.5" fill="#2F2218" />
              {/* Smile */}
              <path d="M65 67 Q72 73 79 67" stroke="#2F2218" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        {/* Floating name badge */}
        <motion.div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-sans font-medium text-walnut-600 whitespace-nowrap"
          style={{ background: 'rgba(249,245,237,0.95)', border: '1px solid rgba(212,175,55,0.4)', boxShadow: '0 2px 12px rgba(184,150,12,0.15)' }}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          Priya · Your Artisan Guide
        </motion.div>
      </motion.div>

      {/* Main heading */}
      <motion.div
        className="text-center px-6 max-w-xl"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p
          className="text-sm uppercase tracking-[0.25em] mb-4 font-sans font-medium"
          style={{ color: '#9A7B0A' }}
        >
          Namaste
        </p>
        <h1
          className="text-6xl font-light leading-tight mb-6"
          style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#2F2218' }}
        >
          Welcome Home.
        </h1>
        <div className="gold-divider" />
        <p
          className="text-lg font-light leading-relaxed mt-6 mb-10"
          style={{ fontFamily: 'DM Sans, system-ui, sans-serif', color: '#6B4C35' }}
        >
          Let&apos;s help you discover handcrafted pieces you&apos;ll love — curated from India&apos;s finest artisan traditions, region by region.
        </p>

        <motion.button
          onClick={onBegin}
          className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full font-sans font-medium text-sm tracking-widest uppercase overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #4A3728, #2F2218)',
            color: '#E8C97A',
            boxShadow: '0 4px 24px rgba(74,55,40,0.35)',
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <span>Begin Your Journey</span>
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.button>

        <p className="mt-6 text-xs font-sans" style={{ color: '#B8956A' }}>
          130+ handcrafted pieces across 5 artisan categories
        </p>
      </motion.div>

      {/* Bottom ornament */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="flex items-center gap-3">
          {['Clothing', 'Furniture', 'Art', 'Jewelry', 'Home Decor'].map((cat, i) => (
            <span key={cat} className="flex items-center gap-3">
              <span className="text-xs font-sans" style={{ color: '#B8956A' }}>{cat}</span>
              {i < 4 && <span style={{ color: '#D4AF37', fontSize: 8 }}>◆</span>}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
