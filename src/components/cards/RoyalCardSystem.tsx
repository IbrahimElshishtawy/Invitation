import React, { useEffect, useRef, useState } from 'react';

interface BaseSectionProps {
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
    : 'translate-y-8 scale-[0.97] opacity-0 blur-[5px]';

  return { ref, revealClass };
}

/**
 * Open Cinematic Container — عرض مفتوح بدون صناديق أو كروت فوق الفيديو
 */
export const RoyalGlassCard: React.FC<BaseSectionProps> = ({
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
      className={`relative text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] transition-all duration-700 ease-out ${revealClass} ${
        onClick ? 'cursor-pointer focus:outline-none' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Open Ornamental Section — عرض مفتوح لتفاصيل المناسبات بدون كروت
 */
export const OrnamentalIvoryCard: React.FC<BaseSectionProps> = ({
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
      className={`relative text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] transition-all duration-700 ease-out ${revealClass} ${
        onClick ? 'cursor-pointer focus:outline-none' : ''
      } ${className}`}
    >
      {children}
    </article>
  );
};

/**
 * Open Interactive Section — عرض مفتوح للـ RSVP و Guestbook بدون كروت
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
      className={`relative text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] transition-all duration-700 ease-out ${revealClass} ${className}`}
    >
      <div className="mb-8 text-center">{header}</div>
      <div>{children}</div>
    </div>
  );
};
