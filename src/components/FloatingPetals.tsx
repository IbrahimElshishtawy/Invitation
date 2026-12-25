import React, { useMemo } from 'react';

interface Petal {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  hue: string;
}

export const FloatingPetals: React.FC = () => {
  const petals = useMemo<Petal[]>(() => {
    const colors = ['#9E2334', '#B93145', '#7A1624', '#D4A857', '#C74B5B'];
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: `${(i * 6.5 + (i % 3) * 2) % 98}%`,
      size: 10 + (i % 4) * 4,
      duration: 9 + (i % 5) * 2.5,
      delay: -(i * 1.1),
      opacity: 0.35 + (i % 4) * 0.12,
      hue: colors[i % colors.length],
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute top-0 animate-petal-fall"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.3}px`,
            backgroundColor: petal.hue,
            opacity: petal.opacity,
            borderRadius: '65% 35% 65% 35% / 55% 45% 55% 45%',
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            boxShadow: '0 2px 6px rgba(122, 22, 36, 0.18)',
          }}
        />
      ))}
    </div>
  );
};
