'use client';

import { motion } from 'framer-motion';

interface Props {
  current: number;
  total: number;
  label?: string;
}

export default function ProgressBar({ current, total, label }: Props) {
  const pct = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="flex items-center gap-3">
      <div
        className="flex-1 h-1 rounded-full overflow-hidden"
        style={{ background: 'rgba(212,175,55,0.2)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #B8960C, #D4AF37, #E8C97A)' }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      {label && (
        <span
          className="text-xs whitespace-nowrap font-sans"
          style={{ color: '#9A7B0A' }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
