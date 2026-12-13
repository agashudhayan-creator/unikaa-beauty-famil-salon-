import React, { useRef, useState } from 'react';

interface UnikaaLogoMarkProps {
  className?: string;
  showWordmark?: boolean;
  variant?: 'badge' | 'hero3d';
}

const EXACT_LOGO_SRC = '/assets/aistudio/image_1f7a68af.png';

/**
 * Renders the user's exact unaltered Unikaa™ circular logo inside a genuine
 * 3D extruded, continuously moving medallion (front + back faces with layered
 * metallic coin rim, specular sheen sweep, and interactive pointer tilt).
 */
export const UnikaaLogoMark: React.FC<UnikaaLogoMarkProps> = ({
  className = 'w-10 h-10',
  showWordmark = false,
  variant = 'badge',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pointerTilt, setPointerTilt] = useState({ rx: 0, ry: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (variant !== 'hero3d') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({ rx: -py * 18, ry: px * 18 });
  };

  const handleMouseLeave = () => {
    setPointerTilt({ rx: 0, ry: 0 });
  };

  const depthOffsets = variant === 'hero3d' ? [-6, -4, -2, 0, 2, 4, 6] : [-2, 0, 2];
  const frontZ = variant === 'hero3d' ? 7 : 3;

  const renderLogoFace = (isBack = false) => (
    <div
      className="absolute inset-0 rounded-full overflow-hidden bg-[#000000] border border-[#3aa6c7]/45 shadow-[inset_0_0_18px_rgba(58,166,199,0.22)]"
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: isBack
          ? `rotateY(180deg) translateZ(${frontZ}px)`
          : `translateZ(${frontZ}px)`,
      }}
    >
      {!imgFailed ? (
        <img
          src={EXACT_LOGO_SRC}
          alt="Unikaa official logo"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center scale-[1.06] select-none pointer-events-none"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#07060a] text-[#4ec3e0] font-display font-semibold text-xs">
          Unikaa™
        </div>
      )}

      {/* Subtle glass specular reflection */}
      <div
        className="animate-logo-sheen pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        aria-hidden="true"
      />
    </div>
  );

  return (
    <div className="inline-flex items-center gap-3 shrink-0">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative ${className}`}
        style={{ perspective: variant === 'hero3d' ? '1100px' : '520px' }}
      >
        {/* Soft 3D orbital shadow underneath hero medallion */}
        {variant === 'hero3d' && (
          <div
            className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-[72%] h-5 rounded-full blur-md opacity-70"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(58,166,199,0.35) 0%, rgba(212,175,97,0.18) 55%, transparent 80%)',
            }}
            aria-hidden="true"
          />
        )}

        {/* Interactive Tilt Wrapper */}
        <div
          className="w-full h-full"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${pointerTilt.rx}deg) rotateY(${pointerTilt.ry}deg)`,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Continuous 3D Moving Medallion */}
          <div
            className={`relative w-full h-full ${
              variant === 'hero3d' ? 'animate-logo-3d' : 'animate-logo-3d-gentle'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Extruded 3D Metallic Rim Slices */}
            {depthOffsets.map((z) => (
              <div
                key={z}
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#3aa6c7]/45 bg-[#08090d]"
                style={{
                  transform: `translateZ(${z}px)`,
                }}
              />
            ))}

            {/* Front & Back Identical Logo Faces */}
            {renderLogoFace(false)}
            {renderLogoFace(true)}
          </div>
        </div>
      </div>

      {showWordmark && (
        <span className="font-display text-2xl font-semibold tracking-wide text-[#f5efe6] whitespace-nowrap shrink-0">
          Unikaa
        </span>
      )}
    </div>
  );
};
