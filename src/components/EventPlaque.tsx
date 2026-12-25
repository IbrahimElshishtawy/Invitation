import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, MapPin, CalendarPlus, Info, X } from 'lucide-react';
import { WeddingEventConfig } from '../data/weddingConfig';
import { downloadEventIcs } from '../utils/calendar';
import { OrnamentalIvoryCard } from './cards/RoyalCardSystem';
import { GoldDivider } from './RoyalOrnaments';

interface EventPlaqueProps {
  event: WeddingEventConfig;
  sectionId: string;
}

export const EventPlaque: React.FC<EventPlaqueProps> = ({ event, sectionId }) => {
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (!detailsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailsOpen]);

  const scrollToLocations = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDetailsOpen(false);
    document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={sectionId} aria-label={event.title} className="mx-auto w-full max-w-3xl px-4 py-10">
      <OrnamentalIvoryCard
        onClick={() => setDetailsOpen(true)}
        ariaLabel={`عرض تفاصيل ${event.title}`}
        className="px-6 py-10 text-center sm:px-12 sm:py-12"
      >
        <span className="inline-block rounded-full border border-royalGold/45 bg-royalGold/10 px-4 py-1 font-tajawal text-xs font-bold tracking-wider text-burgundy">
          {event.subtitle}
        </span>

        <h2 className="mt-3 font-amiri text-4xl font-bold text-burgundy sm:text-5xl">
          {event.title}
        </h2>

        <GoldDivider className="my-6" />

        {/* Structured Info Grid */}
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-xl border border-royalGold/40 bg-white px-5 py-4 shadow-sm">
            <Calendar className="h-5 w-5 text-royalGold" />
            <span className="mt-2 font-tajawal text-xs font-semibold text-elegantBlack/60">
              التاريخ
            </span>
            <span className="mt-1 font-cairo text-lg font-bold text-burgundy">
              {event.dateDisplay}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-royalGold/40 bg-white px-5 py-4 shadow-sm">
            <Clock className="h-5 w-5 text-royalGold" />
            <span className="mt-2 font-tajawal text-xs font-semibold text-elegantBlack/60">
              الموعد
            </span>
            <span className="mt-1 font-cairo text-lg font-bold text-burgundy">
              {event.timeDisplay}
            </span>
          </div>
        </div>

        {/* Venue Box */}
        <div className="mx-auto mt-4 max-w-xl rounded-xl border border-royalGold/45 bg-white px-6 py-5 shadow-sm">
          <div className="flex items-center justify-center gap-2 font-amiri text-2xl font-bold text-burgundy">
            <MapPin className="h-5 w-5 shrink-0 text-deepRed" />
            <span>{event.venueName}</span>
          </div>
          <p className="mt-1.5 font-cairo text-base font-semibold text-elegantBlack/85">
            {event.address}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDetailsOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 font-cairo text-sm font-bold text-ivory shadow-md transition hover:bg-deepRed"
          >
            <Info className="h-4 w-4" />
            <span>تفاصيل المناسبة</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadEventIcs(event);
            }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-royalGold bg-white px-6 py-3 font-cairo text-sm font-bold text-elegantBlack transition hover:bg-royalGold/15"
          >
            <CalendarPlus className="h-4 w-4 text-royalGold" />
            <span>إضافة إلى التقويم</span>
          </button>
        </div>
      </OrnamentalIvoryCard>

      {/* Interactive Event Details Modal */}
      <AnimatePresence>
        {detailsOpen && (
          <motion.div
            key={`${event.id}-modal`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`تفاصيل ${event.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-elegantBlack/88 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="royal-ivory-card relative w-full max-w-lg rounded-2xl px-6 py-8 text-center text-elegantBlack sm:px-9"
            >
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                aria-label="إغلاق"
                className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-royalGold/50 bg-white text-burgundy transition hover:bg-burgundy hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-tajawal text-xs font-bold text-royalGold">{event.subtitle}</p>
              <h3 className="mt-1 font-amiri text-3xl font-bold text-burgundy">{event.title}</h3>
              <GoldDivider className="my-4" />

              <div className="space-y-3 rounded-xl border border-royalGold/35 bg-white p-5 text-right font-cairo text-sm">
                <p className="flex items-center justify-between border-b border-royalGold/20 pb-2">
                  <span className="text-elegantBlack/65">التاريخ</span>
                  <span className="font-bold text-burgundy">{event.dateDisplay}</span>
                </p>
                <p className="flex items-center justify-between border-b border-royalGold/20 pb-2">
                  <span className="text-elegantBlack/65">الوقت</span>
                  <span className="font-bold text-burgundy">{event.timeDisplay}</span>
                </p>
                <p className="flex items-center justify-between border-b border-royalGold/20 pb-2">
                  <span className="text-elegantBlack/65">القاعة</span>
                  <span className="font-bold text-burgundy">{event.venueName}</span>
                </p>
                <p className="flex items-center justify-between">
                  <span className="text-elegantBlack/65">العنوان</span>
                  <span className="font-bold text-elegantBlack">{event.address}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {event.googleMapsUrl ? (
                  <a
                    href={event.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 font-cairo text-sm font-bold text-ivory transition hover:bg-deepRed"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>افتح الموقع على الخريطة</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={scrollToLocations}
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 font-cairo text-sm font-bold text-ivory transition hover:bg-deepRed"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>الانتقال لقسم المواقع</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => downloadEventIcs(event)}
                  className="inline-flex items-center gap-2 rounded-full border border-royalGold bg-white px-6 py-2.5 font-cairo text-sm font-bold text-elegantBlack transition hover:bg-royalGold/15"
                >
                  <CalendarPlus className="h-4 w-4 text-royalGold" />
                  <span>حفظ في التقويم</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
