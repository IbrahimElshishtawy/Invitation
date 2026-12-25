import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw, Share2, Volume2, VolumeX, Check } from 'lucide-react';
import { weddingConfig } from './data/weddingConfig';
import { OpeningInvitation } from './components/OpeningInvitation';
import { BackgroundVideo } from './components/BackgroundVideo';
import { GoldDivider, GoldParticles } from './components/RoyalOrnaments';
import { DualCountdown } from './components/DualCountdown';
import { EventPlaque } from './components/EventPlaque';
import { LocationsSection } from './components/LocationsSection';
import { GuestbookSection } from './components/GuestbookSection';
import { RsvpSection } from './components/RsvpSection';
import { OrnamentalIvoryCard, RoyalGlassCard } from './components/cards/RoyalCardSystem';

const OPENING_SESSION_KEY = 'royal_wedding_opening_completed';

export function App() {
  const [hasCompletedOpening, setHasCompletedOpening] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(OPENING_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [showMainUnderneath, setShowMainUnderneath] = useState<boolean>(() => hasCompletedOpening);

  const [musicMuted, setMusicMuted] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const musicRef = useRef<HTMLAudioElement | null>(null);

  const ensureMusicPlaying = useCallback(() => {
    const audio = musicRef.current;
    if (!audio) return;
    audio.volume = 0.75;
    if (audio.paused && !musicMuted) {
      audio.play().catch(() => {});
    }
  }, [musicMuted]);

  useEffect(() => {
    const audio = musicRef.current;
    if (!audio) return;
    audio.muted = musicMuted;
    if (!musicMuted && audio.paused) {
      audio.play().catch(() => {});
    }
  }, [musicMuted]);

  useEffect(() => {
    // Attempt immediate autoplay; if blocked by browser policy, start on first user gesture
    ensureMusicPlaying();
    const unlock = () => ensureMusicPlaying();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [ensureMusicPlaying]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleOpeningComplete = () => {
    try {
      window.sessionStorage.setItem(OPENING_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors in private browsing
    }
    setHasCompletedOpening(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayOpening = () => {
    try {
      window.sessionStorage.removeItem(OPENING_SESSION_KEY);
    } catch {
      // Ignore
    }
    setShowMainUnderneath(false);
    setHasCompletedOpening(false);
  };

  const handleShare = async () => {
    const shareData = {
      title: `دعوة زفاف | ${weddingConfig.monogram}`,
      text: `${weddingConfig.families.title} — ${weddingConfig.couple.first} & ${weddingConfig.couple.second}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-elegantBlack text-ivory">
      {/* Persistent Site-Wide Wedding Soundtrack (M1.mpeg) */}
      <audio
        ref={musicRef}
        src={weddingConfig.media.backgroundMusic}
        loop
        autoPlay
        preload="auto"
      />

      {/* Stage 1: Cinematic Opening Invitation */}
      {!hasCompletedOpening && (
        <OpeningInvitation
          onUserInteract={ensureMusicPlaying}
          onStartExit={() => setShowMainUnderneath(true)}
          onComplete={handleOpeningComplete}
        />
      )}

      {/* Stage 2: Main Royal Wedding Experience (mounts seamlessly underneath during cross-fade) */}
      {(hasCompletedOpening || showMainUnderneath) && (
        <>
          <BackgroundVideo isMuted={true} />
          <GoldParticles />

          <main className="relative z-20 animate-cinematic">
            {/* 1. Hero Wedding Section */}
            <section
              id="hero"
              aria-label="الترحيب وأسماء العروسين"
              className="flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center"
            >
              <RoyalGlassCard className="w-full max-w-2xl px-6 py-12 sm:px-12 sm:py-16">
                <div
                  className="animate-cinematic mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-antiqueGold/75 bg-gradient-to-b from-antiqueGold/25 to-royalGold/10 shadow-royal-gold"
                  style={{ animationDelay: '0.1s' }}
                >
                  <span dir="ltr" className="font-amiri text-2xl font-bold text-antiqueGold">
                    {weddingConfig.monogram}
                  </span>
                </div>

                <p
                  className="animate-cinematic font-tajawal text-xs font-semibold tracking-[0.26em] text-antiqueGold"
                  style={{ animationDelay: '0.25s' }}
                >
                  دعوة زفاف ملكية
                </p>

                <h1
                  className="animate-cinematic mt-5 flex flex-wrap items-center justify-center gap-5 font-ruqaa text-5xl font-bold leading-tight sm:text-7xl"
                  style={{ animationDelay: '0.45s' }}
                >
                  <span className="royal-gold-text">{weddingConfig.couple.first}</span>
                  <span className="font-amiri text-3xl text-antiqueGold/90 sm:text-4xl">&amp;</span>
                  <span dir="ltr" className="royal-gold-text font-amiri tracking-wider">
                    {weddingConfig.couple.second}
                  </span>
                </h1>

                <div className="animate-cinematic" style={{ animationDelay: '0.65s' }}>
                  <GoldDivider className="my-7" />
                </div>

                <p
                  className="animate-cinematic font-ruqaa text-2xl text-ivory drop-shadow sm:text-3xl"
                  style={{ animationDelay: '0.8s' }}
                >
                  {weddingConfig.families.title}
                </p>

                <div
                  className="animate-cinematic mt-9 flex flex-wrap items-center justify-center gap-3"
                  style={{ animationDelay: '1s' }}
                >
                  <a
                    href="#invitation-details"
                    className="rounded-full bg-royalGold px-7 py-2.5 font-cairo text-sm font-bold text-elegantBlack transition hover:bg-antiqueGold"
                  >
                    تفاصيل الدعوة
                  </a>
                  <button
                    type="button"
                    onClick={handleReplayOpening}
                    className="inline-flex items-center gap-2 rounded-full border border-antiqueGold/60 px-5 py-2.5 font-cairo text-xs font-semibold text-ivory transition hover:bg-white/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-antiqueGold" />
                    <span>إعادة مشاهدة الدعوة</span>
                  </button>
                </div>
              </RoyalGlassCard>
            </section>

            {/* 2. Wedding Invitation Details */}
            <section
              id="invitation-details"
              aria-label="أصحاب الدعوة"
              className="mx-auto w-full max-w-3xl px-4 py-12"
            >
              <OrnamentalIvoryCard className="px-6 py-10 text-center sm:px-12 sm:py-12">
                <p className="font-tajawal text-xs font-bold tracking-widest text-antiqueGold">
                  دعوة كريمة
                </p>
                <h2 className="mt-2 font-amiri text-3xl font-bold royal-gold-text sm:text-4xl">
                  {weddingConfig.families.title}
                </h2>

                <GoldDivider className="my-6" />

                <div className="mx-auto flex max-w-xl flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
                  {weddingConfig.families.hosts.map((host, idx) => (
                    <React.Fragment key={host}>
                      <p className="font-ruqaa text-3xl font-bold text-ivory sm:text-4xl">
                        {host}
                      </p>
                      {idx === 0 && (
                        <span className="hidden h-7 w-px bg-antiqueGold/55 sm:inline-block" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <p className="mx-auto mt-6 max-w-lg font-cairo text-base font-semibold leading-relaxed text-ivory/90 sm:text-lg">
                  {weddingConfig.families.invitationText}
                </p>
              </OrnamentalIvoryCard>
            </section>

            {/* 3. Wedding Countdown */}
            <DualCountdown />

            {/* 4. Henna Celebration */}
            <EventPlaque event={weddingConfig.events.henna} sectionId="henna" />

            {/* 5. Wedding Celebration */}
            <EventPlaque event={weddingConfig.events.wedding} sectionId="wedding" />

            {/* 6. Location & Directions */}
            <LocationsSection />

            {/* 7. Guestbook */}
            <GuestbookSection />

            {/* 8. RSVP */}
            <RsvpSection />

            {/* 9. Final Wedding Message */}
            <footer
              id="final-message"
              className="mx-auto w-full max-w-3xl px-4 pb-24 pt-12 text-center"
            >
              <RoyalGlassCard className="px-6 py-10 sm:px-10">
                <GoldDivider className="mb-6" />
                <p className="font-amiri text-2xl font-bold leading-relaxed text-antiqueGold sm:text-3xl">
                  {weddingConfig.closingMessage}
                </p>
                <p dir="ltr" className="mt-5 font-amiri text-lg tracking-widest text-ivory/80">
                  {weddingConfig.monogram}
                </p>
              </RoyalGlassCard>
            </footer>
          </main>

          {/* Floating Interactive Controls */}
          <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setMusicMuted((prev) => !prev)}
              aria-label={musicMuted ? 'تشغيل الموسيقى' : 'كتم الموسيقى'}
              title={musicMuted ? 'تشغيل الموسيقى' : 'كتم الموسيقى'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-antiqueGold/60 bg-elegantBlack/80 text-antiqueGold shadow-lg backdrop-blur-md transition hover:scale-105"
            >
              {musicMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="مشاركة رابط الدعوة"
              title="مشاركة الدعوة"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-antiqueGold/60 bg-elegantBlack/80 text-antiqueGold shadow-lg backdrop-blur-md transition hover:scale-105"
            >
              {copiedShare ? <Check className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
            </button>

            {showBackToTop && (
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="العودة للأعلى"
                title="العودة للأعلى"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-antiqueGold/60 bg-gradient-to-b from-royalGold/80 to-antiqueGold/60 text-elegantBlack shadow-lg backdrop-blur-md transition hover:scale-105"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
