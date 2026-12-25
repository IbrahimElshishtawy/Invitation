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
        poster="./assets/video/video2-poster.jpg"
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        className="h-full w-full transform-gpu object-cover will-change-transform"
      />
      {/* Balanced cinematic dark vignette so open frameless gold & ivory text pops cleanly */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75" />
    </div>
  );
});

BackgroundVideo.displayName = 'BackgroundVideo';
