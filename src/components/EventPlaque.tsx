import React, { useEffect, useState } from 'react';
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
        <span className="inline-block rounded-full border border-antiqueGold/50 bg-antiqueGold/15 px-4 py-1 font-tajawal text-xs font-bold tracking-wider text-antiqueGold">
          {event.subtitle}
        </span>

        <h2 className="mt-3 font-amiri text-4xl font-bold royal-gold-text sm:text-5xl">
          {event.title}
        </h2>

        <GoldDivider className="my-6" />

        <div className="mx-auto grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-xl border border-antiqueGold/40 bg-gradient-to-b from-antiqueGold/15 to-transparent px-5 py-4">
            <Calendar className="h-5 w-5 text-antiqueGold" />
            <span className="mt-2 font-tajawal text-xs font-semibold text-ivory/70">التاريخ</span>
            <span className="mt-1 font-cairo text-lg font-bold text-ivory">
              {event.dateDisplay}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-antiqueGold/40 bg-gradient-to-b from-antiqueGold/15 to-transparent px-5 py-4">
            <Clock className="h-5 w-5 text-antiqueGold" />
            <span className="mt-2 font-tajawal text-xs font-semibold text-ivory/70">الموعد</span>
            <span className="mt-1 font-cairo text-lg font-bold text-ivory">
              {event.timeDisplay}
            </span>
          </div>
        </div>

        <div className="mx-auto mt-4 max-w-xl rounded-xl border border-antiqueGold/45 bg-gradient-to-b from-antiqueGold/15 to-transparent px-6 py-5">
          <div className="flex items-center justify-center gap-2 font-amiri text-2xl font-bold text-antiqueGold">
            <MapPin className="h-5 w-5 shrink-0 text-antiqueGold" />
            <span>{event.venueName}</span>
          </div>
          <p className="mt-1.5 font-cairo text-base font-semibold text-ivory/90">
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
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-royalGold to-antiqueGold px-6 py-3 font-cairo text-sm font-bold text-elegantBlack shadow-royal-gold transition hover:opacity-95"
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
            className="inline-flex items-center gap-2 rounded-full border border-antiqueGold/65 bg-transparent px-6 py-3 font-cairo text-sm font-bold text-antiqueGold transition hover:bg-antiqueGold/15"
          >
            <CalendarPlus className="h-4 w-4 text-antiqueGold" />
            <span>إضافة إلى التقويم</span>
          </button>
        </div>
      </OrnamentalIvoryCard>

      {detailsOpen && (
        <div
          onClick={() => setDetailsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`تفاصيل ${event.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="gold-transparent-card relative w-full max-w-lg rounded-2xl px-6 py-8 text-center text-ivory sm:px-9"
          >
            <button
              type="button"
              onClick={() => setDetailsOpen(false)}
              aria-label="إغلاق"
              className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-antiqueGold/60 bg-black/40 text-antiqueGold transition hover:bg-antiqueGold hover:text-elegantBlack"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-tajawal text-xs font-bold text-antiqueGold">{event.subtitle}</p>
            <h3 className="mt-1 font-amiri text-3xl font-bold royal-gold-text">{event.title}</h3>
            <GoldDivider className="my-4" />

            <div className="space-y-3 rounded-xl border border-antiqueGold/35 bg-black/30 p-5 text-right font-cairo text-sm">
              <p className="flex items-center justify-between border-b border-antiqueGold/20 pb-2">
                <span className="text-ivory/70">التاريخ</span>
                <span className="font-bold text-antiqueGold">{event.dateDisplay}</span>
              </p>
              <p className="flex items-center justify-between border-b border-antiqueGold/20 pb-2">
                <span className="text-ivory/70">الوقت</span>
                <span className="font-bold text-antiqueGold">{event.timeDisplay}</span>
              </p>
              <p className="flex items-center justify-between border-b border-antiqueGold/20 pb-2">
                <span className="text-ivory/70">القاعة</span>
                <span className="font-bold text-antiqueGold">{event.venueName}</span>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-ivory/70">العنوان</span>
                <span className="font-bold text-ivory">{event.address}</span>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {event.googleMapsUrl ? (
                <a
                  href={event.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-royalGold to-antiqueGold px-6 py-2.5 font-cairo text-sm font-bold text-elegantBlack"
                >
                  <MapPin className="h-4 w-4" />
                  <span>افتح الموقع على الخريطة</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={scrollToLocations}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-royalGold to-antiqueGold px-6 py-2.5 font-cairo text-sm font-bold text-elegantBlack"
                >
                  <MapPin className="h-4 w-4" />
                  <span>الانتقال لقسم المواقع</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => downloadEventIcs(event)}
                className="inline-flex items-center gap-2 rounded-full border border-antiqueGold/60 px-6 py-2.5 font-cairo text-sm font-bold text-antiqueGold transition hover:bg-antiqueGold/15"
              >
                <CalendarPlus className="h-4 w-4 text-antiqueGold" />
                <span>حفظ في التقويم</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
