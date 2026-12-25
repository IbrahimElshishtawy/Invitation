import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { CornerRoseOrnament, GoldDivider } from './RoyalOrnaments';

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
        // Fallback if browser blocks unmuted audio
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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-ivory px-4 py-6 sm:px-6"
    >
      {/* Subtle ivory paper texture & soft royal gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212,175,114,0.22) 0%, rgba(255,249,236,0.96) 58%, rgba(236,222,194,0.95) 100%)',
        }}
      />

      {/* Corner Floral Rose Ornaments */}
      <CornerRoseOrnament className="fixed right-2 top-2 h-24 w-24 sm:h-36 sm:w-36" />
      <CornerRoseOrnament className="fixed left-2 top-2 h-24 w-24 -scale-x-100 sm:h-36 sm:w-36" />
      <CornerRoseOrnament className="fixed bottom-2 right-2 h-24 w-24 -scale-y-100 sm:h-36 sm:w-36" />
      <CornerRoseOrnament className="fixed bottom-2 left-2 h-24 w-24 -scale-x-100 -scale-y-100 sm:h-36 sm:w-36" />

      {/* Ornate Invitation Frame */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="royal-ivory-card relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl px-5 py-6 text-center sm:max-w-lg sm:px-8 sm:py-8"
      >
        {/* Top Monogram & Badge */}
        <p className="font-tajawal text-xs font-semibold tracking-widest text-burgundy">
          {weddingConfig.opening.badge}
        </p>

        <div className="my-2 flex items-center gap-3">
          <span className="h-px w-8 bg-royalGold/60" />
          <span dir="ltr" className="font-amiri text-2xl font-bold text-royalGold">
            {weddingConfig.monogram}
          </span>
          <span className="h-px w-8 bg-royalGold/60" />
        </div>

        {/* Luxury Framed Video Container */}
        <div
          role={!hasStarted ? 'button' : undefined}
          tabIndex={!hasStarted ? 0 : undefined}
          aria-label={!hasStarted ? weddingConfig.opening.cta : undefined}
          onClick={!hasStarted ? handleOpenClick : undefined}
          onKeyDown={(e) => {
            if (!hasStarted && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              handleOpenClick();
            }
          }}
          className={`group relative mt-2 w-full overflow-hidden rounded-2xl border-2 border-royalGold/70 bg-ivory shadow-royal-card ${
            !hasStarted ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-royalGold' : ''
          }`}
        >
          {/* Video 1 — Does NOT autoplay; plays strictly after click */}
          <div className="relative aspect-[9/14] max-h-[58vh] w-full overflow-hidden bg-[#231410]">
            <video
              ref={videoRef}
              src={weddingConfig.media.openingVideo}
              playsInline
              preload="metadata"
              onEnded={finishOpening}
              onError={() => setVideoError(true)}
              className="h-full w-full object-cover"
            />

            {/* Pre-click Royal Overlay */}
            <AnimatePresence>
              {!hasStarted && (
                <motion.div
                  key="pre-click-overlay"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-elegantBlack/35 via-burgundy/45 to-elegantBlack/75 p-6 text-ivory"
                >
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-antiqueGold/80 bg-ivory/15 backdrop-blur-sm animate-pulse-royal transition-transform duration-300 group-hover:scale-105">
                    <Sparkles className="h-8 w-8 text-antiqueGold" />
                  </div>

                  <p className="font-amiri text-2xl font-bold text-ivory drop-shadow">
                    {weddingConfig.opening.cta}
                  </p>
                  <p className="mt-1.5 font-tajawal text-xs text-ivory/85">
                    {weddingConfig.families.title}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Fallback */}
            {videoError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-elegantBlack/85 p-6 text-center text-ivory">
                <p className="font-cairo text-sm">تعذر تشغيل الفيديو على هذا المتصفح.</p>
                <button
                  type="button"
                  onClick={finishOpening}
                  className="mt-4 rounded-full bg-royalGold px-6 py-2 font-cairo text-sm font-bold text-elegantBlack"
                >
                  الدخول إلى الدعوة
                </button>
              </div>
            )}

            {/* Controls shown ONLY after clicking to open */}
            {hasStarted && !videoError && (
              <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-antiqueGold/50 bg-elegantBlack/60 text-antiqueGold backdrop-blur-sm transition hover:bg-elegantBlack/80"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={handleSkip}
                  className="rounded-full border border-antiqueGold/50 bg-elegantBlack/60 px-4 py-1.5 font-tajawal text-xs font-medium text-ivory backdrop-blur-sm transition hover:bg-elegantBlack/85"
                >
                  {weddingConfig.opening.skipLabel}
                </button>
              </div>
            )}
          </div>
        </div>

        <GoldDivider className="mt-5" />
      </motion.div>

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
