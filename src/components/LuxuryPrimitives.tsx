import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

/**
 * Top champagne-gold reading & scroll progress bar.
 */
export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#9e7c36] via-[#d4af61] to-[#d88c9a] transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

/**
 * Rotating circular gold editorial seal badge for the hero visual.
 */
export const RotatingTextBadge: React.FC<{ onClick?: () => void }> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll to book an appointment"
      className="group relative inline-flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61]"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow text-[#d4af61]"
        aria-hidden="true"
      >
        <defs>
          <path
            id="unikaaSealPath"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="9.2"
          fontWeight="500"
          letterSpacing="2.8"
          className="uppercase"
        >
          <textPath href="#unikaaSealPath" startOffset="0%">
            UNIKAA SALON • MADURAI • UNISEX LUXURY •
          </textPath>
        </text>
      </svg>

      <span className="absolute inset-4 rounded-full border border-[#d4af61]/30 bg-[#110f16]/90 flex flex-col items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <span className="font-display text-sm italic text-[#edd294]">Book</span>
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#d88c9a]">Now</span>
      </span>
    </button>
  );
};

/**
 * Pointer-magnetic shimmer CTA button.
 */
interface MagneticShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'outline';
  children: React.ReactNode;
}

export const MagneticShimmerButton: React.FC<MagneticShimmerButtonProps> = ({
  variant = 'gold',
  className = '',
  children,
  ...props
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    variant === 'gold'
      ? 'bg-gradient-to-r from-[#c89f4c] via-[#e2c27a] to-[#d4af61] text-[#07060a] font-medium shadow-[0_8px_30px_rgba(212,175,97,0.22)] hover:shadow-[0_10px_36px_rgba(212,175,97,0.34)]'
      : 'border border-[#d4af61]/45 bg-[#15121c]/80 text-[#f5efe6] hover:border-[#d4af61] hover:bg-[#1c1826]';

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms ease',
      }}
      className={`btn-shimmer inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af61] ${baseStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * Subtle 3D tilt container with single-level hairline border.
 */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 5, ry: px * 5 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
      }}
      className={`rounded-xl border border-[#d4af61]/18 bg-[#121018]/90 backdrop-blur-md hover:border-[#d4af61]/45 ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Scroll-reveal wrapper keeping content immediately accessible to assistive tech.
 */
export const RevealSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Smooth count-up metric with tabular numerals.
 */
export const CountUpStat: React.FC<{
  target: number;
  suffix?: string;
  decimals?: number;
  label: string;
}> = ({ target, suffix = '', decimals = 0, label }) => {
  const [value, setValue] = useState(target);
  const elRef = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 950;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(target * eased);
            if (t < 1) requestAnimationFrame(tick);
            else setValue(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  const formatted =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-IN');

  return (
    <div ref={elRef} className="space-y-1">
      <div className="font-display text-3xl sm:text-4xl font-semibold text-[#edd294] tabular-nums">
        {formatted}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm text-[#a69ea8] tracking-wide">{label}</div>
    </div>
  );
};
