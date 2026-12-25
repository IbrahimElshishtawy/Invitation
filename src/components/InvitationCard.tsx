import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { CountdownTimer } from './CountdownTimer';
import { EventTimeline } from './EventTimeline';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const InvitationCard: React.FC = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative z-20 flex min-h-screen w-full items-center justify-center px-4 py-10 sm:px-6 sm:py-14"
    >
      {/* Background rose image if present */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${weddingConfig.media.cardBgRoses})` }}
      />

      {/* Main Luxury Card */}
      <motion.article
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="gold-border-ornament relative z-10 w-full max-w-xl overflow-hidden rounded-3xl bg-ivory/95 px-6 py-10 text-center backdrop-blur-md sm:px-10 sm:py-12"
      >
        {/* Subtle Corner Ornaments */}
        <div className="pointer-events-none absolute right-3 top-3 h-10 w-10 border-r-2 border-t-2 border-gold/50 rounded-tr-xl" />
        <div className="pointer-events-none absolute left-3 top-3 h-10 w-10 border-l-2 border-t-2 border-gold/50 rounded-tl-xl" />
        <div className="pointer-events-none absolute right-3 bottom-3 h-10 w-10 border-r-2 border-b-2 border-gold/50 rounded-br-xl" />
        <div className="pointer-events-none absolute left-3 bottom-3 h-10 w-10 border-l-2 border-b-2 border-gold/50 rounded-bl-xl" />

        {/* 1. البسملة والآية الكريمة + شعار (N & A) */}
        <motion.div variants={itemVariants} className="mb-7 flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-b from-ivory to-ivory-warm shadow-sm">
            <span dir="ltr" className="font-amiri text-xl font-bold text-crimson">
              {weddingConfig.monogram}
            </span>
          </div>

          <p className="mb-2 font-amiri text-lg font-bold text-gold-dark">
            {weddingConfig.bismillah}
          </p>

          <p className="max-w-md font-amiri text-base leading-loose text-espresso sm:text-lg">
            {weddingConfig.quranVerse}
          </p>
          <span className="mt-1 font-tajawal text-[11px] text-espresso/60">
            {weddingConfig.quranReference}
          </span>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mx-auto mb-7 h-px w-32 bg-gradient-to-r from-transparent via-gold to-transparent"
        />

        {/* 2. أسماء العائلات */}
        <motion.div variants={itemVariants} className="mb-7 space-y-2">
          <h1 className="font-amiri text-2xl font-bold text-crimson sm:text-3xl">
            {weddingConfig.families.title}
          </h1>
          <p className="font-cairo text-xs font-medium text-espresso/70">
            {weddingConfig.families.invitationLine}
          </p>
          <div className="flex flex-col items-center justify-center gap-1 pt-1 font-amiri text-lg font-bold text-espresso sm:flex-row sm:gap-4 sm:text-xl">
            <span>{weddingConfig.families.groomFather}</span>
            <span className="hidden text-gold sm:inline">&amp;</span>
            <span>{weddingConfig.families.brideFather}</span>
          </div>
          <p className="pt-1 font-cairo text-xs text-espresso/75 sm:text-sm">
            {weddingConfig.families.subLine}
          </p>
        </motion.div>

        {/* 3. أسماء العرسان */}
        <motion.div
          variants={itemVariants}
          className="mb-8 rounded-2xl border border-gold/30 bg-gradient-to-b from-ivory-warm/80 to-white/70 px-4 py-6"
        >
          <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
            <span className="font-amiri text-3xl font-bold text-crimson sm:text-4xl">
              {weddingConfig.couple.groom}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-crimson/10 text-crimson">
              <Heart className="h-4 w-4 fill-crimson" />
            </span>
            <span className="font-amiri text-3xl font-bold text-crimson sm:text-4xl">
              {weddingConfig.couple.bride}
            </span>
          </div>
        </motion.div>

        {/* 4. العداد التنازلي */}
        <motion.div variants={itemVariants} className="mb-7">
          <CountdownTimer />
        </motion.div>

        {/* 5. كروت المواعيد (الحناء والزفاف) + أزرار Google Maps والتقويم */}
        <motion.div variants={itemVariants} className="mb-8">
          <EventTimeline />
        </motion.div>

        {/* 6. الرسالة الختامية */}
        <motion.footer
          variants={itemVariants}
          className="border-t border-gold/30 pt-6"
        >
          <p className="font-amiri text-lg font-bold leading-relaxed text-espresso sm:text-xl">
            {weddingConfig.closingMessage}
          </p>
        </motion.footer>
      </motion.article>
    </motion.main>
  );
};
