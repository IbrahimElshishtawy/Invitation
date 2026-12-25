import React, { useEffect, useRef } from 'react';
import { weddingConfig } from '../data/weddingConfig';

interface BackgroundVideoProps {
  isMuted: boolean;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = React.memo(({ isMuted }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // Muted autoplay fallback
      video.muted = true;
      video.play().catch(() => {});
    });
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-elegantBlack">
      <video
        ref={videoRef}
        src={weddingConfig.media.backgroundVideo}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />
      {/* Rich dark royal overlay for crisp text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-elegantBlack/80 via-elegantBlack/60 to-elegantBlack/90" />
    </div>
  );
});

BackgroundVideo.displayName = 'BackgroundVideo';
