import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UnikaaLogoMark } from './UnikaaLogo';
import { SALON_CONFIG } from '../config/salonConfig';

/**
 * Brief luxury intro splash revealing the transformed Unikaa emblem.
 * Automatically dismisses in 1.5s and provides an instant skip button.
 */
export const IntroSplash: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setVisible(false), prefersReduced ? 450 : 1550);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07060a] px-6 text-center"
          role="dialog"
          aria-label="Welcome to Unikaa Beauty Family Salon"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <UnikaaLogoMark
              variant="hero3d"
              className="w-32 h-32 sm:w-36 sm:h-36 mb-6"
            />
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-wide text-[#f5efe6]">
              {SALON_CONFIG.brand.name}
            </h2>
            <p className="mt-2 text-xs sm:text-sm tracking-[0.22em] text-[#d4af61] uppercase">
              {SALON_CONFIG.brand.tagline}
            </p>
            <div className="mt-6 w-32 h-px bg-gradient-to-r from-transparent via-[#d4af61]/70 to-transparent" />
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 text-xs tracking-widest uppercase text-[#a69ea8] hover:text-[#f5efe6] transition-colors cursor-pointer py-2 px-4"
            >
              Enter Studio
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
