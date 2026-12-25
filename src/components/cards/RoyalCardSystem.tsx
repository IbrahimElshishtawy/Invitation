import React from 'react';
import { motion } from 'framer-motion';
import { CornerRoseOrnament } from '../RoyalOrnaments';

interface BaseCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

const entranceProps = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

/**
 * 1. Royal Glass Card — للمعلومات التي تظهر فوق فيديو الخلفية
 * Smoked obsidian-burgundy glass, hairline gold border, diamond corner pins.
 */
export const RoyalGlassCard: React.FC<BaseCardProps> = ({
  children,
  className = '',
  onClick,
  ariaLabel,
}) => {
  return (
    <motion.div
      {...entranceProps}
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
      className={`group relative overflow-hidden rounded-2xl border border-antiqueGold/45 bg-[#120C0A]/84 text-ivory shadow-[0_24px_60px_rgba(0,0,0,0.58)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-antiqueGold/75 ${
        onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-antiqueGold' : ''
      } ${className}`}
    >
      {/* Inner hairline gold frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-[13px] border border-antiqueGold/20 transition-colors duration-300 group-hover:border-antiqueGold/35"
      />
      {/* Corner diamond pins */}
      <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/75" />
      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/75" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/75" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-1.5 w-1.5 rotate-45 bg-antiqueGold/75" />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

/**
 * 2. Ornamental Ivory Card — للمواعيد وتفاصيل المناسبات
 * Archival warm ivory paper, double engraved gold border, red rose corner filigree.
 */
export const OrnamentalIvoryCard: React.FC<BaseCardProps> = ({
  children,
  className = '',
  onClick,
  ariaLabel,
}) => {
  return (
    <motion.article
      {...entranceProps}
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
      className={`royal-ivory-card group relative overflow-hidden rounded-2xl text-elegantBlack transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_70px_rgba(0,0,0,0.62)] ${
        onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-royalGold' : ''
      } ${className}`}
    >
      <CornerRoseOrnament className="absolute right-0.5 top-0.5 h-20 w-20 opacity-90 sm:h-24 sm:w-24" />
      <CornerRoseOrnament className="absolute left-0.5 top-0.5 h-20 w-20 -scale-x-100 opacity-90 sm:h-24 sm:w-24" />
      <CornerRoseOrnament className="absolute bottom-0.5 right-0.5 h-16 w-16 -scale-y-100 opacity-75 sm:h-20 sm:w-20" />
      <CornerRoseOrnament className="absolute bottom-0.5 left-0.5 h-16 w-16 -scale-x-100 -scale-y-100 opacity-75 sm:h-20 sm:w-20" />

      <div className="relative z-10">{children}</div>
    </motion.article>
  );
};

/**
 * 3. Editorial Card — لمعرض الصور والذكريات
 * Fine-art mat-board frame, classical proportions, subtle hover zoom, opens full-size lightbox.
 */
export const EditorialCard: React.FC<BaseCardProps> = ({
  children,
  className = '',
  onClick,
  ariaLabel,
}) => {
  return (
    <motion.figure
      {...entranceProps}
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
      className={`group relative overflow-hidden rounded-xl border border-antiqueGold/45 bg-ivory/95 p-3 text-elegantBlack shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-royalGold ${
        onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-antiqueGold' : ''
      } ${className}`}
    >
      {children}
    </motion.figure>
  );
};

/**
 * 4. Royal Interactive Card — للـ RSVP و Guestbook
 * Split royal burgundy header crest + crisp interactive body surface.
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
  variant = 'ivory',
  className = '',
}) => {
  const isIvory = variant === 'ivory';

  return (
    <motion.div
      {...entranceProps}
      className={`overflow-hidden rounded-2xl border border-antiqueGold/55 shadow-[0_26px_65px_rgba(0,0,0,0.58)] ${
        isIvory ? 'bg-[#FFFBF2] text-elegantBlack' : 'bg-[#140E0C]/92 text-ivory backdrop-blur-xl'
      } ${className}`}
    >
      {/* Royal Burgundy Engraved Header Band */}
      <div className="relative border-b border-antiqueGold/45 bg-gradient-to-l from-burgundy via-[#4E0F15] to-burgundy px-6 py-7 text-center text-ivory sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-1.5 h-px bg-gradient-to-r from-transparent via-antiqueGold/60 to-transparent"
        />
        {header}
      </div>

      {/* Interactive Content Body */}
      <div className="px-6 py-8 sm:px-10 sm:py-10">{children}</div>
    </motion.div>
  );
};
