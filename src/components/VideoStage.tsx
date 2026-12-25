import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';

interface VideoStageProps {
  onComplete: () => void;
}

export const VideoStage: React.FC<VideoStageProps> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const [showGoldenGlow, setShowGoldenGlow] = useState(false);
  const [useFallbackDoor, setUseFallbackDoor] = useState(false);

  const finishStage = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // If autoplay or missing file prevents playback, use smooth fallback door animation
        setUseFallbackDoor(true);
      });
    }
  }, []);

  // Fallback animated door sequence when door-open.mp4 is not yet placed in public/assets/video/
  useEffect(() => {
    if (!useFallbackDoor) return;

    const glowTimer = window.setTimeout(() => {
      setShowGoldenGlow(true);
    }, 1600);

    const endTimer = window.setTimeout(() => {
      finishStage();
    }, 2600);

    return () => {
      window.clearTimeout(glowTimer);
      window.clearTimeout(endTimer);
    };
  }, [useFallbackDoor]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;

    const remaining = video.duration - video.currentTime;
    if (remaining <= 1 && !showGoldenGlow) {
      setShowGoldenGlow(true);
    }
  };

  const handleSkip = () => {
    setShowGoldenGlow(true);
    window.setTimeout(finishStage, 450);
  };

  return (
    <motion.section
      key="video-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-20 flex items-center justify-center overflow-hidden bg-black"
    >
      {!useFallbackDoor ? (
        <video
          ref={videoRef}
          src={weddingConfig.media.doorVideo}
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={finishStage}
          onError={() => setUseFallbackDoor(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        /* Graceful animated double-door fallback until door-open.mp4 is added */
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1A0B0E]">
          {/* Warm light behind the doors */}
          <motion.div
            initial={{ opacity: 0.15, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1.4 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, rgba(255,244,214,0.95) 0%, rgba(201,162,91,0.55) 35%, rgba(26,11,14,0.95) 75%)',
            }}
          />

          {/* Left Door Panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: '-100%' }}
            transition={{ duration: 2.0, ease: [0.45, 0, 0.2, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-gold/60 bg-gradient-to-r from-[#1A0B0E] via-[#2B1217] to-[#3A171E] shadow-2xl"
          />

          {/* Right Door Panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: '100%' }}
            transition={{ duration: 2.0, ease: [0.45, 0, 0.2, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-gold/60 bg-gradient-to-l from-[#1A0B0E] via-[#2B1217] to-[#3A171E] shadow-2xl"
          />

          {/* Center Monogram */}
          <motion.div
            initial={{ opacity: 0.9, scale: 1 }}
            animate={{ opacity: 0, scale: 1.35 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-gold/60 bg-[#1A0B0E]/80 shadow-gold-glow"
          >
            <span dir="ltr" className="font-amiri text-3xl font-bold text-gold-light">
              {weddingConfig.monogram}
            </span>
          </motion.div>
        </div>
      )}

      {/* Golden Glow Fade Transition (starts 1s before video ends) */}
      <AnimatePresence>
        {showGoldenGlow && (
          <motion.div
            key="golden-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="pointer-events-none fixed inset-0 z-30"
            style={{
              background:
                'radial-gradient(circle at center, #FFFDF7 0%, #F8E8C1 45%, #E5C17B 100%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Subtle Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed bottom-6 left-6 z-40 rounded-full border border-white/25 bg-black/40 px-4 py-1.5 font-tajawal text-xs text-white/80 backdrop-blur-sm transition hover:bg-black/60 hover:text-white"
      >
        تخطي
      </button>
    </motion.section>
  );
};
