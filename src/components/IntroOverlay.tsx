import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

interface IntroOverlayProps {
  onOpen: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({ onOpen }) => {
  return (
    <motion.section
      key="intro-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="fixed inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-[#160A0D] px-6 text-center"
    >
      {/* First-frame background preview (uses video poster/first frame if available, else luxury gradient) */}
      <video
        src={weddingConfig.media.doorVideo}
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        onError={(e) => {
          (e.currentTarget as HTMLVideoElement).style.display = 'none';
        }}
      />

      {/* Atmospheric vignette & warm golden aura */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A0B0E]/80 via-[#1A0B0E]/55 to-[#12080A]/90" />
      <div
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(201,162,91,0.55) 0%, rgba(122,22,36,0.2) 55%, transparent 75%)',
        }}
      />

      {/* Decorative arch frame */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-sm flex-col items-center rounded-t-[180px] rounded-b-3xl border border-gold/35 bg-[#1C0D11]/70 px-8 py-12 shadow-gold-glow backdrop-blur-md"
      >
        {/* Top subtle label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mb-3 font-tajawal text-xs tracking-[0.2em] text-gold-light/90"
        >
          دعوة زفاف خاصة
        </motion.p>

        {/* Monogram */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-gold/50 bg-gradient-to-b from-gold/20 to-transparent shadow-inner"
        >
          <span
            dir="ltr"
            className="font-amiri text-3xl font-bold tracking-wider text-gold-light"
          >
            {weddingConfig.monogram}
          </span>
        </motion.div>

        {/* Families title */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mb-2 font-amiri text-2xl font-bold text-ivory"
        >
          {weddingConfig.families.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mb-8 font-cairo text-sm text-ivory/75"
        >
          {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
        </motion.p>

        {/* Open Invitation CTA Button */}
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-gold-light/70 bg-gradient-to-r from-gold-dark via-gold to-gold-light px-9 py-3.5 font-cairo text-base font-bold text-[#1A0B0E] shadow-gold-glow transition-all focus:outline-none focus:ring-2 focus:ring-gold-light/60"
        >
          <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
          <span>افتح الدعوة</span>
        </motion.button>

        <p className="mt-4 font-tajawal text-[11px] text-ivory/50">
          اضغط لفتح الدعوة وتشغيل الموسيقى
        </p>
      </motion.div>
    </motion.section>
  );
};
