import React, { useMemo } from 'react';

export const CornerRoseOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Gold corner frame lines */}
    <path d="M12 108V20C12 15.58 15.58 12 20 12H108" stroke="#B88632" strokeWidth="1.5" strokeOpacity="0.8" />
    <path d="M22 96V28C22 24.69 24.69 22 28 22H96" stroke="#D4AF72" strokeWidth="0.9" strokeOpacity="0.65" />
    {/* Botanical gold leaves */}
    <path d="M26 42C18 52 18 66 28 74C34 62 34 50 26 42Z" fill="#B88632" fillOpacity="0.28" stroke="#B88632" strokeWidth="0.9" />
    <path d="M42 26C52 18 66 18 74 28C62 34 50 34 42 26Z" fill="#B88632" fillOpacity="0.28" stroke="#B88632" strokeWidth="0.9" />
    {/* Deep red royal rose */}
    <circle cx="30" cy="30" r="14" fill="#64151C" />
    <circle cx="30" cy="30" r="10.5" fill="#8B101C" />
    <path
      d="M24 28C26 23 34 23 36 28C37 33 32 37 28 35C24 33 23 30 24 28Z"
      fill="#A81B28"
      stroke="#D4AF72"
      strokeWidth="0.7"
    />
    <circle cx="30" cy="30" r="3.5" fill="#64151C" stroke="#D4AF72" strokeWidth="0.6" />
  </svg>
);

export const GoldDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-px w-16 bg-gradient-to-l from-royalGold/80 to-transparent sm:w-24" />
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-antiqueGold" fill="currentColor">
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
    </svg>
    <span className="h-px w-16 bg-gradient-to-r from-royalGold/80 to-transparent sm:w-24" />
  </div>
);

export const GoldParticles: React.FC = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 7.2 + 3) % 96}%`,
        size: 3 + (i % 3) * 2,
        duration: 12 + (i % 5) * 3,
        delay: -(i * 1.4),
      })),
    []
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 rounded-full bg-antiqueGold/60 animate-gold-float"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: '0 0 8px rgba(212, 175, 114, 0.7)',
          }}
        />
      ))}
    </div>
  );
};
