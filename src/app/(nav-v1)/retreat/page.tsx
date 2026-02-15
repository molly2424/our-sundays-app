'use client';

import { motion } from 'framer-motion';

export default function RetreatPage() {
  return (
    <div className="px-6 pb-16 min-h-[60vh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-8xl mb-8"
        >
          🌅
        </motion.div>
        <h1
          className="text-5xl md:text-6xl text-[#3D2E2A] mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Retreat
        </h1>
        <p
          className="text-lg text-[#8B5A3C] max-w-md mx-auto mb-8"
          style={{ fontFamily: 'var(--font-quicksand)' }}
        >
          Something special is on the horizon...
        </p>
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A574]/20 rounded-full">
          <span
            className="text-[#C45C26]"
            style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
          >
            Coming Soon
          </span>
        </div>
      </motion.div>
    </div>
  );
}
