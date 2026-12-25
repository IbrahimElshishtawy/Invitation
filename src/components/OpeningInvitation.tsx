import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { CornerRoseOrnament } from './RoyalOrnaments';

interface OpeningInvitationProps {
  onComplete: () => void;
}

export const OpeningInvitation: React.FC<OpeningInvitationProps> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);

  const [hasStarted, setHasStarted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const finishOpening = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsTransitioning(true);
    window.setTimeout(() => {
      onComplete();
    }, 650);
  };

  const handleOpenClick = () => {
    if (hasStarted) return;
    setHasStarted(true);

    const video = videoRef.current;
    if (!video) {
      finishOpening();
      return;
    }

    video.muted = false;
    setIsMuted(false);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {
          setVideoError(true);
        });
      });
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    finishOpening();
  };

  return (
    <motion.section
      key="opening-invitation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      aria-label="الدعوة الافتتاحية للزفاف"
      className="fixed inset-0 z-50 h-[100dvh] w-screen overflow-hidden bg-elegantBlack"
    >
      {/* Full-Screen Video 1 — Does NOT autoplay; plays strictly after user click */}
      <video
        ref={videoRef}
        src={weddingConfig.media.openingVideo}
        playsInline
        preload="auto"
        onEnded={finishOpening}
        onError={() => setVideoError(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Pre-click Royal Full-Screen Overlay */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            key="pre-click-overlay"
            role="button"
            tabIndex={0}
            aria-label={weddingConfig.opening.cta}
            onClick={handleOpenClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenClick();
              }
            }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-b from-elegantBlack/75 via-burgundy/55 to-elegantBlack/85 px-6 text-center backdrop-blur-[2px] focus:outline-none"
          >
            {/* Subtle Corner Floral Ornaments */}
            <CornerRoseOrnament className="fixed right-2 top-2 h-24 w-24 sm:h-36 sm:w-36" />
            <CornerRoseOrnament className="fixed left-2 top-2 h-24 w-24 -scale-x-100 sm:h-36 sm:w-36" />
            <CornerRoseOrnament className="fixed bottom-2 right-2 h-24 w-24 -scale-y-100 sm:h-36 sm:w-36" />
            <CornerRoseOrnament className="fixed bottom-2 left-2 h-24 w-24 -scale-x-100 -scale-y-100 sm:h-36 sm:w-36" />

            <div className="relative flex w-full max-w-md flex-col items-center rounded-3xl border border-antiqueGold/55 bg-elegantBlack/70 px-8 py-10 shadow-royal-card backdrop-blur-md">
              <p className="font-tajawal text-sm font-semibold tracking-widest text-antiqueGold">
                {weddingConfig.opening.badge}
              </p>

              <div className="my-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-antiqueGold/80 bg-burgundy/55 shadow-royal-gold">
                <span dir="ltr" className="font-amiri text-3xl font-bold text-antiqueGold">
                  {weddingConfig.monogram}
                </span>
              </div>

              <h1 className="font-amiri text-3xl font-bold text-ivory sm:text-4xl">
                {weddingConfig.families.title}
              </h1>

              <p className="mt-2 font-amiri text-xl text-antiqueGold">
                {weddingConfig.couple.first} &amp; {weddingConfig.couple.second}
              </p>

              <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-antiqueGold bg-gradient-to-r from-royalGold via-antiqueGold to-royalGold px-8 py-3.5 font-cairo text-base font-bold text-elegantBlack shadow-royal-gold animate-pulse-royal transition-transform duration-300 hover:scale-105">
                <Sparkles className="h-5 w-5" />
                <span>{weddingConfig.opening.cta}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Fallback */}
      {videoError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-elegantBlack/90 p-6 text-center text-ivory">
          <p className="font-cairo text-base">تعذر تشغيل الفيديو على هذا المتصفح.</p>
          <button
            type="button"
            onClick={finishOpening}
            className="mt-5 rounded-full bg-royalGold px-7 py-2.5 font-cairo text-sm font-bold text-elegantBlack"
          >
            الدخول إلى الدعوة
          </button>
        </div>
      )}

      {/* Minimal Full-Screen Controls shown ONLY after clicking to open */}
      {hasStarted && !videoError && (
        <div className="fixed bottom-6 left-6 right-6 z-20 flex items-center justify-between">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-antiqueGold/60 bg-elegantBlack/70 text-antiqueGold backdrop-blur-md transition hover:bg-elegantBlack/90"
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="rounded-full border border-antiqueGold/60 bg-elegantBlack/70 px-5 py-2 font-cairo text-sm font-semibold text-ivory backdrop-blur-md transition hover:bg-elegantBlack/90"
          >
            {weddingConfig.opening.skipLabel}
          </button>
        </div>
      )}

      {/* Cinematic Golden Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            key="cinematic-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none fixed inset-0 z-50"
            style={{
              background:
                'radial-gradient(circle at center, #FFF9EC 0%, #D4AF72 55%, #17130F 100%)',
            }}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
};
