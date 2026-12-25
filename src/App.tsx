import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from './data/weddingConfig';
import { IntroOverlay } from './components/IntroOverlay';
import { VideoStage } from './components/VideoStage';
import { InvitationCard } from './components/InvitationCard';
import { FloatingPetals } from './components/FloatingPetals';

type AppStage = 'idle' | 'playing_video' | 'showing_card';

export function App() {
  const [stage, setStage] = useState<AppStage>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
  }, [isMuted]);

  const handleOpenInvitation = () => {
    // Start background wedding music immediately inside user gesture
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.65;
      audio
        .play()
        .then(() => setAudioReady(true))
        .catch(() => {
          // Graceful no-op if wedding-music.mp3 is not added yet
        });
    }
    setStage('playing_video');
  };

  const handleVideoComplete = () => {
    setStage('showing_card');
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioReady && isMuted) {
      audio.play().catch(() => {});
    }
    setIsMuted((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#1A0B0E] via-[#2B1016] to-[#12080A]">
      {/* Persistent Background Audio */}
      <audio
        ref={audioRef}
        src={weddingConfig.media.weddingMusic}
        loop
        preload="auto"
      />

      {/* State Machine */}
      <AnimatePresence mode="wait">
        {stage === 'idle' && (
          <IntroOverlay key="idle" onOpen={handleOpenInvitation} />
        )}

        {stage === 'playing_video' && (
          <VideoStage key="video" onComplete={handleVideoComplete} />
        )}
      </AnimatePresence>

      {/* Unmounts VideoStage from DOM when showing_card is active to save mobile RAM */}
      {stage === 'showing_card' && (
        <>
          <FloatingPetals />
          <InvitationCard />
        </>
      )}

      {/* Fixed Mute / Unmute Floating Button */}
      {stage !== 'idle' && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
          className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-[#1A0B0E]/80 text-gold-light shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#2B1217]"
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5" />
          )}
        </button>
      )}
    </div>
  );
}

export default App;
