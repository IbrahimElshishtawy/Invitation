import React, { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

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
    }, 600);
  };

  const handleVideoClick = () => {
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
    <section
      aria-label="الدعوة الافتتاحية للزفاف"
      onClick={!hasStarted ? handleVideoClick : undefined}
      role={!hasStarted ? 'button' : undefined}
      tabIndex={!hasStarted ? 0 : undefined}
      onKeyDown={(e) => {
        if (!hasStarted && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleVideoClick();
        }
      }}
      className={`fixed inset-0 z-50 h-[100dvh] w-screen overflow-hidden bg-elegantBlack ${
        !hasStarted ? 'cursor-pointer' : ''
      }`}
    >
      {/* Full-Screen Video 1 — Click anywhere directly on the video to start */}
      <video
        ref={videoRef}
        src={weddingConfig.media.openingVideo}
        playsInline
        preload="auto"
        onEnded={finishOpening}
        onError={() => setVideoError(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Subtle bottom text hint only — no card or button covering the video */}
      {!hasStarted && !videoError && (
        <div className="pointer-events-none fixed inset-x-0 bottom-10 z-10 flex justify-center px-4">
          <p className="rounded-full border border-antiqueGold/45 bg-black/35 px-6 py-2 font-cairo text-sm font-semibold text-antiqueGold backdrop-blur-sm">
            اضغط على الدعوة للفتح
          </p>
        </div>
      )}

      {/* Error Fallback */}
      {videoError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-elegantBlack/90 p-6 text-center text-ivory">
          <p className="font-cairo text-base">تعذر تشغيل الفيديو على هذا المتصفح.</p>
          <button
            type="button"
            onClick={finishOpening}
            className="mt-5 rounded-full bg-gradient-to-r from-royalGold to-antiqueGold px-7 py-2.5 font-cairo text-sm font-bold text-elegantBlack"
          >
            الدخول إلى الدعوة
          </button>
        </div>
      )}

      {/* Minimal Controls shown ONLY after clicking to play */}
      {hasStarted && !videoError && (
        <div className="fixed bottom-6 left-6 right-6 z-20 flex items-center justify-between">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-antiqueGold/60 bg-black/45 text-antiqueGold backdrop-blur-md transition hover:bg-black/70"
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="rounded-full border border-antiqueGold/60 bg-black/45 px-5 py-2 font-cairo text-sm font-semibold text-antiqueGold backdrop-blur-md transition hover:bg-black/70"
          >
            {weddingConfig.opening.skipLabel}
          </button>
        </div>
      )}

      {/* Cinematic Golden Transition Overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-500 ${
          isTransitioning ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, #FFF2CC 0%, #D4AF72 55%, #17130F 100%)',
        }}
      />
    </section>
  );
};
