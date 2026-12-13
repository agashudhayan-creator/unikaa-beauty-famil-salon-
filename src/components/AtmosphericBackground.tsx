import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

/**
 * Full-viewport ambient backdrop combining:
 * - Aurora champagne & rose blobs
 * - Rotating celestial light rays
 * - Perspective gold architectural grid
 * - Interactive Gold Dust Canvas
 * - Film grain texture & subtle desktop pointer glow
 */
export const AtmosphericBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; visible: boolean }>({
    x: -500,
    y: -500,
    visible: false,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isFinePointer || prefersReduced) return;
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };

    const handlePointerLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
    };

    if (isFinePointer && !prefersReduced) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
      };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = prefersReduced ? 18 : Math.min(55, Math.floor((width * height) / 26000));
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.7,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.25,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 97, ${p.alpha})`;
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawStatic();
    } else {
      let frame = 0;
      const render = () => {
        frame += 0.015;
        ctx.clearRect(0, 0, width, height);

        for (const p of particles) {
          p.x += p.vx + Math.sin(frame + p.phase) * 0.08;
          p.y += p.vy;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(frame * 2 + p.phase));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(228, 194, 118, ${twinkle})`;
          ctx.fill();
        }
        animId = requestAnimationFrame(render);
      };
      animId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Aurora Ambient Blobs */}
      <div
        className="animate-aurora absolute -top-36 -left-32 w-[520px] h-[520px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,97,0.22) 0%, rgba(158,124,54,0.08) 50%, transparent 75%)',
        }}
      />
      <div
        className="animate-aurora absolute top-[28%] -right-40 w-[560px] h-[560px] rounded-full blur-[135px]"
        style={{
          animationDelay: '-6s',
          background:
            'radial-gradient(circle, rgba(216,140,154,0.18) 0%, rgba(164,91,107,0.06) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-aurora absolute -bottom-44 left-[25%] w-[600px] h-[460px] rounded-full blur-[140px]"
        style={{
          animationDelay: '-11s',
          background:
            'radial-gradient(circle, rgba(212,175,97,0.14) 0%, rgba(216,140,154,0.06) 50%, transparent 75%)',
        }}
      />

      {/* Rotating Luxury Light Rays */}
      <div className="absolute -top-[35%] left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] opacity-[0.09]">
        <div
          className="w-full h-full animate-rays rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg 22deg, #d4af61 30deg, transparent 42deg 95deg, #d88c9a 108deg, transparent 122deg 200deg, #d4af61 215deg, transparent 230deg 360deg)',
          }}
        />
      </div>
      <div className="absolute -top-[35%] left-1/2 -translate-x-1/2 w-[900px] h-[900px] opacity-[0.06]">
        <div
          className="w-full h-full animate-rays-reverse rounded-full"
          style={{
            background:
              'conic-gradient(from 90deg, transparent 0deg 40deg, #edd294 52deg, transparent 66deg 180deg, #d4af61 196deg, transparent 215deg 360deg)',
          }}
        />
      </div>

      {/* Perspective Gold Architectural Grid */}
      <div className="absolute bottom-0 inset-x-0 h-[42vh] overflow-hidden opacity-25">
        <div className="perspective-gold-grid w-[160%] -ml-[30%] h-[200%]" />
      </div>

      {/* Gold Dust Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Cursor Champagne Glow (Desktop Pointer) */}
      {cursor.visible && (
        <div
          className="fixed w-[380px] h-[380px] rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            left: cursor.x - 190,
            top: cursor.y - 190,
            background:
              'radial-gradient(circle, rgba(212,175,97,0.11) 0%, rgba(216,140,154,0.04) 45%, transparent 72%)',
          }}
        />
      )}

      {/* Subtle Film Grain */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
};
