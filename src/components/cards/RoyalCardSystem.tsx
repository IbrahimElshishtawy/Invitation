import React, { useEffect, useRef, useState } from 'react';

interface BaseCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

function useCinematicReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass = visible
    ? 'translate-y-0 scale-100 opacity-100 blur-0'
    : 'translate-y-7 scale-[0.98] opacity-0 blur-[4px]';

  return { ref, revealClass };
}

/**
 * 1. Royal Glass Card — شفاف بتدرج ذهبي مع ظهور سينمائي
 */
export const RoyalGlassCard: React.FC<BaseCardProps> = ({
  children,
  className = '',
  onClick,
  ariaLabel,
}) => {
  const { ref, revealClass } = useCinematicReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`gold-transparent-card group relative overflow-hidden rounded-2xl text-ivory transition-all duration-700 ease-out hover:-translate-y-0.5 hover:border-antiqueGold/85 ${revealClass} ${
        onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-antiqueGold' : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-[13px] border border-antiqueGold/25"
      />
      <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/80" />
      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/80" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/80" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/80" />

      <div className="relative z-10">{children}</div>
    </div>
  );
};

/**
 * 2. Ornamental Card — للمواعيد وتفاصيل المناسبات (شفاف بتدرج ذهبي مع ظهور سينمائي)
 */
export const OrnamentalIvoryCard: React.FC<BaseCardProps> = ({
  children,
  className = '',
  onClick,
  ariaLabel,
}) => {
  const { ref, revealClass } = useCinematicReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`gold-transparent-card group relative overflow-hidden rounded-2xl text-ivory transition-all duration-700 ease-out hover:-translate-y-0.5 hover:border-antiqueGold/90 ${revealClass} ${
        onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-antiqueGold' : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7px] rounded-[12px] border border-antiqueGold/35"
      />
      <div className="relative z-10">{children}</div>
    </article>
  );
};

/**
 * 3. Royal Interactive Card — للـ RSVP و Guestbook (شفاف بتدرج ذهبي مع ظهور سينمائي)
 */
interface RoyalInteractiveCardProps {
  header: React.ReactNode;
  children: React.ReactNode;
  variant?: 'ivory' | 'dark';
  className?: string;
}

export const RoyalInteractiveCard: React.FC<RoyalInteractiveCardProps> = ({
  header,
  children,
  className = '',
}) => {
  const { ref, revealClass } = useCinematicReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`gold-transparent-card overflow-hidden rounded-2xl text-ivory transition-all duration-700 ease-out ${revealClass} ${className}`}
    >
      <div className="relative border-b border-antiqueGold/40 bg-gradient-to-r from-royalGold/25 via-antiqueGold/20 to-royalGold/25 px-6 py-7 text-center text-ivory sm:px-10">
        {header}
      </div>
      <div className="px-6 py-8 sm:px-10 sm:py-10">{children}</div>
    </div>
  );
};
