import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ChevronDown, RotateCcw, Share2, Volume2, VolumeX, Check, Phone } from 'lucide-react';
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
    audio.muted = false;
    setMusicMuted(false);
    audio.play().catch(() => {});
  }, []);

  useEffect(() => {
    const audio = musicRef.current;
    if (!audio) return;
    audio.muted = musicMuted;
    if (!musicMuted && hasCompletedOpening && audio.paused) {
      audio.play().catch(() => {});
    }
  }, [musicMuted, hasCompletedOpening]);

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
    <div className="relative min-h-screen w-full overflow-x-clip bg-elegantBlack text-ivory">
      {/* Persistent Site-Wide Wedding Soundtrack (M1.mpeg) — starts when user opens invitation */}
      <audio
        ref={musicRef}
        src={weddingConfig.media.backgroundMusic}
        loop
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
              <RoyalGlassCard className="w-full max-w-2xl px-6 py-10 sm:px-12 sm:py-14">
                <div
                  className="animate-cinematic relative mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full border border-antiqueGold/70 bg-gradient-to-b from-antiqueGold/15 to-transparent shadow-[0_0_40px_rgba(212,175,114,0.22)] backdrop-blur-sm sm:h-36 sm:w-36"
                  style={{ animationDelay: '0.1s' }}
                >
                  {/* Inner concentric filigree ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-full border border-antiqueGold/40"
                  />
                  <div
                    dir="ltr"
                    className="flex items-baseline justify-center gap-1.5 whitespace-nowrap"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    <span className="royal-gold-text text-4xl font-semibold tracking-wider sm:text-5xl">
                      N
                    </span>
                    <span
                      className="text-2xl text-antiqueGold/90 sm:text-3xl"
                      style={{ fontFamily: "'Great Vibes', cursive" }}
                    >
                      &amp;
                    </span>
                    <span className="royal-gold-text text-4xl font-semibold tracking-wider sm:text-5xl">
                      A
                    </span>
                  </div>
                </div>

                <p
                  className="animate-cinematic font-tajawal text-[11px] font-medium tracking-[0.32em] text-antiqueGold/90"
                  style={{ animationDelay: '0.25s' }}
                >
                  دعوة زفاف ملكية
                </p>

                <h1
                  className="animate-cinematic mt-4 flex flex-wrap items-center justify-center gap-4 font-amiri text-6xl font-normal leading-none sm:text-7xl"
                  style={{ animationDelay: '0.45s' }}
                >
                  <span className="royal-gold-text">{weddingConfig.couple.first}</span>
                  <span className="font-amiri text-2xl italic text-antiqueGold/80 sm:text-3xl">&amp;</span>
                  <span dir="ltr" className="royal-gold-text font-amiri tracking-widest">
                    {weddingConfig.couple.second}
                  </span>
                </h1>

                <div className="animate-cinematic" style={{ animationDelay: '0.65s' }}>
                  <GoldDivider className="my-6 opacity-85" />
                </div>

                <p
                  className="animate-cinematic font-amiri text-2xl font-normal tracking-wide text-ivory/95 sm:text-3xl"
                  style={{ animationDelay: '0.8s' }}
                >
                  {weddingConfig.families.title}
                </p>

                <div
                  className="animate-cinematic mt-8 flex flex-wrap items-center justify-center gap-3.5"
                  style={{ animationDelay: '1s' }}
                >
                  <a
                    href="#invitation-details"
                    className="rounded-full border border-antiqueGold/75 bg-gradient-to-r from-royalGold/85 via-antiqueGold/90 to-royalGold/85 px-8 py-2.5 font-tajawal text-sm font-semibold text-elegantBlack shadow-[0_8px_28px_rgba(212,175,114,0.3)] backdrop-blur-sm transition duration-300 hover:scale-[1.03] hover:brightness-105"
                  >
                    تفاصيل الدعوة
                  </a>
                  <button
                    type="button"
                    onClick={handleReplayOpening}
                    className="inline-flex items-center gap-2 rounded-full border border-antiqueGold/45 bg-black/25 px-6 py-2.5 font-tajawal text-xs font-medium text-ivory/90 backdrop-blur-md transition duration-300 hover:border-antiqueGold/80 hover:bg-black/40"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-antiqueGold" />
                    <span>إعادة مشاهدة الدعوة</span>
                  </button>
                </div>

                {/* Animated Scroll-Down Cue */}
                <a
                  href="#invitation-details"
                  aria-label="اسحب للأسفل لعرض تفاصيل الدعوة"
                  className="animate-cinematic mt-10 inline-flex flex-col items-center gap-1 text-antiqueGold/85 transition hover:text-antiqueGold"
                  style={{ animationDelay: '1.2s' }}
                >
                  <span className="font-tajawal text-[11px] tracking-widest">اسحب للأسفل</span>
                  <ChevronDown className="h-5 w-5 animate-bounce" />
                </a>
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
              className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 text-center"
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

            {/* Developer Contact Bottom Bar */}
            <div className="w-full border-t border-antiqueGold/30 bg-black/55 px-4 py-4 backdrop-blur-md">
              <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 text-center sm:flex-row">
                <p className="font-cairo text-xs font-medium text-ivory/85 sm:text-sm">
                  تصميم وتطوير:{' '}
                  <span className="font-bold text-antiqueGold">المهندس إبراهيم الششتاوي</span>
                </p>
                <a
                  href="tel:01223070571"
                  dir="ltr"
                  className="inline-flex items-center gap-2 rounded-full border border-antiqueGold/45 bg-antiqueGold/10 px-4 py-1.5 font-cairo text-xs font-semibold text-antiqueGold transition hover:bg-antiqueGold/20 sm:text-sm"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>01223070571</span>
                </a>
              </div>
            </div>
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
