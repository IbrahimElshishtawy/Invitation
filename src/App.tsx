import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, RotateCcw, Share2, Volume2, VolumeX, Check } from 'lucide-react';
import { weddingConfig } from './data/weddingConfig';
import { OpeningInvitation } from './components/OpeningInvitation';
import { BackgroundVideo } from './components/BackgroundVideo';
import { GoldDivider, GoldParticles } from './components/RoyalOrnaments';
import { DualCountdown } from './components/DualCountdown';
import { EventPlaque } from './components/EventPlaque';
import { LocationsSection } from './components/LocationsSection';
import { EditorialGallery } from './components/EditorialGallery';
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

  const [bgMuted, setBgMuted] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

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
      {/* Stage 1: Cinematic Opening Invitation */}
      <AnimatePresence mode="wait">
        {!hasCompletedOpening && (
          <OpeningInvitation key="opening" onComplete={handleOpeningComplete} />
        )}
      </AnimatePresence>

      {/* Stage 2: Main Royal Wedding Experience */}
      {hasCompletedOpening && (
        <>
          <BackgroundVideo isMuted={bgMuted} />
          <GoldParticles />

          <main className="relative z-20">
            {/* 1. Hero Wedding Section */}
            <section
              id="hero"
              aria-label="الترحيب وأسماء العروسين"
              className="flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="royal-glass-dark w-full max-w-2xl rounded-3xl px-6 py-12 shadow-royal-card sm:px-12 sm:py-16"
              >
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-antiqueGold/70 bg-burgundy/50 shadow-royal-gold">
                  <span dir="ltr" className="font-amiri text-2xl font-bold text-antiqueGold">
                    {weddingConfig.monogram}
                  </span>
                </div>

                <p className="font-tajawal text-xs tracking-[0.22em] text-antiqueGold">
                  دعوة زفاف ملكية
                </p>

                <h1 className="mt-4 flex flex-wrap items-center justify-center gap-4 font-amiri text-5xl font-bold sm:text-6xl">
                  <span className="royal-gold-text">{weddingConfig.couple.first}</span>
                  <span className="text-3xl text-antiqueGold/80">&amp;</span>
                  <span className="royal-gold-text">{weddingConfig.couple.second}</span>
                </h1>

                <GoldDivider className="my-6" />

                <p className="font-amiri text-xl text-ivory/95 sm:text-2xl">
                  {weddingConfig.families.title}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
              </motion.div>
            </section>

            {/* 2. Wedding Invitation Details */}
            <section
              id="invitation-details"
              aria-label="أصحاب الدعوة"
              className="mx-auto w-full max-w-3xl px-4 py-12"
            >
              <OrnamentalIvoryCard className="px-6 py-10 text-center sm:px-12 sm:py-12">
                <p className="font-tajawal text-xs font-bold tracking-widest text-royalGold">
                  دعوة كريمة
                </p>
                <h2 className="mt-2 font-amiri text-3xl font-bold text-burgundy sm:text-4xl">
                  {weddingConfig.families.title}
                </h2>

                <GoldDivider className="my-6" />

                <div className="mx-auto grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
                  {weddingConfig.families.hosts.map((host) => (
                    <div
                      key={host}
                      className="rounded-xl border border-royalGold/40 bg-white px-5 py-4 font-amiri text-2xl font-bold text-elegantBlack shadow-sm"
                    >
                      {host}
                    </div>
                  ))}
                </div>

                <p className="mx-auto mt-6 max-w-lg font-cairo text-base font-semibold leading-relaxed text-elegantBlack/90 sm:text-lg">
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

            {/* Editorial Memories Gallery */}
            <EditorialGallery />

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
              onClick={() => setBgMuted((prev) => !prev)}
              aria-label={bgMuted ? 'تشغيل صوت الخلفية' : 'كتم صوت الخلفية'}
              title={bgMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-antiqueGold/60 bg-elegantBlack/80 text-antiqueGold shadow-lg backdrop-blur-md transition hover:scale-105"
            >
              {bgMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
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
                className="flex h-11 w-11 items-center justify-center rounded-full border border-antiqueGold/60 bg-burgundy/90 text-ivory shadow-lg backdrop-blur-md transition hover:scale-105"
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
